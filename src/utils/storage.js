/**
 * Safe LocalStorage helper utilities for GIFTORY.
 * Handles JSON serialization and guards against quota or parse errors.
 */

const STORAGE_PREFIX = 'giftory_';

export function getStorageItem(key, fallbackValue = null) {
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${key}`);
    if (raw === null) {
      return fallbackValue;
    }
    return JSON.parse(raw);
  } catch (error) {
    console.warn(`[GIFTORY Storage] Failed to read "${key}":`, error);
    return fallbackValue;
  }
}

export function setStorageItem(key, value) {
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`[GIFTORY Storage] Failed to write "${key}":`, error);
    return false;
  }
}

export function removeStorageItem(key) {
  try {
    window.localStorage.removeItem(`${STORAGE_PREFIX}${key}`);
    return true;
  } catch (error) {
    console.warn(`[GIFTORY Storage] Failed to remove "${key}":`, error);
    return false;
  }
}
