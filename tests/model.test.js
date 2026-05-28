"use strict";
const { Account, AccountStatus } = require("../src/model");

describe("Account constructor", () => {
  test("valid args creates active account", () => {
    const a = new Account("T-01", "REF-A", 100);
    expect(a.acctCode).toBe("T-01");
    expect(a.refCode).toBe("REF-A");
    expect(a.balance).toBe(100);
    expect(a.status).toBe(AccountStatus.ACTIVE);
    expect(a.isActive()).toBe(true);
  });
  test("empty code throws", () => { expect(() => new Account("", "REF-A", 100)).toThrow(); });
  test("empty ref throws", () => { expect(() => new Account("T-01", "", 100)).toThrow(); });
  test("negative balance throws", () => { expect(() => new Account("T-01", "REF-A", -1)).toThrow(); });
  test("zero balance allowed", () => { expect(new Account("T-01", "REF-A", 0).balance).toBe(0); });
});

describe("Account mutations", () => {
  let account;
  beforeEach(() => { account = new Account("T-01", "REF-A", 200); });
  test("setBalance positive", () => { account.setBalance(300); expect(account.balance).toBe(300); });
  test("setBalance negative throws", () => { expect(() => account.setBalance(-10)).toThrow(); });
  test("close changes status", () => { account.close(); expect(account.isActive()).toBe(false); });
  test("toString contains code", () => { expect(account.toString()).toContain("T-01"); });
});
