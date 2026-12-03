import React, {
    useCallback,
    useEffect,
    useMemo,
    useState,
} from "react";

import {
    HiOutlineRefresh,
    HiOutlineXCircle,
} from "react-icons/hi";

import {
    useNavigate,
    useParams,
} from "react-router-dom";

import staffManagementService
    from "./staffManagement.service";

import StaffDetailsHeader
    from "./components/StaffHeader";

import StaffDetailsFeedback
    from "./components/details/StaffDetailsFeedback";

import StaffProfileCard
    from "./components/details/StaffProfileCard";

import StaffProfileForm
    from "./components/details/StaffProfileForm";

import StaffInformation
    from "./components/details/StaffInformation";

import StaffAccessSection
    from "./components/details/StaffAccessSection";

import {
    PERMISSION_GROUPS,
    extractAccess,
    extractList,
    extractStaff,
    getEntityId,
} from "./components/details/staffManagement.constants";

import "./AdminStaffDetails.css";


/*
|--------------------------------------------------------------------------
| DEFAULT STATE
|--------------------------------------------------------------------------
*/

const createEmptyAccess = () => ({
    staffRole: null,
    permissions: [],
    permissionGrants: [],
    permissionDenials: [],
    unrestricted: false,
});


const createEmptyProfileForm = () => ({
    name: "",
    email: "",
    staffRole: "",
    department: "",
    position: "",
});


/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

const AdminStaffDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();


    /*
    |--------------------------------------------------------------------------
    | DATA
    |--------------------------------------------------------------------------
    */

    const [staff, setStaff] = useState(null);

    const [access, setAccess] = useState(
        createEmptyAccess(),
    );

    const [roles, setRoles] = useState([]);

    const [departments, setDepartments] = useState([]);


    /*
    |--------------------------------------------------------------------------
    | UI STATE
    |--------------------------------------------------------------------------
    */

    const [loading, setLoading] = useState(true);

    const [refreshing, setRefreshing] = useState(false);

    const [loadingOptions, setLoadingOptions] = useState(true);

    const [savingProfile, setSavingProfile] = useState(false);

    const [savingAccess, setSavingAccess] = useState(false);

    const [statusUpdating, setStatusUpdating] = useState(false);

    const [editingProfile, setEditingProfile] = useState(false);

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");


    /*
    |--------------------------------------------------------------------------
    | FORMS
    |--------------------------------------------------------------------------
    */

    const [profileForm, setProfileForm] = useState(
        createEmptyProfileForm(),
    );


    /*
    |--------------------------------------------------------------------------
    | PERMISSION UI
    |--------------------------------------------------------------------------
    */

    const [openGroups, setOpenGroups] = useState({
        dashboard: true,
        applications: true,
        documents: true,
        forms: true,
    });


    /*
    |--------------------------------------------------------------------------
    | FEEDBACK HELPERS
    |--------------------------------------------------------------------------
    */

    const resetFeedback = useCallback(() => {
        setError("");
        setSuccess("");
    }, []);


    const showError = useCallback((message) => {
        setError(message);
        setSuccess("");
    }, []);


    /*
    |--------------------------------------------------------------------------
    | PROFILE HELPERS
    |--------------------------------------------------------------------------
    */

    const buildProfileForm = useCallback((staffData) => {
        return {
            name: staffData?.name || "",

            email: staffData?.email || "",

            staffRole: getEntityId(
                staffData?.staffRole,
            ),

            department: getEntityId(
                staffData?.department,
            ),

            position: staffData?.position || "",
        };
    }, []);


    /*
    |--------------------------------------------------------------------------
    | ACCESS HELPERS
    |--------------------------------------------------------------------------
    */

    const buildAccessState = useCallback(
        (accessData, staffData) => {
            return {
                staffRole:
                    accessData?.staffRole ||
                    staffData?.staffRole ||
                    null,

                permissions:
                    Array.isArray(accessData?.permissions)
                        ? accessData.permissions
                        : [],

                permissionGrants:
                    Array.isArray(accessData?.permissionGrants)
                        ? accessData.permissionGrants
                        : Array.isArray(
                            staffData?.permissionGrants,
                        )
                            ? staffData.permissionGrants
                            : [],

                permissionDenials:
                    Array.isArray(accessData?.permissionDenials)
                        ? accessData.permissionDenials
                        : Array.isArray(
                            staffData?.permissionDenials,
                        )
                            ? staffData.permissionDenials
                            : [],

                unrestricted: Boolean(
                    accessData?.unrestricted,
                ),
            };
        },
        [],
    );


    /*
    |--------------------------------------------------------------------------
    | LOAD STAFF DETAILS AND ACCESS
    |--------------------------------------------------------------------------
    */

    const loadStaff = useCallback(
        async ({ silent = false } = {}) => {
            if (!id) {
                showError("Staff ID is missing.");
                setLoading(false);
                return;
            }

            try {
                if (silent) {
                    setRefreshing(true);
                } else {
                    setLoading(true);
                }

                resetFeedback();

                const [
                    staffResponse,
                    accessResponse,
                ] = await Promise.all([
                    staffManagementService.getStaffById(id),

                    staffManagementService.getStaffAccess(id),
                ]);

                const staffData = extractStaff(
                    staffResponse,
                );

                const accessData = extractAccess(
                    accessResponse,
                );

                if (!staffData) {
                    setStaff(null);
                    setAccess(createEmptyAccess());
                    return;
                }

                setStaff(staffData);

                setAccess(
                    buildAccessState(
                        accessData,
                        staffData,
                    ),
                );

                setProfileForm(
                    buildProfileForm(staffData),
                );
            } catch (err) {
                console.error(
                    "Failed to load staff member:",
                    err,
                );

                showError(
                    err?.response?.data?.message ||
                    err?.message ||
                    "Unable to load staff member.",
                );
            } finally {
                setLoading(false);
                setRefreshing(false);
            }
        },
        [
            id,
            buildAccessState,
            buildProfileForm,
            resetFeedback,
            showError,
        ],
    );


    /*
    |--------------------------------------------------------------------------
    | LOAD ROLES AND DEPARTMENTS
    |--------------------------------------------------------------------------
    */

    const loadOptions = useCallback(async () => {
        try {
            setLoadingOptions(true);

            const [
                rolesResponse,
                departmentsResponse,
            ] = await Promise.all([
                staffManagementService.getRoles(),

                staffManagementService.getDepartments(),
            ]);

            setRoles(
                extractList(
                    rolesResponse,
                    ["roles"],
                ),
            );

            setDepartments(
                extractList(
                    departmentsResponse,
                    ["departments"],
                ),
            );
        } catch (err) {
            console.error(
                "Failed to load staff configuration:",
                err,
            );

            showError(
                err?.response?.data?.message ||
                err?.message ||
                "Unable to load staff roles and departments.",
            );
        } finally {
            setLoadingOptions(false);
        }
    }, [showError]);


    /*
    |--------------------------------------------------------------------------
    | INITIAL LOAD
    |--------------------------------------------------------------------------
    */

    useEffect(() => {
        loadStaff();
        loadOptions();
    }, [
        loadStaff,
        loadOptions,
    ]);


    /*
    |--------------------------------------------------------------------------
    | PERMISSION SETS
    |--------------------------------------------------------------------------
    */

    const effectivePermissions = useMemo(() => {
        return new Set(
            Array.isArray(access.permissions)
                ? access.permissions
                : [],
        );
    }, [
        access.permissions,
    ]);


    const directGrants = useMemo(() => {
        return new Set(
            Array.isArray(access.permissionGrants)
                ? access.permissionGrants
                : [],
        );
    }, [
        access.permissionGrants,
    ]);


    const directDenials = useMemo(() => {
        return new Set(
            Array.isArray(access.permissionDenials)
                ? access.permissionDenials
                : [],
        );
    }, [
        access.permissionDenials,
    ]);


    const rolePermissions = useMemo(() => {
        const permissions =
            access.staffRole?.permissions ||
            staff?.staffRole?.permissions ||
            [];

        return new Set(
            Array.isArray(permissions)
                ? permissions
                : [],
        );
    }, [
        access.staffRole,
        staff,
    ]);


    /*
    |--------------------------------------------------------------------------
    | PROFILE FORM CHANGES
    |--------------------------------------------------------------------------
    */

    const handleProfileChange = useCallback((event) => {
        const {
            name,
            value,
        } = event.target;

        setProfileForm((current) => ({
            ...current,
            [name]: value,
        }));

        setError("");
        setSuccess("");
    }, []);


    /*
    |--------------------------------------------------------------------------
    | SAVE PROFILE
    |--------------------------------------------------------------------------
    */

    const handleSaveProfile = useCallback(async () => {
        const name = profileForm.name.trim();

        const email = profileForm.email.trim();

        const position = profileForm.position.trim();

        if (!name) {
            showError("Staff name is required.");
            return;
        }

        if (!email) {
            showError("Email address is required.");
            return;
        }

        if (!profileForm.staffRole) {
            showError("Please select a staff role.");
            return;
        }

        try {
            setSavingProfile(true);
            resetFeedback();

            await staffManagementService.updateStaff(
                id,
                {
                    name,
                    email,

                    staffRole:
                        profileForm.staffRole,

                    department:
                        profileForm.department || null,

                    position,
                },
            );

            setEditingProfile(false);

            setSuccess(
                "Staff profile updated successfully.",
            );

            await loadStaff({
                silent: true,
            });
        } catch (err) {
            console.error(
                "Failed to update staff profile:",
                err,
            );

            showError(
                err?.response?.data?.message ||
                err?.message ||
                "Unable to update staff profile.",
            );
        } finally {
            setSavingProfile(false);
        }
    }, [
        id,
        profileForm,
        loadStaff,
        resetFeedback,
        showError,
    ]);


    /*
    |--------------------------------------------------------------------------
    | CANCEL PROFILE EDIT
    |--------------------------------------------------------------------------
    */

    const handleCancelProfileEdit = useCallback(() => {
        if (staff) {
            setProfileForm(
                buildProfileForm(staff),
            );
        }

        setEditingProfile(false);
        resetFeedback();
    }, [
        staff,
        buildProfileForm,
        resetFeedback,
    ]);


    /*
    |--------------------------------------------------------------------------
    | PERMISSION GROUP TOGGLE
    |--------------------------------------------------------------------------
    */

    const toggleGroup = useCallback((key) => {
        setOpenGroups((current) => ({
            ...current,
            [key]: !current[key],
        }));
    }, []);


    /*
    |--------------------------------------------------------------------------
    | TOGGLE DIRECT GRANT
    |--------------------------------------------------------------------------
    |
    | A direct grant gives the staff member access to a permission
    | independently of the permissions assigned to their role.
    |
    */

    const toggleGrant = useCallback((permission) => {
        setAccess((current) => {
            const grants = new Set(
                current.permissionGrants || [],
            );

            const denials = new Set(
                current.permissionDenials || [],
            );

            if (grants.has(permission)) {
                grants.delete(permission);
            } else {
                grants.add(permission);

                // A permission cannot be both granted and denied.
                denials.delete(permission);
            }

            return {
                ...current,

                permissionGrants: [...grants],

                permissionDenials: [...denials],
            };
        });

        resetFeedback();
    }, [
        resetFeedback,
    ]);


    /*
    |--------------------------------------------------------------------------
    | TOGGLE DIRECT DENIAL
    |--------------------------------------------------------------------------
    |
    | A direct denial removes access even when the staff member's
    | assigned role includes the permission.
    |
    */

    const toggleDenial = useCallback((permission) => {
        setAccess((current) => {
            const grants = new Set(
                current.permissionGrants || [],
            );

            const denials = new Set(
                current.permissionDenials || [],
            );

            if (denials.has(permission)) {
                denials.delete(permission);
            } else {
                denials.add(permission);

                // A permission cannot be both granted and denied.
                grants.delete(permission);
            }

            return {
                ...current,

                permissionGrants: [...grants],

                permissionDenials: [...denials],
            };
        });

        resetFeedback();
    }, [
        resetFeedback,
    ]);


    /*
    |--------------------------------------------------------------------------
    | SAVE STAFF ACCESS
    |--------------------------------------------------------------------------
    */

    const handleSaveAccess = useCallback(async () => {
        try {
            setSavingAccess(true);
            resetFeedback();

            const permissionGrants = [
                ...new Set(
                    access.permissionGrants || [],
                ),
            ];

            const permissionDenials = [
                ...new Set(
                    access.permissionDenials || [],
                ),
            ];

            // Ensure the same permission is not stored twice
            // as both a grant and a denial.
            const denialSet = new Set(
                permissionDenials,
            );

            const cleanGrants = permissionGrants.filter(
                (permission) => !denialSet.has(permission),
            );

            await staffManagementService.updateStaffAccess(
                id,
                {
                    permissionGrants: cleanGrants,
                    permissionDenials,
                },
            );

            setSuccess(
                "Staff dashboard access updated successfully.",
            );

            await loadStaff({
                silent: true,
            });
        } catch (err) {
            console.error(
                "Failed to update staff access:",
                err,
            );

            showError(
                err?.response?.data?.message ||
                err?.message ||
                "Unable to update staff access.",
            );
        } finally {
            setSavingAccess(false);
        }
    }, [
        id,
        access.permissionGrants,
        access.permissionDenials,
        loadStaff,
        resetFeedback,
        showError,
    ]);


    /*
    |--------------------------------------------------------------------------
    | ACTIVATE / DEACTIVATE STAFF
    |--------------------------------------------------------------------------
    */

    const handleStatusChange = useCallback(async () => {
        if (!staff) {
            return;
        }

        const nextStatus = !Boolean(
            staff.isActive,
        );

        try {
            setStatusUpdating(true);
            resetFeedback();

            await staffManagementService.updateStaffStatus(
                id,
                nextStatus,
            );

            setStaff((current) => ({
                ...current,
                isActive: nextStatus,
            }));

            setSuccess(
                nextStatus
                    ? "Staff member activated successfully."
                    : "Staff member deactivated successfully.",
            );
        } catch (err) {
            console.error(
                "Failed to update staff status:",
                err,
            );

            showError(
                err?.response?.data?.message ||
                err?.message ||
                "Unable to update staff status.",
            );
        } finally {
            setStatusUpdating(false);
        }
    }, [
        id,
        staff,
        resetFeedback,
        showError,
    ]);


    /*
    |--------------------------------------------------------------------------
    | NAVIGATION
    |--------------------------------------------------------------------------
    */

    const handleBack = useCallback(() => {
        navigate("/admin/staff-management");
    }, [
        navigate,
    ]);


    const handleEditProfile = useCallback(() => {
        setProfileForm(
            buildProfileForm(staff),
        );

        setEditingProfile(true);
        resetFeedback();
    }, [
        staff,
        buildProfileForm,
        resetFeedback,
    ]);


    /*
    |--------------------------------------------------------------------------
    | LOADING STATE
    |--------------------------------------------------------------------------
    */

    if (loading) {
        return (
            <div className="admin-staff-details">
                <div className="admin-staff-details-loading">
                    <HiOutlineRefresh />

                    <span>
                        Loading staff profile...
                    </span>
                </div>
            </div>
        );
    }


    /*
    |--------------------------------------------------------------------------
    | NOT FOUND STATE
    |--------------------------------------------------------------------------
    */

    if (!staff) {
        return (
            <div className="admin-staff-details">
                <div className="admin-staff-details-error">
                    <HiOutlineXCircle />

                    <h2>
                        Staff member not found
                    </h2>

                    <p>
                        The requested staff account
                        could not be loaded.
                    </p>

                    <button
                        type="button"
                        onClick={handleBack}
                    >
                        Back to Staff
                    </button>
                </div>
            </div>
        );
    }


    /*
    |--------------------------------------------------------------------------
    | DISPLAY DATA
    |--------------------------------------------------------------------------
    */

    const roleName =
        staff.staffRole?.name ||
        access.staffRole?.name ||
        "No role assigned";

    const departmentName =
        staff.department?.name ||
        "No department assigned";


    /*
    |--------------------------------------------------------------------------
    | RENDER
    |--------------------------------------------------------------------------
    */

    return (
        <main className="admin-staff-details">

            <StaffDetailsHeader
                staff={staff}
                refreshing={refreshing}
                statusUpdating={statusUpdating}
                onBack={handleBack}
                onRefresh={() =>
                    loadStaff({
                        silent: true,
                    })
                }
                onEdit={handleEditProfile}
                onStatusChange={handleStatusChange}
            />


            <StaffDetailsFeedback
                error={error}
                success={success}
            />


            <StaffProfileCard
                staff={staff}
            />


            {editingProfile && (
                <StaffProfileForm
                    form={profileForm}
                    roles={roles}
                    departments={departments}
                    loadingOptions={loadingOptions}
                    saving={savingProfile}
                    onChange={handleProfileChange}
                    onSave={handleSaveProfile}
                    onCancel={handleCancelProfileEdit}
                />
            )}


            <StaffInformation
                staff={staff}
                roleName={roleName}
                departmentName={departmentName}
            />


            <StaffAccessSection
                groups={PERMISSION_GROUPS}

                effectivePermissions={
                    effectivePermissions
                }

                directGrants={
                    directGrants
                }

                directDenials={
                    directDenials
                }

                rolePermissions={
                    rolePermissions
                }

                openGroups={openGroups}

                saving={savingAccess}

                onToggleGroup={toggleGroup}

                onGrant={toggleGrant}

                onDeny={toggleDenial}

                onSave={handleSaveAccess}
            />

        </main>
    );
};


export default AdminStaffDetails;