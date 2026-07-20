export const roleDefinitions = {
  admin: {
    label: 'Admin',
    summary: 'Owns the employee access list and can approve new staff.',
  },
  employee: {
    label: 'Employee',
    summary: 'Can review catalog tasks and restricted actions.',
  },
  customer: {
    label: 'Customer',
    summary: 'Browses the catalog and checks out without login.',
  },
};

export const defaultEmployeeEmails = ['ops@vapecart.co.ke', 'sales@vapecart.co.ke'];
const USER_SESSION_KEY = 'vapecart-demo-user';
const EMPLOYEE_EMAILS_KEY = 'vapecart-employee-emails';
const USER_SESSION_TTL_MS = 1000 * 60 * 60 * 24;

function safeStorage(storage) {
  if (!storage) {
    return null;
  }

  try {
    storage.setItem('__probe__', '1');
    storage.removeItem('__probe__');
    return storage;
  } catch (error) {
    return null;
  }
}

export function getStoredUser() {
  const storage = safeStorage(globalThis.localStorage) ?? safeStorage(globalThis.sessionStorage);
  if (!storage) {
    return null;
  }

  const rawValue = storage.getItem(USER_SESSION_KEY);
  if (!rawValue) {
    return null;
  }

  try {
    const parsed = JSON.parse(rawValue);
    if (!parsed || typeof parsed !== 'object') {
      return null;
    }

    if (Date.now() - parsed.timestamp > USER_SESSION_TTL_MS) {
      clearUserSession();
      return null;
    }

    return parsed;
  } catch (error) {
    return null;
  }
}

export function saveUserSession(user) {
  const storage = safeStorage(globalThis.localStorage) ?? safeStorage(globalThis.sessionStorage);
  if (!storage) {
    return null;
  }

  const payload = {
    ...user,
    timestamp: Date.now(),
  };

  storage.setItem(USER_SESSION_KEY, JSON.stringify(payload));
  return payload;
}

export function clearUserSession() {
  const storage = safeStorage(globalThis.localStorage) ?? safeStorage(globalThis.sessionStorage);
  if (!storage) {
    return;
  }

  storage.removeItem(USER_SESSION_KEY);
}

export function getStoredEmployeeEmails() {
  const storage = safeStorage(globalThis.localStorage) ?? safeStorage(globalThis.sessionStorage);
  if (!storage) {
    return [...defaultEmployeeEmails];
  }

  const rawValue = storage.getItem(EMPLOYEE_EMAILS_KEY);
  if (!rawValue) {
    return [...defaultEmployeeEmails];
  }

  try {
    const parsed = JSON.parse(rawValue);
    if (!Array.isArray(parsed)) {
      return [...defaultEmployeeEmails];
    }

    return parsed;
  } catch (error) {
    return [...defaultEmployeeEmails];
  }
}

export function saveEmployeeEmails(emails) {
  const storage = safeStorage(globalThis.localStorage) ?? safeStorage(globalThis.sessionStorage);
  if (!storage) {
    return null;
  }

  const normalized = [...new Set(emails.filter(Boolean))];
  storage.setItem(EMPLOYEE_EMAILS_KEY, JSON.stringify(normalized));
  return normalized;
}

export function clearEmployeeEmails() {
  const storage = safeStorage(globalThis.localStorage) ?? safeStorage(globalThis.sessionStorage);
  if (!storage) {
    return;
  }

  storage.removeItem(EMPLOYEE_EMAILS_KEY);
}

export function getRoleCapabilities(role) {
  if (role === 'admin') {
    return ['View catalog', 'View orders', 'Manage employees'];
  }

  if (role === 'employee') {
    return ['View catalog', 'View orders'];
  }

  return ['View catalog'];
}

export function hasAccess(role, action) {
  if (role === 'admin') {
    return true;
  }

  if (role === 'employee') {
    return action === 'view_catalog' || action === 'view_orders';
  }

  return action === 'view_catalog';
}
