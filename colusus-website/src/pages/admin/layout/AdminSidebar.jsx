import React from "react";
import { NavLink } from "react-router-dom";

import {
    HiOutlineViewGrid,
    HiOutlineUsers,
    HiOutlineDocumentText,
    HiOutlineFolderOpen,
    HiOutlineBell,
    HiOutlineUserGroup,
    HiOutlineLogout,
    HiOutlineBriefcase,
    HiOutlinePencilAlt,
    HiOutlineCurrencyDollar,
    HiOutlineClipboardCheck,
    HiOutlineChatAlt2,
    HiOutlineInbox,
    HiOutlineCollection,
    HiOutlineCog,
} from "react-icons/hi";

import authService from "../../../services/authService";

import "./AdminSidebar.css";

/* ==========================================================================
   SHARED ADMIN AND STAFF NAVIGATION
========================================================================== */

const navigation = [
    {
        label: "Overview",
        path: "/admin",
        icon: HiOutlineViewGrid,
    },
    {
        label: "Clients",
        path: "/admin/clients",
        icon: HiOutlineUsers,
    },
    {
        label: "Applications",
        path: "/admin/applications",
        icon: HiOutlineDocumentText,
    },
    {
        label: "Assessments",
        path: "/admin/assessments",
        icon: HiOutlineClipboardCheck,
    },
    {
        label: "Opportunities",
        path: "/admin/opportunities",
        icon: HiOutlineBriefcase,
    },
    {
        label: "Documents",
        path: "/admin/documents",
        icon: HiOutlineFolderOpen,
    },
    {
        label: "Support Chat",
        path: "/admin/chat",
        icon: HiOutlineChatAlt2,
    },
    {
        label: "Forms",
        path: "/admin/forms",
        icon: HiOutlineCollection,
    },
    {
        label: "Service Enquiries",
        path: "/admin/service-enquiries",
        icon: HiOutlineInbox,
    },
    {
        label: "Blog",
        path: "/admin/blog",
        icon: HiOutlinePencilAlt,
    },
    {
        label: "Finance",
        path: "/admin/finance",
        icon: HiOutlineCurrencyDollar,
    },
    {
        label: "Notifications",
        path: "/admin/notifications",
        icon: HiOutlineBell,
    },
    {
        label: "Staff",
        path: "/admin/staff-management",
        icon: HiOutlineUserGroup,
    },
    {
        label: "Settings",
        path: "/admin/settings",
        icon: HiOutlineCog,
    },
];

/* ==========================================================================
   ADMIN SIDEBAR
========================================================================== */

const AdminSidebar = () => {
    /* ----------------------------------------------------------------------
       LOGOUT
    ---------------------------------------------------------------------- */

    const handleLogout = () => {
        authService.logout();
        window.location.href = "/admin/login";
    };

    /* ----------------------------------------------------------------------
       RENDER
    ---------------------------------------------------------------------- */

    return (
        <aside className="admin-sidebar">
            <div className="admin-sidebar-top">
                {/* BRAND */}

                <div className="admin-brand">
                    <div className="admin-brand-mark">
                        C
                    </div>

                    <div className="admin-brand-text">
                        <span className="admin-brand-name">
                            colossus
                        </span>

                        <span className="admin-brand-label">
                            Operations Portal
                        </span>
                    </div>
                </div>

                {/* SHARED NAVIGATION */}

                <nav className="admin-navigation">
                    {navigation.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === "/admin"}
                                className={({ isActive }) =>
                                    `admin-nav-item ${
                                        isActive
                                            ? "admin-nav-item-active"
                                            : ""
                                    }`
                                }
                            >
                                <Icon className="admin-nav-icon" />

                                <span>{item.label}</span>
                            </NavLink>
                        );
                    })}
                </nav>
            </div>

            {/* SIDEBAR BOTTOM */}

            <div className="admin-sidebar-bottom">
                <button
                    type="button"
                    className="admin-logout-button"
                    onClick={handleLogout}
                >
                    <HiOutlineLogout />

                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default AdminSidebar;