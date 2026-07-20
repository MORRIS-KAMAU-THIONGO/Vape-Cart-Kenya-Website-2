import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { saveUserSession, clearUserSession, getStoredUser, getRoleCapabilities, getStoredEmployeeEmails, saveEmployeeEmails, clearEmployeeEmails } from './access.js';

describe('demo auth persistence', () => {
  const originalLocalStorage = globalThis.localStorage;
  const originalSessionStorage = globalThis.sessionStorage;

  beforeEach(() => {
    globalThis.localStorage = {
      store: {},
      getItem(key) {
        return this.store[key] ?? null;
      },
      setItem(key, value) {
        this.store[key] = String(value);
      },
      removeItem(key) {
        delete this.store[key];
      },
      clear() {
        this.store = {};
      },
    };

    globalThis.sessionStorage = {
      store: {},
      getItem(key) {
        return this.store[key] ?? null;
      },
      setItem(key, value) {
        this.store[key] = String(value);
      },
      removeItem(key) {
        delete this.store[key];
      },
      clear() {
        this.store = {};
      },
    };
  });

  afterEach(() => {
    globalThis.localStorage = originalLocalStorage;
    globalThis.sessionStorage = originalSessionStorage;
  });

  it('persists a signed-in user and restores it', () => {
    saveUserSession({ role: 'employee', email: 'ops@vapecart.co.ke' });

    const restored = getStoredUser();

    assert.equal(restored.role, 'employee');
    assert.equal(restored.email, 'ops@vapecart.co.ke');
  });

  it('clears persisted session data', () => {
    saveUserSession({ role: 'admin', email: 'admin@vapecart.co.ke' });
    clearUserSession();

    assert.equal(getStoredUser(), null);
  });

  it('returns role-specific capability summaries', () => {
    assert.deepEqual(getRoleCapabilities('customer'), ['View catalog']);
    assert.deepEqual(getRoleCapabilities('employee'), ['View catalog', 'View orders']);
    assert.deepEqual(getRoleCapabilities('admin'), ['View catalog', 'View orders', 'Manage employees']);
  });

  it('persists and resets employee emails', () => {
    const saved = saveEmployeeEmails(['ops@vapecart.co.ke', 'new@vapecart.co.ke']);
    assert.deepEqual(saved, ['ops@vapecart.co.ke', 'new@vapecart.co.ke']);
    assert.deepEqual(getStoredEmployeeEmails(), ['ops@vapecart.co.ke', 'new@vapecart.co.ke']);

    clearEmployeeEmails();
    assert.deepEqual(getStoredEmployeeEmails(), ['ops@vapecart.co.ke', 'sales@vapecart.co.ke']);
  });
});
