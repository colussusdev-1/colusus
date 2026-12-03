import {
    BrowserRouter,
    Routes,
    Route,
    useLocation,
} from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./pages/Home/sections/Footer/Footer";

import WhatsAppFloat from "./components/WhatsAppFloat";
import ConsultationPaymentSuccess from "./components/ConsultationBooking/ConsultationPaymentSuccess";

/* ======================================================
   PUBLIC WEBSITE PAGES
====================================================== */

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Services from "./pages/Services/Services";

import CanadaMigration
    from "./pages/Services/CanadaMigration/CanadaMigration";

import GlobalWorkImmigration
    from "./pages/Services/GlobalWorkImmigration/GlobalWorkImmigration";

import TouristVisa
    from "./pages/Services/TouristVisa/TouristVisa";

import IrelandNursing
    from "./pages/Services/Ireland-nursing/IrelandNursing";

import Blog
    from "./pages/Blog/Blog";

import BlogPost
    from "./pages/BlogPost/BlogPost";

import Shop
    from "./pages/Shop/Shop";

import Contact
    from "./pages/Contact/Contact";

import Webinar
    from "./pages/Webinar/Webinar";

import Opportunities
    from "./pages/Opportunities/Opportunities";

import OpportunityDetails
    from "./pages/Opportunities/OpportunityDetails/OpportunityDetails";

import Pathways
    from "./pages/pathways/Pathways";

import Assessment
    from "./features/assessment/Assessment";

import TraineeProgramAssessment
    from "./pages/TraineeProgramAssessment/TraineeProgramAssessment";

import ConsultationBooking
    from "./components/ConsultationBooking/ConsultationBooking";

import TraineeApprenticeship
    from "./pages/Services/TraineeApprenticeship/TraineeApprenticeship";

import NewZealandTraineeApprenticeship
    from "./pages/Services/TraineeApprenticeship/NewZealandTraineeApprenticeship";

import AustraliaTraineeApprenticeship
    from "./pages/Services/TraineeApprenticeship/AustraliaTraineeApprenticeship";

/* ======================================================
   CLIENT PORTAL PAGES
====================================================== */

import NewApplication
    from "./pages/Client/NewApplication";

import PortalLayout
    from "./components/ClientPortal/PortalLayout/PortalLayout";

import ProtectedRoute
    from "./components/ClientPortal/ProtectedRoute";

import ClientDashboard
    from "./pages/Client/ClientDashboard";

import ClientFinance
    from "./components/ClientPortal/finance/ClientFinance";

import Applications
    from "./pages/Client/Applications";

import ApplicationDetail
    from "./pages/Client/ApplicationDetails";

import Documents
    from "./pages/Client/Documents";

import DocumentViewer
    from "./components/ClientPortal/dashboard/Documents/DocumentViewer/DocumentViewer";

import ClientUpdates
    from "./pages/Client/Updates/ClientUpdates";

import Profile
    from "./pages/Client/Profile";

import MyAssessments
    from "./pages/Client/MyAssessments";

import ClientChat
    from "./pages/Client/ClientChat";

/* ======================================================
   AUTHENTICATION
====================================================== */

import AdminLogin
    from "./pages/admin/Auth/AdminLogin";

import AdminRoleRoute
    from "./pages/admin/Auth/AdminRoleRoute";

import Login
    from "./pages/Auth/Login";

import Register
    from "./pages/Auth/Register";

import PaymentCallback
    from "./pages/Client/PaymentCallback";

/* ======================================================
   ADMIN DASHBOARD
====================================================== */

import AdminLayout
    from "./pages/admin/layout/AdminLayout";

import AdminOverview
    from "./pages/admin/overview/AdminOverview";

import AdminApplications
    from "./pages/admin/Applications/AdminApplications";

import AdminApplicationDetails
    from "./pages/admin/Applications/components/ApplicationDetails/AdminApplicationDetails";

import AdminConsultations
    from "./pages/admin/consultations/AdminConsultations";

import AdminClients
    from "./pages/admin/clients/AdminClients";

import AdminClientDetails
    from "./pages/admin/clients/AdminClientDetails";

import AdminDocuments
    from "./pages/admin/documents/AdminDocuments";

import AdminForms
    from "./pages/admin/forms/AdminForms";

import AdminFormSubmissions
    from "./pages/admin/forms/AdminFormSubmissions";

import AdminFormSubmissionDetails
    from "./pages/admin/forms/AdminFormSubmissionDetails";

import AdminFormSubmissionDocumentViewer
    from "./pages/admin/forms/AdminFormSubmissionDocumentViewer";

import AdminNotifications
    from "./pages/admin/notifications/AdminNotifications";

import AdminOpportunities
    from "./pages/admin/opportunities/AdminOpportunities";

import OpportunityForm
    from "./pages/admin/opportunities/OpportunityForm";

import AdminBlog
    from "./pages/admin/blog/AdminBlog";

import AdminBlogEditor
    from "./pages/admin/blog/AdminBlogEditor";

import AdminStaff
    from "./pages/admin/staff-management/AdminStaff";

import AdminStaffDetails
    from "./pages/admin/staff-management/AdminStaffDetails";

import AdminCreateStaff
    from "./pages/admin/staff-management/AdminCreateStaff";

import AdminFinance
    from "./pages/admin/finance/AdminFinance";

import DestinationsPage
    from "./pages/admin/opportunities/destinations/DestinationsPage";

import AdminAssessment
    from "./pages/admin/Assessment/AdminAssessment";

import AdminChat
    from "./pages/admin/chat/AdminChat";

import AdminSettings
    from "./pages/admin/settings/AdminSettings";

import AdminServiceEnquiries
    from "./pages/admin/service-enquiries/AdminServiceEnquiries";

/* ======================================================
   STAFF PERMISSION HOOK
====================================================== */

import useStaffAccess
    from "./pages/admin/staff/hooks/useStaffAccess";

/* ======================================================
   WEBMAIL
====================================================== */

import Webmailer
    from "./pages/Webmailer/Webmailer";

/* ======================================================
   CURRENT USER
====================================================== */

const getCurrentUser = () => {
    try {
        const storedUser = localStorage.getItem("colossus_user");

        return storedUser ? JSON.parse(storedUser) : null;
    } catch {
        return null;
    }
};

/* ======================================================
   ACCESS DENIED
====================================================== */

function AccessDenied() {
    return (
        <div className="admin-access-denied">
            <div className="admin-access-denied-card">

                <div className="admin-access-denied-icon">
                    !
                </div>

                <h2>Access Restricted</h2>

                <p>
                    You do not currently have permission to access
                    this section of the Colossus Operations Portal.
                </p>

                <span>
                    Contact your administrator if you believe you
                    should have access.
                </span>

            </div>
        </div>
    );
}

/* ======================================================
   DASHBOARD PERMISSION GUARD
====================================================== */

function DashboardPermissionRoute({
    permission,
    children,
}) {
    const user = getCurrentUser();

    const role = String(user?.role || "")
        .trim()
        .toUpperCase();

    const isAdmin = role === "ADMIN";
    const isStaff = role === "STAFF";

    const {
        loading,
        hasPermission,
    } = useStaffAccess(isStaff);

    // Administrators have unrestricted dashboard access.
    if (isAdmin) {
        return children;
    }

    // Wait until staff permissions have loaded.
    if (isStaff && loading) {
        return (
            <div className="admin-route-loading">
                <span className="admin-route-spinner" />
                <p>Checking access...</p>
            </div>
        );
    }

    // Only staff with the required permission can continue.
    if (isStaff && hasPermission(permission)) {
        return children;
    }

    return <AccessDenied />;
}

/* ======================================================
   ADMIN-ONLY ROUTES
====================================================== */

function AdminOnlyRoute() {
    return (
        <AdminRoleRoute allowedRoles={["ADMIN"]} />
    );
}

/* ======================================================
   PUBLIC WEBSITE WHATSAPP BUTTON
====================================================== */

function PublicWhatsAppFloat() {
    const { pathname } = useLocation();

    const isRestrictedArea =
        pathname === "/admin" ||
        pathname.startsWith("/admin/") ||
        pathname === "/portal" ||
        pathname.startsWith("/portal/") ||
        pathname === "/login" ||
        pathname === "/register" ||
        pathname === "/payment/callback" ||
        pathname === "/webmail";

    if (isRestrictedArea) {
        return null;
    }

    return <WhatsAppFloat />;
}

/* ======================================================
   APP
====================================================== */

function App() {
    return (
        <BrowserRouter>

            <ScrollToTop />

            <PublicWhatsAppFloat />

            <Routes>

                {/* ======================================================
                    PUBLIC WEBSITE
                ====================================================== */}

                <Route
                    path="/"
                    element={
                        <>
                            <Navbar />
                            <Home />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/about"
                    element={
                        <>
                            <Navbar />
                            <About />
                            <Footer />
                        </>
                    }
                />

                {/* PAYMENT CALLBACK */}

                <Route
                    path="/payment/callback"
                    element={<PaymentCallback />}
                />

                {/* SERVICES */}

                <Route
                    path="/services"
                    element={
                        <>
                            <Navbar />
                            <Services />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/services/canada-migration"
                    element={
                        <>
                            <Navbar />
                            <CanadaMigration />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/services/global-works"
                    element={
                        <>
                            <Navbar />
                            <GlobalWorkImmigration />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/services/tourist-visa"
                    element={
                        <>
                            <Navbar />
                            <TouristVisa />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/services/ireland-nursing"
                    element={
                        <>
                            <Navbar />
                            <IrelandNursing />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/services/trainee-apprenticeship"
                    element={
                        <>
                            <Navbar />
                            <TraineeApprenticeship />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/services/new-zealand-trainee-apprenticeship"
                    element={
                        <>
                            <Navbar />
                            <NewZealandTraineeApprenticeship />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/services/australia-trainee-apprenticeship"
                    element={
                        <>
                            <Navbar />
                            <AustraliaTraineeApprenticeship />
                            <Footer />
                        </>
                    }
                />

                {/* PATHWAYS */}

                <Route
                    path="/pathways"
                    element={
                        <>
                            <Navbar />
                            <Pathways />
                            <Footer />
                        </>
                    }
                />

                {/* WEBINAR */}

                <Route
                    path="/irelandnursingwebinar"
                    element={<Webinar />}
                />

                {/* OPPORTUNITIES */}

                <Route
                    path="/opportunities/:country"
                    element={
                        <>
                            <Navbar />
                            <Opportunities />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/opportunities/:country/:slug"
                    element={
                        <>
                            <Navbar />
                            <OpportunityDetails />
                            <Footer />
                        </>
                    }
                />

                {/* BLOG */}

                <Route
                    path="/blog"
                    element={
                        <>
                            <Navbar />
                            <Blog />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/blog/:slug"
                    element={
                        <>
                            <Navbar />
                            <BlogPost />
                            <Footer />
                        </>
                    }
                />

                {/* SHOP */}

                <Route
                    path="/shop"
                    element={
                        <>
                            <Navbar />
                            <Shop />
                            <Footer />
                        </>
                    }
                />

                {/* CONTACT */}

                <Route
                    path="/contact"
                    element={
                        <>
                            <Navbar />
                            <Contact />
                            <Footer />
                        </>
                    }
                />

                {/* PUBLIC ASSESSMENT */}

                <Route
                    path="/free-assessment"
                    element={
                        <>
                            <Navbar />
                            <Assessment />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/trainee-program-assessment"
                    element={
                        <>
                            <Navbar />
                            <TraineeProgramAssessment />
                            <Footer />
                        </>
                    }
                />

                {/* CONSULTATION */}

                <Route
                    path="/consultation"
                    element={
                        <>
                            <Navbar />
                            <ConsultationBooking />
                            <Footer />
                        </>
                    }
                />

                <Route
                    path="/consultation/payment-success"
                    element={<ConsultationPaymentSuccess />}
                />

                {/* WEBMAIL */}

                <Route
                    path="/webmail"
                    element={<Webmailer />}
                />

                {/* ======================================================
                    AUTHENTICATION
                ====================================================== */}

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/admin/login"
                    element={<AdminLogin />}
                />

                {/* ======================================================
                    SHARED ADMIN AND STAFF DASHBOARD
                ====================================================== */}

                <Route
                    element={
                        <AdminRoleRoute
                            allowedRoles={["ADMIN", "STAFF"]}
                        />
                    }
                >

                    <Route
                        path="/admin"
                        element={<AdminLayout />}
                    >

                        {/* OVERVIEW */}

                        <Route
                            index
                            element={
                                <DashboardPermissionRoute
                                    permission="dashboard.view"
                                >
                                    <AdminOverview />
                                </DashboardPermissionRoute>
                            }
                        />

                        {/* CLIENTS */}

                        <Route
                            path="clients"
                            element={
                                <DashboardPermissionRoute
                                    permission="clients.view"
                                >
                                    <AdminClients />
                                </DashboardPermissionRoute>
                            }
                        />

                        <Route
                            path="clients/:id"
                            element={
                                <DashboardPermissionRoute
                                    permission="clients.view"
                                >
                                    <AdminClientDetails />
                                </DashboardPermissionRoute>
                            }
                        />

                        {/* APPLICATIONS */}

                        <Route
                            path="applications"
                            element={
                                <DashboardPermissionRoute
                                    permission="applications.view"
                                >
                                    <AdminApplications />
                                </DashboardPermissionRoute>
                            }
                        />

                        <Route
                            path="applications/:id"
                            element={
                                <DashboardPermissionRoute
                                    permission="applications.view"
                                >
                                    <AdminApplicationDetails />
                                </DashboardPermissionRoute>
                            }
                        />

                        {/* CONSULTATIONS */}

                        <Route
                            path="consultations"
                            element={
                                <DashboardPermissionRoute
                                    permission="applications.view"
                                >
                                    <AdminConsultations />
                                </DashboardPermissionRoute>
                            }
                        />

                        {/* ASSESSMENTS */}

                        <Route
                            path="assessments"
                            element={
                                <DashboardPermissionRoute
                                    permission="assessments.view"
                                >
                                    <AdminAssessment />
                                </DashboardPermissionRoute>
                            }
                        />

                        {/* OPPORTUNITIES */}

                        <Route
                            path="opportunities"
                            element={
                                <DashboardPermissionRoute
                                    permission="opportunities.view"
                                >
                                    <AdminOpportunities />
                                </DashboardPermissionRoute>
                            }
                        />

                        <Route
                            path="opportunities/new"
                            element={
                                <DashboardPermissionRoute
                                    permission="opportunities.view"
                                >
                                    <OpportunityForm />
                                </DashboardPermissionRoute>
                            }
                        />

                        <Route
                            path="opportunities/:id/edit"
                            element={
                                <DashboardPermissionRoute
                                    permission="opportunities.view"
                                >
                                    <OpportunityForm />
                                </DashboardPermissionRoute>
                            }
                        />

                        <Route
                            path="opportunities/destinations"
                            element={
                                <DashboardPermissionRoute
                                    permission="opportunities.view"
                                >
                                    <DestinationsPage />
                                </DashboardPermissionRoute>
                            }
                        />

                        {/* DOCUMENTS */}

                        <Route
                            path="documents"
                            element={
                                <DashboardPermissionRoute
                                    permission="documents.view"
                                >
                                    <AdminDocuments />
                                </DashboardPermissionRoute>
                            }
                        />

                        {/* CHAT */}

                        <Route
                            path="chat"
                            element={
                                <DashboardPermissionRoute
                                    permission="chat.view"
                                >
                                    <AdminChat />
                                </DashboardPermissionRoute>
                            }
                        />

                        {/* FORMS */}

                        <Route
                            path="forms"
                            element={
                                <DashboardPermissionRoute
                                    permission="forms.view"
                                >
                                    <AdminForms />
                                </DashboardPermissionRoute>
                            }
                        />

                        <Route
                            path="forms/:formKey"
                            element={
                                <DashboardPermissionRoute
                                    permission="forms.view"
                                >
                                    <AdminFormSubmissions />
                                </DashboardPermissionRoute>
                            }
                        />

                        <Route
                            path="forms/:formKey/:submissionId"
                            element={
                                <DashboardPermissionRoute
                                    permission="forms.view"
                                >
                                    <AdminFormSubmissionDetails />
                                </DashboardPermissionRoute>
                            }
                        />

                        <Route
                            path="forms/:formKey/:submissionId/documents/:documentId"
                            element={
                                <DashboardPermissionRoute
                                    permission="forms.view"
                                >
                                    <AdminFormSubmissionDocumentViewer />
                                </DashboardPermissionRoute>
                            }
                        />

                        {/* SERVICE ENQUIRIES */}

                        <Route
                            path="service-enquiries"
                            element={
                                <DashboardPermissionRoute
                                    permission="service-enquiries.view"
                                >
                                    <AdminServiceEnquiries />
                                </DashboardPermissionRoute>
                            }
                        />

                        {/* BLOG */}

                        <Route
                            path="blog"
                            element={
                                <DashboardPermissionRoute
                                    permission="blog.view"
                                >
                                    <AdminBlog />
                                </DashboardPermissionRoute>
                            }
                        />

                        <Route
                            path="blog/new"
                            element={
                                <DashboardPermissionRoute
                                    permission="blog.create"
                                >
                                    <AdminBlogEditor />
                                </DashboardPermissionRoute>
                            }
                        />

                        <Route
                            path="blog/:id/edit"
                            element={
                                <DashboardPermissionRoute
                                    permission="blog.update"
                                >
                                    <AdminBlogEditor />
                                </DashboardPermissionRoute>
                            }
                        />

                        {/* FINANCE */}

                        <Route
                            path="finance"
                            element={
                                <DashboardPermissionRoute
                                    permission="finance.view"
                                >
                                    <AdminFinance />
                                </DashboardPermissionRoute>
                            }
                        />

                        {/* NOTIFICATIONS */}

                        <Route
                            path="notifications"
                            element={
                                <DashboardPermissionRoute
                                    permission="notifications.view"
                                >
                                    <AdminNotifications />
                                </DashboardPermissionRoute>
                            }
                        />

                        {/* SETTINGS */}

                        <Route
                            path="settings"
                            element={
                                <DashboardPermissionRoute
                                    permission="settings.view"
                                >
                                    <AdminSettings />
                                </DashboardPermissionRoute>
                            }
                        />

                        {/* ==================================================
    STAFF MANAGEMENT
================================================== */}

                        <Route
                            path="staff"
                            element={
                                <DashboardPermissionRoute permission="staff.view">
                                    <AdminStaff />
                                </DashboardPermissionRoute>
                            }
                        />

                        <Route
                            path="staff-management"
                            element={
                                <DashboardPermissionRoute permission="staff.view">
                                    <AdminStaff />
                                </DashboardPermissionRoute>
                            }
                        />

                        {/* ADMIN-ONLY STAFF OPERATIONS */}

                        <Route element={<AdminOnlyRoute />}>
                            <Route
                                path="staff/new"
                                element={<AdminCreateStaff />}
                            />

                            <Route
                                path="staff/:id"
                                element={<AdminStaffDetails />}
                            />

                            <Route
                                path="staff-management/new"
                                element={<AdminCreateStaff />}
                            />

                            <Route
                                path="staff-management/:id"
                                element={<AdminStaffDetails />}
                            />
                        </Route>

                    </Route>
                </Route>

                {/* ======================================================
                    CLIENT PORTAL
                ====================================================== */}

                <Route
                    element={<ProtectedRoute />}
                >

                    <Route
                        path="/portal"
                        element={<PortalLayout />}
                    >

                        <Route
                            index
                            element={<ClientDashboard />}
                        />

                        <Route
                            path="applications"
                            element={<Applications />}
                        />

                        <Route
                            path="applications/new"
                            element={<NewApplication />}
                        />

                        <Route
                            path="applications/:id"
                            element={<ApplicationDetail />}
                        />

                        <Route
                            path="documents"
                            element={<Documents />}
                        />

                        <Route
                            path="chat"
                            element={<ClientChat />}
                        />

                        <Route
                            path="documents/:documentId/view"
                            element={<DocumentViewer />}
                        />

                        <Route
                            path="finance"
                            element={<ClientFinance />}
                        />

                        <Route
                            path="updates"
                            element={<ClientUpdates />}
                        />

                        <Route
                            path="profile"
                            element={<Profile />}
                        />

                        <Route
                            path="assessments"
                            element={<MyAssessments />}
                        />

                        <Route
                            path="assessment"
                            element={<Assessment />}
                        />

                    </Route>
                </Route>

            </Routes>
        </BrowserRouter>
    );
}

export default App;