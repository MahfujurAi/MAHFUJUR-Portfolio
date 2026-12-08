/*
 * ===================== CERTIFICATIONS =====================
 * Add your certificates to the CERTIFICATIONS list below.
 * They appear automatically in the "Certifications" section,
 * grouped by type with filter tabs.
 *
 * Fields:
 *   title  - certificate name                  (required)
 *   type   - one of the keys in CERT_TYPES      (required)
 *   issuer - organization that issued it        (required)
 *   date   - e.g. "2025" or "Mar 2025"          (optional)
 *   link   - URL to verify/view the certificate (optional)
 *   id     - credential ID                       (optional)
 *
 * To add a new type, add an entry to CERT_TYPES.
 * ==========================================================
 */

const CERT_TYPES = {
  cybersecurity: { label: "Cybersecurity", icon: "fas fa-shield-alt" },
  "ai-ml": { label: "AI/ML & Computer Vision", icon: "fas fa-brain" },
  cloud: { label: "Cloud", icon: "fas fa-cloud" },
  programming: { label: "Programming", icon: "fas fa-code" },
};

const CERTIFICATIONS = [
  // Examples - copy one, remove the "//" and fill in your details:
  // {
  //   title: "Google Cybersecurity Professional Certificate",
  //   type: "cybersecurity",
  //   issuer: "Google / Coursera",
  //   date: "2025",
  //   link: "https://www.coursera.org/account/accomplishments/...",
  //   id: "ABC123XYZ",
  // },
  // {
  //   title: "Deep Learning Specialization",
  //   type: "ai-ml",
  //   issuer: "DeepLearning.AI",
  //   date: "2024",
  //   link: "",
  // },
];
