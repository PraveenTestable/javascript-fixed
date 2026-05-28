"use strict";
/**
 * Core business-logic service for bank account operations.
 * @module service
 */
const { Account } = require("./model");
const { validateAcctCode, validateRef, validateAmount } = require("./validator");

class AccountService {
  constructor() {
    /** @type {Map<string, Account>} */
    this._accounts = new Map();
  }

  createAccount(acctCode, refCode, balance) {
    validateAcctCode(acctCode);
    validateRef(refCode);
    if (this._accounts.has(acctCode)) { throw new Error(`Account '${acctCode}' already exists`); }
    const account = new Account(acctCode, refCode, balance);
    this._accounts.set(acctCode, account);
    return account;
  }

  deposit(acctCode, amount) {
    validateAcctCode(acctCode);
    validateAmount(amount);
    const account = this._getActive(acctCode);
    account.setBalance(account.balance + amount);
  }

  withdraw(acctCode, amount) {
    validateAcctCode(acctCode);
    validateAmount(amount);
    const account = this._getActive(acctCode);
    if (amount > account.balance) { throw new Error("Insufficient balance"); }
    account.setBalance(account.balance - amount);
  }

  transfer(fromCode, toCode, amount) {
    validateAmount(amount);
    const src = this._getActive(fromCode);
    const dst = this._getActive(toCode);
    if (amount > src.balance) { throw new Error("Insufficient balance for transfer"); }
    src.setBalance(src.balance - amount);
    dst.setBalance(dst.balance + amount);
  }

  closeAccount(acctCode) {
    validateAcctCode(acctCode);
    this._getActive(acctCode).close();
  }

  findAccount(acctCode) { return this._accounts.get(acctCode) || null; }

  getTotalBalance() {
    let total = 0;
    for (const account of this._accounts.values()) {
      if (account.isActive()) { total += account.balance; }
    }
    return total;
  }

  findActiveCodes() {
    const active = [];
    for (const [code, account] of this._accounts.entries()) {
      if (account.isActive()) { active.push(code); }
    }
    return active;
  }

  batchDeposit(deposits) {
    for (const [code, amt] of Object.entries(deposits)) {
      if (this._accounts.has(code) && this._accounts.get(code).isActive()) {
        if (amt !== null && amt > 0) {
          const acc = this._accounts.get(code);
          acc.setBalance(acc.balance + amt);
        }
      }
    }
  }

  _getActive(acctCode) {
    const account = this._accounts.get(acctCode);
    if (!account) { throw new Error(`Account '${acctCode}' not found`); }
    if (!account.isActive()) { throw new Error(`Account '${acctCode}' is closed`); }
    return account;
  }
}

module.exports = { AccountService };
