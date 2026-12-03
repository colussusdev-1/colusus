import React, { useEffect, useMemo, useState } from "react";
import {
    HiOutlineArrowLeft,
    HiOutlineCheckCircle,
    HiOutlineLockClosed,
    HiOutlineUserAdd,
    HiOutlineXCircle,
    HiOutlinePlus,
    HiOutlineX,
    HiOutlineBriefcase,
} from "react-icons/hi";
import { useNavigate } from "react-router-dom";

import staffManagementService from "./staffManagement.service";

import {
    PERMISSION_GROUPS,
    extractData,
    extractList,
} from "./components/details/staffManagement.constants";

import "./AdminCreateStaff.css";

const createEmptyForm = () => ({
    name: "",
    email: "",
    password: "",
    staffRole: "",
    department: "",
    position: "",
});

const createEmptyCreatorForm = () => ({
    name: "",
    key: "",
    description: "",
});

const slugToKey = (value) =>
    value
        .trim()
        .replace(/[^a-zA-Z0-9]+/g, "_")
        .replace(/^_+|_+$/g, "")
        .toUpperCase();

const getCreatedEntity = (response, type) => {
    const body = response?.data ?? response;
    const data = body?.data ?? body;

    return (
        data?.[type] ||
        data?.item ||
        data
    );
};

const getEntityId = (entity) =>
    entity?._id || entity?.id || "";

const AdminCreateStaff = () => {
    const navigate = useNavigate();

    const [roles, setRoles] = useState([]);
    const [departments, setDepartments] = useState([]);

    const [loadingOptions, setLoadingOptions] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const [activeCreator, setActiveCreator] = useState("");
    const [creatorSaving, setCreatorSaving] = useState(false);
    const [creatorError, setCreatorError] = useState("");

    const [creatorForm, setCreatorForm] = useState(
        createEmptyCreatorForm(),
    );

    const [rolePermissions, setRolePermissions] = useState([]);

    const [form, setForm] = useState(createEmptyForm());

    const [permissionGrants, setPermissionGrants] = useState([]);
    const [permissionDenials, setPermissionDenials] = useState([]);

    /*
    |--------------------------------------------------------------------------
    | LOAD ROLES AND DEPARTMENTS
    |--------------------------------------------------------------------------
    */

    const loadOptions = async () => {
        try {
            setLoadingOptions(true);
            setError("");

            const [rolesResponse, departmentsResponse] =
                await Promise.all([
                    staffManagementService.getRoles(),
                    staffManagementService.getDepartments(),
                ]);

            setRoles(extractList(rolesResponse, ["roles"]));
            setDepartments(
                extractList(departmentsResponse, ["departments"]),
            );
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Unable to load staff configuration.",
            );
        } finally {
            setLoadingOptions(false);
        }
    };

    useEffect(() => {
        loadOptions();
    }, []);

    /*
    |--------------------------------------------------------------------------
    | SELECTED ROLE
    |--------------------------------------------------------------------------
    */

    const selectedRole = useMemo(
        () =>
            roles.find(
                (role) =>
                    String(getEntityId(role)) ===
                    String(form.staffRole),
            ) || null,
        [roles, form.staffRole],
    );

    const selectedRolePermissions =
        selectedRole?.permissions || [];

    /*
    |--------------------------------------------------------------------------
    | FORM HANDLING
    |--------------------------------------------------------------------------
    */

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((current) => ({
            ...current,
            [name]: value,
        }));
    };

    /*
    |--------------------------------------------------------------------------
    | DASHBOARD ACCESS
    |--------------------------------------------------------------------------
    */

    const hasTabAccess = (permission) => {
        if (permissionDenials.includes(permission)) {
            return false;
        }

        return (
            selectedRolePermissions.includes(permission) ||
            permissionGrants.includes(permission)
        );
    };

    const toggleTabAccess = (permission) => {
        const currentlyEnabled = hasTabAccess(permission);

        if (currentlyEnabled) {
            setPermissionGrants((current) =>
                current.filter((item) => item !== permission),
            );

            if (selectedRolePermissions.includes(permission)) {
                setPermissionDenials((current) =>
                    current.includes(permission)
                        ? current
                        : [...current, permission],
                );
            } else {
                setPermissionDenials((current) =>
                    current.filter((item) => item !== permission),
                );
            }

            return;
        }

        setPermissionDenials((current) =>
            current.filter((item) => item !== permission),
        );

        if (!selectedRolePermissions.includes(permission)) {
            setPermissionGrants((current) =>
                current.includes(permission)
                    ? current
                    : [...current, permission],
            );
        }
    };

    /*
    |--------------------------------------------------------------------------
    | OPEN CREATION MODAL
    |--------------------------------------------------------------------------
    */

    const openCreator = (type) => {
        setActiveCreator(type);
        setCreatorError("");
        setCreatorForm(createEmptyCreatorForm());
        setRolePermissions([]);
    };

    const closeCreator = () => {
        if (creatorSaving) return;

        setActiveCreator("");
        setCreatorError("");
        setCreatorForm(createEmptyCreatorForm());
        setRolePermissions([]);
    };

    /*
    |--------------------------------------------------------------------------
    | CREATOR FORM HANDLING
    |--------------------------------------------------------------------------
    */

    const handleCreatorChange = (event) => {
        const { name, value } = event.target;

        setCreatorForm((current) => ({
            ...current,
            [name]: value,
            ...(name === "name" && !current.key
                ? { key: slugToKey(value) }
                : {}),
        }));
    };

    const toggleRolePermission = (permission) => {
        setRolePermissions((current) =>
            current.includes(permission)
                ? current.filter((item) => item !== permission)
                : [...current, permission],
        );
    };

    /*
    |--------------------------------------------------------------------------
    | CREATE ROLE OR DEPARTMENT
    |--------------------------------------------------------------------------
    */

    const handleCreateOrganisationItem = async (event) => {
        event.preventDefault();

        setCreatorError("");

        const name = creatorForm.name.trim();
        const key = slugToKey(creatorForm.key);

        if (!name) {
            setCreatorError("Name is required.");
            return;
        }

        if (!key) {
            setCreatorError("A valid key is required.");
            return;
        }

        try {
            setCreatorSaving(true);

            let response;
            let createdEntity;

            if (activeCreator === "role") {
                response = await staffManagementService.createRole({
                    name,
                    key,
                    description: creatorForm.description.trim(),
                    permissions: rolePermissions,
                });

                createdEntity = getCreatedEntity(response, "role");

                let createdRoleId = getEntityId(createdEntity);

                const refreshedRolesResponse =
                    await staffManagementService.getRoles();

                const refreshedRoles = extractList(
                    refreshedRolesResponse,
                    ["roles"],
                );

                setRoles(refreshedRoles);

                if (!createdRoleId) {
                    const matchingRole = refreshedRoles.find(
                        (role) =>
                            role.key === key ||
                            role.name?.toLowerCase() === name.toLowerCase(),
                    );

                    createdRoleId = getEntityId(matchingRole);
                }

                if (createdRoleId) {
                    setForm((current) => ({
                        ...current,
                        staffRole: createdRoleId,
                    }));
                }

            } else if (activeCreator === "department") {
                response = await staffManagementService.createDepartment({
                    name,
                    key,
                    description: creatorForm.description.trim(),
                });

                createdEntity = getCreatedEntity(
                    response,
                    "department",
                );

                let createdDepartmentId = getEntityId(createdEntity);

                const refreshedDepartmentsResponse =
                    await staffManagementService.getDepartments();

                const refreshedDepartments = extractList(
                    refreshedDepartmentsResponse,
                    ["departments"],
                );

                setDepartments(refreshedDepartments);

                if (!createdDepartmentId) {
                    const matchingDepartment =
                        refreshedDepartments.find(
                            (department) =>
                                department.key === key ||
                                department.name?.toLowerCase() ===
                                name.toLowerCase(),
                        );

                    createdDepartmentId =
                        getEntityId(matchingDepartment);
                }

                if (createdDepartmentId) {
                    setForm((current) => ({
                        ...current,
                        department: createdDepartmentId,
                    }));
                }
            }

            closeCreator();

        } catch (err) {
            setCreatorError(
                err?.response?.data?.message ||
                err?.message ||
                `Unable to create ${activeCreator}.`,
            );
        } finally {
            setCreatorSaving(false);
        }
    };

    /*
    |--------------------------------------------------------------------------
    | CREATE STAFF MEMBER
    |--------------------------------------------------------------------------
    */

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        if (!form.name.trim()) {
            setError("Staff name is required.");
            return;
        }

        if (!form.email.trim()) {
            setError("Email address is required.");
            return;
        }

        if (!form.password) {
            setError("Password is required.");
            return;
        }

        if (form.password.length < 8) {
            setError("Password must be at least 8 characters.");
            return;
        }

        if (!form.staffRole) {
            setError("Select a staff role.");
            return;
        }

        try {
            setSaving(true);

            const response = await staffManagementService.createStaff({
                name: form.name.trim(),
                email: form.email.trim(),
                password: form.password,
                staffRole: form.staffRole,
                department: form.department || null,
                position: form.position.trim(),
                permissionGrants,
                permissionDenials,
            });

            const data = extractData(response);

            const createdStaff =
                data?.staff || data?.user || data;

            const createdId =
                createdStaff?._id || createdStaff?.id;

            if (createdId) {
                navigate(`/admin/staff-management/${createdId}`);
                return;
            }

            navigate("/admin/staff-management");

        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err?.message ||
                "Unable to create staff member.",
            );
        } finally {
            setSaving(false);
        }
    };

    /*
    |--------------------------------------------------------------------------
    | RENDER
    |--------------------------------------------------------------------------
    */

    return (
        <div className="admin-create-staff">

            {/* HEADER */}

            <header className="admin-create-staff-header">
                <button
                    type="button"
                    className="admin-create-staff-back"
                    onClick={() =>
                        navigate("/admin/staff-management")
                    }
                >
                    <HiOutlineArrowLeft />
                    Staff Management
                </button>

                <div>
                    <span className="admin-create-staff-eyebrow">
                        STAFF MANAGEMENT
                    </span>

                    <h1>Add Staff Member</h1>

                    <p>
                        Create an account, assign an organisational role
                        and configure dashboard access.
                    </p>
                </div>
            </header>

            {error && (
                <div className="admin-create-staff-error">
                    <HiOutlineXCircle />
                    <span>{error}</span>
                </div>
            )}

            <form
                className="admin-create-staff-form"
                onSubmit={handleSubmit}
            >

                {/* ACCOUNT INFORMATION */}

                <section className="admin-create-staff-section">

                    <div className="admin-create-staff-section-heading">
                        <div className="admin-create-staff-section-icon">
                            <HiOutlineUserAdd />
                        </div>

                        <div>
                            <h2>Account information</h2>
                            <p>
                                Basic information used to identify and
                                authenticate this staff member.
                            </p>
                        </div>
                    </div>

                    <div className="admin-create-staff-fields">

                        <label>
                            <span>Full name</span>

                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="e.g. John Doe"
                                autoComplete="name"
                            />
                        </label>

                        <label>
                            <span>Email address</span>

                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="staff@colossusmigration.com"
                                autoComplete="email"
                            />
                        </label>

                        <label>
                            <span>Initial password</span>

                            <input
                                type="password"
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                placeholder="Minimum 8 characters"
                                autoComplete="new-password"
                            />
                        </label>

                    </div>
                </section>

                {/* ORGANISATION */}

                <section className="admin-create-staff-section">

                    <div className="admin-create-staff-section-heading">
                        <div className="admin-create-staff-section-icon">
                            <HiOutlineBriefcase />
                        </div>

                        <div>
                            <h2>Organisation</h2>
                            <p>
                                Define where this staff member works
                                and the responsibilities assigned to them.
                            </p>
                        </div>
                    </div>

                    <div className="admin-create-staff-fields">

                        {/* ROLE */}

                        <div className="admin-create-staff-field">
                            <label htmlFor="staffRole">
                                <span>Staff role</span>
                            </label>

                            <div className="admin-create-staff-select-row">
                                <select
                                    id="staffRole"
                                    name="staffRole"
                                    value={form.staffRole}
                                    onChange={handleChange}
                                    disabled={loadingOptions}
                                >
                                    <option value="">
                                        Select role
                                    </option>

                                    {roles.map((role) => (
                                        <option
                                            key={getEntityId(role)}
                                            value={getEntityId(role)}
                                        >
                                            {role.name}
                                        </option>
                                    ))}
                                </select>

                                <button
                                    type="button"
                                    className="admin-create-staff-add-button"
                                    onClick={() => openCreator("role")}
                                >
                                    <HiOutlinePlus />
                                    <span>Create role</span>
                                </button>
                            </div>
                        </div>

                        {/* DEPARTMENT */}

                        <div className="admin-create-staff-field">
                            <label htmlFor="department">
                                <span>Department</span>
                            </label>

                            <div className="admin-create-staff-select-row">
                                <select
                                    id="department"
                                    name="department"
                                    value={form.department}
                                    onChange={handleChange}
                                    disabled={loadingOptions}
                                >
                                    <option value="">
                                        No department
                                    </option>

                                    {departments.map((department) => (
                                        <option
                                            key={getEntityId(department)}
                                            value={getEntityId(department)}
                                        >
                                            {department.name}
                                        </option>
                                    ))}
                                </select>

                                <button
                                    type="button"
                                    className="admin-create-staff-add-button"
                                    onClick={() =>
                                        openCreator("department")
                                    }
                                >
                                    <HiOutlinePlus />
                                    <span>Create department</span>
                                </button>
                            </div>
                        </div>

                        {/* POSITION */}

                        <label>
                            <span>Position</span>

                            <input
                                type="text"
                                name="position"
                                value={form.position}
                                onChange={handleChange}
                                placeholder="e.g. Migration Case Officer"
                            />
                        </label>

                    </div>

                    <div className="admin-create-staff-organisation-note">
                        <HiOutlineCheckCircle />

                        <span>
                            A department identifies where someone works.
                            A staff role determines their default access
                            and responsibilities.
                        </span>
                    </div>

                </section>

                {/* DASHBOARD ACCESS */}

                <section className="admin-create-staff-section">

                    <div className="admin-create-staff-section-heading">
                        <div className="admin-create-staff-section-icon">
                            <HiOutlineLockClosed />
                        </div>

                        <div>
                            <h2>Dashboard access</h2>

                            <p>
                                Choose which sections this staff member
                                can open. All sections remain visible
                                in their dashboard.
                            </p>
                        </div>
                    </div>

                    <div className="admin-create-staff-access-header">
                        <span>Dashboard section</span>
                        <span>Access</span>
                    </div>

                    <div className="admin-create-staff-permissions">

                        {PERMISSION_GROUPS.map((group) => {
                            const permission = group.permissions[0];
                            const enabled = hasTabAccess(permission);

                            return (
                                <div
                                    key={group.key}
                                    className="admin-create-staff-permission-row"
                                >
                                    <div>
                                        <strong>{group.label}</strong>

                                        <span>
                                            {enabled
                                                ? "Access enabled"
                                                : "Access restricted"}
                                        </span>
                                    </div>

                                    <button
                                        type="button"
                                        role="switch"
                                        aria-checked={enabled}
                                        aria-label={`Allow ${group.label} access`}
                                        className={
                                            enabled
                                                ? "admin-access-toggle active"
                                                : "admin-access-toggle"
                                        }
                                        onClick={() =>
                                            toggleTabAccess(permission)
                                        }
                                    >
                                        <span />
                                    </button>
                                </div>
                            );
                        })}

                    </div>

                    <div className="admin-create-staff-access-note">
                        <HiOutlineLockClosed />

                        <p>
                            Dashboard access only controls which sections
                            the staff member can open. Actions within each
                            section remain subject to their individual
                            permissions and assigned-record restrictions.
                        </p>
                    </div>

                </section>

                {/* ACTIONS */}

                <div className="admin-create-staff-actions">

                    <button
                        type="button"
                        className="admin-create-staff-cancel"
                        onClick={() =>
                            navigate("/admin/staff-management")
                        }
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="admin-create-staff-submit"
                        disabled={saving || loadingOptions}
                    >
                        <HiOutlineUserAdd />

                        {saving
                            ? "Creating staff member..."
                            : "Create Staff Member"}
                    </button>

                </div>

            </form>

            {/* CREATE ROLE / DEPARTMENT MODAL */}

            {activeCreator && (
                <div
                    className="admin-create-staff-modal-overlay"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            closeCreator();
                        }
                    }}
                >
                    <div
                        className="admin-create-staff-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="staff-creator-title"
                    >

                        <div className="admin-create-staff-modal-header">

                            <div>
                                <span>
                                    ORGANISATION SETUP
                                </span>

                                <h2 id="staff-creator-title">
                                    {activeCreator === "role"
                                        ? "Create staff role"
                                        : "Create department"}
                                </h2>

                                <p>
                                    {activeCreator === "role"
                                        ? "Create a reusable role and define its default dashboard access."
                                        : "Create a department for organising your staff members."}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={closeCreator}
                                disabled={creatorSaving}
                                aria-label="Close"
                            >
                                <HiOutlineX />
                            </button>

                        </div>

                        {creatorError && (
                            <div className="admin-create-staff-error">
                                <HiOutlineXCircle />
                                {creatorError}
                            </div>
                        )}

                        <form
                            className="admin-create-staff-modal-form"
                            onSubmit={handleCreateOrganisationItem}
                        >

                            <label>
                                <span>
                                    {activeCreator === "role"
                                        ? "Role name"
                                        : "Department name"}
                                </span>

                                <input
                                    type="text"
                                    name="name"
                                    value={creatorForm.name}
                                    onChange={handleCreatorChange}
                                    placeholder={
                                        activeCreator === "role"
                                            ? "e.g. Case Officer"
                                            : "e.g. Migration Operations"
                                    }
                                    autoFocus
                                />
                            </label>

                            <label>
                                <span>Unique key</span>

                                <input
                                    type="text"
                                    name="key"
                                    value={creatorForm.key}
                                    onChange={handleCreatorChange}
                                    placeholder={
                                        activeCreator === "role"
                                            ? "CASE_OFFICER"
                                            : "MIGRATION_OPERATIONS"
                                    }
                                />

                                <small>
                                    Used internally to identify this
                                    {activeCreator === "role"
                                        ? " role."
                                        : " department."}
                                </small>
                            </label>

                            <label>
                                <span>Description</span>

                                <textarea
                                    name="description"
                                    value={creatorForm.description}
                                    onChange={handleCreatorChange}
                                    placeholder={
                                        activeCreator === "role"
                                            ? "Describe this role's responsibilities..."
                                            : "Describe this department..."
                                    }
                                    rows={3}
                                />
                            </label>

                            {activeCreator === "role" && (
                                <div className="admin-create-staff-role-permissions">

                                    <div className="admin-create-staff-role-permissions-heading">
                                        <div>
                                            <h3>Default dashboard access</h3>
                                            <p>
                                                Choose the sections members
                                                of this role can open.
                                            </p>
                                        </div>

                                        <span>
                                            {rolePermissions.length} selected
                                        </span>
                                    </div>

                                    <div className="admin-create-staff-role-permissions-list">

                                        {PERMISSION_GROUPS.map((group) => {
                                            const permission =
                                                group.permissions[0];

                                            const enabled =
                                                rolePermissions.includes(
                                                    permission,
                                                );

                                            return (
                                                <button
                                                    key={group.key}
                                                    type="button"
                                                    className={
                                                        enabled
                                                            ? "admin-create-staff-role-permission selected"
                                                            : "admin-create-staff-role-permission"
                                                    }
                                                    onClick={() =>
                                                        toggleRolePermission(
                                                            permission,
                                                        )
                                                    }
                                                >
                                                    <span>{group.label}</span>

                                                    <span className="admin-create-staff-role-checkbox">
                                                        {enabled && (
                                                            <HiOutlineCheckCircle />
                                                        )}
                                                    </span>
                                                </button>
                                            );
                                        })}

                                    </div>
                                </div>
                            )}

                            <div className="admin-create-staff-modal-actions">

                                <button
                                    type="button"
                                    className="admin-create-staff-cancel"
                                    onClick={closeCreator}
                                    disabled={creatorSaving}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="admin-create-staff-submit"
                                    disabled={creatorSaving}
                                >
                                    <HiOutlinePlus />

                                    {creatorSaving
                                        ? "Saving..."
                                        : activeCreator === "role"
                                            ? "Create role"
                                            : "Create department"}
                                </button>

                            </div>

                        </form>

                    </div>
                </div>
            )}

        </div>
    );
};

export default AdminCreateStaff;