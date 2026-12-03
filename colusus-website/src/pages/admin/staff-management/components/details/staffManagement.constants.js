export const PERMISSION_GROUPS = [
  {
    key: "dashboard",
    label: "Overview",
    permissions: [
      "dashboard.view",
    ],
  },

  {
    key: "clients",
    label: "Clients",
    permissions: [
      "clients.view",
      "clients.view.assigned",
      "clients.view.all",
      "clients.create",
      "clients.update",
      "clients.delete",
      "clients.assign",
      "clients.reassign",
    ],
  },

  {
    key: "applications",
    label: "Applications",
    permissions: [
      "applications.view",
      "applications.view.assigned",
      "applications.view.all",
      "applications.create",
      "applications.update",
      "applications.delete",
      "applications.assign",
      "applications.reassign",
      "applications.status.update",
      "applications.approve",
      "applications.reject",
      "applications.notes.view",
      "applications.notes.create",
      "applications.notes.update",
      "applications.notes.delete",
    ],
  },

  {
    key: "assessments",
    label: "Assessments",
    permissions: [
      "assessments.view",
      "assessments.view.assigned",
      "assessments.view.all",
      "assessments.create",
      "assessments.update",
      "assessments.delete",
      "assessments.review",
      "assessments.approve",
      "assessments.reject",
      "assessments.assign",
    ],
  },

  {
    key: "opportunities",
    label: "Opportunities",
    permissions: [
      "opportunities.view",
      "opportunities.create",
      "opportunities.update",
      "opportunities.delete",
      "opportunities.activate",
      "opportunities.deactivate",
      "opportunities.feature",
      "opportunities.destinations.view",
      "opportunities.destinations.manage",
    ],
  },

  {
    key: "documents",
    label: "Documents",
    permissions: [
      "documents.view",
      "documents.view.assigned",
      "documents.view.all",
      "documents.upload",
      "documents.download",
      "documents.update",
      "documents.delete",
      "documents.review",
      "documents.approve",
      "documents.reject",
    ],
  },

  {
    key: "chat",
    label: "Support Chat",
    permissions: [
      "chat.view",
      "chat.view.assigned",
      "chat.view.all",
      "chat.send",
      "chat.reply",
      "chat.delete",
      "chat.attachments.upload",
      "chat.attachments.download",
    ],
  },

  {
    key: "forms",
    label: "Website Forms",
    permissions: [
      "forms.view",
      "forms.create",
      "forms.update",
      "forms.delete",
      "forms.submissions.view",
      "forms.submissions.review",
      "forms.submissions.update",
      "forms.submissions.delete",
      "forms.documents.view",
      "forms.documents.download",
    ],
  },

  {
    key: "service-enquiries",
    label: "Service Enquiries",
    permissions: [
      "service-enquiries.view",
      "service-enquiries.view.assigned",
      "service-enquiries.view.all",
      "service-enquiries.create",
      "service-enquiries.update",
      "service-enquiries.delete",
      "service-enquiries.assign",
      "service-enquiries.status.update",
      "service-enquiries.reply",
    ],
  },

  {
    key: "blog",
    label: "Blog",
    permissions: [
      "blog.view",
      "blog.create",
      "blog.update",
      "blog.delete",
      "blog.publish",
      "blog.unpublish",
    ],
  },

  {
    key: "finance",
    label: "Finance",
    permissions: [
      "finance.view",
      "finance.view.reports",
      "finance.export",

      "payments.view",
      "payments.create",
      "payments.update",
      "payments.delete",
      "payments.refund",
      "payments.verify",

      "invoices.view",
      "invoices.create",
      "invoices.update",
      "invoices.delete",
      "invoices.issue",
      "invoices.cancel",

      "receipts.view",
      "receipts.create",
      "receipts.update",
      "receipts.delete",
    ],
  },

  {
    key: "notifications",
    label: "Notifications",
    permissions: [
      "notifications.view",
      "notifications.create",
      "notifications.update",
      "notifications.delete",
      "notifications.manage",
      "notifications.send",
    ],
  },

  {
    key: "staff",
    label: "Staff Management",
    permissions: [
      "staff.view",
      "staff.create",
      "staff.update",
      "staff.delete",
      "staff.deactivate",
      "staff.assign.role",
      "staff.assign.permissions",
    ],
  },

  {
    key: "roles",
    label: "Roles",
    permissions: [
      "roles.view",
      "roles.create",
      "roles.update",
      "roles.delete",
    ],
  },

  {
    key: "permissions",
    label: "Permissions",
    permissions: [
      "permissions.view",
      "permissions.manage",
    ],
  },

  {
    key: "departments",
    label: "Departments",
    permissions: [
      "departments.view",
      "departments.create",
      "departments.update",
      "departments.delete",
    ],
  },

  {
    key: "settings",
    label: "Settings",
    permissions: [
      "settings.view",
      "settings.update",

      "settings.general.view",
      "settings.general.update",

      "settings.payment.view",
      "settings.payment.update",

      "settings.email.view",
      "settings.email.update",

      "settings.security.view",
      "settings.security.update",
    ],
  },

  {
    key: "analytics",
    label: "Analytics",
    permissions: [
      "analytics.view",
      "analytics.export",
    ],
  },

  {
    key: "activity",
    label: "Activity & Audit",
    permissions: [
      "activity.view",
      "activity.view.all",
      "audit.view",
      "audit.export",
    ],
  },

  {
    key: "system",
    label: "System",
    permissions: [
      "system.backup.view",
      "system.backup.create",
      "system.backup.restore",
    ],
  },
];


// ======================================================
// PERMISSION LABEL
// ======================================================

export const permissionLabel = (permission = "") => {
  return String(permission)
    .split(".")
    .map((part) =>
      part
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase()),
    )
    .join(" ");
};


// ======================================================
// ENTITY HELPERS
// ======================================================

export const getEntityId = (entity) => {
  return entity?._id || entity?.id || "";
};


// ======================================================
// RESPONSE HELPERS
// ======================================================

export const extractData = (response) => {
  return response?.data ?? response;
};

export const extractStaff = (response) => {
  const data = extractData(response);

  return data?.staff || data?.user || data;
};

export const extractAccess = (response) => {
  const data = extractData(response);

  return data?.access || data;
};

export const extractList = (response, keys = []) => {
  const data = extractData(response);

  for (const key of keys) {
    if (Array.isArray(data?.[key])) {
      return data[key];
    }
  }

  return Array.isArray(data) ? data : [];
};