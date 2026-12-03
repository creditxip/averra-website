/** Copy for /trust. Commitments from the student security and privacy document. Do not add certifications, uptime percentages, status pages, or a zero-retention claim. */

export const PRIVACY_EMAIL = "privacy@averraedu.com";

export const DOCUMENT_REQUEST_HREF = `mailto:${PRIVACY_EMAIL}?subject=${encodeURIComponent(
  "Request for the security and privacy document",
)}`;

export const AGREEMENT_SENTENCE =
  "Where this page and a signed agreement differ, the agreement governs.";

export const PROCESSING_SENTENCE =
  "Processing details are determined during implementation with each school.";

export const PROVIDER_TRAINING_SENTENCE =
  "Averra requires that student data not be used to train provider models and configures provider settings during implementation, to the extent available under the applicable agreement and settings.";

export const SUBPROCESSOR_PARAGRAPH =
  "Averra works with carefully selected third-party service providers (subprocessors) to operate, maintain, and improve its platform. These providers may process limited personal information on our behalf, strictly as necessary to deliver their respective services. Averra requires its subprocessors to maintain appropriate security measures and handle information in accordance with applicable contractual and data protection requirements. We do not authorize subprocessors to use student or parent information for their own independent advertising purposes. This list may be updated as our platform evolves. Schools and authorized users may request information regarding changes to our subprocessors.";

export const SUBPROCESSORS = [
  {
    category: "Hosting and infrastructure",
    provider: "Vercel",
    purpose: "Website hosting and infrastructure",
  },
  {
    category: "Database and authentication",
    provider: "Supabase",
    purpose: "Secure database storage, authentication, and user management",
  },
  {
    category: "AI services",
    provider: "OpenAI",
    purpose: "AI-powered features and content processing",
  },
  {
    category: "Email communications",
    provider: "Resend",
    purpose: "Transactional emails, notifications, and account communications",
  },
  {
    category: "Error monitoring",
    provider: "Sentry",
    purpose: "Application performance, error tracking, and troubleshooting",
  },
  {
    category: "Payments",
    provider: "Stripe",
    purpose: "Processing subscription and payment transactions",
  },
] as const;

export const PRINCIPLES = [
  { title: "Owned by the school", detail: "The school controls its data." },
  { title: "Never sold", detail: "Not sold, rented, or traded." },
  { title: "Never used for ads", detail: "No ad profiles or ad scripts." },
  { title: "Not used to train provider models", detail: "Required of the AI provider." },
  { title: "Minimum data only", detail: "Only what a chosen feature needs." },
  { title: "Private by default", detail: "Sharing stays off until the school opts in." },
] as const;

export const RETENTION = [
  { label: "Student records", value: "Enrollment period + 1 year" },
  { label: "AI study-helper conversations", value: "180 days" },
  { label: "Audit logs", value: "3 years" },
  { label: "Deleted data", value: "Purged after 30 days" },
  { label: "Backups", value: "35 days, then aged out" },
  { label: "Export or deletion request", value: "Within 30 days" },
] as const;

export const DATA_HANDLED = [
  "Account basics: name, school email, role, grade or year, class enrollments, and preferred language.",
  "Learning records: assignments, submissions, grades, and teacher feedback.",
  "Attendance and check-ins: date, check-in time, and status.",
  "School communication: announcements, and notes or messages within the school community.",
  "Family links and notification preferences, only if the school turns on the family view.",
  "AI study-helper conversations and the approved sources used, only if the school turns AI on.",
  "Wellbeing flags routed to staff the school designates.",
  "Security records: audit logs of sign-ins, data access, exports, and setting changes.",
] as const;

export const FAQ: { q: string; a: string }[] = [
  {
    q: "Who owns student data, and who can see it?",
    a: "The school owns and controls its data. Averra processes it only to run the services the school has chosen, and follows the school's instructions. At the end of service, data is returned or deleted on the school's instructions. Each person sees only what their role needs, and permissions are checked on the server for every request. Students cannot be found or messaged by anyone outside their school community.",
  },
  {
    q: "Is student data sold, used for advertising, or used to train AI models?",
    a: "Student data is never sold, rented, or traded, and it is never used for advertising, ad targeting, or ad profiles. The product does not run third-party ad or tracking scripts. Averra requires that student data not be used to train provider models and configures provider settings during implementation, to the extent available under the applicable agreement and settings. Subprocessors are not authorized to use student or parent information for their own independent advertising.",
  },
  {
    q: "How long is data kept, and how do we delete it?",
    a: "Each school sets its own retention and deletion schedule during implementation. Starting defaults are student records for the enrollment period plus one year, AI study-helper conversations for 180 days, and audit logs for 3 years. Deleted data is purged after 30 days, and backups age out on their schedule. Export or deletion requests are completed within 30 days. Families contact their school, which controls the records and can act in the platform.",
  },
  {
    q: "What availability and support should we plan for?",
    a: "Availability and support terms are set out in each school's signed agreement. Monitoring is in place via error monitoring. These commitments also include encrypted automatic backups, restores tested before a school goes live and every quarter, and notice to the school's designated contacts if an incident affects that school's data, without undue delay, on timelines set by the agreement and applicable law.",
  },
  {
    q: "Which third parties process data, and can that list change?",
    a: "The subprocessors on this page are Vercel, Supabase, OpenAI, Resend, Sentry, and Stripe, each for the purpose listed. The list may be updated as the platform evolves. Schools and authorized users may request information regarding changes by emailing privacy@averraedu.com.",
  },
  {
    q: "Will Averra connect to our other school systems?",
    a: "Integrations are scoped during implementation. Whether rosters, schedules, or grades are entered directly or connected from another system is decided with each school. This page does not assume any particular integration.",
  },
  {
    q: "Is this page a compliance certification?",
    a: "No. The platform is designed to support a school's own obligations, including duties schools often ask about under FERPA, COPPA, GDPR and UK GDPR, and state student-privacy laws. Averra does not claim third-party certifications it has not obtained. This page is not legal advice. Each school should have its own counsel review. Where this page and a signed agreement differ, the agreement governs.",
  },
  {
    q: "What does the school still handle?",
    a: "The school decides which features and data to use, obtains consent where it is required, assigns roles, keeps the roster accurate, and sets retention, AI limits, approved sources, and safety contacts. Averra builds and runs the safeguards, processes data on the school's instructions, and carries out export and deletion requests. Both sides agree the details in the signed agreement.",
  },
];
