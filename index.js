/**
 * StacksMinimint Utils - Utility functions and helpers
 * @module stacksminimint-utils
 */

const VERSION = '0.1.0';

/**
 * Format address for display
 */
function formatAddress(address, start = 6, end = 4) {
  if (!address || address.length <= start + end) return address;
  return `${address.slice(0, start)}...${address.slice(-end)}`;
}

/**
 * Validate Stacks address format
 */
function isValidStacksAddress(address) {
  return /^S[PT][0-9A-HJ-NP-Z]{27,38}$/.test(address);
}

/**
 * Convert to microstacks
 */
function toMicrostacks(stack) {
  return Math.floor(stack * 1000000);
}

/**
 * Convert from microstacks
 */
function fromMicrostacks(microstacks) {
  return microstacks / 1000000;
}

module.exports = {
  formatAddress,
  isValidStacksAddress,
  toMicrostacks,
  fromMicrostacks,
  VERSION
};
