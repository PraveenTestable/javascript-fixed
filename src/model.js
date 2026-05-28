"use strict";
/**
 * Bank account entity.
 * @module model
 */

const AccountStatus = Object.freeze({ ACTIVE: "ACTIVE", CLOSED: "CLOSED" });

/**
 * Immutable-identity bank account.
 */
class Account {
  /**
   * @param {string} acctCode - unique opaque account code
   * @param {string} refCode  - opaque holder reference (non-PII)
   * @param {number} balance  - initial balance (non-negative)
   */
  constructor(acctCode, refCode, balance) {
    if (!acctCode) { throw new Error("acctCode must not be empty"); }
    if (!refCode)  { throw new Error("refCode must not be empty"); }
    if (balance < 0) { throw new Error("balance must not be negative"); }
    this._acctCode = acctCode;
    this._refCode  = refCode;
    this._balance  = balance;
    this._status   = AccountStatus.ACTIVE;
  }

  get acctCode() { return this._acctCode; }
  get refCode()  { return this._refCode; }
  get balance()  { return this._balance; }
  get status()   { return this._status; }

  isActive() { return this._status === AccountStatus.ACTIVE; }

  setBalance(amount) {
    if (amount < 0) { throw new Error("balance must not be negative"); }
    this._balance = amount;
  }

  close() { this._status = AccountStatus.CLOSED; }

  toString() {
    return `Account(${this._acctCode}, ${this._balance}, ${this._status})`;
  }
}

module.exports = { Account, AccountStatus };
