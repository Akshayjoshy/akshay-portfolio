export type ProjectScreen = { src: string; label: string };

export type ProjectScreenGallery = {
  title: string;
  screens: ProjectScreen[];
  isMobile: boolean;
};

export const projectScreenGalleries: Record<string, ProjectScreenGallery> = {
  vocara: {
    title: "Vocara",
    isMobile: true,
    screens: [
      { src: "/screen-images/vocara/login.png", label: "Sign in" },
      { src: "/screen-images/vocara/register.png", label: "Create account" },
      { src: "/screen-images/vocara/home.png", label: "Home" },
      { src: "/screen-images/vocara/questions.png", label: "Question bank" },
      {
        src: "/screen-images/vocara/create-questionset.png",
        label: "Create a question set",
      },
      {
        src: "/screen-images/vocara/questionset-details.png",
        label: "Question set details",
      },
      {
        src: "/screen-images/vocara/add-questions.png",
        label: "Add questions",
      },
      {
        src: "/screen-images/vocara/extract-questions.png",
        label: "Extract questions",
      },
      {
        src: "/screen-images/vocara/practice.png",
        label: "Practice sessions",
      },
      {
        src: "/screen-images/vocara/session-result.png",
        label: "Session results",
      },
      {
        src: "/screen-images/vocara/pickquestionset.png",
        label: "Choose a practice set",
      },
      {
        src: "/screen-images/vocara/interviewsession-mode-speak.png",
        label: "Speaking practice",
      },
      {
        src: "/screen-images/vocara/interviewsession-mode-record.png",
        label: "Record an answer",
      },
      {
        src: "/screen-images/vocara/interviewsession-mode-type.png",
        label: "Type an answer",
      },
      { src: "/screen-images/vocara/profile.png", label: "Profile" },
    ],
  },
  abdias: {
    title: "Abdias Healthcare",
    isMobile: false,
    screens: [
      { src: "/screen-images/abdias-helthcare/dashboard.png", label: "Dashboard" },
      {
        src: "/screen-images/abdias-helthcare/dashboard-customize.png",
        label: "Customize dashboard",
      },
      { src: "/screen-images/abdias-helthcare/patients.png", label: "Patients" },
      {
        src: "/screen-images/abdias-helthcare/createpatients-basicinformation.png",
        label: "New patient: basic information",
      },
      {
        src: "/screen-images/abdias-helthcare/createpatients-medicalassessment.png",
        label: "New patient: medical assessment",
      },
      {
        src: "/screen-images/abdias-helthcare/patients-fullscreen.png",
        label: "Patients fullscreen",
      },
      {
        src: "/screen-images/abdias-helthcare/patients-import.png",
        label: "Import patients",
      },
      {
        src: "/screen-images/abdias-helthcare/patients-export.png",
        label: "Export patients",
      },
      {
        src: "/screen-images/abdias-helthcare/daily-updates.png",
        label: "Daily updates",
      },
      {
        src: "/screen-images/abdias-helthcare/create-dailyupdates.png",
        label: "Create daily update",
      },
      { src: "/screen-images/abdias-helthcare/invoicing.png", label: "Invoices" },
      {
        src: "/screen-images/abdias-helthcare/create-invoice.png",
        label: "Create invoice",
      },
      { src: "/screen-images/abdias-helthcare/reports.png", label: "Reports" },
      { src: "/screen-images/abdias-helthcare/employee.png", label: "Employees" },
      {
        src: "/screen-images/abdias-helthcare/create-employees.png",
        label: "Create employee",
      },
      { src: "/screen-images/abdias-helthcare/leads.png", label: "Leads" },
      {
        src: "/screen-images/abdias-helthcare/create-leads.png",
        label: "Create lead",
      },
      {
        src: "/screen-images/abdias-helthcare/manage-roles.png",
        label: "Manage roles",
      },
      {
        src: "/screen-images/abdias-helthcare/medications.png",
        label: "Manage medications",
      },
      {
        src: "/screen-images/abdias-helthcare/create-medicine.png",
        label: "Create medicine",
      },
      {
        src: "/screen-images/abdias-helthcare/manage-equipments.png",
        label: "Manage equipment",
      },
      {
        src: "/screen-images/abdias-helthcare/create-equipments.png",
        label: "Create equipment",
      },
      { src: "/screen-images/abdias-helthcare/profile.png", label: "Profile" },
    ],
  },
  edutenant: {
    title: "EduTenant",
    isMobile: false,
    screens: [
      { src: "/screen-images/edutenant/login.png", label: "Sign in" },
      {
        src: "/screen-images/edutenant/forgot-password.png",
        label: "Forgot password",
      },
      { src: "/screen-images/edutenant/dashboard.png", label: "Dashboard" },
      {
        src: "/screen-images/edutenant/academic-year.png",
        label: "Academic years",
      },
      {
        src: "/screen-images/edutenant/create-academic-year.png",
        label: "Create academic year",
      },
      {
        src: "/screen-images/edutenant/create-academic-year-calendar-builder.png",
        label: "Academic year calendar builder",
      },
      { src: "/screen-images/edutenant/class.png", label: "Classes" },
      { src: "/screen-images/edutenant/create-class.png", label: "Create class" },
    ],
  },
  esg: {
    title: "ESG Compliance Platform",
    isMobile: false,
    screens: [
      { src: "/screen-images/esg/ESG-Login.jpg", label: "Sign in" },
      { src: "/screen-images/esg/Dashboard.png", label: "Dashboard" },
      { src: "/screen-images/esg/esg.png", label: "ESG overview" },
      {
        src: "/screen-images/esg/Materiality-Assessment-List.png",
        label: "Materiality assessments",
      },
      {
        src: "/screen-images/esg/Materiality-Configuration-List.png",
        label: "Materiality configurations",
      },
      {
        src: "/screen-images/esg/Materiality-Create.png",
        label: "Create materiality assessment",
      },
    ],
  },
};
