"use strict";
/**
 * Stateless input-validation and sanitisation utility.
 * @module validator
 */

const MAX_CODE_LENGTH = 50;
const MAX_REF_LENGTH  = 100;
const SAFE_CODE_RE    = /^[A-Za-z0-9\-]+$/;

/**
 * Validate an account reference code.
 * @param {string} code
 */
function validateAcctCode(code) {
  if (!code || !code.trim()) { throw new Error("Account code must not be empty"); }
  if (code.length > MAX_CODE_LENGTH) { throw new Error(`Code exceeds max length ${MAX_CODE_LENGTH}`); }
  if (!SAFE_CODE_RE.test(code)) { throw new Error("Code contains invalid characters"); }
}

/**
 * Validate a holder reference.
 * @param {string} ref
 */
function validateRef(ref) {
  if (!ref || !ref.trim()) { throw new Error("Ref must not be empty"); }
  if (ref.length > MAX_REF_LENGTH) { throw new Error(`Ref exceeds max length ${MAX_REF_LENGTH}`); }
}

/**
 * Validate a transaction amount (must be > 0).
 * @param {number} amount
 */
function validateAmount(amount) {
  if (amount === null || amount === undefined) { throw new Error("Amount must not be null"); }
  if (amount <= 0) { throw new Error("Amount must be greater than zero"); }
}

/**
 * Sanitise free-text input.
 * @param {string|null} raw
 * @returns {string}
 */
function sanitise(raw) {
  if (raw === null || raw === undefined) { return ""; }
  return raw.replace(/[^\w\s\-]/g, "");
}

module.exports = { validateAcctCode, validateRef, validateAmount, sanitise, MAX_CODE_LENGTH, MAX_REF_LENGTH };
