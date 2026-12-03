export const PERMISSIONS = {
  // ======================================================
  // DASHBOARD
  // ======================================================

  DASHBOARD_VIEW: "dashboard.view",

  // ======================================================
  // APPLICATIONS
  // ======================================================

  APPLICATIONS_VIEW: "applications.view",
  APPLICATIONS_VIEW_ASSIGNED: "applications.view.assigned",
  APPLICATIONS_VIEW_ALL: "applications.view.all",

  APPLICATIONS_CREATE: "applications.create",
  APPLICATIONS_UPDATE: "applications.update",
  APPLICATIONS_DELETE: "applications.delete",

  APPLICATIONS_ASSIGN: "applications.assign",
  APPLICATIONS_REASSIGN: "applications.reassign",

  APPLICATIONS_STATUS_UPDATE: "applications.status.update",
  APPLICATIONS_APPROVE: "applications.approve",
  APPLICATIONS_REJECT: "applications.reject",

  APPLICATIONS_NOTES_VIEW: "applications.notes.view",
  APPLICATIONS_NOTES_CREATE: "applications.notes.create",
  APPLICATIONS_NOTES_UPDATE: "applications.notes.update",
  APPLICATIONS_NOTES_DELETE: "applications.notes.delete",

  // ======================================================
  // ASSESSMENTS
  // ======================================================

  ASSESSMENTS_VIEW: "assessments.view",
  ASSESSMENTS_VIEW_ASSIGNED: "assessments.view.assigned",
  ASSESSMENTS_VIEW_ALL: "assessments.view.all",

  ASSESSMENTS_CREATE: "assessments.create",
  ASSESSMENTS_UPDATE: "assessments.update",
  ASSESSMENTS_DELETE: "assessments.delete",
  ASSESSMENTS_REVIEW: "assessments.review",
  ASSESSMENTS_APPROVE: "assessments.approve",
  ASSESSMENTS_REJECT: "assessments.reject",
  ASSESSMENTS_ASSIGN: "assessments.assign",

  // ======================================================
  // DOCUMENTS
  // ======================================================

  DOCUMENTS_VIEW: "documents.view",
  DOCUMENTS_VIEW_ASSIGNED: "documents.view.assigned",
  DOCUMENTS_VIEW_ALL: "documents.view.all",

  DOCUMENTS_UPLOAD: "documents.upload",
  DOCUMENTS_DOWNLOAD: "documents.download",
  DOCUMENTS_UPDATE: "documents.update",
  DOCUMENTS_DELETE: "documents.delete",

  DOCUMENTS_REVIEW: "documents.review",
  DOCUMENTS_APPROVE: "documents.approve",
  DOCUMENTS_REJECT: "documents.reject",

  // ======================================================
  // CLIENTS
  // ======================================================

  CLIENTS_VIEW: "clients.view",
  CLIENTS_VIEW_ASSIGNED: "clients.view.assigned",
  CLIENTS_VIEW_ALL: "clients.view.all",

  CLIENTS_CREATE: "clients.create",
  CLIENTS_UPDATE: "clients.update",
  CLIENTS_DELETE: "clients.delete",

  CLIENTS_ASSIGN: "clients.assign",
  CLIENTS_REASSIGN: "clients.reassign",

  // ======================================================
  // FINANCE
  // ======================================================

  FINANCE_VIEW: "finance.view",
  FINANCE_VIEW_REPORTS: "finance.view.reports",
  FINANCE_EXPORT: "finance.export",

  // PAYMENTS
  PAYMENTS_VIEW: "payments.view",
  PAYMENTS_CREATE: "payments.create",
  PAYMENTS_UPDATE: "payments.update",
  PAYMENTS_DELETE: "payments.delete",
  PAYMENTS_REFUND: "payments.refund",
  PAYMENTS_VERIFY: "payments.verify",

  // INVOICES
  INVOICES_VIEW: "invoices.view",
  INVOICES_CREATE: "invoices.create",
  INVOICES_UPDATE: "invoices.update",
  INVOICES_DELETE: "invoices.delete",
  INVOICES_ISSUE: "invoices.issue",
  INVOICES_CANCEL: "invoices.cancel",

  // RECEIPTS
  RECEIPTS_VIEW: "receipts.view",
  RECEIPTS_CREATE: "receipts.create",
  RECEIPTS_UPDATE: "receipts.update",
  RECEIPTS_DELETE: "receipts.delete",

  // ======================================================
  // OPPORTUNITIES
  // ======================================================

  OPPORTUNITIES_VIEW: "opportunities.view",
  OPPORTUNITIES_CREATE: "opportunities.create",
  OPPORTUNITIES_UPDATE: "opportunities.update",
  OPPORTUNITIES_DELETE: "opportunities.delete",

  OPPORTUNITIES_ACTIVATE: "opportunities.activate",
  OPPORTUNITIES_DEACTIVATE: "opportunities.deactivate",
  OPPORTUNITIES_FEATURE: "opportunities.feature",

  OPPORTUNITIES_DESTINATIONS_VIEW: "opportunities.destinations.view",
  OPPORTUNITIES_DESTINATIONS_MANAGE: "opportunities.destinations.manage",

  // ======================================================
  // CHAT
  // ======================================================

  CHAT_VIEW: "chat.view",
  CHAT_VIEW_ASSIGNED: "chat.view.assigned",
  CHAT_VIEW_ALL: "chat.view.all",

  CHAT_SEND: "chat.send",
  CHAT_REPLY: "chat.reply",
  CHAT_DELETE: "chat.delete",

  CHAT_ATTACHMENTS_UPLOAD: "chat.attachments.upload",
  CHAT_ATTACHMENTS_DOWNLOAD: "chat.attachments.download",

  // ======================================================
  // STAFF
  // ADMIN-ONLY MANAGEMENT PERMISSIONS
  // ======================================================

  STAFF_VIEW: "staff.view",
  STAFF_CREATE: "staff.create",
  STAFF_UPDATE: "staff.update",
  STAFF_DELETE: "staff.delete",
  STAFF_DEACTIVATE: "staff.deactivate",
  STAFF_ASSIGN_ROLE: "staff.assign.role",
  STAFF_ASSIGN_PERMISSIONS: "staff.assign.permissions",

  // ======================================================
  // ROLES
  // ======================================================

  ROLES_VIEW: "roles.view",
  ROLES_CREATE: "roles.create",
  ROLES_UPDATE: "roles.update",
  ROLES_DELETE: "roles.delete",

  // ======================================================
  // PERMISSIONS
  // ======================================================

  PERMISSIONS_VIEW: "permissions.view",
  PERMISSIONS_MANAGE: "permissions.manage",

  // ======================================================
  // DEPARTMENTS
  // ======================================================

  DEPARTMENTS_VIEW: "departments.view",
  DEPARTMENTS_CREATE: "departments.create",
  DEPARTMENTS_UPDATE: "departments.update",
  DEPARTMENTS_DELETE: "departments.delete",

  // ======================================================
  // FORMS
  // ======================================================

  FORMS_VIEW: "forms.view",
  FORMS_CREATE: "forms.create",
  FORMS_UPDATE: "forms.update",
  FORMS_DELETE: "forms.delete",

  FORMS_SUBMISSIONS_VIEW: "forms.submissions.view",
  FORMS_SUBMISSIONS_REVIEW: "forms.submissions.review",
  FORMS_SUBMISSIONS_UPDATE: "forms.submissions.update",
  FORMS_SUBMISSIONS_DELETE: "forms.submissions.delete",

  FORMS_DOCUMENTS_VIEW: "forms.documents.view",
  FORMS_DOCUMENTS_DOWNLOAD: "forms.documents.download",

  // ======================================================
  // SERVICE ENQUIRIES
  // ======================================================

  SERVICE_ENQUIRIES_VIEW: "service-enquiries.view",
  SERVICE_ENQUIRIES_VIEW_ASSIGNED: "service-enquiries.view.assigned",
  SERVICE_ENQUIRIES_VIEW_ALL: "service-enquiries.view.all",

  SERVICE_ENQUIRIES_CREATE: "service-enquiries.create",
  SERVICE_ENQUIRIES_UPDATE: "service-enquiries.update",
  SERVICE_ENQUIRIES_DELETE: "service-enquiries.delete",

  SERVICE_ENQUIRIES_ASSIGN: "service-enquiries.assign",
  SERVICE_ENQUIRIES_STATUS_UPDATE: "service-enquiries.status.update",
  SERVICE_ENQUIRIES_REPLY: "service-enquiries.reply",

  // ======================================================
  // BLOG
  // ======================================================

  BLOG_VIEW: "blog.view",
  BLOG_CREATE: "blog.create",
  BLOG_UPDATE: "blog.update",
  BLOG_DELETE: "blog.delete",
  BLOG_PUBLISH: "blog.publish",
  BLOG_UNPUBLISH: "blog.unpublish",

  // ======================================================
  // NOTIFICATIONS
  // ======================================================

  NOTIFICATIONS_VIEW: "notifications.view",
  NOTIFICATIONS_CREATE: "notifications.create",
  NOTIFICATIONS_UPDATE: "notifications.update",
  NOTIFICATIONS_DELETE: "notifications.delete",
  NOTIFICATIONS_MANAGE: "notifications.manage",
  NOTIFICATIONS_SEND: "notifications.send",

  // ======================================================
  // SETTINGS
  // ======================================================

  SETTINGS_VIEW: "settings.view",
  SETTINGS_UPDATE: "settings.update",

  SETTINGS_GENERAL_VIEW: "settings.general.view",
  SETTINGS_GENERAL_UPDATE: "settings.general.update",

  SETTINGS_PAYMENT_VIEW: "settings.payment.view",
  SETTINGS_PAYMENT_UPDATE: "settings.payment.update",

  SETTINGS_EMAIL_VIEW: "settings.email.view",
  SETTINGS_EMAIL_UPDATE: "settings.email.update",

  SETTINGS_SECURITY_VIEW: "settings.security.view",
  SETTINGS_SECURITY_UPDATE: "settings.security.update",

  // ======================================================
  // ANALYTICS
  // ======================================================

  ANALYTICS_VIEW: "analytics.view",
  ANALYTICS_EXPORT: "analytics.export",

  // ======================================================
  // ACTIVITY / AUDIT
  // ======================================================

  ACTIVITY_VIEW: "activity.view",
  ACTIVITY_VIEW_ALL: "activity.view.all",

  AUDIT_VIEW: "audit.view",
  AUDIT_EXPORT: "audit.export",

  // ======================================================
  // SYSTEM
  // ======================================================

  SYSTEM_BACKUP_VIEW: "system.backup.view",
  SYSTEM_BACKUP_CREATE: "system.backup.create",
  SYSTEM_BACKUP_RESTORE: "system.backup.restore",
};


// ======================================================
// COMPLETE PERMISSION LIST
// ======================================================

export const ALL_PERMISSIONS = [
  ...new Set(Object.values(PERMISSIONS)),
];


// ======================================================
// PERMISSION GROUPS
// USED BY STAFF ROLE AND PERMISSION MANAGEMENT
// ======================================================

export const PERMISSION_GROUPS = [
  {
    key: "dashboard",
    label: "Dashboard",
    permissions: [
      PERMISSIONS.DASHBOARD_VIEW,
    ],
  },

  {
    key: "applications",
    label: "Applications",
    permissions: [
      PERMISSIONS.APPLICATIONS_VIEW,
      PERMISSIONS.APPLICATIONS_VIEW_ASSIGNED,
      PERMISSIONS.APPLICATIONS_VIEW_ALL,
      PERMISSIONS.APPLICATIONS_CREATE,
      PERMISSIONS.APPLICATIONS_UPDATE,
      PERMISSIONS.APPLICATIONS_DELETE,
      PERMISSIONS.APPLICATIONS_ASSIGN,
      PERMISSIONS.APPLICATIONS_REASSIGN,
      PERMISSIONS.APPLICATIONS_STATUS_UPDATE,
      PERMISSIONS.APPLICATIONS_APPROVE,
      PERMISSIONS.APPLICATIONS_REJECT,
      PERMISSIONS.APPLICATIONS_NOTES_VIEW,
      PERMISSIONS.APPLICATIONS_NOTES_CREATE,
      PERMISSIONS.APPLICATIONS_NOTES_UPDATE,
      PERMISSIONS.APPLICATIONS_NOTES_DELETE,
    ],
  },

  {
    key: "assessments",
    label: "Assessments",
    permissions: [
      PERMISSIONS.ASSESSMENTS_VIEW,
      PERMISSIONS.ASSESSMENTS_VIEW_ASSIGNED,
      PERMISSIONS.ASSESSMENTS_VIEW_ALL,
      PERMISSIONS.ASSESSMENTS_CREATE,
      PERMISSIONS.ASSESSMENTS_UPDATE,
      PERMISSIONS.ASSESSMENTS_DELETE,
      PERMISSIONS.ASSESSMENTS_REVIEW,
      PERMISSIONS.ASSESSMENTS_APPROVE,
      PERMISSIONS.ASSESSMENTS_REJECT,
      PERMISSIONS.ASSESSMENTS_ASSIGN,
    ],
  },

  {
    key: "documents",
    label: "Documents",
    permissions: [
      PERMISSIONS.DOCUMENTS_VIEW,
      PERMISSIONS.DOCUMENTS_VIEW_ASSIGNED,
      PERMISSIONS.DOCUMENTS_VIEW_ALL,
      PERMISSIONS.DOCUMENTS_UPLOAD,
      PERMISSIONS.DOCUMENTS_DOWNLOAD,
      PERMISSIONS.DOCUMENTS_UPDATE,
      PERMISSIONS.DOCUMENTS_DELETE,
      PERMISSIONS.DOCUMENTS_REVIEW,
      PERMISSIONS.DOCUMENTS_APPROVE,
      PERMISSIONS.DOCUMENTS_REJECT,
    ],
  },

  {
    key: "clients",
    label: "Clients",
    permissions: [
      PERMISSIONS.CLIENTS_VIEW,
      PERMISSIONS.CLIENTS_VIEW_ASSIGNED,
      PERMISSIONS.CLIENTS_VIEW_ALL,
      PERMISSIONS.CLIENTS_CREATE,
      PERMISSIONS.CLIENTS_UPDATE,
      PERMISSIONS.CLIENTS_DELETE,
      PERMISSIONS.CLIENTS_ASSIGN,
      PERMISSIONS.CLIENTS_REASSIGN,
    ],
  },

  {
    key: "finance",
    label: "Finance",
    permissions: [
      PERMISSIONS.FINANCE_VIEW,
      PERMISSIONS.FINANCE_VIEW_REPORTS,
      PERMISSIONS.FINANCE_EXPORT,

      PERMISSIONS.PAYMENTS_VIEW,
      PERMISSIONS.PAYMENTS_CREATE,
      PERMISSIONS.PAYMENTS_UPDATE,
      PERMISSIONS.PAYMENTS_DELETE,
      PERMISSIONS.PAYMENTS_REFUND,
      PERMISSIONS.PAYMENTS_VERIFY,

      PERMISSIONS.INVOICES_VIEW,
      PERMISSIONS.INVOICES_CREATE,
      PERMISSIONS.INVOICES_UPDATE,
      PERMISSIONS.INVOICES_DELETE,
      PERMISSIONS.INVOICES_ISSUE,
      PERMISSIONS.INVOICES_CANCEL,

      PERMISSIONS.RECEIPTS_VIEW,
      PERMISSIONS.RECEIPTS_CREATE,
      PERMISSIONS.RECEIPTS_UPDATE,
      PERMISSIONS.RECEIPTS_DELETE,
    ],
  },

  {
    key: "opportunities",
    label: "Opportunities",
    permissions: [
      PERMISSIONS.OPPORTUNITIES_VIEW,
      PERMISSIONS.OPPORTUNITIES_CREATE,
      PERMISSIONS.OPPORTUNITIES_UPDATE,
      PERMISSIONS.OPPORTUNITIES_DELETE,
      PERMISSIONS.OPPORTUNITIES_ACTIVATE,
      PERMISSIONS.OPPORTUNITIES_DEACTIVATE,
      PERMISSIONS.OPPORTUNITIES_FEATURE,
      PERMISSIONS.OPPORTUNITIES_DESTINATIONS_VIEW,
      PERMISSIONS.OPPORTUNITIES_DESTINATIONS_MANAGE,
    ],
  },

  {
    key: "chat",
    label: "Chat",
    permissions: [
      PERMISSIONS.CHAT_VIEW,
      PERMISSIONS.CHAT_VIEW_ASSIGNED,
      PERMISSIONS.CHAT_VIEW_ALL,
      PERMISSIONS.CHAT_SEND,
      PERMISSIONS.CHAT_REPLY,
      PERMISSIONS.CHAT_DELETE,
      PERMISSIONS.CHAT_ATTACHMENTS_UPLOAD,
      PERMISSIONS.CHAT_ATTACHMENTS_DOWNLOAD,
    ],
  },

  {
    key: "staff",
    label: "Staff Management",
    permissions: [
      PERMISSIONS.STAFF_VIEW,
      PERMISSIONS.STAFF_CREATE,
      PERMISSIONS.STAFF_UPDATE,
      PERMISSIONS.STAFF_DELETE,
      PERMISSIONS.STAFF_DEACTIVATE,
      PERMISSIONS.STAFF_ASSIGN_ROLE,
      PERMISSIONS.STAFF_ASSIGN_PERMISSIONS,
    ],
  },

  {
    key: "roles",
    label: "Roles",
    permissions: [
      PERMISSIONS.ROLES_VIEW,
      PERMISSIONS.ROLES_CREATE,
      PERMISSIONS.ROLES_UPDATE,
      PERMISSIONS.ROLES_DELETE,
    ],
  },

  {
    key: "permissions",
    label: "Permissions",
    permissions: [
      PERMISSIONS.PERMISSIONS_VIEW,
      PERMISSIONS.PERMISSIONS_MANAGE,
    ],
  },

  {
    key: "departments",
    label: "Departments",
    permissions: [
      PERMISSIONS.DEPARTMENTS_VIEW,
      PERMISSIONS.DEPARTMENTS_CREATE,
      PERMISSIONS.DEPARTMENTS_UPDATE,
      PERMISSIONS.DEPARTMENTS_DELETE,
    ],
  },

  {
    key: "forms",
    label: "Website Forms",
    permissions: [
      PERMISSIONS.FORMS_VIEW,
      PERMISSIONS.FORMS_CREATE,
      PERMISSIONS.FORMS_UPDATE,
      PERMISSIONS.FORMS_DELETE,
      PERMISSIONS.FORMS_SUBMISSIONS_VIEW,
      PERMISSIONS.FORMS_SUBMISSIONS_REVIEW,
      PERMISSIONS.FORMS_SUBMISSIONS_UPDATE,
      PERMISSIONS.FORMS_SUBMISSIONS_DELETE,
      PERMISSIONS.FORMS_DOCUMENTS_VIEW,
      PERMISSIONS.FORMS_DOCUMENTS_DOWNLOAD,
    ],
  },

  {
    key: "service-enquiries",
    label: "Service Enquiries",
    permissions: [
      PERMISSIONS.SERVICE_ENQUIRIES_VIEW,
      PERMISSIONS.SERVICE_ENQUIRIES_VIEW_ASSIGNED,
      PERMISSIONS.SERVICE_ENQUIRIES_VIEW_ALL,
      PERMISSIONS.SERVICE_ENQUIRIES_CREATE,
      PERMISSIONS.SERVICE_ENQUIRIES_UPDATE,
      PERMISSIONS.SERVICE_ENQUIRIES_DELETE,
      PERMISSIONS.SERVICE_ENQUIRIES_ASSIGN,
      PERMISSIONS.SERVICE_ENQUIRIES_STATUS_UPDATE,
      PERMISSIONS.SERVICE_ENQUIRIES_REPLY,
    ],
  },

  {
    key: "blog",
    label: "Blog",
    permissions: [
      PERMISSIONS.BLOG_VIEW,
      PERMISSIONS.BLOG_CREATE,
      PERMISSIONS.BLOG_UPDATE,
      PERMISSIONS.BLOG_DELETE,
      PERMISSIONS.BLOG_PUBLISH,
      PERMISSIONS.BLOG_UNPUBLISH,
    ],
  },

  {
    key: "notifications",
    label: "Notifications",
    permissions: [
      PERMISSIONS.NOTIFICATIONS_VIEW,
      PERMISSIONS.NOTIFICATIONS_CREATE,
      PERMISSIONS.NOTIFICATIONS_UPDATE,
      PERMISSIONS.NOTIFICATIONS_DELETE,
      PERMISSIONS.NOTIFICATIONS_MANAGE,
      PERMISSIONS.NOTIFICATIONS_SEND,
    ],
  },

  {
    key: "settings",
    label: "Settings",
    permissions: [
      PERMISSIONS.SETTINGS_VIEW,
      PERMISSIONS.SETTINGS_UPDATE,
      PERMISSIONS.SETTINGS_GENERAL_VIEW,
      PERMISSIONS.SETTINGS_GENERAL_UPDATE,
      PERMISSIONS.SETTINGS_PAYMENT_VIEW,
      PERMISSIONS.SETTINGS_PAYMENT_UPDATE,
      PERMISSIONS.SETTINGS_EMAIL_VIEW,
      PERMISSIONS.SETTINGS_EMAIL_UPDATE,
      PERMISSIONS.SETTINGS_SECURITY_VIEW,
      PERMISSIONS.SETTINGS_SECURITY_UPDATE,
    ],
  },

  {
    key: "analytics",
    label: "Analytics",
    permissions: [
      PERMISSIONS.ANALYTICS_VIEW,
      PERMISSIONS.ANALYTICS_EXPORT,
    ],
  },

  {
    key: "activity",
    label: "Activity & Audit",
    permissions: [
      PERMISSIONS.ACTIVITY_VIEW,
      PERMISSIONS.ACTIVITY_VIEW_ALL,
      PERMISSIONS.AUDIT_VIEW,
      PERMISSIONS.AUDIT_EXPORT,
    ],
  },

  {
    key: "system",
    label: "System",
    permissions: [
      PERMISSIONS.SYSTEM_BACKUP_VIEW,
      PERMISSIONS.SYSTEM_BACKUP_CREATE,
      PERMISSIONS.SYSTEM_BACKUP_RESTORE,
    ],
  },
];