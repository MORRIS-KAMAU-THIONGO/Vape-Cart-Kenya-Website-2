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

export function hasAccess(role, action) {
  if (role === 'admin') {
    return true;
  }

  if (role === 'employee') {
    return action === 'view_catalog' || action === 'view_orders';
  }

  return action === 'view_catalog';
}
