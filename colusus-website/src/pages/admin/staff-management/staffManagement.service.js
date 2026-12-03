import api from "../../../services/api";

/*
|--------------------------------------------------------------------------
| STAFF MANAGEMENT
|--------------------------------------------------------------------------
*/

const getStaffList = async (params = {}) => {
    const { data } = await api.get("/admin/staff/manage", { params });
    return data;
};

const getStaffById = async (staffId) => {
    if (!staffId) throw new Error("Staff ID is required.");

    const { data } = await api.get(`/admin/staff/manage/${staffId}`);
    return data;
};

const getStaffAccess = async (staffId) => {
    if (!staffId) throw new Error("Staff ID is required.");

    const { data } = await api.get(`/admin/staff/manage/${staffId}/access`);
    return data;
};

const createStaff = async (staffData) => {
    if (!staffData) throw new Error("Staff data is required.");

    const { data } = await api.post("/admin/staff/manage", staffData);
    return data;
};

const updateStaff = async (staffId, staffData) => {
    if (!staffId) throw new Error("Staff ID is required.");
    if (!staffData) throw new Error("Staff data is required.");

    const { data } = await api.patch(
        `/admin/staff/manage/${staffId}`,
        staffData,
    );

    return data;
};

const updateStaffAccess = async (staffId, accessData) => {
    if (!staffId) throw new Error("Staff ID is required.");
    if (!accessData) throw new Error("Access data is required.");

    const { data } = await api.patch(
        `/admin/staff/manage/${staffId}/access`,
        accessData,
    );

    return data;
};

const updateStaffStatus = async (staffId, isActive) => {
    if (!staffId) throw new Error("Staff ID is required.");

    const { data } = await api.patch(
        `/admin/staff/manage/${staffId}/status`,
        { isActive },
    );

    return data;
};

/*
|--------------------------------------------------------------------------
| STAFF ROLES
|--------------------------------------------------------------------------
*/

const getRoles = async () => {
    const { data } = await api.get("/admin/staff/roles");
    return data;
};

const createRole = async (roleData) => {
    if (!roleData) throw new Error("Role information is required.");

    const { data } = await api.post("/admin/staff/roles", roleData);
    return data;
};

/*
|--------------------------------------------------------------------------
| DEPARTMENTS
|--------------------------------------------------------------------------
*/

const getDepartments = async () => {
    const { data } = await api.get("/admin/staff/departments");
    return data;
};

const createDepartment = async (departmentData) => {
    if (!departmentData) {
        throw new Error("Department information is required.");
    }

    const { data } = await api.post(
        "/admin/staff/departments",
        departmentData,
    );

    return data;
};

/*
|--------------------------------------------------------------------------
| EXPORT
|--------------------------------------------------------------------------
*/

export default {
    getStaffList,
    getStaffById,
    getStaffAccess,
    createStaff,
    updateStaff,
    updateStaffAccess,
    updateStaffStatus,
    getRoles,
    createRole,
    getDepartments,
    createDepartment,
};