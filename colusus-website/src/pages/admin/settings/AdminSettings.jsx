import React, { useState } from "react";
import {
    LockKeyhole,
    ShieldCheck,
    Eye,
    EyeOff,
    CheckCircle2,
    AlertCircle,
    LoaderCircle,
    KeyRound,
    Shield,
} from "lucide-react";

import api from "../../../services/api";
import "./AdminSettings.css";

const AdminSettings = () => {
    const [form, setForm] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const [visibility, setVisibility] = useState({
        currentPassword: false,
        newPassword: false,
        confirmPassword: false,
    });

    const [loading, setLoading] = useState(false);
    const [notice, setNotice] = useState({
        type: "",
        message: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

        if (notice.message) {
            setNotice({ type: "", message: "" });
        }
    };

    const toggleVisibility = (field) => {
        setVisibility((prev) => ({
            ...prev,
            [field]: !prev[field],
        }));
    };

    const validateForm = () => {
        if (
            !form.currentPassword ||
            !form.newPassword ||
            !form.confirmPassword
        ) {
            return "Please complete all password fields.";
        }

        if (form.newPassword.length < 8) {
            return "Your new password must contain at least 8 characters.";
        }

        if (form.newPassword.length > 128) {
            return "Your new password cannot exceed 128 characters.";
        }

        if (form.newPassword !== form.confirmPassword) {
            return "Your new passwords do not match.";
        }

        if (form.currentPassword === form.newPassword) {
            return "Your new password must be different from your current password.";
        }

        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setNotice({
            type: "",
            message: "",
        });

        const validationError = validateForm();

        if (validationError) {
            setNotice({
                type: "error",
                message: validationError,
            });

            return;
        }

        try {
            setLoading(true);

            const response = await api.patch("/auth/change-password", {
                currentPassword: form.currentPassword,
                newPassword: form.newPassword,
                confirmPassword: form.confirmPassword,
            });

            setNotice({
                type: "success",
                message:
                    response.data?.message ||
                    "Your password has been updated successfully.",
            });

            setForm({
                currentPassword: "",
                newPassword: "",
                confirmPassword: "",
            });

            setVisibility({
                currentPassword: false,
                newPassword: false,
                confirmPassword: false,
            });
        } catch (error) {
            setNotice({
                type: "error",
                message:
                    error.response?.data?.message ||
                    "Unable to update your password. Please try again.",
            });
        } finally {
            setLoading(false);
        }
    };

    const renderPasswordField = (name, label, placeholder) => {
        const isVisible = visibility[name];

        return (
            <div className="admin-settings-field">
                <label htmlFor={name}>{label}</label>

                <div className="admin-settings-input-wrap">
                    <LockKeyhole size={17} className="admin-settings-input-icon" />

                    <input
                        id={name}
                        type={isVisible ? "text" : "password"}
                        name={name}
                        value={form[name]}
                        onChange={handleChange}
                        placeholder={placeholder}
                        autoComplete={
                            name === "currentPassword"
                                ? "current-password"
                                : "new-password"
                        }
                        disabled={loading}
                    />

                    <button
                        type="button"
                        className="admin-settings-visibility"
                        onClick={() => toggleVisibility(name)}
                        aria-label={isVisible ? "Hide password" : "Show password"}
                        disabled={loading}
                    >
                        {isVisible ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                </div>
            </div>
        );
    };

    return (
        <div className="admin-settings-page">
            <div className="admin-settings-heading">
                <div>
                    <span className="admin-settings-eyebrow">
                        ACCOUNT MANAGEMENT
                    </span>

                    <h1>Settings</h1>

                    <p>
                        Manage your account security and password preferences.
                    </p>
                </div>

                <div className="admin-settings-heading-icon">
                    <ShieldCheck size={25} />
                </div>
            </div>

            <div className="admin-settings-layout">
                <aside className="admin-settings-nav">
                    <div className="admin-settings-nav-title">
                        SETTINGS
                    </div>

                    <div className="admin-settings-nav-item active">
                        <Shield size={18} />
                        <span>Security</span>
                    </div>

                    <div className="admin-settings-security-note">
                        <div className="admin-settings-note-icon">
                            <ShieldCheck size={19} />
                        </div>

                        <h4>Protect your account</h4>

                        <p>
                            Use a strong, unique password to keep your administrative
                            account secure.
                        </p>
                    </div>
                </aside>

                <section className="admin-settings-main">
                    <div className="admin-settings-card">
                        <div className="admin-settings-card-heading">
                            <div className="admin-settings-card-icon">
                                <KeyRound size={20} />
                            </div>

                            <div>
                                <h2>Change Password</h2>
                                <p>
                                    Update your password to maintain the security of your
                                    account.
                                </p>
                            </div>
                        </div>

                        <div className="admin-settings-divider" />

                        <form onSubmit={handleSubmit}>
                            {renderPasswordField(
                                "currentPassword",
                                "Current password",
                                "Enter your current password",
                            )}

                            <div className="admin-settings-divider" />

                            {renderPasswordField(
                                "newPassword",
                                "New password",
                                "Enter your new password",
                            )}

                            <div className="admin-settings-password-hint">
                                Your password must contain at least 8 characters.
                            </div>

                            {renderPasswordField(
                                "confirmPassword",
                                "Confirm new password",
                                "Re-enter your new password",
                            )}

                            {notice.message && (
                                <div
                                    className={`admin-settings-notice ${notice.type}`}
                                    role="alert"
                                >
                                    {notice.type === "success" ? (
                                        <CheckCircle2 size={18} />
                                    ) : (
                                        <AlertCircle size={18} />
                                    )}

                                    <span>{notice.message}</span>
                                </div>
                            )}

                            <div className="admin-settings-form-footer">
                                <div className="admin-settings-secure-label">
                                    <ShieldCheck size={16} />
                                    <span>Secure password update</span>
                                </div>

                                <button
                                    type="submit"
                                    className="admin-settings-submit"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <LoaderCircle size={17} className="settings-spinner" />
                                            Updating...
                                        </>
                                    ) : (
                                        <>
                                            <LockKeyhole size={17} />
                                            Update password
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="admin-settings-info">
                        <div className="admin-settings-info-icon">
                            <ShieldCheck size={20} />
                        </div>

                        <div>
                            <h3>Account security</h3>

                            <p>
                                Your current password is verified before any changes are
                                saved. Your new password is securely encrypted before
                                being stored.
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default AdminSettings;