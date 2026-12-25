/* ==========================================================================
   LunaCare HMS — Offline Hospital Management System
   Vanilla ES6+ · LocalStorage Persistence · Zero External Dependencies
   ========================================================================== */

const STORAGE_KEY = 'lunacare_hms_v1';

const ASSET_IMAGES = {
  facade: './src/assets/images/hms.jpg',
  docPatel: './src/assets/images/hms2.jpg',
  docChen: './src/assets/images/hms3.jpg',
  docBennett: './src/assets/images/hms4.jpg',
  docReddy: './src/assets/images/hms5.jpg',
};

const LEGACY_IMAGE_MAP = {
  doctor_cardiology_male: ASSET_IMAGES.docPatel,
  doctor_orthopedics_male: ASSET_IMAGES.docChen,
  doctor_pediatrics_female: ASSET_IMAGES.docBennett,
  doctor_neurology_female: ASSET_IMAGES.docReddy,
};

const CURRENCIES = {
  BDT: { code: 'BDT', symbol: '৳', label: 'Bangladeshi Taka (BDT ৳)' },
  USD: { code: 'USD', symbol: '$', label: 'US Dollar (USD $)' },
  EUR: { code: 'EUR', symbol: '€', label: 'Euro (EUR €)' },
  GBP: { code: 'GBP', symbol: '£', label: 'British Pound (GBP £)' },
  INR: { code: 'INR', symbol: '₹', label: 'Indian Rupee (INR ₹)' },
};

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const APPOINTMENT_STATUSES = ['Scheduled', 'Confirmed', 'Completed', 'Cancelled'];
const WARD_TYPES = ['ICU', 'General Ward', 'Private Room'];
const LAB_CATEGORIES = ['Hematology', 'Biochemistry', 'Urinalysis', 'Lipid & Cardiac', 'Endocrinology', 'Microbiology', 'Imaging'];
const STAFF_ROLES = ['Nurse', 'Lab Technician', 'Pharmacist', 'Receptionist', 'Admin Officer', 'Ward Coordinator', 'Support Staff'];

/* Minimal Lucide-style inline SVG icons (100% offline safe) */
const ICONS = {
  dashboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="4" rx="1.5"/><rect x="14" y="11" width="7" height="10" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>`,
  patients: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  doctors: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>`,
  appointments: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/></svg>`,
  departments: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V7l7-4 7 4v14"/><path d="M9 21v-4h6v4M9 10h.01M15 10h.01M9 14h.01M15 14h.01"/></svg>`,
  beds: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/></svg>`,
  records: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5M8 9h2"/></svg>`,
  prescriptions: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>`,
  billing: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></svg>`,
  laboratory: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v7.31L4.6 18.6A2 2 0 0 0 6.3 21.5h11.4a2 2 0 0 0 1.7-2.9L14 9.31V2"/><path d="M8.5 2h7M7 16h10"/></svg>`,
  staff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M15 8h3M15 12h3M7 16c.5-1.5 1.8-2 2-2s1.5.5 2 2"/></svg>`,
  reports: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-6"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
  edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  print: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>`,
  upload: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,
  sidebar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m20 6-11 11-5-5"/></svg>`,
  alert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  wallet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-1"/><path d="M16 12h5v4h-5a2 2 0 0 1 0-4Z"/></svg>`,
  logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>`,
  refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/></svg>`,
  crescent: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M23.5 6.8A11.8 11.8 0 1 0 29.2 22.8A9.6 9.6 0 1 1 23.5 6.8Z" fill="currentColor" opacity="0.95"/><path d="M24.2 10.5V16.5M21.2 13.5H27.2" stroke="#B9A7E8" stroke-width="2.4" stroke-linecap="round"/></svg>`,
};

const NAV_ITEMS = [
  { group: 'Overview', id: 'dashboard', label: 'Dashboard', icon: 'dashboard', cta: 'New Patient' },
  { group: 'Clinical Care', id: 'patients', label: 'Patients', icon: 'patients', cta: 'Register Patient' },
  { group: 'Clinical Care', id: 'doctors', label: 'Doctors', icon: 'doctors', cta: 'Add Doctor' },
  { group: 'Clinical Care', id: 'appointments', label: 'Appointments', icon: 'appointments', cta: 'Book Appointment' },
  { group: 'Clinical Care', id: 'departments', label: 'Departments', icon: 'departments', cta: 'Add Department' },
  { group: 'Clinical Care', id: 'beds', label: 'Beds & Wards', icon: 'beds', cta: 'Add Bed' },
  { group: 'Records & Diagnostics', id: 'records', label: 'Medical Records', icon: 'records', cta: 'Add Record' },
  { group: 'Records & Diagnostics', id: 'prescriptions', label: 'Prescriptions', icon: 'prescriptions', cta: 'New Prescription' },
  { group: 'Records & Diagnostics', id: 'laboratory', label: 'Laboratory', icon: 'laboratory', cta: 'New Test Request' },
  { group: 'Administration', id: 'billing', label: 'Billing & Payments', icon: 'billing', cta: 'Generate Bill' },
  { group: 'Administration', id: 'staff', label: 'Staff', icon: 'staff', cta: 'Add Staff' },
  { group: 'Administration', id: 'reports', label: 'Reports', icon: 'reports', cta: 'Print Report' },
  { group: 'System', id: 'settings', label: 'Settings', icon: 'settings', cta: 'Backup Data' },
];

/* Utility Helpers */
function isoDateOffset(daysOffset = 0) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().slice(0, 10);
}

function monthKeyOffset(monthsBack = 0) {
  const d = new Date();
  d.setDate(1);
  d.setMonth(d.getMonth() - monthsBack);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function monthLabel(ym) {
  const [y, m] = ym.split('-').map(Number);
  const d = new Date(y, (m || 1) - 1, 1);
  return d.toLocaleDateString('en-US', { month: 'short' });
}

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function num(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function initials(name) {
  return String(name || '?')
    .replace(/^Dr\.\s*/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function formatMoney(amount) {
  const cur = CURRENCIES[db.settings.currency] || CURRENCIES.BDT;
  const val = Math.round(num(amount));
  return `${cur.symbol} ${val.toLocaleString('en-US')}`;
}

function computeInvoice(inv) {
  const subtotal =
    Math.max(0, num(inv.consultationFee)) +
    Math.max(0, num(inv.roomCharges)) +
    Math.max(0, num(inv.medicineCharges)) +
    Math.max(0, num(inv.labCharges)) +
    Math.max(0, num(inv.otherCharges));
  const discount = Math.min(subtotal, Math.max(0, num(inv.discount)));
  const total = Math.max(0, subtotal - discount);
  const paid = Math.min(total, Math.max(0, num(inv.paidAmount)));
  const due = Math.max(0, total - paid);
  let status = 'Unpaid';
  if (total === 0 || due === 0) status = 'Paid';
  else if (paid > 0) status = 'Partially Paid';
  return { subtotal, discount, total, paid, due, status };
}

function nextCode(prefix, list, field = 'code', start = 1001) {
  let max = start - 1;
  list.forEach((item) => {
    const match = String(item[field] || '').match(/(\d+)$/);
    if (match) {
      const n = parseInt(match[1], 10);
      if (n > max) max = n;
    }
  });
  return `${prefix}-${max + 1}`;
}

function uid(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function statusClass(status) {
  const s = String(status || '').toLowerCase();
  if (['completed', 'paid', 'available', 'confirmed', 'normal'].includes(s)) return 'status-success';
  if (['scheduled', 'partially paid', 'in progress', 'pending', 'low'].includes(s)) return 'status-warning';
  if (['cancelled', 'unpaid', 'occupied', 'critical', 'high'].includes(s)) return 'status-danger';
  return 'status-info';
}

/* Rich Realistic Demo Dataset */
function createSeedData() {
  const today = isoDateOffset(0);
  const departments = [
    { id: 'dep_card', code: 'DEP-01', name: 'Cardiology', head: 'Dr. Arvind Patel', location: 'Wing A · Floor 3', phone: 'Ext. 301', description: 'Comprehensive heart diagnostics, interventional care, and cardiac rehabilitation.' },
    { id: 'dep_neur', code: 'DEP-02', name: 'Neurology', head: 'Dr. Nandini Reddy', location: 'Wing A · Floor 4', phone: 'Ext. 401', description: 'Stroke prevention, epilepsy management, and neuromuscular consultations.' },
    { id: 'dep_orth', code: 'DEP-03', name: 'Orthopedics', head: 'Dr. Michael Chen', location: 'Wing B · Floor 2', phone: 'Ext. 204', description: 'Joint reconstruction, sports trauma care, and spine rehabilitation.' },
    { id: 'dep_pedi', code: 'DEP-04', name: 'Pediatrics', head: 'Dr. Clara Bennett', location: 'Wing C · Floor 1', phone: 'Ext. 108', description: 'Neonatal wellness, pediatric immunizations, and adolescent medicine.' },
    { id: 'dep_derm', code: 'DEP-05', name: 'Dermatology', head: 'Dr. Farhana Rahman', location: 'Wing B · Floor 3', phone: 'Ext. 312', description: 'Clinical dermatology, allergy testing, and restorative skin therapy.' },
    { id: 'dep_gyne', code: 'DEP-06', name: 'Gynecology', head: 'Dr. Sofia Morales', location: 'Wing C · Floor 2', phone: 'Ext. 220', description: 'Maternal wellness, prenatal monitoring, and women’s surgical care.' },
    { id: 'dep_genm', code: 'DEP-07', name: 'General Medicine', head: 'Dr. Tariq Hasan', location: 'Main Block · Floor 1', phone: 'Ext. 115', description: 'Internal medicine, chronic illness care, and preventive health checks.' },
    { id: 'dep_emer', code: 'DEP-08', name: 'Emergency', head: 'Dr. Imran Chowdhury', location: 'Ground Floor · North Gate', phone: 'Ext. 911', description: '24/7 acute triage, resuscitation bays, and trauma stabilization.' },
    { id: 'dep_dent', code: 'DEP-09', name: 'Dentistry', head: 'Dr. Tariq Hasan', location: 'Wing B · Floor 1', phone: 'Ext. 140', description: 'Oral surgery, endodontics, and restorative dental procedures.' },
    { id: 'dep_rad', code: 'DEP-10', name: 'Radiology', head: 'Dr. Michael Chen', location: 'Ground Floor · West Wing', phone: 'Ext. 190', description: 'Digital X-ray, ultrasound, CT, and high-field MRI imaging services.' },
  ];

  const doctors = [
    { id: 'doc_1', code: 'DR-201', name: 'Dr. Arvind Patel', image: ASSET_IMAGES.docPatel, specialization: 'Interventional Cardiology', departmentId: 'dep_card', qualification: 'MBBS, MD, FACC', experience: 18, phone: '+880 1711-220401', email: 'arvind.patel@lunacare.org', fee: 1800, days: 'Sun, Mon, Wed, Thu', time: '09:00 - 15:00' },
    { id: 'doc_2', code: 'DR-202', name: 'Dr. Nandini Reddy', image: ASSET_IMAGES.docReddy, specialization: 'Clinical Neurology', departmentId: 'dep_neur', qualification: 'MBBS, DM (Neurology)', experience: 13, phone: '+880 1711-220402', email: 'nandini.reddy@lunacare.org', fee: 1600, days: 'Sat, Mon, Tue, Thu', time: '10:00 - 16:00' },
    { id: 'doc_3', code: 'DR-203', name: 'Dr. Clara Bennett', image: ASSET_IMAGES.docBennett, specialization: 'Developmental Pediatrics', departmentId: 'dep_pedi', qualification: 'MBBS, DCH, MRCPCH', experience: 11, phone: '+880 1711-220403', email: 'clara.bennett@lunacare.org', fee: 1200, days: 'Sun, Tue, Wed, Sat', time: '08:30 - 14:30' },
    { id: 'doc_4', code: 'DR-204', name: 'Dr. Michael Chen', image: ASSET_IMAGES.docChen, specialization: 'Orthopedic & Spine Surgery', departmentId: 'dep_orth', qualification: 'MBBS, MS (Ortho)', experience: 14, phone: '+880 1711-220404', email: 'michael.chen@lunacare.org', fee: 1700, days: 'Sun, Mon, Wed, Fri', time: '11:00 - 17:00' },
    { id: 'doc_5', code: 'DR-205', name: 'Dr. Farhana Rahman', image: '', specialization: 'Medical Dermatology', departmentId: 'dep_derm', qualification: 'MBBS, DDV, FCPS', experience: 9, phone: '+880 1711-220405', email: 'farhana.rahman@lunacare.org', fee: 1100, days: 'Sat, Mon, Wed', time: '14:00 - 20:00' },
    { id: 'doc_6', code: 'DR-206', name: 'Dr. Sofia Morales', image: '', specialization: 'Obstetrics & Gynecology', departmentId: 'dep_gyne', qualification: 'MBBS, MS (OB/GYN)', experience: 12, phone: '+880 1711-220406', email: 'sofia.morales@lunacare.org', fee: 1500, days: 'Sun, Tue, Thu', time: '09:30 - 15:30' },
    { id: 'doc_7', code: 'DR-207', name: 'Dr. Tariq Hasan', image: '', specialization: 'Internal Medicine', departmentId: 'dep_genm', qualification: 'MBBS, FCPS (Medicine)', experience: 15, phone: '+880 1711-220407', email: 'tariq.hasan@lunacare.org', fee: 1000, days: 'Sat - Thu', time: '09:00 - 17:00' },
    { id: 'doc_8', code: 'DR-208', name: 'Dr. Imran Chowdhury', image: '', specialization: 'Emergency & Critical Care', departmentId: 'dep_emer', qualification: 'MBBS, MRCEM', experience: 10, phone: '+880 1711-220408', email: 'imran.chowdhury@lunacare.org', fee: 1400, days: 'Daily (On-Call Roster)', time: '08:00 - 20:00' },
  ];

  const patients = [
    { id: 'pat_1', code: 'PT-1001', name: 'Anika Tabassum', age: 34, gender: 'Female', dob: '1992-04-12', bloodGroup: 'A+', phone: '+880 1812-304101', email: 'anika.t@mail.com', address: 'House 14, Road 7, Dhanmondi, Dhaka', emergencyContact: 'Rafiq Tabassum (+880 1812-304199)', medicalHistory: 'Seasonal asthma, mild iron deficiency', allergies: 'Penicillin', registeredDate: isoDateOffset(-140) },
    { id: 'pat_2', code: 'PT-1002', name: 'Kamrul Islam', age: 58, gender: 'Male', dob: '1968-09-21', bloodGroup: 'O+', phone: '+880 1715-882201', email: 'kamrul.islam@mail.com', address: 'Block C, Banani, Dhaka', emergencyContact: 'Nusrat Islam (+880 1715-882209)', medicalHistory: 'Hypertension, Type 2 Diabetes', allergies: 'None known', registeredDate: isoDateOffset(-120) },
    { id: 'pat_3', code: 'PT-1003', name: 'Mehedi Hasan', age: 42, gender: 'Male', dob: '1984-01-30', bloodGroup: 'B+', phone: '+880 1911-445512', email: 'mehedi.h@mail.com', address: 'Sector 4, Uttara, Dhaka', emergencyContact: 'Sadia Hasan (+880 1911-445590)', medicalHistory: 'Prior right meniscus repair (2022)', allergies: 'Ibuprofen', registeredDate: isoDateOffset(-92) },
    { id: 'pat_4', code: 'PT-1004', name: 'Maliha Chowdhury', age: 8, gender: 'Female', dob: '2018-07-15', bloodGroup: 'AB+', phone: '+880 1610-771122', email: 'parent.maliha@mail.com', address: 'Road 11, Gulshan 1, Dhaka', emergencyContact: 'Reza Chowdhury (+880 1610-771100)', medicalHistory: 'Routine pediatric checkups', allergies: 'Peanuts', registeredDate: isoDateOffset(-75) },
    { id: 'pat_5', code: 'PT-1005', name: 'Sajjad Hossain', age: 64, gender: 'Male', dob: '1962-11-03', bloodGroup: 'O-', phone: '+880 1718-990123', email: 'sajjad.h@mail.com', address: 'Mirpur DOHS, Dhaka', emergencyContact: 'Fariha Hossain (+880 1718-990124)', medicalHistory: 'Coronary artery disease, hyperlipidemia', allergies: 'Sulfa drugs', registeredDate: isoDateOffset(-58) },
    { id: 'pat_6', code: 'PT-1006', name: 'Tasnim Akter', age: 29, gender: 'Female', dob: '1997-02-19', bloodGroup: 'B-', phone: '+880 1819-550331', email: 'tasnim.a@mail.com', address: 'Bashundhara R/A, Dhaka', emergencyContact: 'Imtiaz Karim (+880 1819-550332)', medicalHistory: 'Migraine with aura', allergies: 'None known', registeredDate: isoDateOffset(-42) },
    { id: 'pat_7', code: 'PT-1007', name: 'Rafiqul Alam', age: 51, gender: 'Male', dob: '1975-06-08', bloodGroup: 'A+', phone: '+880 1712-667788', email: 'rafiqul.a@mail.com', address: 'Mohammadpur, Dhaka', emergencyContact: 'Shirin Alam (+880 1712-667700)', medicalHistory: 'Lumbar disc bulge (L4-L5)', allergies: 'Latex', registeredDate: isoDateOffset(-29) },
    { id: 'pat_8', code: 'PT-1008', name: 'Nadia Sultana', age: 31, gender: 'Female', dob: '1995-10-25', bloodGroup: 'O+', phone: '+880 1920-334455', email: 'nadia.s@mail.com', address: 'Lalmatia, Dhaka', emergencyContact: 'Arif Rahman (+880 1920-334400)', medicalHistory: 'Prenatal care (Trimester 2)', allergies: 'None known', registeredDate: isoDateOffset(-16) },
    { id: 'pat_9', code: 'PT-1009', name: 'Tanvir Ahmed', age: 25, gender: 'Male', dob: '2001-03-11', bloodGroup: 'A-', phone: '+880 1755-221199', email: 'tanvir.ahmed@mail.com', address: 'Niketan, Gulshan, Dhaka', emergencyContact: 'Salma Ahmed (+880 1755-221101)', medicalHistory: 'Atopic dermatitis', allergies: 'Dust mites', registeredDate: isoDateOffset(-9) },
    { id: 'pat_10', code: 'PT-1010', name: 'Humayra Kabir', age: 47, gender: 'Female', dob: '1979-08-14', bloodGroup: 'AB-', phone: '+880 1833-909011', email: 'humayra.k@mail.com', address: 'Baridhara, Dhaka', emergencyContact: 'Zafar Kabir (+880 1833-909012)', medicalHistory: 'Hypothyroidism (managed)', allergies: 'Shellfish', registeredDate: isoDateOffset(-4) },
    { id: 'pat_11', code: 'PT-1011', name: 'Ayan Mahmud', age: 12, gender: 'Male', dob: '2014-05-02', bloodGroup: 'B+', phone: '+880 1766-102030', email: 'parent.ayan@mail.com', address: 'Eskaton Garden, Dhaka', emergencyContact: 'Nasima Mahmud (+880 1766-102031)', medicalHistory: 'Left forearm fracture healing', allergies: 'None known', registeredDate: isoDateOffset(-2) },
    { id: 'pat_12', code: 'PT-1012', name: 'Jannatul Ferdous', age: 38, gender: 'Female', dob: '1988-12-01', bloodGroup: 'O+', phone: '+880 1844-778899', email: 'jannat.f@mail.com', address: 'Shantinagar, Dhaka', emergencyContact: 'Mahfuz Alam (+880 1844-778800)', medicalHistory: 'Essential tremor evaluation', allergies: 'None known', registeredDate: today },
  ];

  const appointments = [
    { id: 'apt_1', code: 'APT-3001', patientId: 'pat_2', doctorId: 'doc_1', departmentId: 'dep_card', date: today, time: '09:30', status: 'Confirmed', reason: 'Blood pressure & ECG follow-up' },
    { id: 'apt_2', code: 'APT-3002', patientId: 'pat_6', doctorId: 'doc_2', departmentId: 'dep_neur', date: today, time: '10:30', status: 'Scheduled', reason: 'Recurring migraine assessment' },
    { id: 'apt_3', code: 'APT-3003', patientId: 'pat_4', doctorId: 'doc_3', departmentId: 'dep_pedi', date: today, time: '11:00', status: 'Confirmed', reason: 'Annual growth & vaccination review' },
    { id: 'apt_4', code: 'APT-3004', patientId: 'pat_7', doctorId: 'doc_4', departmentId: 'dep_orth', date: today, time: '13:30', status: 'Scheduled', reason: 'Lumbar MRI review & physio plan' },
    { id: 'apt_5', code: 'APT-3005', patientId: 'pat_1', doctorId: 'doc_7', departmentId: 'dep_genm', date: today, time: '15:00', status: 'Completed', reason: 'Fatigue & iron panel review' },
    { id: 'apt_6', code: 'APT-3006', patientId: 'pat_8', doctorId: 'doc_6', departmentId: 'dep_gyne', date: isoDateOffset(1), time: '10:00', status: 'Confirmed', reason: 'Routine prenatal ultrasound' },
    { id: 'apt_7', code: 'APT-3007', patientId: 'pat_9', doctorId: 'doc_5', departmentId: 'dep_derm', date: isoDateOffset(1), time: '16:00', status: 'Scheduled', reason: 'Eczema flare-up consultation' },
    { id: 'apt_8', code: 'APT-3008', patientId: 'pat_5', doctorId: 'doc_1', departmentId: 'dep_card', date: isoDateOffset(2), time: '09:00', status: 'Confirmed', reason: 'Post-stent lipid management' },
    { id: 'apt_9', code: 'APT-3009', patientId: 'pat_11', doctorId: 'doc_4', departmentId: 'dep_orth', date: isoDateOffset(3), time: '12:00', status: 'Scheduled', reason: 'Cast check & follow-up X-ray' },
    { id: 'apt_10', code: 'APT-3010', patientId: 'pat_12', doctorId: 'doc_2', departmentId: 'dep_neur', date: isoDateOffset(4), time: '14:00', status: 'Scheduled', reason: 'Initial neurological consultation' },
    { id: 'apt_11', code: 'APT-3011', patientId: 'pat_3', doctorId: 'doc_4', departmentId: 'dep_orth', date: isoDateOffset(-5), time: '11:30', status: 'Completed', reason: 'Right knee mobility check' },
    { id: 'apt_12', code: 'APT-3012', patientId: 'pat_10', doctorId: 'doc_7', departmentId: 'dep_genm', date: isoDateOffset(-3), time: '10:00', status: 'Completed', reason: 'Thyroid panel follow-up' },
    { id: 'apt_13', code: 'APT-3013', patientId: 'pat_5', doctorId: 'doc_8', departmentId: 'dep_emer', date: isoDateOffset(-7), time: '19:30', status: 'Completed', reason: 'Chest discomfort triage' },
    { id: 'apt_14', code: 'APT-3014', patientId: 'pat_2', doctorId: 'doc_7', departmentId: 'dep_genm', date: isoDateOffset(-12), time: '14:30', status: 'Cancelled', reason: 'Rescheduled to Cardiology' },
  ];

  const beds = [
    { id: 'bed_1', code: 'ICU-01', ward: 'ICU', room: 'Floor 4 · Bay A', dailyRate: 12000, patientId: 'pat_5', admittedDate: isoDateOffset(-6) },
    { id: 'bed_2', code: 'ICU-02', ward: 'ICU', room: 'Floor 4 · Bay A', dailyRate: 12000, patientId: 'pat_2', admittedDate: isoDateOffset(-2) },
    { id: 'bed_3', code: 'ICU-03', ward: 'ICU', room: 'Floor 4 · Bay B', dailyRate: 12000, patientId: '', admittedDate: '' },
    { id: 'bed_4', code: 'ICU-04', ward: 'ICU', room: 'Floor 4 · Bay B', dailyRate: 12000, patientId: '', admittedDate: '' },
    { id: 'bed_5', code: 'ICU-05', ward: 'ICU', room: 'Floor 4 · Bay C', dailyRate: 12000, patientId: '', admittedDate: '' },
    { id: 'bed_6', code: 'ICU-06', ward: 'ICU', room: 'Floor 4 · Bay C', dailyRate: 12000, patientId: '', admittedDate: '' },
    { id: 'bed_7', code: 'GW-101', ward: 'General Ward', room: 'Ward 2 North', dailyRate: 2200, patientId: 'pat_7', admittedDate: isoDateOffset(-4) },
    { id: 'bed_8', code: 'GW-102', ward: 'General Ward', room: 'Ward 2 North', dailyRate: 2200, patientId: 'pat_11', admittedDate: isoDateOffset(-2) },
    { id: 'bed_9', code: 'GW-103', ward: 'General Ward', room: 'Ward 2 North', dailyRate: 2200, patientId: '', admittedDate: '' },
    { id: 'bed_10', code: 'GW-104', ward: 'General Ward', room: 'Ward 2 North', dailyRate: 2200, patientId: '', admittedDate: '' },
    { id: 'bed_11', code: 'GW-105', ward: 'General Ward', room: 'Ward 2 South', dailyRate: 2200, patientId: 'pat_3', admittedDate: isoDateOffset(-3) },
    { id: 'bed_12', code: 'GW-106', ward: 'General Ward', room: 'Ward 2 South', dailyRate: 2200, patientId: '', admittedDate: '' },
    { id: 'bed_13', code: 'GW-107', ward: 'General Ward', room: 'Ward 2 South', dailyRate: 2200, patientId: '', admittedDate: '' },
    { id: 'bed_14', code: 'GW-108', ward: 'General Ward', room: 'Ward 2 South', dailyRate: 2200, patientId: '', admittedDate: '' },
    { id: 'bed_15', code: 'GW-109', ward: 'General Ward', room: 'Ward 2 East', dailyRate: 2200, patientId: '', admittedDate: '' },
    { id: 'bed_16', code: 'GW-110', ward: 'General Ward', room: 'Ward 2 East', dailyRate: 2200, patientId: '', admittedDate: '' },
    { id: 'bed_17', code: 'PR-201', ward: 'Private Room', room: 'Suite Wing · 3F', dailyRate: 6500, patientId: 'pat_8', admittedDate: isoDateOffset(-1) },
    { id: 'bed_18', code: 'PR-202', ward: 'Private Room', room: 'Suite Wing · 3F', dailyRate: 6500, patientId: 'pat_10', admittedDate: isoDateOffset(-3) },
    { id: 'bed_19', code: 'PR-203', ward: 'Private Room', room: 'Suite Wing · 3F', dailyRate: 6500, patientId: '', admittedDate: '' },
    { id: 'bed_20', code: 'PR-204', ward: 'Private Room', room: 'Suite Wing · 3F', dailyRate: 6500, patientId: '', admittedDate: '' },
    { id: 'bed_21', code: 'PR-205', ward: 'Private Room', room: 'Suite Wing · 5F', dailyRate: 8500, patientId: 'pat_1', admittedDate: isoDateOffset(-1) },
    { id: 'bed_22', code: 'PR-206', ward: 'Private Room', room: 'Suite Wing · 5F', dailyRate: 8500, patientId: '', admittedDate: '' },
    { id: 'bed_23', code: 'PR-207', ward: 'Private Room', room: 'Suite Wing · 5F', dailyRate: 8500, patientId: '', admittedDate: '' },
    { id: 'bed_24', code: 'PR-208', ward: 'Private Room', room: 'Suite Wing · 5F', dailyRate: 8500, patientId: '', admittedDate: '' },
  ];

  const records = [
    { id: 'rec_1', code: 'MR-4001', patientId: 'pat_5', doctorId: 'doc_1', diagnosis: 'Stable Angina with Mild Dyslipidemia', medicines: 'Aspirin 75mg, Atorvastatin 20mg, Bisoprolol 2.5mg', treatment: 'Continuous cardiac telemetry, low-sodium diet, staged stress echocardiogram scheduled.', notes: 'Patient stable overnight; chest discomfort resolved after medication titration.', examDate: isoDateOffset(-5), followUpDate: isoDateOffset(14) },
    { id: 'rec_2', code: 'MR-4002', patientId: 'pat_2', doctorId: 'doc_1', diagnosis: 'Stage 2 Essential Hypertension', medicines: 'Losartan 50mg, Amlodipine 5mg, Metformin 500mg', treatment: 'Ambulatory BP monitoring, renal electrolyte baseline check.', notes: 'Morning BP 152/94 improving to 136/84 on adjusted regimen.', examDate: isoDateOffset(-2), followUpDate: isoDateOffset(10) },
    { id: 'rec_3', code: 'MR-4003', patientId: 'pat_6', doctorId: 'doc_2', diagnosis: 'Episodic Migraine with Visual Aura', medicines: 'Sumatriptan 50mg PRN, Propranolol 40mg', treatment: 'Sleep hygiene guidance, headache diary, MRI brain rule-out normal.', notes: 'Reduced episode frequency over last 3 weeks.', examDate: isoDateOffset(-8), followUpDate: isoDateOffset(20) },
    { id: 'rec_4', code: 'MR-4004', patientId: 'pat_7', doctorId: 'doc_4', diagnosis: 'Lumbar Disc Herniation (L4–L5)', medicines: 'Etoricoxib 60mg, Methylcobalamin 1500mcg', treatment: 'Conservative lumbar traction, guided physiotherapy 3x weekly.', notes: 'No motor deficit; mild radiculopathy improving.', examDate: isoDateOffset(-4), followUpDate: isoDateOffset(12) },
    { id: 'rec_5', code: 'MR-4005', patientId: 'pat_1', doctorId: 'doc_7', diagnosis: 'Iron Deficiency Anemia (Mild)', medicines: 'Ferrous Sulfate 200mg, Vitamin C 500mg', treatment: 'Oral iron supplementation for 12 weeks with dietary counseling.', notes: 'Hemoglobin 10.6 g/dL; repeat CBC planned in 6 weeks.', examDate: today, followUpDate: isoDateOffset(42) },
    { id: 'rec_6', code: 'MR-4006', patientId: 'pat_8', doctorId: 'doc_6', diagnosis: 'Healthy Second-Trimester Pregnancy', medicines: 'Folic Acid 400mcg, Prenatal Multivitamin, Calcium 500mg', treatment: 'Routine obstetric monitoring and anomaly scan normal.', notes: 'Fetal heart rate 146 bpm; mother reports good energy.', examDate: isoDateOffset(-1), followUpDate: isoDateOffset(28) },
  ];

  const prescriptions = [
    {
      id: 'rx_1',
      code: 'RX-5001',
      patientId: 'pat_5',
      doctorId: 'doc_1',
      diagnosis: 'Coronary Artery Disease — Secondary Prevention',
      date: isoDateOffset(-5),
      notes: 'Monitor blood pressure twice daily. Avoid strenuous exertion for 2 weeks.',
      medicines: [
        { name: 'Aspirin (Enteric Coated)', dosage: '75 mg', frequency: 'Once daily', duration: '30 days', instructions: 'After lunch' },
        { name: 'Atorvastatin', dosage: '20 mg', frequency: 'Once daily', duration: '30 days', instructions: 'At bedtime' },
        { name: 'Bisoprolol', dosage: '2.5 mg', frequency: 'Once daily', duration: '30 days', instructions: 'In the morning' },
      ],
    },
    {
      id: 'rx_2',
      code: 'RX-5002',
      patientId: 'pat_1',
      doctorId: 'doc_7',
      diagnosis: 'Mild Iron Deficiency Anemia',
      date: today,
      notes: 'Pair iron intake with citrus or vitamin C for optimal absorption.',
      medicines: [
        { name: 'Ferrous Sulfate', dosage: '200 mg', frequency: 'Twice daily', duration: '60 days', instructions: '30 min before meals' },
        { name: 'Ascorbic Acid (Vitamin C)', dosage: '500 mg', frequency: 'Once daily', duration: '60 days', instructions: 'With morning iron dose' },
      ],
    },
    {
      id: 'rx_3',
      code: 'RX-5003',
      patientId: 'pat_6',
      doctorId: 'doc_2',
      diagnosis: 'Migraine Prophylaxis & Acute Relief',
      date: isoDateOffset(-8),
      notes: 'Maintain hydration and regular sleep schedule.',
      medicines: [
        { name: 'Propranolol', dosage: '40 mg', frequency: 'Once daily', duration: '30 days', instructions: 'Evening meal' },
        { name: 'Sumatriptan', dosage: '50 mg', frequency: 'As needed', duration: '10 tabs', instructions: 'At onset of aura' },
      ],
    },
    {
      id: 'rx_4',
      code: 'RX-5004',
      patientId: 'pat_4',
      doctorId: 'doc_3',
      diagnosis: 'Seasonal Allergic Rhinitis (Pediatric)',
      date: isoDateOffset(-3),
      notes: 'Saline nasal mist before sleep.',
      medicines: [
        { name: 'Cetirizine Syrup', dosage: '5 mL', frequency: 'Once daily', duration: '10 days', instructions: 'Before bedtime' },
      ],
    },
  ];

  const labTests = [
    { id: 'lt_1', name: 'CBC', category: 'Hematology', price: 650, unit: 'Panel', normalRange: 'WBC 4-11, Hb 12-16 g/dL' },
    { id: 'lt_2', name: 'Blood Sugar', category: 'Biochemistry', price: 350, unit: 'mg/dL', normalRange: 'Fasting 70 - 100' },
    { id: 'lt_3', name: 'Urine Test', category: 'Urinalysis', price: 400, unit: 'Routine', normalRange: 'Clear, pH 5.0-7.5' },
    { id: 'lt_4', name: 'Lipid Profile', category: 'Lipid & Cardiac', price: 1200, unit: 'mg/dL', normalRange: 'LDL < 100, HDL > 40' },
    { id: 'lt_5', name: 'Liver Function Test', category: 'Biochemistry', price: 1400, unit: 'U/L', normalRange: 'ALT 7-55, AST 8-48' },
    { id: 'lt_6', name: 'Kidney Function Test', category: 'Biochemistry', price: 1300, unit: 'mg/dL', normalRange: 'Creatinine 0.6-1.2' },
    { id: 'lt_7', name: 'Thyroid Panel (TSH)', category: 'Endocrinology', price: 1100, unit: 'mIU/L', normalRange: '0.4 - 4.0' },
    { id: 'lt_8', name: 'Troponin-I', category: 'Lipid & Cardiac', price: 1800, unit: 'ng/mL', normalRange: '< 0.04' },
  ];

  const labRequests = [
    { id: 'lr_1', code: 'LAB-7001', patientId: 'pat_5', doctorId: 'doc_1', testId: 'lt_4', requestDate: isoDateOffset(-5), status: 'Completed', resultValue: 'Total 178, LDL 96, HDL 48 mg/dL', flag: 'Normal', notes: 'Well within target range on statin therapy.' },
    { id: 'lr_2', code: 'LAB-7002', patientId: 'pat_1', doctorId: 'doc_7', testId: 'lt_1', requestDate: isoDateOffset(-1), status: 'Completed', resultValue: 'Hb 10.6 g/dL, WBC 6.8, Plt 245k', flag: 'Low', notes: 'Mild microcytic anemia consistent with clinical exam.' },
    { id: 'lr_3', code: 'LAB-7003', patientId: 'pat_2', doctorId: 'doc_1', testId: 'lt_6', requestDate: today, status: 'In Progress', resultValue: '', flag: 'Normal', notes: 'Sample collected at 08:20.' },
    { id: 'lr_4', code: 'LAB-7004', patientId: 'pat_10', doctorId: 'doc_7', testId: 'lt_7', requestDate: isoDateOffset(-3), status: 'Completed', resultValue: '2.4 mIU/L', flag: 'Normal', notes: 'Optimal thyroid replacement level.' },
    { id: 'lr_5', code: 'LAB-7005', patientId: 'pat_2', doctorId: 'doc_1', testId: 'lt_2', requestDate: today, status: 'Pending', resultValue: '', flag: 'Normal', notes: 'Fasting sample requested.' },
    { id: 'lr_6', code: 'LAB-7006', patientId: 'pat_5', doctorId: 'doc_8', testId: 'lt_8', requestDate: isoDateOffset(-7), status: 'Completed', resultValue: '0.01 ng/mL', flag: 'Normal', notes: 'Negative for acute myocardial injury.' },
  ];

  const invoices = [
    { id: 'inv_1', code: 'INV-8001', patientId: 'pat_5', doctorId: 'doc_1', date: isoDateOffset(-120), consultationFee: 1800, roomCharges: 36000, medicineCharges: 6400, labCharges: 3000, otherCharges: 2200, discount: 1400, paidAmount: 48000, notes: 'ICU Cardiac Care Package' },
    { id: 'inv_2', code: 'INV-8002', patientId: 'pat_3', doctorId: 'doc_4', date: isoDateOffset(-90), consultationFee: 1700, roomCharges: 13200, medicineCharges: 3400, labCharges: 1800, otherCharges: 1500, discount: 600, paidAmount: 21000, notes: 'Orthopedic Inpatient' },
    { id: 'inv_3', code: 'INV-8003', patientId: 'pat_6', doctorId: 'doc_2', date: isoDateOffset(-60), consultationFee: 1600, roomCharges: 0, medicineCharges: 1200, labCharges: 2400, otherCharges: 0, discount: 200, paidAmount: 5000, notes: 'Neurology OPD' },
    { id: 'inv_4', code: 'INV-8004', patientId: 'pat_10', doctorId: 'doc_7', date: isoDateOffset(-32), consultationFee: 1000, roomCharges: 19500, medicineCharges: 2800, labCharges: 2500, otherCharges: 800, discount: 600, paidAmount: 26000, notes: 'Private Room Stay' },
    { id: 'inv_5', code: 'INV-8005', patientId: 'pat_2', doctorId: 'doc_1', date: isoDateOffset(-10), consultationFee: 1800, roomCharges: 24000, medicineCharges: 5200, labCharges: 3200, otherCharges: 1800, discount: 1000, paidAmount: 20000, notes: 'ICU Monitoring — Partial payment' },
    { id: 'inv_6', code: 'INV-8006', patientId: 'pat_7', doctorId: 'doc_4', date: isoDateOffset(-4), consultationFee: 1700, roomCharges: 8800, medicineCharges: 2100, labCharges: 1400, otherCharges: 1200, discount: 200, paidAmount: 5000, notes: 'General Ward + Physiotherapy' },
    { id: 'inv_7', code: 'INV-8007', patientId: 'pat_8', doctorId: 'doc_6', date: isoDateOffset(-1), consultationFee: 1500, roomCharges: 6500, medicineCharges: 950, labCharges: 1100, otherCharges: 0, discount: 0, paidAmount: 10050, notes: 'Maternity Private Suite' },
    { id: 'inv_8', code: 'INV-8008', patientId: 'pat_1', doctorId: 'doc_7', date: today, consultationFee: 1000, roomCharges: 8500, medicineCharges: 1400, labCharges: 650, otherCharges: 450, discount: 0, paidAmount: 0, notes: 'Observation stay & CBC lab' },
  ];

  const staff = [
    { id: 'stf_1', code: 'STF-501', name: 'Shamima Akter', role: 'Nurse', departmentId: 'dep_card', phone: '+880 1721-100101', salary: 38000, joiningDate: '2021-03-14' },
    { id: 'stf_2', code: 'STF-502', name: 'Rakibul Hasan', role: 'Lab Technician', departmentId: 'dep_rad', phone: '+880 1721-100102', salary: 34000, joiningDate: '2022-01-08' },
    { id: 'stf_3', code: 'STF-503', name: 'Mehnaz Karim', role: 'Pharmacist', departmentId: 'dep_genm', phone: '+880 1721-100103', salary: 42000, joiningDate: '2020-07-22' },
    { id: 'stf_4', code: 'STF-504', name: 'Ashraful Alam', role: 'Receptionist', departmentId: 'dep_genm', phone: '+880 1721-100104', salary: 26000, joiningDate: '2023-05-01' },
    { id: 'stf_5', code: 'STF-505', name: 'Nusrat Jahan', role: 'Nurse', departmentId: 'dep_pedi', phone: '+880 1721-100105', salary: 37500, joiningDate: '2021-11-19' },
    { id: 'stf_6', code: 'STF-506', name: 'Faisal Mahmud', role: 'Admin Officer', departmentId: 'dep_emer', phone: '+880 1721-100106', salary: 48000, joiningDate: '2019-09-10' },
    { id: 'stf_7', code: 'STF-507', name: 'Sabrina Chowdhury', role: 'Nurse', departmentId: 'dep_neur', phone: '+880 1721-100107', salary: 39000, joiningDate: '2022-06-15' },
    { id: 'stf_8', code: 'STF-508', name: 'Kazi Towhid', role: 'Ward Coordinator', departmentId: 'dep_orth', phone: '+880 1721-100108', salary: 31000, joiningDate: '2023-02-01' },
  ];

  return {
    settings: {
      hospitalName: 'LunaCare Medical Center',
      shortName: 'LunaCare',
      address: '28 Crescent Avenue, Gulshan 2, Dhaka 1212, Bangladesh',
      phone: '+880 2-5504-8820',
      email: 'care@lunacaremedical.org',
      currency: 'BDT',
      theme: 'moonlight',
      logoDataUrl: '',
    },
    departments,
    doctors,
    patients,
    appointments,
    beds,
    records,
    prescriptions,
    labTests,
    labRequests,
    invoices,
    staff,
  };
}

/* Global Reactive State */
let db = loadDatabase();
const ui = {
  route: 'dashboard',
  sidebarCollapsed: false,
  search: {},
  filters: {
    patientBlood: '',
    patientAdmission: '',
    doctorDept: '',
    apptStatus: '',
    apptDate: '',
    bedWard: '',
    bedStatus: '',
    recordPatient: '',
    labStatus: '',
    labCategory: '',
    labTab: 'requests',
    billStatus: '',
    staffRole: '',
    reportRange: 'all',
  },
};

function loadDatabase() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seed = createSeedData();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw);
    const seed = createSeedData();
    const doctors = Array.isArray(parsed.doctors) ? parsed.doctors : seed.doctors;
    let migrated = false;
    doctors.forEach((doc) => {
      if (!doc || typeof doc.image !== 'string') return;
      for (const [legacyKey, nextPath] of Object.entries(LEGACY_IMAGE_MAP)) {
        if (doc.image.includes(legacyKey)) {
          doc.image = nextPath;
          migrated = true;
        }
      }
    });
    const result = {
      settings: { ...seed.settings, ...(parsed.settings || {}) },
      departments: Array.isArray(parsed.departments) ? parsed.departments : seed.departments,
      doctors,
      patients: Array.isArray(parsed.patients) ? parsed.patients : seed.patients,
      appointments: Array.isArray(parsed.appointments) ? parsed.appointments : seed.appointments,
      beds: Array.isArray(parsed.beds) ? parsed.beds : seed.beds,
      records: Array.isArray(parsed.records) ? parsed.records : seed.records,
      prescriptions: Array.isArray(parsed.prescriptions) ? parsed.prescriptions : seed.prescriptions,
      labTests: Array.isArray(parsed.labTests) ? parsed.labTests : seed.labTests,
      labRequests: Array.isArray(parsed.labRequests) ? parsed.labRequests : seed.labRequests,
      invoices: Array.isArray(parsed.invoices) ? parsed.invoices : seed.invoices,
      staff: Array.isArray(parsed.staff) ? parsed.staff : seed.staff,
    };
    if (migrated) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(result)); } catch {}
    }
    return result;
  } catch {
    const seed = createSeedData();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(seed)); } catch {}
    return seed;
  }
}

function saveDatabase() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    toast('Storage quota reached. Please export a backup and free space.', 'error');
  }
}

/* Lookup helpers */
const getPatient = (id) => db.patients.find((p) => p.id === id);
const getDoctor = (id) => db.doctors.find((d) => d.id === id);
const getDept = (id) => db.departments.find((d) => d.id === id);
const getLabTest = (id) => db.labTests.find((t) => t.id === id);
const getPatientBed = (patientId) => db.beds.find((b) => b.patientId === patientId);

/* Theme Application */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme || 'moonlight');
}

function cssVar(name, fallback = '#A9C7E8') {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

/* ==========================================================================
   UI Primitives: Toasts, Modals, Confirmations, Avatars & Empty States
   ========================================================================== */

function toast(message, type = 'success') {
  const root = document.getElementById('toastRoot');
  if (!root) return;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  const icon = type === 'error' ? ICONS.alert : type === 'info' ? ICONS.clock : ICONS.check;
  el.innerHTML = `<span class="toast-icon">${icon}</span><span>${esc(message)}</span>`;
  root.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'opacity 180ms ease, transform 180ms ease';
    setTimeout(() => el.remove(), 190);
  }, 3200);
}

let activeModalClose = null;

function openModal({ title, subtitle = '', bodyHtml, footerHtml = '', size = '', onMount = null }) {
  const root = document.getElementById('modalRoot');
  root.innerHTML = `
    <div class="modal-panel ${size}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      <div class="modal-header">
        <div>
          <h3 class="modal-title">${esc(title)}</h3>
          ${subtitle ? `<p class="modal-subtitle">${esc(subtitle)}</p>` : ''}
        </div>
        <button type="button" class="icon-btn" data-action="close-modal" aria-label="Close dialog">${ICONS.close}</button>
      </div>
      <div class="modal-body">${bodyHtml}</div>
      ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ''}
    </div>
  `;
  root.hidden = false;
  root.setAttribute('aria-hidden', 'false');
  activeModalClose = closeModal;
  if (typeof onMount === 'function') onMount(root);
  const firstInput = root.querySelector('input, select, textarea');
  if (firstInput) setTimeout(() => firstInput.focus(), 40);
}

function closeModal() {
  const root = document.getElementById('modalRoot');
  root.hidden = true;
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = '';
  activeModalClose = null;
}

function confirmAction({ title, message, confirmLabel = 'Confirm', danger = true, onConfirm }) {
  const root = document.getElementById('confirmRoot');
  root.innerHTML = `
    <div class="modal-panel sm" role="alertdialog" aria-modal="true" aria-label="${esc(title)}">
      <div class="modal-header">
        <h3 class="modal-title">${esc(title)}</h3>
        <button type="button" class="icon-btn" data-action="close-confirm" aria-label="Cancel">${ICONS.close}</button>
      </div>
      <div class="modal-body">
        <p style="margin:0;color:var(--text-secondary);line-height:1.6;">${esc(message)}</p>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-action="close-confirm">Cancel</button>
        <button type="button" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" id="confirmActionBtn">${esc(confirmLabel)}</button>
      </div>
    </div>
  `;
  root.hidden = false;
  root.setAttribute('aria-hidden', 'false');
  root.querySelector('#confirmActionBtn').onclick = () => {
    closeConfirm();
    onConfirm();
  };
}

function closeConfirm() {
  const root = document.getElementById('confirmRoot');
  root.hidden = true;
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = '';
}

function renderAvatar(name, imageUrl = '', sizeClass = '') {
  const safeInit = esc(initials(name));
  if (imageUrl) {
    return `<span class="avatar ${sizeClass}"><img src="${esc(imageUrl)}" alt="${esc(name)}" referrerpolicy="no-referrer" onerror="this.remove();this.parentElement.textContent='${safeInit}';" /></span>`;
  }
  return `<span class="avatar ${sizeClass}">${safeInit}</span>`;
}

function renderBrandMarkHtml() {
  if (db.settings.logoDataUrl) {
    return `<img src="${esc(db.settings.logoDataUrl)}" alt="${esc(db.settings.hospitalName)}" />`;
  }
  return ICONS.crescent;
}

function renderEmptyState(iconKey, title, desc, actionLabel = '', actionName = '') {
  return `
    <div class="empty-state">
      <div class="empty-icon">${ICONS[iconKey] || ICONS.records}</div>
      <h3>${esc(title)}</h3>
      <p>${esc(desc)}</p>
      ${actionLabel ? `<button type="button" class="btn btn-primary btn-sm" style="margin-top:8px;" data-action="${esc(actionName)}">${ICONS.plus}<span>${esc(actionLabel)}</span></button>` : ''}
    </div>
  `;
}

/* ==========================================================================
   Offline HiDPI Canvas Chart Engine (Interactive Tooltips, Zero CDN)
   ========================================================================== */

function setupHiDpiCanvas(canvas) {
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(120, Math.round(rect.width));
  const height = Math.max(120, Math.round(rect.height));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width, height };
}

function ensureTooltip(container) {
  let tip = container.querySelector('.chart-tooltip');
  if (!tip) {
    tip = document.createElement('div');
    tip.className = 'chart-tooltip';
    container.appendChild(tip);
  }
  return tip;
}

function drawAreaChart(canvasId, labels, values, { colorVar = '--accent-primary', unit = '' } = {}) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || !canvas.parentElement) return;
  const { ctx, width, height } = setupHiDpiCanvas(canvas);
  const pad = { top: 20, right: 18, bottom: 32, left: 40 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const stroke = cssVar(colorVar, '#A9C7E8');
  const gridColor = cssVar('--border-subtle', 'rgba(169,199,232,0.12)');
  const textColor = cssVar('--text-muted', '#7F8CA3');
  const maxVal = Math.max(4, Math.ceil(Math.max(...values, 1) * 1.25));

  ctx.clearRect(0, 0, width, height);
  ctx.font = '11px "IBM Plex Mono", monospace';
  ctx.textBaseline = 'middle';

  // Grid & Y labels
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const y = pad.top + (plotH / steps) * i;
    const val = Math.round(maxVal - (maxVal / steps) * i);
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();

    ctx.fillStyle = textColor;
    ctx.textAlign = 'right';
    ctx.fillText(String(val), pad.left - 8, y);
  }

  const pts = labels.map((lbl, idx) => {
    const x = labels.length === 1 ? pad.left + plotW / 2 : pad.left + (plotW / (labels.length - 1)) * idx;
    const y = pad.top + plotH - (values[idx] / maxVal) * plotH;
    return { x, y, label: lbl, value: values[idx] };
  });

  // Area gradient fill
  if (pts.length > 0) {
    const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + plotH);
    grad.addColorStop(0, hexToRgba(stroke, 0.34));
    grad.addColorStop(1, hexToRgba(stroke, 0.01));

    ctx.beginPath();
    ctx.moveTo(pts[0].x, pad.top + plotH);
    ctx.lineTo(pts[0].x, pts[0].y);
    for (let i = 0; i < pts.length - 1; i++) {
      const cx = (pts[i].x + pts[i + 1].x) / 2;
      ctx.bezierCurveTo(cx, pts[i].y, cx, pts[i + 1].y, pts[i + 1].x, pts[i + 1].y);
    }
    ctx.lineTo(pts[pts.length - 1].x, pad.top + plotH);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Smooth spline line
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 0; i < pts.length - 1; i++) {
      const cx = (pts[i].x + pts[i + 1].x) / 2;
      ctx.bezierCurveTo(cx, pts[i].y, cx, pts[i + 1].y, pts[i + 1].x, pts[i + 1].y);
    }
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Points & X labels
    pts.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3.6, 0, Math.PI * 2);
      ctx.fillStyle = cssVar('--bg-card', '#202D42');
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = stroke;
      ctx.stroke();

      ctx.fillStyle = textColor;
      ctx.textAlign = 'center';
      ctx.fillText(p.label, p.x, height - 12);
    });
  }

  // Hover tooltip
  const tip = ensureTooltip(canvas.parentElement);
  canvas.onmousemove = (e) => {
    const r = canvas.getBoundingClientRect();
    const mx = e.clientX - r.left;
    let nearest = pts[0];
    let best = Infinity;
    pts.forEach((p) => {
      const d = Math.abs(p.x - mx);
      if (d < best) { best = d; nearest = p; }
    });
    if (nearest) {
      tip.style.opacity = '1';
      tip.style.left = `${Math.min(width - 110, Math.max(8, nearest.x - 40))}px`;
      tip.style.top = `${Math.max(4, nearest.y - 44)}px`;
      tip.innerHTML = `<strong>${esc(nearest.label)}</strong><br/>${nearest.value}${unit ? ' ' + esc(unit) : ''}`;
    }
  };
  canvas.onmouseleave = () => { tip.style.opacity = '0'; };
}

function drawGroupedBarChart(canvasId, labels, seriesA, seriesB, { labelA = 'Billed', labelB = 'Collected', colorA = '--accent-primary', colorB = '--accent-secondary', money = true } = {}) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || !canvas.parentElement) return;
  const { ctx, width, height } = setupHiDpiCanvas(canvas);
  const pad = { top: 20, right: 16, bottom: 32, left: 54 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const colA = cssVar(colorA, '#A9C7E8');
  const colB = cssVar(colorB, '#B9A7E8');
  const gridColor = cssVar('--border-subtle', 'rgba(169,199,232,0.12)');
  const textColor = cssVar('--text-muted', '#7F8CA3');
  const rawMax = Math.max(...seriesA, ...seriesB, 100);
  const maxVal = Math.ceil(rawMax * 1.2);

  ctx.clearRect(0, 0, width, height);
  ctx.font = '11px "IBM Plex Mono", monospace';
  ctx.textBaseline = 'middle';

  for (let i = 0; i <= 4; i++) {
    const y = pad.top + (plotH / 4) * i;
    const val = maxVal - (maxVal / 4) * i;
    ctx.strokeStyle = gridColor;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();

    ctx.fillStyle = textColor;
    ctx.textAlign = 'right';
    const txt = money && val >= 1000 ? `${Math.round(val / 1000)}k` : String(Math.round(val));
    ctx.fillText(txt, pad.left - 8, y);
  }

  const groupW = plotW / Math.max(1, labels.length);
  const barW = Math.min(20, Math.max(8, groupW * 0.28));
  const hitAreas = [];

  labels.forEach((lbl, idx) => {
    const cx = pad.left + groupW * idx + groupW / 2;
    const hA = (seriesA[idx] / maxVal) * plotH;
    const hB = (seriesB[idx] / maxVal) * plotH;
    const xA = seriesB.length ? cx - barW - 3 : cx - barW / 2;
    const xB = cx + 3;

    roundBar(ctx, xA, pad.top + plotH - hA, barW, hA, 4, colA);
    if (seriesB.length) {
      roundBar(ctx, xB, pad.top + plotH - hB, barW, hB, 4, colB);
    }

    ctx.fillStyle = textColor;
    ctx.textAlign = 'center';
    ctx.fillText(lbl, cx, height - 12);

    hitAreas.push({ x: pad.left + groupW * idx, w: groupW, label: lbl, a: seriesA[idx], b: seriesB[idx] || 0 });
  });

  const tip = ensureTooltip(canvas.parentElement);
  canvas.onmousemove = (e) => {
    const r = canvas.getBoundingClientRect();
    const mx = e.clientX - r.left;
    const hit = hitAreas.find((h) => mx >= h.x && mx <= h.x + h.w);
    if (hit) {
      tip.style.opacity = '1';
      tip.style.left = `${Math.min(width - 150, Math.max(8, hit.x))}px`;
      tip.style.top = '10px';
      const va = money ? formatMoney(hit.a) : hit.a;
      const vb = money ? formatMoney(hit.b) : hit.b;
      tip.innerHTML = `<strong>${esc(hit.label)}</strong><br/>${esc(labelA)}: ${va}${seriesB.length ? `<br/>${esc(labelB)}: ${vb}` : ''}`;
    } else {
      tip.style.opacity = '0';
    }
  };
  canvas.onmouseleave = () => { tip.style.opacity = '0'; };
}

function roundBar(ctx, x, y, w, h, r, fill) {
  if (h <= 0.5) return;
  const rad = Math.min(r, w / 2, h);
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function drawDonutChart(canvasId, segments) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const size = Math.max(140, Math.round(rect.width || 190));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, size, size);

  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.39;
  const thickness = size * 0.125;
  const total = segments.reduce((sum, s) => sum + Math.max(0, s.value), 0);

  if (total === 0) {
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = cssVar('--border-subtle', 'rgba(169,199,232,0.16)');
    ctx.lineWidth = thickness;
    ctx.stroke();
    return;
  }

  let angle = -Math.PI / 2;
  segments.forEach((seg) => {
    if (seg.value <= 0) return;
    const sweep = (seg.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, angle + 0.02, angle + sweep - 0.02);
    ctx.strokeStyle = seg.color;
    ctx.lineWidth = thickness;
    ctx.lineCap = 'butt';
    ctx.stroke();
    angle += sweep;
  });
}

function hexToRgba(hex, alpha) {
  const h = hex.replace('#', '').trim();
  if (h.length === 3) {
    const r = parseInt(h[0] + h[0], 16);
    const g = parseInt(h[1] + h[1], 16);
    const b = parseInt(h[2] + h[2], 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  if (h.length === 6) {
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return `rgba(169, 199, 232, ${alpha})`;
}

/* ==========================================================================
   Backup, Restore, CSV Export & Print Engine
   ========================================================================== */

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function exportJsonBackup() {
  const filename = `lunacare-backup-${isoDateOffset(0)}.json`;
  downloadFile(filename, JSON.stringify(db, null, 2), 'application/json');
  toast('JSON backup exported successfully.', 'success');
}

function exportCsv(filename, headers, rows) {
  const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const lines = [headers.map(escapeCsv).join(',')];
  rows.forEach((row) => lines.push(row.map(escapeCsv).join(',')));
  downloadFile(filename, lines.join('\n'), 'text/csv;charset=utf-8;');
  toast(`Exported ${filename}`, 'success');
}

function triggerPrintHtml(html) {
  const printArea = document.getElementById('printArea');
  printArea.innerHTML = html;
  printArea.setAttribute('aria-hidden', 'false');
  setTimeout(() => {
    window.print();
  }, 60);
}

function buildDocumentHeader(docTitle, docCode, dateStr) {
  return `
    <div class="doc-head">
      <div class="doc-brand">
        <div class="doc-brand-mark">${renderBrandMarkHtml()}</div>
        <div>
          <h2>${esc(db.settings.hospitalName)}</h2>
          <p>${esc(db.settings.address)}</p>
          <p>${esc(db.settings.phone)} · ${esc(db.settings.email)}</p>
        </div>
      </div>
      <div class="doc-meta-right">
        <strong>${esc(docTitle)}</strong>
        <div>Ref: ${esc(docCode)}</div>
        <div>Date: ${esc(formatDate(dateStr))}</div>
      </div>
    </div>
  `;
}

function buildPrescriptionDoc(rx) {
  const pat = getPatient(rx.patientId) || {};
  const doc = getDoctor(rx.doctorId) || {};
  const dept = getDept(doc.departmentId);
  const rows = (rx.medicines || []).map((m, i) => `
    <tr>
      <td>${i + 1}</td>
      <td><strong>${esc(m.name)}</strong></td>
      <td>${esc(m.dosage)}</td>
      <td>${esc(m.frequency)}</td>
      <td>${esc(m.duration)}</td>
      <td>${esc(m.instructions || '—')}</td>
    </tr>
  `).join('');

  return `
    <div class="doc-preview">
      ${buildDocumentHeader('Medical Prescription', rx.code, rx.date)}
      <div class="doc-info-grid">
        <div>
          <strong>Patient:</strong> ${esc(pat.name || 'Unknown')} (${esc(pat.code || '')})<br/>
          <strong>Age / Gender:</strong> ${esc(pat.age || '—')} yrs · ${esc(pat.gender || '—')} · Blood: ${esc(pat.bloodGroup || '—')}<br/>
          <strong>Allergies:</strong> ${esc(pat.allergies || 'None known')}
        </div>
        <div>
          <strong>Prescribing Doctor:</strong> ${esc(doc.name || 'Unknown')}<br/>
          <strong>Qualification:</strong> ${esc(doc.qualification || '—')}<br/>
          <strong>Department:</strong> ${esc(dept?.name || 'General')}
        </div>
      </div>
      <p style="margin:0 0 8px;font-size:0.9rem;"><strong>Diagnosis:</strong> ${esc(rx.diagnosis)}</p>
      <div class="doc-rx-symbol">Rx</div>
      <table class="doc-table">
        <thead>
          <tr><th>#</th><th>Medicine</th><th>Dosage</th><th>Frequency</th><th>Duration</th><th>Instructions</th></tr>
        </thead>
        <tbody>${rows || '<tr><td colspan="6">No medicines listed.</td></tr>'}</tbody>
      </table>
      ${rx.notes ? `<p style="font-size:0.86rem;color:#33445f;margin-top:12px;"><strong>Clinical Advice:</strong> ${esc(rx.notes)}</p>` : ''}
      <div class="doc-footer">
        <div>Generated offline via ${esc(db.settings.hospitalName)}</div>
        <div class="doc-sig">
          <div class="doc-sig-line">${esc(doc.name || 'Attending Physician')}</div>
          <div>${esc(doc.specialization || '')}</div>
        </div>
      </div>
    </div>
  `;
}

function buildInvoiceDoc(inv) {
  const pat = getPatient(inv.patientId) || {};
  const doc = getDoctor(inv.doctorId) || {};
  const calc = computeInvoice(inv);
  const items = [
    ['Consultation Fees', inv.consultationFee],
    ['Room & Ward Charges', inv.roomCharges],
    ['Medicine Charges', inv.medicineCharges],
    ['Laboratory & Diagnostics', inv.labCharges],
    ['Other Hospital Services', inv.otherCharges],
  ].filter(([, amt]) => num(amt) > 0);

  return `
    <div class="doc-preview">
      ${buildDocumentHeader('Billing Invoice', inv.code, inv.date)}
      <div class="doc-info-grid">
        <div>
          <strong>Bill To:</strong> ${esc(pat.name || 'Unknown')} (${esc(pat.code || '')})<br/>
          <strong>Phone:</strong> ${esc(pat.phone || '—')}<br/>
          <strong>Address:</strong> ${esc(pat.address || '—')}
        </div>
        <div>
          <strong>Attending Physician:</strong> ${esc(doc.name || '—')}<br/>
          <strong>Payment Status:</strong> ${esc(calc.status)}<br/>
          <strong>Currency:</strong> ${esc(db.settings.currency)}
        </div>
      </div>
      <table class="doc-table">
        <thead><tr><th>Description</th><th class="num">Amount</th></tr></thead>
        <tbody>
          ${items.map(([label, amt]) => `<tr><td>${esc(label)}</td><td class="num">${formatMoney(amt)}</td></tr>`).join('')}
        </tbody>
      </table>
      <div class="doc-totals">
        <div><span>Subtotal</span><span class="mono">${formatMoney(calc.subtotal)}</span></div>
        <div><span>Discount</span><span class="mono">− ${formatMoney(calc.discount)}</span></div>
        <div class="grand"><span>Net Total</span><span class="mono">${formatMoney(calc.total)}</span></div>
        <div><span>Paid Amount</span><span class="mono">${formatMoney(calc.paid)}</span></div>
        <div><span><strong>Balance Due</strong></span><span class="mono"><strong>${formatMoney(calc.due)}</strong></span></div>
      </div>
      ${inv.notes ? `<p style="font-size:0.84rem;color:#4a5a73;margin-top:16px;"><strong>Notes:</strong> ${esc(inv.notes)}</p>` : ''}
      <div class="doc-footer">
        <div>Thank you for trusting ${esc(db.settings.hospitalName)}.</div>
        <div class="doc-sig"><div class="doc-sig-line">Authorized Billing Desk</div></div>
      </div>
    </div>
  `;
}

function buildLabReportDoc(req) {
  const pat = getPatient(req.patientId) || {};
  const doc = getDoctor(req.doctorId) || {};
  const test = getLabTest(req.testId) || {};
  return `
    <div class="doc-preview">
      ${buildDocumentHeader('Laboratory Report', req.code, req.requestDate)}
      <div class="doc-info-grid">
        <div>
          <strong>Patient:</strong> ${esc(pat.name || 'Unknown')} (${esc(pat.code || '')})<br/>
          <strong>Age / Gender:</strong> ${esc(pat.age || '—')} yrs · ${esc(pat.gender || '—')}<br/>
          <strong>Blood Group:</strong> ${esc(pat.bloodGroup || '—')}
        </div>
        <div>
          <strong>Ordered By:</strong> ${esc(doc.name || '—')}<br/>
          <strong>Category:</strong> ${esc(test.category || 'Laboratory')}<br/>
          <strong>Status:</strong> ${esc(req.status)}
        </div>
      </div>
      <table class="doc-table">
        <thead><tr><th>Test Name</th><th>Observed Result</th><th>Reference Range</th><th>Interpretation</th></tr></thead>
        <tbody>
          <tr>
            <td><strong>${esc(test.name || '—')}</strong></td>
            <td class="mono">${esc(req.resultValue || 'Pending')}</td>
            <td>${esc(test.normalRange || '—')}</td>
            <td><strong>${esc(req.status === 'Completed' ? req.flag : req.status)}</strong></td>
          </tr>
        </tbody>
      </table>
      ${req.notes ? `<p style="font-size:0.86rem;color:#33445f;margin-top:12px;"><strong>Pathologist Notes:</strong> ${esc(req.notes)}</p>` : ''}
      <div class="doc-footer">
        <div>Laboratory values must be correlated clinically by the attending physician.</div>
        <div class="doc-sig"><div class="doc-sig-line">Chief Lab Technologist</div></div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   Navigation Chrome & Global Search
   ========================================================================== */

function renderSidebar() {
  const nav = document.getElementById('sidebarNav');
  let currentGroup = '';
  let html = '';
  const counts = {
    patients: db.patients.length,
    doctors: db.doctors.length,
    appointments: db.appointments.filter((a) => a.date === isoDateOffset(0) && a.status !== 'Cancelled').length,
    beds: db.beds.filter((b) => !b.patientId).length,
  };

  NAV_ITEMS.forEach((item) => {
    if (item.group !== currentGroup) {
      currentGroup = item.group;
      html += `<div class="nav-group-label">${esc(currentGroup)}</div>`;
    }
    const active = ui.route === item.id ? 'active' : '';
    const count = counts[item.id];
    html += `
      <button type="button" class="nav-item ${active}" data-action="navigate" data-route="${item.id}" title="${esc(item.label)}">
        <span class="nav-icon">${ICONS[item.icon]}</span>
        <span class="nav-label">${esc(item.label)}</span>
        ${count !== undefined ? `<span class="nav-count">${count}</span>` : ''}
      </button>
    `;
  });
  nav.innerHTML = html;

  // Update brand logo & name
  document.getElementById('sidebarLogoContainer').innerHTML = renderBrandMarkHtml();
  document.getElementById('sidebarBrandName').textContent = db.settings.shortName || db.settings.hospitalName;
  document.getElementById('sidebarCollapseBtn').innerHTML = ICONS.sidebar;
  document.getElementById('mobileMenuBtn').innerHTML = ICONS.menu;
  document.getElementById('globalSearchIcon').innerHTML = ICONS.search;
  document.getElementById('backupIconSlot').innerHTML = ICONS.download;
}

function updateTopbar() {
  const meta = NAV_ITEMS.find((n) => n.id === ui.route) || NAV_ITEMS[0];
  document.getElementById('topbarCrumb').textContent = `${db.settings.shortName || 'LunaCare'} / ${meta.group}`;
  document.getElementById('topbarTitle').textContent = meta.label;
  document.getElementById('topbarCtaBtn').innerHTML = `${meta.id === 'reports' ? ICONS.print : meta.id === 'settings' ? ICONS.download : ICONS.plus}<span>${esc(meta.cta)}</span>`;
}

function navigate(route) {
  if (!NAV_ITEMS.some((n) => n.id === route)) route = 'dashboard';
  ui.route = route;
  document.getElementById('appShell').classList.remove('mobile-sidebar-open');
  renderSidebar();
  updateTopbar();
  renderCurrentView();
  document.getElementById('viewRoot').focus({ preventScroll: true });
}

function handleGlobalSearch(query) {
  const panel = document.getElementById('globalSearchResults');
  const q = query.trim().toLowerCase();
  if (!q) {
    panel.hidden = true;
    panel.innerHTML = '';
    return;
  }

  const matchedPatients = db.patients.filter((p) => `${p.name} ${p.code} ${p.phone}`.toLowerCase().includes(q)).slice(0, 4);
  const matchedDoctors = db.doctors.filter((d) => `${d.name} ${d.code} ${d.specialization}`.toLowerCase().includes(q)).slice(0, 3);
  const matchedInvoices = db.invoices.filter((i) => `${i.code} ${getPatient(i.patientId)?.name || ''}`.toLowerCase().includes(q)).slice(0, 3);
  const matchedAppts = db.appointments.filter((a) => `${a.code} ${a.reason} ${getPatient(a.patientId)?.name || ''}`.toLowerCase().includes(q)).slice(0, 3);

  let html = '';
  if (matchedPatients.length) {
    html += `<div class="search-result-group">Patients</div>`;
    html += matchedPatients.map((p) => `<button type="button" class="search-result-item" data-action="view-patient" data-id="${p.id}"><div><div class="search-result-title">${esc(p.name)}</div><div class="search-result-sub">${esc(p.code)} · ${esc(p.bloodGroup)} · ${esc(p.phone)}</div></div><span class="status-text status-info">View</span></button>`).join('');
  }
  if (matchedDoctors.length) {
    html += `<div class="search-result-group">Doctors</div>`;
    html += matchedDoctors.map((d) => `<button type="button" class="search-result-item" data-action="view-doctor" data-id="${d.id}"><div><div class="search-result-title">${esc(d.name)}</div><div class="search-result-sub">${esc(d.specialization)} · ${esc(getDept(d.departmentId)?.name || '')}</div></div><span class="status-text status-info">Profile</span></button>`).join('');
  }
  if (matchedAppts.length) {
    html += `<div class="search-result-group">Appointments</div>`;
    html += matchedAppts.map((a) => `<button type="button" class="search-result-item" data-action="navigate" data-route="appointments"><div><div class="search-result-title">${esc(a.code)} · ${esc(getPatient(a.patientId)?.name || '')}</div><div class="search-result-sub">${esc(formatDate(a.date))} ${esc(a.time)} · ${esc(a.status)}</div></div></button>`).join('');
  }
  if (matchedInvoices.length) {
    html += `<div class="search-result-group">Invoices</div>`;
    html += matchedInvoices.map((i) => `<button type="button" class="search-result-item" data-action="preview-invoice" data-id="${i.id}"><div><div class="search-result-title">${esc(i.code)} · ${esc(getPatient(i.patientId)?.name || '')}</div><div class="search-result-sub">${formatMoney(computeInvoice(i).total)} · ${esc(computeInvoice(i).status)}</div></div></button>`).join('');
  }

  panel.innerHTML = html || `<div style="padding:16px;text-align:center;color:var(--text-muted);font-size:0.84rem;">No matching records for “${esc(query)}”.</div>`;
  panel.hidden = false;
}

/* ==========================================================================
   Module 1: Executive Dashboard
   ========================================================================== */

function getSixMonthStats() {
  const keys = [5, 4, 3, 2, 1, 0].map((m) => monthKeyOffset(m));
  const labels = keys.map(monthLabel);
  const patCounts = keys.map((ym) => db.patients.filter((p) => String(p.registeredDate || '').startsWith(ym)).length);
  const billed = keys.map((ym) =>
    db.invoices.filter((i) => String(i.date || '').startsWith(ym)).reduce((s, i) => s + computeInvoice(i).total, 0)
  );
  const collected = keys.map((ym) =>
    db.invoices.filter((i) => String(i.date || '').startsWith(ym)).reduce((s, i) => s + computeInvoice(i).paid, 0)
  );
  return { keys, labels, patCounts, billed, collected };
}

function renderDashboard() {
  const today = isoDateOffset(0);
  const totalBeds = db.beds.length;
  const occupiedBeds = db.beds.filter((b) => Boolean(b.patientId)).length;
  const availableBeds = totalBeds - occupiedBeds;
  const occupancyPct = totalBeds ? Math.round((occupiedBeds / totalBeds) * 100) : 0;
  const todaysAppts = db.appointments.filter((a) => a.date === today && a.status !== 'Cancelled').length;
  const totalRevenue = db.invoices.reduce((s, i) => s + computeInvoice(i).paid, 0);
  const pendingPayments = db.invoices.reduce((s, i) => s + computeInvoice(i).due, 0);

  const recentPatients = [...db.patients].sort((a, b) => (b.registeredDate || '').localeCompare(a.registeredDate || '')).slice(0, 5);
  const upcomingAppts = [...db.appointments]
    .filter((a) => a.date >= today && a.status !== 'Cancelled' && a.status !== 'Completed')
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
    .slice(0, 5);

  const wardRows = WARD_TYPES.map((w) => {
    const list = db.beds.filter((b) => b.ward === w);
    const occ = list.filter((b) => b.patientId).length;
    const pct = list.length ? Math.round((occ / list.length) * 100) : 0;
    const color = w === 'ICU' ? 'var(--danger)' : w === 'Private Room' ? 'var(--accent-secondary)' : 'var(--accent-primary)';
    return `
      <div class="ward-row">
        <div class="ward-row-top"><strong>${esc(w)}</strong><span>${occ} / ${list.length} occupied</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%;background:${color};"></div></div>
      </div>
    `;
  }).join('');

  return `
    <section class="hero-strip">
      <img class="hero-strip-media" src="${ASSET_IMAGES.facade}" alt="${esc(db.settings.hospitalName)}" referrerpolicy="no-referrer" onerror="this.remove()" />
      <div class="hero-strip-scrim"></div>
      <div class="hero-strip-content">
        <div class="hero-kicker">${esc(formatDate(today))} · ${esc(db.settings.hospitalName)}</div>
        <h2 class="hero-title">Calm, connected hospital oversight</h2>
        <p class="hero-meta">${todaysAppts} scheduled consultation${todaysAppts === 1 ? '' : 's'} today · ${availableBeds} beds ready for admission · ${db.labRequests.filter((r) => r.status !== 'Completed').length} active lab orders</p>
      </div>
      <div class="hero-strip-actions">
        <button type="button" class="btn btn-primary" data-action="open-appt-modal">${ICONS.plus}<span>Book Appointment</span></button>
        <button type="button" class="btn btn-secondary" data-action="open-invoice-modal">${ICONS.billing}<span>Generate Bill</span></button>
      </div>
    </section>

    <section class="kpi-grid">
      <button type="button" class="kpi-card" data-action="navigate" data-route="patients">
        <div class="kpi-top"><span class="kpi-label">Total Patients</span><span class="kpi-icon">${ICONS.patients}</span></div>
        <div class="kpi-value">${db.patients.length}</div>
        <div class="kpi-foot">${db.patients.filter((p) => p.registeredDate === today).length} registered today</div>
      </button>
      <button type="button" class="kpi-card" data-action="navigate" data-route="doctors">
        <div class="kpi-top"><span class="kpi-label">Total Doctors</span><span class="kpi-icon lavender">${ICONS.doctors}</span></div>
        <div class="kpi-value">${db.doctors.length}</div>
        <div class="kpi-foot">Across ${db.departments.length} departments</div>
      </button>
      <button type="button" class="kpi-card" data-action="navigate" data-route="appointments">
        <div class="kpi-top"><span class="kpi-label">Total Appointments</span><span class="kpi-icon">${ICONS.appointments}</span></div>
        <div class="kpi-value">${db.appointments.length}</div>
        <div class="kpi-foot">${db.appointments.filter((a) => a.status === 'Completed').length} completed overall</div>
      </button>
      <button type="button" class="kpi-card" data-action="navigate" data-route="appointments">
        <div class="kpi-top"><span class="kpi-label">Today's Appointments</span><span class="kpi-icon amber">${ICONS.clock}</span></div>
        <div class="kpi-value">${todaysAppts}</div>
        <div class="kpi-foot">${db.appointments.filter((a) => a.date === today && a.status === 'Confirmed').length} confirmed for today</div>
      </button>
      <button type="button" class="kpi-card" data-action="navigate" data-route="beds">
        <div class="kpi-top"><span class="kpi-label">Available Beds</span><span class="kpi-icon mint">${ICONS.beds}</span></div>
        <div class="kpi-value">${availableBeds}</div>
        <div class="kpi-foot">Out of ${totalBeds} total capacity</div>
      </button>
      <button type="button" class="kpi-card" data-action="navigate" data-route="beds">
        <div class="kpi-top"><span class="kpi-label">Occupied Beds</span><span class="kpi-icon coral">${ICONS.beds}</span></div>
        <div class="kpi-value">${occupiedBeds}</div>
        <div class="kpi-foot">${occupancyPct}% overall occupancy</div>
      </button>
      <button type="button" class="kpi-card" data-action="navigate" data-route="billing">
        <div class="kpi-top"><span class="kpi-label">Total Revenue</span><span class="kpi-icon mint">${ICONS.wallet}</span></div>
        <div class="kpi-value">${formatMoney(totalRevenue)}</div>
        <div class="kpi-foot">Collected payments (${esc(db.settings.currency)})</div>
      </button>
      <button type="button" class="kpi-card" data-action="navigate" data-route="billing">
        <div class="kpi-top"><span class="kpi-label">Pending Payments</span><span class="kpi-icon amber">${ICONS.alert}</span></div>
        <div class="kpi-value">${formatMoney(pendingPayments)}</div>
        <div class="kpi-foot">${db.invoices.filter((i) => computeInvoice(i).due > 0).length} open invoices</div>
      </button>
    </section>

    <section class="grid-charts">
      <div class="surface">
        <div class="surface-header">
          <div>
            <h3 class="surface-title">Monthly Revenue & Collections</h3>
            <p class="surface-subtitle">Six-month billed invoices compared with collected payments</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-action="navigate" data-route="reports">Analytics</button>
        </div>
        <div class="chart-box"><canvas id="dashRevenueChart"></canvas></div>
        <div class="chart-legend">
          <span class="legend-item"><span class="legend-swatch" style="background:var(--accent-primary);"></span>Billed Total</span>
          <span class="legend-item"><span class="legend-swatch" style="background:var(--accent-secondary);"></span>Collected Payments</span>
        </div>
      </div>

      <div class="surface">
        <div class="surface-header">
          <div>
            <h3 class="surface-title">Patient Registrations</h3>
            <p class="surface-subtitle">New patient admissions over the past six months</p>
          </div>
        </div>
        <div class="chart-box"><canvas id="dashPatientsChart"></canvas></div>
        <div class="chart-legend">
          <span class="legend-item"><span class="legend-swatch" style="background:var(--accent-secondary);"></span>New Registrations</span>
        </div>
      </div>
    </section>

    <section class="grid-dash-lower">
      <div class="surface">
        <div class="surface-header">
          <div>
            <h3 class="surface-title">Upcoming Appointments</h3>
            <p class="surface-subtitle">Next scheduled and confirmed consultations</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-action="navigate" data-route="appointments">View all</button>
        </div>
        ${upcomingAppts.length ? `<div class="compact-list">${upcomingAppts.map((a) => {
          const pat = getPatient(a.patientId);
          const doc = getDoctor(a.doctorId);
          return `
            <div class="compact-row">
              <div class="compact-row-main">
                ${renderAvatar(pat?.name || 'Patient')}
                <div class="compact-row-text">
                  <div class="compact-row-title">${esc(pat?.name || 'Unknown')}</div>
                  <div class="compact-row-meta">${esc(doc?.name || 'Doctor')} · ${esc(formatDate(a.date))} at ${esc(a.time)}</div>
                </div>
              </div>
              <div class="compact-row-right">
                <span class="status-text ${statusClass(a.status)}">${esc(a.status)}</span>
                ${a.status === 'Scheduled' ? `<button type="button" class="icon-btn" title="Confirm appointment" data-action="set-appt-status" data-id="${a.id}" data-status="Confirmed">${ICONS.check}</button>` : ''}
              </div>
            </div>
          `;
        }).join('')}</div>` : renderEmptyState('appointments', 'No upcoming appointments', 'Schedule a consultation to populate the queue.', 'Book Appointment', 'open-appt-modal')}
      </div>

      <div class="surface">
        <div class="surface-header">
          <div>
            <h3 class="surface-title">Bed Occupancy Overview</h3>
            <p class="surface-subtitle">Live availability across ICU, wards, and private rooms</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-action="navigate" data-route="beds">Manage beds</button>
        </div>
        <div class="donut-wrap">
          <div class="donut-canvas-wrap">
            <canvas id="dashBedDonut"></canvas>
            <div class="donut-center"><strong>${occupancyPct}%</strong><span>Occupied</span></div>
          </div>
          <div class="ward-breakdown-list">${wardRows}</div>
        </div>
      </div>
    </section>

    <section class="grid-dash-lower" style="margin-bottom:0;">
      <div class="surface">
        <div class="surface-header">
          <div>
            <h3 class="surface-title">Recent Patient Registrations</h3>
            <p class="surface-subtitle">Latest patient profiles added to the directory</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-action="navigate" data-route="patients">All patients</button>
        </div>
        <div class="compact-list">
          ${recentPatients.map((p) => `
            <div class="compact-row">
              <div class="compact-row-main">
                ${renderAvatar(p.name)}
                <div class="compact-row-text">
                  <div class="compact-row-title">${esc(p.name)}</div>
                  <div class="compact-row-meta"><span class="id-code">${esc(p.code)}</span> · ${esc(p.age)} yrs · ${esc(p.bloodGroup)} · ${esc(formatDate(p.registeredDate))}</div>
                </div>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" data-action="view-patient" data-id="${p.id}">Profile</button>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="surface">
        <div class="surface-header">
          <div>
            <h3 class="surface-title">Doctor Availability</h3>
            <p class="surface-subtitle">Active consultants and regular OPD clinic hours</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-action="navigate" data-route="doctors">Directory</button>
        </div>
        <div class="compact-list">
          ${db.doctors.slice(0, 5).map((d) => `
            <div class="compact-row">
              <div class="compact-row-main">
                ${renderAvatar(d.name, d.image)}
                <div class="compact-row-text">
                  <div class="compact-row-title">${esc(d.name)}</div>
                  <div class="compact-row-meta">${esc(getDept(d.departmentId)?.name || 'General')} · ${esc(d.time)}</div>
                </div>
              </div>
              <button type="button" class="btn btn-ghost btn-sm" data-action="view-doctor" data-id="${d.id}">${esc(d.days.split(',')[0])}+</button>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function hydrateDashboardCharts() {
  const stats = getSixMonthStats();
  drawGroupedBarChart('dashRevenueChart', stats.labels, stats.billed, stats.collected);
  drawAreaChart('dashPatientsChart', stats.labels, stats.patCounts, { colorVar: '--accent-secondary', unit: 'patients' });

  const icuOcc = db.beds.filter((b) => b.ward === 'ICU' && b.patientId).length;
  const gwOcc = db.beds.filter((b) => b.ward === 'General Ward' && b.patientId).length;
  const prOcc = db.beds.filter((b) => b.ward === 'Private Room' && b.patientId).length;
  const avail = db.beds.filter((b) => !b.patientId).length;

  drawDonutChart('dashBedDonut', [
    { value: icuOcc, color: cssVar('--danger', '#E89696') },
    { value: gwOcc, color: cssVar('--accent-primary', '#A9C7E8') },
    { value: prOcc, color: cssVar('--accent-secondary', '#B9A7E8') },
    { value: avail, color: 'rgba(169, 199, 232, 0.16)' },
  ]);
}

/* ==========================================================================
   Module 2: Patient Management
   ========================================================================== */

function renderPatients() {
  const q = (ui.search.patients || '').toLowerCase();
  const list = db.patients.filter((p) => {
    const matchQ = !q || `${p.code} ${p.name} ${p.phone} ${p.email} ${p.bloodGroup}`.toLowerCase().includes(q);
    const matchB = !ui.filters.patientBlood || p.bloodGroup === ui.filters.patientBlood;
    const admitted = Boolean(getPatientBed(p.id));
    const matchAdm = !ui.filters.patientAdmission || (ui.filters.patientAdmission === 'admitted' ? admitted : !admitted);
    return matchQ && matchB && matchAdm;
  });

  return `
    <div class="view-toolbar">
      <div class="toolbar-filters">
        <div class="search-field">
          <span class="search-field-icon">${ICONS.search}</span>
          <input type="search" class="input" data-search="patients" value="${esc(ui.search.patients || '')}" placeholder="Search name, ID, phone..." />
        </div>
        <select class="select toolbar-select" data-filter="patientBlood" aria-label="Filter by blood group">
          <option value="">All Blood Groups</option>
          ${BLOOD_GROUPS.map((bg) => `<option value="${bg}" ${ui.filters.patientBlood === bg ? 'selected' : ''}>${bg}</option>`).join('')}
        </select>
        <select class="select toolbar-select" data-filter="patientAdmission" aria-label="Filter by admission status">
          <option value="">All Patients</option>
          <option value="admitted" ${ui.filters.patientAdmission === 'admitted' ? 'selected' : ''}>Inpatient (Admitted)</option>
          <option value="outpatient" ${ui.filters.patientAdmission === 'outpatient' ? 'selected' : ''}>Outpatient</option>
        </select>
      </div>
      <div style="display:flex;gap:8px;">
        <button type="button" class="btn btn-secondary" data-action="export-patients">${ICONS.download}<span>Export CSV</span></button>
        <button type="button" class="btn btn-primary" data-action="open-patient-modal">${ICONS.plus}<span>Register Patient</span></button>
      </div>
    </div>

    <div class="surface">
      ${list.length ? `
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>Patient ID</th>
                <th>Patient Name</th>
                <th>Age / Gender</th>
                <th>Blood</th>
                <th>Contact</th>
                <th>Admission</th>
                <th>Registered</th>
                <th class="actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${list.map((p) => {
                const bed = getPatientBed(p.id);
                return `
                  <tr>
                    <td class="id-code">${esc(p.code)}</td>
                    <td>
                      <div class="cell-primary">${esc(p.name)}</div>
                      <div class="cell-sub">${esc(p.allergies && p.allergies !== 'None known' ? `Allergy: ${p.allergies}` : p.email || '—')}</div>
                    </td>
                    <td>${esc(p.age)} yrs · ${esc(p.gender)}</td>
                    <td class="mono">${esc(p.bloodGroup)}</td>
                    <td>${esc(p.phone)}</td>
                    <td>${bed ? `<span class="status-text status-info">${esc(bed.code)} · ${esc(bed.ward)}</span>` : `<span class="status-text status-muted">Outpatient</span>`}</td>
                    <td class="mono">${esc(formatDate(p.registeredDate))}</td>
                    <td class="actions">
                      <div class="row-actions">
                        <button type="button" class="icon-btn" title="View profile" data-action="view-patient" data-id="${p.id}">${ICONS.eye}</button>
                        <button type="button" class="icon-btn" title="Edit patient" data-action="open-patient-modal" data-id="${p.id}">${ICONS.edit}</button>
                        <button type="button" class="icon-btn danger" title="Delete patient" data-action="delete-patient" data-id="${p.id}">${ICONS.trash}</button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      ` : renderEmptyState('patients', 'No patients found', 'Adjust your filters or register a new patient record.', 'Register Patient', 'open-patient-modal')}
    </div>
  `;
}

function openPatientModal(id = '') {
  const existing = id ? getPatient(id) : null;
  const code = existing ? existing.code : nextCode('PT', db.patients, 'code', 1001);
  openModal({
    title: existing ? `Edit Patient · ${existing.code}` : 'Register New Patient',
    subtitle: 'All patient records save automatically to LocalStorage.',
    size: 'lg',
    bodyHtml: `
      <form id="patientForm" class="form-grid" novalidate>
        <div class="field"><label>Patient ID</label><input class="input mono" name="code" value="${esc(code)}" readonly /></div>
        <div class="field"><label>Full Name <span class="req">*</span></label><input class="input" name="name" value="${esc(existing?.name || '')}" required placeholder="e.g. Anika Tabassum" /></div>
        <div class="field"><label>Age <span class="req">*</span></label><input class="input mono" type="number" min="0" max="130" name="age" value="${esc(existing?.age ?? '')}" required /></div>
        <div class="field"><label>Gender</label><select class="select" name="gender">${['Female', 'Male', 'Other'].map((g) => `<option ${existing?.gender === g ? 'selected' : ''}>${g}</option>`).join('')}</select></div>
        <div class="field"><label>Date of Birth</label><input class="input" type="date" name="dob" value="${esc(existing?.dob || '')}" /></div>
        <div class="field"><label>Blood Group</label><select class="select" name="bloodGroup">${BLOOD_GROUPS.map((b) => `<option ${existing?.bloodGroup === b ? 'selected' : ''}>${b}</option>`).join('')}</select></div>
        <div class="field"><label>Phone Number <span class="req">*</span></label><input class="input" name="phone" value="${esc(existing?.phone || '')}" required placeholder="+880 1XXX-XXXXXX" /></div>
        <div class="field"><label>Email</label><input class="input" type="email" name="email" value="${esc(existing?.email || '')}" placeholder="patient@mail.com" /></div>
        <div class="field col-span-2"><label>Address</label><input class="input" name="address" value="${esc(existing?.address || '')}" /></div>
        <div class="field"><label>Emergency Contact</label><input class="input" name="emergencyContact" value="${esc(existing?.emergencyContact || '')}" placeholder="Name & phone" /></div>
        <div class="field"><label>Registration Date</label><input class="input" type="date" name="registeredDate" value="${esc(existing?.registeredDate || isoDateOffset(0))}" /></div>
        <div class="field col-span-2"><label>Medical History</label><textarea class="textarea" name="medicalHistory" placeholder="Prior conditions, surgeries, chronic illnesses">${esc(existing?.medicalHistory || '')}</textarea></div>
        <div class="field col-span-2"><label>Known Allergies</label><input class="input" name="allergies" value="${esc(existing?.allergies || '')}" placeholder="e.g. Penicillin, Peanuts, or None known" /></div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
      <button type="submit" form="patientForm" class="btn btn-primary">${existing ? 'Save Changes' : 'Register Patient'}</button>
    `,
    onMount: (root) => {
      root.querySelector('#patientForm').onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const name = fd.get('name').trim();
        const phone = fd.get('phone').trim();
        const ageVal = num(fd.get('age'), -1);
        if (!name || !phone || ageVal < 0 || ageVal > 130) {
          toast('Please provide a valid name, age (0–130), and phone number.', 'error');
          return;
        }
        const payload = {
          id: existing ? existing.id : uid('pat'),
          code,
          name,
          age: ageVal,
          gender: fd.get('gender'),
          dob: fd.get('dob'),
          bloodGroup: fd.get('bloodGroup'),
          phone,
          email: fd.get('email').trim(),
          address: fd.get('address').trim(),
          emergencyContact: fd.get('emergencyContact').trim(),
          medicalHistory: fd.get('medicalHistory').trim(),
          allergies: fd.get('allergies').trim() || 'None known',
          registeredDate: fd.get('registeredDate') || isoDateOffset(0),
        };
        if (existing) {
          Object.assign(existing, payload);
          toast(`Updated ${payload.name}.`);
        } else {
          db.patients.unshift(payload);
          toast(`Registered ${payload.name} (${payload.code}).`);
        }
        saveDatabase();
        closeModal();
        renderSidebar();
        renderCurrentView();
      };
    },
  });
}

function viewPatientProfile(id) {
  const p = getPatient(id);
  if (!p) return;
  const bed = getPatientBed(p.id);
  const appts = db.appointments.filter((a) => a.patientId === p.id);
  const recs = db.records.filter((r) => r.patientId === p.id);
  const rxs = db.prescriptions.filter((r) => r.patientId === p.id);
  const labs = db.labRequests.filter((l) => l.patientId === p.id);
  const bills = db.invoices.filter((i) => i.patientId === p.id);

  openModal({
    title: p.name,
    subtitle: `${p.code} · Registered ${formatDate(p.registeredDate)}`,
    size: 'lg',
    bodyHtml: `
      <div class="detail-hero">
        ${renderAvatar(p.name, '', 'lg')}
        <div style="flex:1;min-width:0;">
          <h3 style="font-size:1.2rem;">${esc(p.name)}</h3>
          <div class="meta-line">${esc(p.age)} yrs<span class="meta-sep">·</span>${esc(p.gender)}<span class="meta-sep">·</span>Blood Group ${esc(p.bloodGroup)}<span class="meta-sep">·</span>${bed ? `Admitted: ${esc(bed.code)} (${esc(bed.ward)})` : 'Outpatient'}</div>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-action="open-patient-modal" data-id="${p.id}">${ICONS.edit}<span>Edit</span></button>
      </div>
      <div class="detail-grid">
        <div class="detail-kv"><label>Phone</label><div>${esc(p.phone)}</div></div>
        <div class="detail-kv"><label>Email</label><div>${esc(p.email || '—')}</div></div>
        <div class="detail-kv"><label>Date of Birth</label><div>${esc(formatDate(p.dob))}</div></div>
        <div class="detail-kv"><label>Emergency Contact</label><div>${esc(p.emergencyContact || '—')}</div></div>
        <div class="detail-kv"><label>Allergies</label><div class="${p.allergies && p.allergies !== 'None known' ? 'status-danger' : ''}">${esc(p.allergies || 'None known')}</div></div>
        <div class="detail-kv"><label>Address</label><div>${esc(p.address || '—')}</div></div>
      </div>
      <div class="detail-kv" style="margin-bottom:16px;"><label>Medical History</label><div>${esc(p.medicalHistory || 'No prior history recorded.')}</div></div>

      <div class="detail-section">
        <h4>Appointments (${appts.length})</h4>
        ${appts.length ? appts.map((a) => `<div class="compact-row"><div class="compact-row-text"><div class="compact-row-title">${esc(a.code)} · ${esc(getDoctor(a.doctorId)?.name || '')}</div><div class="compact-row-meta">${esc(formatDate(a.date))} at ${esc(a.time)} · ${esc(a.reason || 'Consultation')}</div></div><span class="status-text ${statusClass(a.status)}">${esc(a.status)}</span></div>`).join('') : '<p class="cell-sub">No appointments yet.</p>'}
      </div>

      <div class="detail-section">
        <h4>Medical Records (${recs.length}) & Prescriptions (${rxs.length})</h4>
        ${recs.map((r) => `<div class="compact-row"><div class="compact-row-text"><div class="compact-row-title">${esc(r.diagnosis)}</div><div class="compact-row-meta">${esc(formatDate(r.examDate))} · ${esc(getDoctor(r.doctorId)?.name || '')} · Follow-up: ${esc(formatDate(r.followUpDate))}</div></div><span class="id-code">${esc(r.code)}</span></div>`).join('')}
        ${rxs.map((r) => `<div class="compact-row"><div class="compact-row-text"><div class="compact-row-title">Prescription · ${esc(r.diagnosis)}</div><div class="compact-row-meta">${r.medicines.length} medicine(s) · ${esc(formatDate(r.date))}</div></div><button type="button" class="btn btn-ghost btn-sm" data-action="preview-rx" data-id="${r.id}">${ICONS.print}<span>Print</span></button></div>`).join('')}
        ${!recs.length && !rxs.length ? '<p class="cell-sub">No clinical records or prescriptions linked.</p>' : ''}
      </div>

      <div class="detail-section">
        <h4>Laboratory (${labs.length}) & Billing (${bills.length})</h4>
        ${labs.map((l) => `<div class="compact-row"><div class="compact-row-text"><div class="compact-row-title">${esc(getLabTest(l.testId)?.name || 'Test')}</div><div class="compact-row-meta">${esc(l.resultValue || 'Pending result')}</div></div><button type="button" class="btn btn-ghost btn-sm" data-action="preview-lab" data-id="${l.id}">${esc(l.status)}</button></div>`).join('')}
        ${bills.map((b) => { const c = computeInvoice(b); return `<div class="compact-row"><div class="compact-row-text"><div class="compact-row-title">${esc(b.code)} · ${formatMoney(c.total)}</div><div class="compact-row-meta">Paid ${formatMoney(c.paid)} · Due ${formatMoney(c.due)}</div></div><button type="button" class="btn btn-ghost btn-sm ${statusClass(c.status)}" data-action="preview-invoice" data-id="${b.id}">${esc(c.status)}</button></div>`; }).join('')}
        ${!labs.length && !bills.length ? '<p class="cell-sub">No lab reports or invoices linked.</p>' : ''}
      </div>
    `,
    footerHtml: `<button type="button" class="btn btn-secondary" data-action="close-modal">Close</button>`,
  });
}

/* ==========================================================================
   Module 3: Doctor Management
   ========================================================================== */

function renderDoctors() {
  const q = (ui.search.doctors || '').toLowerCase();
  const list = db.doctors.filter((d) => {
    const matchQ = !q || `${d.code} ${d.name} ${d.specialization} ${d.qualification}`.toLowerCase().includes(q);
    const matchD = !ui.filters.doctorDept || d.departmentId === ui.filters.doctorDept;
    return matchQ && matchD;
  });

  return `
    <div class="view-toolbar">
      <div class="toolbar-filters">
        <div class="search-field">
          <span class="search-field-icon">${ICONS.search}</span>
          <input type="search" class="input" data-search="doctors" value="${esc(ui.search.doctors || '')}" placeholder="Search doctor, specialty..." />
        </div>
        <select class="select toolbar-select" data-filter="doctorDept" aria-label="Filter by department">
          <option value="">All Departments</option>
          ${db.departments.map((dep) => `<option value="${dep.id}" ${ui.filters.doctorDept === dep.id ? 'selected' : ''}>${esc(dep.name)}</option>`).join('')}
        </select>
      </div>
      <button type="button" class="btn btn-primary" data-action="open-doctor-modal">${ICONS.plus}<span>Add Doctor</span></button>
    </div>

    ${list.length ? `
      <div class="card-grid">
        ${list.map((d) => {
          const dept = getDept(d.departmentId);
          return `
            <article class="entity-card">
              <div class="entity-card-head">
                ${renderAvatar(d.name, d.image, 'lg')}
                <div class="entity-card-info">
                  <div class="entity-card-title">${esc(d.name)}</div>
                  <div class="entity-card-sub">${esc(d.specialization)}</div>
                  <div class="cell-sub">${esc(d.code)} · ${esc(dept?.name || 'Unassigned')}</div>
                </div>
              </div>
              <div class="entity-card-meta">
                <div class="entity-kv"><label>Qualification</label><span>${esc(d.qualification)}</span></div>
                <div class="entity-kv"><label>Experience</label><span class="mono">${esc(d.experience)} yrs</span></div>
                <div class="entity-kv"><label>Consultation Fee</label><span class="mono">${formatMoney(d.fee)}</span></div>
                <div class="entity-kv"><label>Hours</label><span>${esc(d.time)}</span></div>
              </div>
              <div class="cell-sub">${esc(d.days)}</div>
              <div class="entity-card-foot">
                <button type="button" class="btn btn-secondary btn-sm" data-action="view-doctor" data-id="${d.id}">View Profile</button>
                <div class="row-actions">
                  <button type="button" class="icon-btn" title="Edit doctor" data-action="open-doctor-modal" data-id="${d.id}">${ICONS.edit}</button>
                  <button type="button" class="icon-btn danger" title="Delete doctor" data-action="delete-doctor" data-id="${d.id}">${ICONS.trash}</button>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    ` : `<div class="surface">${renderEmptyState('doctors', 'No doctors match your search', 'Add a physician or clear the department filter.', 'Add Doctor', 'open-doctor-modal')}</div>`}
  `;
}

function openDoctorModal(id = '') {
  const existing = id ? getDoctor(id) : null;
  const code = existing ? existing.code : nextCode('DR', db.doctors, 'code', 201);
  let uploadedImg = existing?.image || '';

  openModal({
    title: existing ? `Edit Doctor · ${existing.code}` : 'Add New Doctor',
    size: 'lg',
    bodyHtml: `
      <form id="doctorForm" class="form-grid" novalidate>
        <div class="field"><label>Doctor ID</label><input class="input mono" name="code" value="${esc(code)}" readonly /></div>
        <div class="field"><label>Full Name <span class="req">*</span></label><input class="input" name="name" value="${esc(existing?.name || '')}" required placeholder="Dr. Full Name" /></div>
        <div class="field"><label>Department <span class="req">*</span></label><select class="select" name="departmentId" required>${db.departments.map((dep) => `<option value="${dep.id}" ${existing?.departmentId === dep.id ? 'selected' : ''}>${esc(dep.name)}</option>`).join('')}</select></div>
        <div class="field"><label>Specialization <span class="req">*</span></label><input class="input" name="specialization" value="${esc(existing?.specialization || '')}" required /></div>
        <div class="field"><label>Qualification</label><input class="input" name="qualification" value="${esc(existing?.qualification || '')}" placeholder="MBBS, MD, FCPS" /></div>
        <div class="field"><label>Experience (Years)</label><input class="input mono" type="number" min="0" max="65" name="experience" value="${esc(existing?.experience ?? 5)}" /></div>
        <div class="field"><label>Phone Number</label><input class="input" name="phone" value="${esc(existing?.phone || '')}" /></div>
        <div class="field"><label>Email</label><input class="input" type="email" name="email" value="${esc(existing?.email || '')}" /></div>
        <div class="field"><label>Consultation Fee (${esc(db.settings.currency)})</label><input class="input mono" type="number" min="0" name="fee" value="${esc(existing?.fee ?? 1200)}" /></div>
        <div class="field"><label>Available Time</label><input class="input" name="time" value="${esc(existing?.time || '09:00 - 15:00')}" /></div>
        <div class="field col-span-2"><label>Available Days</label><input class="input" name="days" value="${esc(existing?.days || 'Sun, Mon, Wed, Thu')}" /></div>
        <div class="field col-span-2">
          <label>Profile Image (Optional local upload)</label>
          <input class="input" type="file" accept="image/*" id="doctorImageInput" />
          <span class="field-hint">Stored offline inside browser LocalStorage. Leave blank to keep current portrait or monogram.</span>
        </div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
      <button type="submit" form="doctorForm" class="btn btn-primary">${existing ? 'Save Changes' : 'Add Doctor'}</button>
    `,
    onMount: (root) => {
      root.querySelector('#doctorImageInput').onchange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => { uploadedImg = String(reader.result || ''); };
        reader.readAsDataURL(file);
      };
      root.querySelector('#doctorForm').onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const name = fd.get('name').trim();
        const specialization = fd.get('specialization').trim();
        if (!name || !specialization) {
          toast('Doctor name and specialization are required.', 'error');
          return;
        }
        const payload = {
          id: existing ? existing.id : uid('doc'),
          code,
          name,
          image: uploadedImg,
          departmentId: fd.get('departmentId'),
          specialization,
          qualification: fd.get('qualification').trim(),
          experience: Math.max(0, num(fd.get('experience'))),
          phone: fd.get('phone').trim(),
          email: fd.get('email').trim(),
          fee: Math.max(0, num(fd.get('fee'))),
          days: fd.get('days').trim(),
          time: fd.get('time').trim(),
        };
        if (existing) {
          Object.assign(existing, payload);
          toast(`Updated ${payload.name}.`);
        } else {
          db.doctors.push(payload);
          toast(`Added ${payload.name} to directory.`);
        }
        saveDatabase();
        closeModal();
        renderSidebar();
        renderCurrentView();
      };
    },
  });
}

function viewDoctorProfile(id) {
  const d = getDoctor(id);
  if (!d) return;
  const dept = getDept(d.departmentId);
  const appts = db.appointments.filter((a) => a.doctorId === d.id);
  const completed = appts.filter((a) => a.status === 'Completed').length;
  const rev = db.invoices.filter((i) => i.doctorId === d.id).reduce((s, i) => s + computeInvoice(i).paid, 0);

  openModal({
    title: d.name,
    subtitle: `${d.code} · ${dept?.name || 'General'}`,
    bodyHtml: `
      <div class="detail-hero">
        ${renderAvatar(d.name, d.image, 'xl')}
        <div>
          <h3 style="font-size:1.2rem;">${esc(d.name)}</h3>
          <div style="color:var(--accent-primary);font-size:0.9rem;margin-top:2px;">${esc(d.specialization)}</div>
          <div class="meta-line" style="margin-top:4px;">${esc(d.qualification)} · ${esc(d.experience)} years experience</div>
        </div>
      </div>
      <div class="detail-grid">
        <div class="detail-kv"><label>Department</label><div>${esc(dept?.name || '—')}</div></div>
        <div class="detail-kv"><label>Consultation Fee</label><div class="mono">${formatMoney(d.fee)}</div></div>
        <div class="detail-kv"><label>Appointments</label><div class="mono">${appts.length} (${completed} done)</div></div>
        <div class="detail-kv"><label>Phone</label><div>${esc(d.phone || '—')}</div></div>
        <div class="detail-kv"><label>Email</label><div>${esc(d.email || '—')}</div></div>
        <div class="detail-kv"><label>Revenue Attributed</label><div class="mono">${formatMoney(rev)}</div></div>
        <div class="detail-kv col-span-2"><label>Available Schedule</label><div>${esc(d.days)} · ${esc(d.time)}</div></div>
      </div>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-action="close-modal">Close</button>
      <button type="button" class="btn btn-primary" data-action="open-appt-modal" data-doctor="${d.id}">${ICONS.appointments}<span>Book With Doctor</span></button>
    `,
  });
}

/* ==========================================================================
   Module 4: Appointment Management (with Duplicate Slot Conflict Guard)
   ========================================================================== */

function renderAppointments() {
  const q = (ui.search.appointments || '').toLowerCase();
  const list = [...db.appointments]
    .sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`))
    .filter((a) => {
      const pName = getPatient(a.patientId)?.name || '';
      const dName = getDoctor(a.doctorId)?.name || '';
      const matchQ = !q || `${a.code} ${pName} ${dName} ${a.reason}`.toLowerCase().includes(q);
      const matchS = !ui.filters.apptStatus || a.status === ui.filters.apptStatus;
      const matchD = !ui.filters.apptDate || a.date === ui.filters.apptDate;
      return matchQ && matchS && matchD;
    });

  return `
    <div class="view-toolbar">
      <div class="toolbar-filters">
        <div class="search-field">
          <span class="search-field-icon">${ICONS.search}</span>
          <input type="search" class="input" data-search="appointments" value="${esc(ui.search.appointments || '')}" placeholder="Search patient, doctor, ID..." />
        </div>
        <select class="select toolbar-select" data-filter="apptStatus">
          <option value="">All Statuses</option>
          ${APPOINTMENT_STATUSES.map((s) => `<option ${ui.filters.apptStatus === s ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
        <input type="date" class="input toolbar-select" data-filter="apptDate" value="${esc(ui.filters.apptDate || '')}" aria-label="Filter by date" />
        ${ui.filters.apptDate ? `<button type="button" class="btn btn-ghost btn-sm" data-action="clear-appt-date">Clear Date</button>` : ''}
      </div>
      <div style="display:flex;gap:8px;">
        <button type="button" class="btn btn-secondary" data-action="export-appointments">${ICONS.download}<span>Export CSV</span></button>
        <button type="button" class="btn btn-primary" data-action="open-appt-modal">${ICONS.plus}<span>Book Appointment</span></button>
      </div>
    </div>

    <div class="surface">
      ${list.length ? `
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>Ref</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Department</th>
                <th>Date & Time</th>
                <th>Reason</th>
                <th>Status</th>
                <th class="actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${list.map((a) => `
                <tr>
                  <td class="id-code">${esc(a.code)}</td>
                  <td class="cell-primary">${esc(getPatient(a.patientId)?.name || 'Deleted Patient')}</td>
                  <td>${esc(getDoctor(a.doctorId)?.name || 'Deleted Doctor')}</td>
                  <td>${esc(getDept(a.departmentId)?.name || '—')}</td>
                  <td class="mono">${esc(formatDate(a.date))} · ${esc(a.time)}</td>
                  <td class="cell-sub">${esc(a.reason || 'Consultation')}</td>
                  <td><span class="status-text ${statusClass(a.status)}">${esc(a.status)}</span></td>
                  <td class="actions">
                    <div class="row-actions">
                      ${a.status === 'Scheduled' ? `<button type="button" class="icon-btn" title="Confirm" data-action="set-appt-status" data-id="${a.id}" data-status="Confirmed">${ICONS.check}</button>` : ''}
                      <button type="button" class="icon-btn" title="Edit appointment" data-action="open-appt-modal" data-id="${a.id}">${ICONS.edit}</button>
                      <button type="button" class="icon-btn danger" title="Delete appointment" data-action="delete-appt" data-id="${a.id}">${ICONS.trash}</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : renderEmptyState('appointments', 'No appointments match your filter', 'Book a new appointment with automatic conflict checking.', 'Book Appointment', 'open-appt-modal')}
    </div>
  `;
}

function openAppointmentModal(id = '', presetDoctorId = '') {
  const existing = id ? db.appointments.find((a) => a.id === id) : null;
  if (!db.patients.length || !db.doctors.length) {
    toast('Add at least one patient and one doctor before booking.', 'error');
    return;
  }
  const code = existing ? existing.code : nextCode('APT', db.appointments, 'code', 3001);
  const selectedDocId = existing?.doctorId || presetDoctorId || db.doctors[0]?.id;
  const defaultDeptId = existing?.departmentId || getDoctor(selectedDocId)?.departmentId || db.departments[0]?.id;

  openModal({
    title: existing ? `Edit Appointment · ${existing.code}` : 'Book New Appointment',
    subtitle: 'Prevents double-booking the same doctor at the exact same date and time.',
    bodyHtml: `
      <form id="apptForm" class="form-grid" novalidate>
        <div class="field"><label>Patient <span class="req">*</span></label><select class="select" name="patientId" required>${db.patients.map((p) => `<option value="${p.id}" ${existing?.patientId === p.id ? 'selected' : ''}>${esc(p.name)} (${esc(p.code)})</option>`).join('')}</select></div>
        <div class="field"><label>Doctor <span class="req">*</span></label><select class="select" name="doctorId" id="apptDoctorSelect" required>${db.doctors.map((d) => `<option value="${d.id}" ${selectedDocId === d.id ? 'selected' : ''}>${esc(d.name)} — ${esc(getDept(d.departmentId)?.name || '')}</option>`).join('')}</select></div>
        <div class="field"><label>Department</label><select class="select" name="departmentId" id="apptDeptSelect">${db.departments.map((dep) => `<option value="${dep.id}" ${defaultDeptId === dep.id ? 'selected' : ''}>${esc(dep.name)}</option>`).join('')}</select></div>
        <div class="field"><label>Status</label><select class="select" name="status">${APPOINTMENT_STATUSES.map((s) => `<option ${(existing?.status || 'Scheduled') === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
        <div class="field"><label>Date <span class="req">*</span></label><input class="input" type="date" name="date" value="${esc(existing?.date || isoDateOffset(0))}" required /></div>
        <div class="field"><label>Time Slot <span class="req">*</span></label><input class="input mono" type="time" name="time" value="${esc(existing?.time || '10:00')}" required /></div>
        <div class="field col-span-2"><label>Reason / Chief Complaint</label><textarea class="textarea" name="reason" placeholder="Follow-up, consultation notes, symptoms...">${esc(existing?.reason || '')}</textarea></div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
      <button type="submit" form="apptForm" class="btn btn-primary">${existing ? 'Save Changes' : 'Book Appointment'}</button>
    `,
    onMount: (root) => {
      const docSel = root.querySelector('#apptDoctorSelect');
      const deptSel = root.querySelector('#apptDeptSelect');
      docSel.onchange = () => {
        const doc = getDoctor(docSel.value);
        if (doc && doc.departmentId) deptSel.value = doc.departmentId;
      };
      root.querySelector('#apptForm').onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const doctorId = fd.get('doctorId');
        const date = fd.get('date');
        const time = fd.get('time');
        const status = fd.get('status');
        if (!date || !time) {
          toast('Please select both date and time.', 'error');
          return;
        }
        // Duplicate slot conflict guard (ignores Cancelled appointments and self)
        if (status !== 'Cancelled') {
          const conflict = db.appointments.find((a) =>
            a.id !== existing?.id &&
            a.status !== 'Cancelled' &&
            a.doctorId === doctorId &&
            a.date === date &&
            a.time === time
          );
          if (conflict) {
            toast(`Conflict: ${getDoctor(doctorId)?.name || 'Doctor'} is already booked at ${time} on ${formatDate(date)} (${conflict.code}).`, 'error');
            return;
          }
        }
        const payload = {
          id: existing ? existing.id : uid('apt'),
          code,
          patientId: fd.get('patientId'),
          doctorId,
          departmentId: fd.get('departmentId'),
          date,
          time,
          status,
          reason: fd.get('reason').trim(),
        };
        if (existing) {
          Object.assign(existing, payload);
          toast(`Updated appointment ${payload.code}.`);
        } else {
          db.appointments.unshift(payload);
          toast(`Appointment ${payload.code} booked.`);
        }
        saveDatabase();
        closeModal();
        renderSidebar();
        renderCurrentView();
      };
    },
  });
}

/* ==========================================================================
   Module 5: Department Management
   ========================================================================== */

function renderDepartments() {
  return `
    <div class="view-toolbar">
      <p class="cell-sub" style="margin:0;font-size:0.88rem;">${db.departments.length} active clinical and diagnostic departments across the campus.</p>
      <button type="button" class="btn btn-primary" data-action="open-dept-modal">${ICONS.plus}<span>Add Department</span></button>
    </div>
    <div class="card-grid">
      ${db.departments.map((dep) => {
        const docCount = db.doctors.filter((d) => d.departmentId === dep.id).length;
        const apptCount = db.appointments.filter((a) => a.departmentId === dep.id).length;
        return `
          <article class="entity-card">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
              <div>
                <div class="id-code">${esc(dep.code)}</div>
                <h3 class="entity-card-title" style="margin-top:4px;font-size:1.08rem;">${esc(dep.name)}</h3>
              </div>
              <div class="row-actions">
                <button type="button" class="icon-btn" title="Edit department" data-action="open-dept-modal" data-id="${dep.id}">${ICONS.edit}</button>
                <button type="button" class="icon-btn danger" title="Delete department" data-action="delete-dept" data-id="${dep.id}">${ICONS.trash}</button>
              </div>
            </div>
            <p style="margin:0;font-size:0.85rem;color:var(--text-secondary);line-height:1.5;">${esc(dep.description || 'Clinical department services.')}</p>
            <div class="entity-card-meta">
              <div class="entity-kv"><label>Department Head</label><span>${esc(dep.head || 'TBA')}</span></div>
              <div class="entity-kv"><label>Location</label><span>${esc(dep.location || 'Main Block')}</span></div>
              <div class="entity-kv"><label>Doctors</label><span class="mono">${docCount}</span></div>
              <div class="entity-kv"><label>Appointments</label><span class="mono">${apptCount}</span></div>
            </div>
            <div class="entity-card-foot">
              <span class="cell-sub mono">${esc(dep.phone || '—')}</span>
              <button type="button" class="btn btn-ghost btn-sm" data-action="filter-dept-doctors" data-id="${dep.id}">View Doctors</button>
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;
}

function openDepartmentModal(id = '') {
  const existing = id ? getDept(id) : null;
  const code = existing ? existing.code : nextCode('DEP', db.departments, 'code', 11);
  openModal({
    title: existing ? `Edit Department · ${existing.name}` : 'Add Department',
    bodyHtml: `
      <form id="deptForm" class="form-grid" novalidate>
        <div class="field"><label>Code</label><input class="input mono" name="code" value="${esc(code)}" readonly /></div>
        <div class="field"><label>Department Name <span class="req">*</span></label><input class="input" name="name" value="${esc(existing?.name || '')}" required /></div>
        <div class="field"><label>Head of Department</label><input class="input" name="head" value="${esc(existing?.head || '')}" placeholder="Dr. Name" /></div>
        <div class="field"><label>Extension / Phone</label><input class="input" name="phone" value="${esc(existing?.phone || '')}" placeholder="Ext. 205" /></div>
        <div class="field col-span-2"><label>Wing / Floor Location</label><input class="input" name="location" value="${esc(existing?.location || '')}" placeholder="Wing B · Floor 3" /></div>
        <div class="field col-span-2"><label>Description</label><textarea class="textarea" name="description">${esc(existing?.description || '')}</textarea></div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
      <button type="submit" form="deptForm" class="btn btn-primary">${existing ? 'Save Changes' : 'Add Department'}</button>
    `,
    onMount: (root) => {
      root.querySelector('#deptForm').onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const name = fd.get('name').trim();
        if (!name) { toast('Department name is required.', 'error'); return; }
        const payload = {
          id: existing ? existing.id : uid('dep'),
          code,
          name,
          head: fd.get('head').trim(),
          phone: fd.get('phone').trim(),
          location: fd.get('location').trim(),
          description: fd.get('description').trim(),
        };
        if (existing) { Object.assign(existing, payload); toast(`Updated ${name}.`); }
        else { db.departments.push(payload); toast(`Added ${name} department.`); }
        saveDatabase();
        closeModal();
        renderCurrentView();
      };
    },
  });
}

/* ==========================================================================
   Module 6: Bed & Ward Management
   ========================================================================== */

function renderBeds() {
  const total = db.beds.length;
  const occ = db.beds.filter((b) => b.patientId).length;
  const avail = total - occ;
  const icuAvail = db.beds.filter((b) => b.ward === 'ICU' && !b.patientId).length;

  const list = db.beds.filter((b) => {
    const matchW = !ui.filters.bedWard || b.ward === ui.filters.bedWard;
    const isOcc = Boolean(b.patientId);
    const matchS = !ui.filters.bedStatus || (ui.filters.bedStatus === 'occupied' ? isOcc : !isOcc);
    return matchW && matchS;
  });

  return `
    <section class="kpi-grid" style="margin-bottom:18px;">
      <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Total Beds</span><span class="kpi-icon">${ICONS.beds}</span></div><div class="kpi-value">${total}</div><div class="kpi-foot">ICU, General Ward & Private</div></div>
      <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Available Beds</span><span class="kpi-icon mint">${ICONS.check}</span></div><div class="kpi-value">${avail}</div><div class="kpi-foot">Ready for immediate admission</div></div>
      <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Occupied Beds</span><span class="kpi-icon coral">${ICONS.patients}</span></div><div class="kpi-value">${occ}</div><div class="kpi-foot">${total ? Math.round((occ / total) * 100) : 0}% occupancy rate</div></div>
      <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Available ICU</span><span class="kpi-icon amber">${ICONS.alert}</span></div><div class="kpi-value">${icuAvail}</div><div class="kpi-foot">Out of ${db.beds.filter((b) => b.ward === 'ICU').length} critical care beds</div></div>
    </section>

    <div class="view-toolbar">
      <div class="toolbar-filters">
        <div class="segmented" role="tablist" aria-label="Filter by ward">
          <button type="button" class="seg-btn ${!ui.filters.bedWard ? 'active' : ''}" data-action="set-bed-ward" data-ward="">All Wards</button>
          ${WARD_TYPES.map((w) => `<button type="button" class="seg-btn ${ui.filters.bedWard === w ? 'active' : ''}" data-action="set-bed-ward" data-ward="${esc(w)}">${esc(w)}</button>`).join('')}
        </div>
        <select class="select toolbar-select" data-filter="bedStatus">
          <option value="">All States</option>
          <option value="available" ${ui.filters.bedStatus === 'available' ? 'selected' : ''}>Available Only</option>
          <option value="occupied" ${ui.filters.bedStatus === 'occupied' ? 'selected' : ''}>Occupied Only</option>
        </select>
      </div>
      <button type="button" class="btn btn-primary" data-action="open-bed-modal">${ICONS.plus}<span>Add Bed</span></button>
    </div>

    ${list.length ? `
      <div class="bed-grid">
        ${list.map((b) => {
          const pat = b.patientId ? getPatient(b.patientId) : null;
          return `
            <article class="bed-tile ${pat ? 'occupied' : ''}">
              <div class="bed-tile-top">
                <span class="bed-code">${esc(b.code)}</span>
                <span class="status-text ${pat ? 'status-danger' : 'status-success'}">${pat ? 'Occupied' : 'Available'}</span>
              </div>
              <div class="bed-ward">${esc(b.ward)} · ${esc(b.room)}</div>
              <div class="bed-occupant ${pat ? '' : 'vacant'}">
                ${pat ? `${esc(pat.name)}<div class="cell-sub">Since ${esc(formatDate(b.admittedDate))}</div>` : 'Vacant · Ready to assign'}
              </div>
              <div class="cell-sub mono">${formatMoney(b.dailyRate)} / day</div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding-top:8px;border-top:1px solid var(--border-subtle);">
                ${pat
                  ? `<button type="button" class="btn btn-secondary btn-sm" data-action="discharge-bed" data-id="${b.id}">${ICONS.logout}<span>Discharge</span></button>`
                  : `<button type="button" class="btn btn-primary btn-sm" data-action="assign-bed-modal" data-id="${b.id}">Assign Patient</button>`}
                <div class="row-actions">
                  <button type="button" class="icon-btn" title="Edit bed" data-action="open-bed-modal" data-id="${b.id}">${ICONS.edit}</button>
                  <button type="button" class="icon-btn danger" title="Delete bed" data-action="delete-bed" data-id="${b.id}">${ICONS.trash}</button>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    ` : `<div class="surface">${renderEmptyState('beds', 'No beds match this filter', 'Adjust ward filters or add a new bed to inventory.', 'Add Bed', 'open-bed-modal')}</div>`}
  `;
}

function openBedModal(id = '') {
  const existing = id ? db.beds.find((b) => b.id === id) : null;
  openModal({
    title: existing ? `Edit Bed · ${existing.code}` : 'Add New Bed',
    bodyHtml: `
      <form id="bedForm" class="form-grid" novalidate>
        <div class="field"><label>Bed Code <span class="req">*</span></label><input class="input mono" name="code" value="${esc(existing?.code || '')}" required placeholder="e.g. PR-209" /></div>
        <div class="field"><label>Ward Type</label><select class="select" name="ward">${WARD_TYPES.map((w) => `<option ${existing?.ward === w ? 'selected' : ''}>${w}</option>`).join('')}</select></div>
        <div class="field"><label>Room / Floor</label><input class="input" name="room" value="${esc(existing?.room || '')}" placeholder="e.g. Suite Wing · 5F" /></div>
        <div class="field"><label>Daily Rate (${esc(db.settings.currency)})</label><input class="input mono" type="number" min="0" name="dailyRate" value="${esc(existing?.dailyRate ?? 2500)}" /></div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
      <button type="submit" form="bedForm" class="btn btn-primary">${existing ? 'Save Changes' : 'Add Bed'}</button>
    `,
    onMount: (root) => {
      root.querySelector('#bedForm').onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const code = fd.get('code').trim().toUpperCase();
        if (!code) { toast('Bed code is required.', 'error'); return; }
        if (existing) {
          existing.code = code;
          existing.ward = fd.get('ward');
          existing.room = fd.get('room').trim();
          existing.dailyRate = Math.max(0, num(fd.get('dailyRate')));
          toast(`Updated bed ${code}.`);
        } else {
          db.beds.push({ id: uid('bed'), code, ward: fd.get('ward'), room: fd.get('room').trim() || 'Main Wing', dailyRate: Math.max(0, num(fd.get('dailyRate'))), patientId: '', admittedDate: '' });
          toast(`Added bed ${code}.`);
        }
        saveDatabase();
        closeModal();
        renderSidebar();
        renderCurrentView();
      };
    },
  });
}

function openAssignBedModal(bedId) {
  const bed = db.beds.find((b) => b.id === bedId);
  if (!bed) return;
  const availablePatients = db.patients.filter((p) => !getPatientBed(p.id));
  if (!availablePatients.length) {
    toast('All registered patients are already assigned to beds.', 'info');
    return;
  }
  openModal({
    title: `Assign Bed ${bed.code}`,
    subtitle: `${bed.ward} · ${bed.room} · ${formatMoney(bed.dailyRate)}/day`,
    size: 'sm',
    bodyHtml: `
      <form id="assignBedForm" class="form-grid" style="grid-template-columns:1fr;" novalidate>
        <div class="field"><label>Select Patient</label><select class="select" name="patientId" required>${availablePatients.map((p) => `<option value="${p.id}">${esc(p.name)} (${esc(p.code)})</option>`).join('')}</select></div>
        <div class="field"><label>Admission Date</label><input class="input" type="date" name="admittedDate" value="${isoDateOffset(0)}" required /></div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
      <button type="submit" form="assignBedForm" class="btn btn-primary">Confirm Admission</button>
    `,
    onMount: (root) => {
      root.querySelector('#assignBedForm').onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        bed.patientId = fd.get('patientId');
        bed.admittedDate = fd.get('admittedDate') || isoDateOffset(0);
        saveDatabase();
        closeModal();
        renderSidebar();
        renderCurrentView();
        toast(`${getPatient(bed.patientId)?.name || 'Patient'} assigned to ${bed.code}.`);
      };
    },
  });
}

/* ==========================================================================
   Module 7: Medical Records
   ========================================================================== */

function renderRecords() {
  const q = (ui.search.records || '').toLowerCase();
  const list = [...db.records]
    .sort((a, b) => (b.examDate || '').localeCompare(a.examDate || ''))
    .filter((r) => {
      const pName = getPatient(r.patientId)?.name || '';
      const dName = getDoctor(r.doctorId)?.name || '';
      const matchQ = !q || `${r.code} ${pName} ${dName} ${r.diagnosis} ${r.medicines}`.toLowerCase().includes(q);
      const matchP = !ui.filters.recordPatient || r.patientId === ui.filters.recordPatient;
      return matchQ && matchP;
    });

  return `
    <div class="view-toolbar">
      <div class="toolbar-filters">
        <div class="search-field">
          <span class="search-field-icon">${ICONS.search}</span>
          <input type="search" class="input" data-search="records" value="${esc(ui.search.records || '')}" placeholder="Search diagnosis, patient, medicine..." />
        </div>
        <select class="select toolbar-select" data-filter="recordPatient">
          <option value="">All Patients</option>
          ${db.patients.map((p) => `<option value="${p.id}" ${ui.filters.recordPatient === p.id ? 'selected' : ''}>${esc(p.name)} (${esc(p.code)})</option>`).join('')}
        </select>
      </div>
      <button type="button" class="btn btn-primary" data-action="open-record-modal">${ICONS.plus}<span>Add Record</span></button>
    </div>

    <div class="surface">
      ${list.length ? `
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr><th>Ref</th><th>Patient</th><th>Doctor</th><th>Diagnosis</th><th>Exam Date</th><th>Follow-Up</th><th class="actions">Actions</th></tr>
            </thead>
            <tbody>
              ${list.map((r) => `
                <tr>
                  <td class="id-code">${esc(r.code)}</td>
                  <td class="cell-primary">${esc(getPatient(r.patientId)?.name || 'Unknown')}</td>
                  <td>${esc(getDoctor(r.doctorId)?.name || '—')}</td>
                  <td><div class="cell-primary">${esc(r.diagnosis)}</div><div class="cell-sub">${esc(r.medicines || '—')}</div></td>
                  <td class="mono">${esc(formatDate(r.examDate))}</td>
                  <td class="mono">${esc(formatDate(r.followUpDate))}</td>
                  <td class="actions">
                    <div class="row-actions">
                      <button type="button" class="icon-btn" title="View record" data-action="view-record" data-id="${r.id}">${ICONS.eye}</button>
                      <button type="button" class="icon-btn" title="Edit record" data-action="open-record-modal" data-id="${r.id}">${ICONS.edit}</button>
                      <button type="button" class="icon-btn danger" title="Delete record" data-action="delete-record" data-id="${r.id}">${ICONS.trash}</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : renderEmptyState('records', 'No medical records found', 'Create a clinical note linked to a patient profile.', 'Add Record', 'open-record-modal')}
    </div>
  `;
}

function openRecordModal(id = '') {
  const existing = id ? db.records.find((r) => r.id === id) : null;
  if (!db.patients.length || !db.doctors.length) { toast('Please add a patient and doctor first.', 'error'); return; }
  const code = existing ? existing.code : nextCode('MR', db.records, 'code', 4001);
  openModal({
    title: existing ? `Edit Record · ${existing.code}` : 'Add Medical Record',
    size: 'lg',
    bodyHtml: `
      <form id="recordForm" class="form-grid" novalidate>
        <div class="field"><label>Patient <span class="req">*</span></label><select class="select" name="patientId" required>${db.patients.map((p) => `<option value="${p.id}" ${existing?.patientId === p.id ? 'selected' : ''}>${esc(p.name)} (${esc(p.code)})</option>`).join('')}</select></div>
        <div class="field"><label>Attending Doctor <span class="req">*</span></label><select class="select" name="doctorId" required>${db.doctors.map((d) => `<option value="${d.id}" ${existing?.doctorId === d.id ? 'selected' : ''}>${esc(d.name)}</option>`).join('')}</select></div>
        <div class="field"><label>Examination Date <span class="req">*</span></label><input class="input" type="date" name="examDate" value="${esc(existing?.examDate || isoDateOffset(0))}" required /></div>
        <div class="field"><label>Follow-up Date</label><input class="input" type="date" name="followUpDate" value="${esc(existing?.followUpDate || '')}" /></div>
        <div class="field col-span-2"><label>Diagnosis <span class="req">*</span></label><input class="input" name="diagnosis" value="${esc(existing?.diagnosis || '')}" required placeholder="Primary clinical diagnosis" /></div>
        <div class="field col-span-2"><label>Prescribed Medicines</label><input class="input" name="medicines" value="${esc(existing?.medicines || '')}" placeholder="Comma-separated summary of medications" /></div>
        <div class="field col-span-2"><label>Treatment Details</label><textarea class="textarea" name="treatment">${esc(existing?.treatment || '')}</textarea></div>
        <div class="field col-span-2"><label>Doctor's Clinical Notes</label><textarea class="textarea" name="notes">${esc(existing?.notes || '')}</textarea></div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
      <button type="submit" form="recordForm" class="btn btn-primary">${existing ? 'Save Changes' : 'Save Record'}</button>
    `,
    onMount: (root) => {
      root.querySelector('#recordForm').onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const diagnosis = fd.get('diagnosis').trim();
        if (!diagnosis) { toast('Diagnosis is required.', 'error'); return; }
        const payload = {
          id: existing ? existing.id : uid('rec'),
          code,
          patientId: fd.get('patientId'),
          doctorId: fd.get('doctorId'),
          examDate: fd.get('examDate') || isoDateOffset(0),
          followUpDate: fd.get('followUpDate'),
          diagnosis,
          medicines: fd.get('medicines').trim(),
          treatment: fd.get('treatment').trim(),
          notes: fd.get('notes').trim(),
        };
        if (existing) { Object.assign(existing, payload); toast('Medical record updated.'); }
        else { db.records.unshift(payload); toast('Medical record saved.'); }
        saveDatabase();
        closeModal();
        renderCurrentView();
      };
    },
  });
}

function viewRecord(id) {
  const r = db.records.find((x) => x.id === id);
  if (!r) return;
  openModal({
    title: r.diagnosis,
    subtitle: `${r.code} · ${getPatient(r.patientId)?.name || 'Unknown'} · Examined ${formatDate(r.examDate)}`,
    bodyHtml: `
      <div class="detail-grid">
        <div class="detail-kv"><label>Patient</label><div>${esc(getPatient(r.patientId)?.name || '—')}</div></div>
        <div class="detail-kv"><label>Doctor</label><div>${esc(getDoctor(r.doctorId)?.name || '—')}</div></div>
        <div class="detail-kv"><label>Follow-Up</label><div class="mono">${esc(formatDate(r.followUpDate))}</div></div>
      </div>
      <div class="detail-section"><h4>Prescribed Medicines</h4><p style="margin:0;color:var(--text-secondary);">${esc(r.medicines || 'None listed.')}</p></div>
      <div class="detail-section"><h4>Treatment Details</h4><p style="margin:0;color:var(--text-secondary);">${esc(r.treatment || '—')}</p></div>
      <div class="detail-section"><h4>Doctor's Notes</h4><p style="margin:0;color:var(--text-secondary);">${esc(r.notes || '—')}</p></div>
    `,
    footerHtml: `<button type="button" class="btn btn-secondary" data-action="close-modal">Close</button><button type="button" class="btn btn-primary" data-action="open-record-modal" data-id="${r.id}">Edit Record</button>`,
  });
}

/* ==========================================================================
   Module 8: Prescription Management (Dynamic Medicines & Printable Rx)
   ========================================================================== */

function renderPrescriptions() {
  const q = (ui.search.prescriptions || '').toLowerCase();
  const list = [...db.prescriptions]
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .filter((r) => {
      const pName = getPatient(r.patientId)?.name || '';
      const dName = getDoctor(r.doctorId)?.name || '';
      return !q || `${r.code} ${pName} ${dName} ${r.diagnosis}`.toLowerCase().includes(q);
    });

  return `
    <div class="view-toolbar">
      <div class="toolbar-filters">
        <div class="search-field">
          <span class="search-field-icon">${ICONS.search}</span>
          <input type="search" class="input" data-search="prescriptions" value="${esc(ui.search.prescriptions || '')}" placeholder="Search Rx code, patient, diagnosis..." />
        </div>
      </div>
      <button type="button" class="btn btn-primary" data-action="open-rx-modal">${ICONS.plus}<span>New Prescription</span></button>
    </div>

    <div class="surface">
      ${list.length ? `
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr><th>Rx Ref</th><th>Patient</th><th>Doctor</th><th>Diagnosis</th><th>Medicines</th><th>Date</th><th class="actions">Actions</th></tr>
            </thead>
            <tbody>
              ${list.map((rx) => `
                <tr>
                  <td class="id-code">${esc(rx.code)}</td>
                  <td class="cell-primary">${esc(getPatient(rx.patientId)?.name || 'Unknown')}</td>
                  <td>${esc(getDoctor(rx.doctorId)?.name || '—')}</td>
                  <td>${esc(rx.diagnosis)}</td>
                  <td class="mono">${(rx.medicines || []).length} item(s)</td>
                  <td class="mono">${esc(formatDate(rx.date))}</td>
                  <td class="actions">
                    <div class="row-actions">
                      <button type="button" class="icon-btn" title="Preview & print Rx" data-action="preview-rx" data-id="${rx.id}">${ICONS.print}</button>
                      <button type="button" class="icon-btn" title="Edit prescription" data-action="open-rx-modal" data-id="${rx.id}">${ICONS.edit}</button>
                      <button type="button" class="icon-btn danger" title="Delete prescription" data-action="delete-rx" data-id="${rx.id}">${ICONS.trash}</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : renderEmptyState('prescriptions', 'No prescriptions created yet', 'Generate printable prescriptions with structured dosage rows.', 'New Prescription', 'open-rx-modal')}
    </div>
  `;
}

function medRowHtml(m = {}) {
  return `
    <div class="med-row">
      <div class="field"><label>Medicine Name</label><input class="input" data-med="name" value="${esc(m.name || '')}" placeholder="e.g. Amoxicillin" required /></div>
      <div class="field"><label>Dosage</label><input class="input" data-med="dosage" value="${esc(m.dosage || '')}" placeholder="500 mg" /></div>
      <div class="field"><label>Frequency</label><input class="input" data-med="frequency" value="${esc(m.frequency || '')}" placeholder="Twice daily" /></div>
      <div class="field"><label>Duration</label><input class="input" data-med="duration" value="${esc(m.duration || '')}" placeholder="7 days" /></div>
      <div class="field"><label>Instructions</label><input class="input" data-med="instructions" value="${esc(m.instructions || '')}" placeholder="After meal" /></div>
      <button type="button" class="icon-btn danger" data-action="remove-med-row" title="Remove row">${ICONS.trash}</button>
    </div>
  `;
}

function openPrescriptionModal(id = '') {
  const existing = id ? db.prescriptions.find((r) => r.id === id) : null;
  if (!db.patients.length || !db.doctors.length) { toast('Please add a patient and doctor first.', 'error'); return; }
  const code = existing ? existing.code : nextCode('RX', db.prescriptions, 'code', 5001);
  const meds = existing?.medicines?.length ? existing.medicines : [{}];

  openModal({
    title: existing ? `Edit Prescription · ${existing.code}` : 'Create Prescription',
    size: 'lg',
    bodyHtml: `
      <form id="rxForm" novalidate>
        <div class="form-grid-3" style="margin-bottom:16px;">
          <div class="field"><label>Patient</label><select class="select" name="patientId">${db.patients.map((p) => `<option value="${p.id}" ${existing?.patientId === p.id ? 'selected' : ''}>${esc(p.name)} (${esc(p.code)})</option>`).join('')}</select></div>
          <div class="field"><label>Doctor</label><select class="select" name="doctorId">${db.doctors.map((d) => `<option value="${d.id}" ${existing?.doctorId === d.id ? 'selected' : ''}>${esc(d.name)}</option>`).join('')}</select></div>
          <div class="field"><label>Prescription Date</label><input class="input" type="date" name="date" value="${esc(existing?.date || isoDateOffset(0))}" required /></div>
          <div class="field col-span-3"><label>Diagnosis <span class="req">*</span></label><input class="input" name="diagnosis" value="${esc(existing?.diagnosis || '')}" required placeholder="Primary diagnosis" /></div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin:12px 0 10px;">
          <strong style="font-size:0.9rem;">Medicines</strong>
          <button type="button" class="btn btn-secondary btn-sm" id="addMedRowBtn">${ICONS.plus}<span>Add Medicine</span></button>
        </div>
        <div id="medRowsContainer">${meds.map((m) => medRowHtml(m)).join('')}</div>
        <div class="field" style="margin-top:16px;"><label>Advice / Instructions</label><textarea class="textarea" name="notes" placeholder="Lifestyle, hydration, follow-up instructions">${esc(existing?.notes || '')}</textarea></div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
      <button type="submit" form="rxForm" class="btn btn-primary">${existing ? 'Save Changes' : 'Save Prescription'}</button>
    `,
    onMount: (root) => {
      const container = root.querySelector('#medRowsContainer');
      root.querySelector('#addMedRowBtn').onclick = () => {
        container.insertAdjacentHTML('beforeend', medRowHtml({}));
      };
      root.querySelector('#rxForm').onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const diagnosis = fd.get('diagnosis').trim();
        const medicines = [...container.querySelectorAll('.med-row')]
          .map((row) => ({
            name: row.querySelector('[data-med="name"]').value.trim(),
            dosage: row.querySelector('[data-med="dosage"]').value.trim(),
            frequency: row.querySelector('[data-med="frequency"]').value.trim(),
            duration: row.querySelector('[data-med="duration"]').value.trim(),
            instructions: row.querySelector('[data-med="instructions"]').value.trim(),
          }))
          .filter((m) => m.name);
        if (!diagnosis || !medicines.length) {
          toast('Diagnosis and at least one medicine name are required.', 'error');
          return;
        }
        const payload = {
          id: existing ? existing.id : uid('rx'),
          code,
          patientId: fd.get('patientId'),
          doctorId: fd.get('doctorId'),
          date: fd.get('date') || isoDateOffset(0),
          diagnosis,
          medicines,
          notes: fd.get('notes').trim(),
        };
        if (existing) { Object.assign(existing, payload); toast('Prescription updated.'); }
        else { db.prescriptions.unshift(payload); toast(`Prescription ${code} created.`); }
        saveDatabase();
        closeModal();
        renderCurrentView();
      };
    },
  });
}

function previewPrintableDoc(title, docHtml) {
  openModal({
    title,
    subtitle: 'Print-optimized clinical document preview.',
    size: 'lg',
    bodyHtml: docHtml,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-action="close-modal">Close</button>
      <button type="button" class="btn btn-primary" id="printNowBtn">${ICONS.print}<span>Print Document</span></button>
    `,
    onMount: (root) => {
      root.querySelector('#printNowBtn').onclick = () => triggerPrintHtml(docHtml);
    },
  });
}

/* ==========================================================================
   Module 9: Billing & Payments
   ========================================================================== */

function renderBilling() {
  const q = (ui.search.billing || '').toLowerCase();
  const list = [...db.invoices]
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .filter((i) => {
      const pName = getPatient(i.patientId)?.name || '';
      const status = computeInvoice(i).status;
      return (!q || `${i.code} ${pName} ${i.notes}`.toLowerCase().includes(q)) && (!ui.filters.billStatus || status === ui.filters.billStatus);
    });

  const totalBilled = db.invoices.reduce((s, i) => s + computeInvoice(i).total, 0);
  const totalCollected = db.invoices.reduce((s, i) => s + computeInvoice(i).paid, 0);
  const totalDue = db.invoices.reduce((s, i) => s + computeInvoice(i).due, 0);

  return `
    <section class="kpi-grid" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:18px;">
      <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Total Billed</span><span class="kpi-icon">${ICONS.billing}</span></div><div class="kpi-value">${formatMoney(totalBilled)}</div><div class="kpi-foot">${db.invoices.length} invoices generated</div></div>
      <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Collected Payments</span><span class="kpi-icon mint">${ICONS.check}</span></div><div class="kpi-value">${formatMoney(totalCollected)}</div><div class="kpi-foot">${totalBilled ? Math.round((totalCollected / totalBilled) * 100) : 0}% collection rate</div></div>
      <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Pending Balance</span><span class="kpi-icon amber">${ICONS.alert}</span></div><div class="kpi-value">${formatMoney(totalDue)}</div><div class="kpi-foot">${db.invoices.filter((i) => computeInvoice(i).due > 0).length} awaiting settlement</div></div>
    </section>

    <div class="view-toolbar">
      <div class="toolbar-filters">
        <div class="search-field">
          <span class="search-field-icon">${ICONS.search}</span>
          <input type="search" class="input" data-search="billing" value="${esc(ui.search.billing || '')}" placeholder="Search invoice ID, patient..." />
        </div>
        <select class="select toolbar-select" data-filter="billStatus">
          <option value="">All Statuses</option>
          <option ${ui.filters.billStatus === 'Paid' ? 'selected' : ''}>Paid</option>
          <option ${ui.filters.billStatus === 'Partially Paid' ? 'selected' : ''}>Partially Paid</option>
          <option ${ui.filters.billStatus === 'Unpaid' ? 'selected' : ''}>Unpaid</option>
        </select>
      </div>
      <div style="display:flex;gap:8px;">
        <button type="button" class="btn btn-secondary" data-action="export-billing">${ICONS.download}<span>Export CSV</span></button>
        <button type="button" class="btn btn-primary" data-action="open-invoice-modal">${ICONS.plus}<span>Generate Bill</span></button>
      </div>
    </div>

    <div class="surface">
      ${list.length ? `
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr><th>Invoice</th><th>Patient</th><th>Date</th><th class="num">Total</th><th class="num">Paid</th><th class="num">Due</th><th>Status</th><th class="actions">Actions</th></tr>
            </thead>
            <tbody>
              ${list.map((inv) => {
                const c = computeInvoice(inv);
                return `
                  <tr>
                    <td class="id-code">${esc(inv.code)}</td>
                    <td><div class="cell-primary">${esc(getPatient(inv.patientId)?.name || 'Unknown')}</div><div class="cell-sub">${esc(inv.notes || getDoctor(inv.doctorId)?.name || '')}</div></td>
                    <td class="mono">${esc(formatDate(inv.date))}</td>
                    <td class="num">${formatMoney(c.total)}</td>
                    <td class="num">${formatMoney(c.paid)}</td>
                    <td class="num">${formatMoney(c.due)}</td>
                    <td><span class="status-text ${statusClass(c.status)}">${esc(c.status)}</span></td>
                    <td class="actions">
                      <div class="row-actions">
                        <button type="button" class="icon-btn" title="Print invoice" data-action="preview-invoice" data-id="${inv.id}">${ICONS.print}</button>
                        <button type="button" class="icon-btn" title="Edit / Record payment" data-action="open-invoice-modal" data-id="${inv.id}">${ICONS.edit}</button>
                        <button type="button" class="icon-btn danger" title="Delete invoice" data-action="delete-invoice" data-id="${inv.id}">${ICONS.trash}</button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      ` : renderEmptyState('billing', 'No invoices match this filter', 'Generate an itemized patient bill with live totals.', 'Generate Bill', 'open-invoice-modal')}
    </div>
  `;
}

function openInvoiceModal(id = '') {
  const existing = id ? db.invoices.find((i) => i.id === id) : null;
  if (!db.patients.length) { toast('Register a patient before creating a bill.', 'error'); return; }
  const code = existing ? existing.code : nextCode('INV', db.invoices, 'code', 8001);
  const defDoc = existing?.doctorId || db.doctors[0]?.id || '';
  const defFee = existing ? existing.consultationFee : (getDoctor(defDoc)?.fee ?? 1200);

  openModal({
    title: existing ? `Edit Invoice · ${existing.code}` : 'Generate Patient Bill',
    subtitle: 'Totals, due balance, and payment status calculate automatically.',
    size: 'lg',
    bodyHtml: `
      <form id="invoiceForm" novalidate>
        <div class="form-grid-3">
          <div class="field"><label>Patient</label><select class="select" name="patientId">${db.patients.map((p) => `<option value="${p.id}" ${existing?.patientId === p.id ? 'selected' : ''}>${esc(p.name)} (${esc(p.code)})</option>`).join('')}</select></div>
          <div class="field"><label>Doctor</label><select class="select" name="doctorId" id="invDocSel">${db.doctors.map((d) => `<option value="${d.id}" ${defDoc === d.id ? 'selected' : ''}>${esc(d.name)}</option>`).join('')}</select></div>
          <div class="field"><label>Invoice Date</label><input class="input" type="date" name="date" value="${esc(existing?.date || isoDateOffset(0))}" required /></div>
          <div class="field"><label>Consultation Fee</label><input class="input mono bill-calc" type="number" min="0" name="consultationFee" value="${num(defFee)}" /></div>
          <div class="field"><label>Room / Bed Charges</label><input class="input mono bill-calc" type="number" min="0" name="roomCharges" value="${num(existing?.roomCharges)}" /></div>
          <div class="field"><label>Medicine Charges</label><input class="input mono bill-calc" type="number" min="0" name="medicineCharges" value="${num(existing?.medicineCharges)}" /></div>
          <div class="field"><label>Laboratory Charges</label><input class="input mono bill-calc" type="number" min="0" name="labCharges" value="${num(existing?.labCharges)}" /></div>
          <div class="field"><label>Other Services</label><input class="input mono bill-calc" type="number" min="0" name="otherCharges" value="${num(existing?.otherCharges)}" /></div>
          <div class="field"><label>Discount</label><input class="input mono bill-calc" type="number" min="0" name="discount" value="${num(existing?.discount)}" /></div>
          <div class="field"><label>Paid Amount</label><input class="input mono bill-calc" type="number" min="0" name="paidAmount" value="${num(existing?.paidAmount)}" /></div>
          <div class="field col-span-2"><label>Billing Notes</label><input class="input" name="notes" value="${esc(existing?.notes || '')}" placeholder="Package notes, ward stay details..." /></div>
        </div>
        <div class="invoice-summary" id="invLiveSummary"></div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
      <button type="submit" form="invoiceForm" class="btn btn-primary">${existing ? 'Update Invoice' : 'Save Invoice'}</button>
    `,
    onMount: (root) => {
      const form = root.querySelector('#invoiceForm');
      const sumBox = root.querySelector('#invLiveSummary');
      const updateSummary = () => {
        const fd = new FormData(form);
        const c = computeInvoice(Object.fromEntries(fd.entries()));
        sumBox.innerHTML = `
          <div class="invoice-sum-row"><span>Subtotal</span><span class="mono">${formatMoney(c.subtotal)}</span></div>
          <div class="invoice-sum-row"><span>Discount</span><span class="mono">− ${formatMoney(c.discount)}</span></div>
          <div class="invoice-sum-row total"><span>Total Amount</span><span class="mono">${formatMoney(c.total)}</span></div>
          <div class="invoice-sum-row"><span>Balance Due</span><span class="mono ${statusClass(c.status)}">${formatMoney(c.due)} · ${esc(c.status)}</span></div>
        `;
      };
      form.querySelectorAll('.bill-calc').forEach((el) => el.addEventListener('input', updateSummary));
      form.querySelector('#invDocSel').onchange = (e) => {
        if (!existing) {
          const doc = getDoctor(e.target.value);
          if (doc) form.consultationFee.value = doc.fee;
          updateSummary();
        }
      };
      updateSummary();

      form.onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const payload = {
          id: existing ? existing.id : uid('inv'),
          code,
          patientId: fd.get('patientId'),
          doctorId: fd.get('doctorId'),
          date: fd.get('date') || isoDateOffset(0),
          consultationFee: Math.max(0, num(fd.get('consultationFee'))),
          roomCharges: Math.max(0, num(fd.get('roomCharges'))),
          medicineCharges: Math.max(0, num(fd.get('medicineCharges'))),
          labCharges: Math.max(0, num(fd.get('labCharges'))),
          otherCharges: Math.max(0, num(fd.get('otherCharges'))),
          discount: Math.max(0, num(fd.get('discount'))),
          paidAmount: Math.max(0, num(fd.get('paidAmount'))),
          notes: fd.get('notes').trim(),
        };
        if (existing) { Object.assign(existing, payload); toast(`Invoice ${code} updated.`); }
        else { db.invoices.unshift(payload); toast(`Invoice ${code} created.`); }
        saveDatabase();
        closeModal();
        renderCurrentView();
      };
    },
  });
}

/* ==========================================================================
   Module 10: Laboratory Management
   ========================================================================== */

function renderLaboratory() {
  const isCatalog = ui.filters.labTab === 'catalog';
  const q = (ui.search.laboratory || '').toLowerCase();

  const requests = [...db.labRequests]
    .sort((a, b) => (b.requestDate || '').localeCompare(a.requestDate || ''))
    .filter((r) => {
      const pName = getPatient(r.patientId)?.name || '';
      const tName = getLabTest(r.testId)?.name || '';
      return (!q || `${r.code} ${pName} ${tName}`.toLowerCase().includes(q)) && (!ui.filters.labStatus || r.status === ui.filters.labStatus);
    });

  const catalog = db.labTests.filter((t) =>
    (!q || `${t.name} ${t.category}`.toLowerCase().includes(q)) && (!ui.filters.labCategory || t.category === ui.filters.labCategory)
  );

  return `
    <div class="view-toolbar">
      <div class="toolbar-filters">
        <div class="segmented" role="tablist">
          <button type="button" class="seg-btn ${!isCatalog ? 'active' : ''}" data-action="set-lab-tab" data-tab="requests">Test Requests (${db.labRequests.length})</button>
          <button type="button" class="seg-btn ${isCatalog ? 'active' : ''}" data-action="set-lab-tab" data-tab="catalog">Test Catalog (${db.labTests.length})</button>
        </div>
        <div class="search-field">
          <span class="search-field-icon">${ICONS.search}</span>
          <input type="search" class="input" data-search="laboratory" value="${esc(ui.search.laboratory || '')}" placeholder="Search tests or patients..." />
        </div>
        ${!isCatalog ? `
          <select class="select toolbar-select" data-filter="labStatus">
            <option value="">All Statuses</option>
            ${['Pending', 'In Progress', 'Completed'].map((s) => `<option ${ui.filters.labStatus === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        ` : `
          <select class="select toolbar-select" data-filter="labCategory">
            <option value="">All Categories</option>
            ${LAB_CATEGORIES.map((c) => `<option ${ui.filters.labCategory === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
          </select>
        `}
      </div>
      <div style="display:flex;gap:8px;">
        <button type="button" class="btn btn-secondary" data-action="open-lab-test-modal">${ICONS.plus}<span>Add Test Type</span></button>
        <button type="button" class="btn btn-primary" data-action="open-lab-req-modal">${ICONS.plus}<span>New Test Request</span></button>
      </div>
    </div>

    <div class="surface">
      ${!isCatalog ? (
        requests.length ? `
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>Ref</th><th>Test</th><th>Patient</th><th>Ordered By</th><th>Result</th><th>Status</th><th class="actions">Actions</th></tr></thead>
              <tbody>
                ${requests.map((r) => {
                  const test = getLabTest(r.testId);
                  return `
                    <tr>
                      <td class="id-code">${esc(r.code)}</td>
                      <td><div class="cell-primary">${esc(test?.name || 'Removed Test')}</div><div class="cell-sub">${esc(test?.category || '')} · ${esc(formatDate(r.requestDate))}</div></td>
                      <td>${esc(getPatient(r.patientId)?.name || 'Unknown')}</td>
                      <td>${esc(getDoctor(r.doctorId)?.name || '—')}</td>
                      <td class="mono" style="font-size:0.82rem;">${esc(r.resultValue || 'Awaiting result')}</td>
                      <td><span class="status-text ${statusClass(r.status)}">${esc(r.status)}</span></td>
                      <td class="actions">
                        <div class="row-actions">
                          <button type="button" class="icon-btn" title="Print report" data-action="preview-lab" data-id="${r.id}">${ICONS.print}</button>
                          <button type="button" class="icon-btn" title="Enter / edit result" data-action="open-lab-req-modal" data-id="${r.id}">${ICONS.edit}</button>
                          <button type="button" class="icon-btn danger" title="Delete request" data-action="delete-lab-req" data-id="${r.id}">${ICONS.trash}</button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        ` : renderEmptyState('laboratory', 'No lab requests found', 'Assign a diagnostic test to a patient to start tracking.', 'New Test Request', 'open-lab-req-modal')
      ) : `
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>Test Name</th><th>Category</th><th>Reference Range</th><th class="num">Fee</th><th class="actions">Actions</th></tr></thead>
            <tbody>
              ${catalog.map((t) => `
                <tr>
                  <td class="cell-primary">${esc(t.name)}</td>
                  <td>${esc(t.category)}</td>
                  <td class="cell-sub mono">${esc(t.normalRange || '—')}</td>
                  <td class="num">${formatMoney(t.price)}</td>
                  <td class="actions">
                    <div class="row-actions">
                      <button type="button" class="icon-btn" title="Edit test" data-action="open-lab-test-modal" data-id="${t.id}">${ICONS.edit}</button>
                      <button type="button" class="icon-btn danger" title="Delete test" data-action="delete-lab-test" data-id="${t.id}">${ICONS.trash}</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `}
    </div>
  `;
}

function openLabTestModal(id = '') {
  const existing = id ? getLabTest(id) : null;
  openModal({
    title: existing ? `Edit Lab Test · ${existing.name}` : 'Add Laboratory Test',
    bodyHtml: `
      <form id="labTestForm" class="form-grid" novalidate>
        <div class="field"><label>Test Name <span class="req">*</span></label><input class="input" name="name" value="${esc(existing?.name || '')}" required placeholder="e.g. HbA1c" /></div>
        <div class="field"><label>Category</label><select class="select" name="category">${LAB_CATEGORIES.map((c) => `<option ${existing?.category === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></div>
        <div class="field"><label>Fee (${esc(db.settings.currency)})</label><input class="input mono" type="number" min="0" name="price" value="${num(existing?.price ?? 800)}" /></div>
        <div class="field"><label>Unit</label><input class="input" name="unit" value="${esc(existing?.unit || '')}" placeholder="mg/dL, %, etc." /></div>
        <div class="field col-span-2"><label>Normal Reference Range</label><input class="input" name="normalRange" value="${esc(existing?.normalRange || '')}" placeholder="e.g. 4.0 - 5.6%" /></div>
      </form>
    `,
    footerHtml: `<button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button><button type="submit" form="labTestForm" class="btn btn-primary">Save Test</button>`,
    onMount: (root) => {
      root.querySelector('#labTestForm').onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const name = fd.get('name').trim();
        if (!name) { toast('Test name is required.', 'error'); return; }
        const payload = { id: existing ? existing.id : uid('lt'), name, category: fd.get('category'), price: Math.max(0, num(fd.get('price'))), unit: fd.get('unit').trim(), normalRange: fd.get('normalRange').trim() };
        if (existing) { Object.assign(existing, payload); toast(`Updated ${name}.`); }
        else { db.labTests.push(payload); toast(`Added ${name} to catalog.`); }
        saveDatabase();
        closeModal();
        renderCurrentView();
      };
    },
  });
}

function openLabRequestModal(id = '') {
  const existing = id ? db.labRequests.find((r) => r.id === id) : null;
  if (!db.patients.length || !db.labTests.length) { toast('Add patients and lab tests first.', 'error'); return; }
  const code = existing ? existing.code : nextCode('LAB', db.labRequests, 'code', 7001);
  openModal({
    title: existing ? `Lab Request · ${existing.code}` : 'Create Lab Test Request',
    bodyHtml: `
      <form id="labReqForm" class="form-grid" novalidate>
        <div class="field"><label>Patient</label><select class="select" name="patientId">${db.patients.map((p) => `<option value="${p.id}" ${existing?.patientId === p.id ? 'selected' : ''}>${esc(p.name)} (${esc(p.code)})</option>`).join('')}</select></div>
        <div class="field"><label>Ordering Doctor</label><select class="select" name="doctorId">${db.doctors.map((d) => `<option value="${d.id}" ${existing?.doctorId === d.id ? 'selected' : ''}>${esc(d.name)}</option>`).join('')}</select></div>
        <div class="field"><label>Laboratory Test</label><select class="select" name="testId">${db.labTests.map((t) => `<option value="${t.id}" ${existing?.testId === t.id ? 'selected' : ''}>${esc(t.name)} (${formatMoney(t.price)})</option>`).join('')}</select></div>
        <div class="field"><label>Request Date</label><input class="input" type="date" name="requestDate" value="${esc(existing?.requestDate || isoDateOffset(0))}" /></div>
        <div class="field"><label>Status</label><select class="select" name="status">${['Pending', 'In Progress', 'Completed'].map((s) => `<option ${(existing?.status || 'Pending') === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
        <div class="field"><label>Interpretation Flag</label><select class="select" name="flag">${['Normal', 'High', 'Low', 'Critical'].map((f) => `<option ${(existing?.flag || 'Normal') === f ? 'selected' : ''}>${f}</option>`).join('')}</select></div>
        <div class="field col-span-2"><label>Test Result Value</label><input class="input mono" name="resultValue" value="${esc(existing?.resultValue || '')}" placeholder="e.g. Fasting Glucose 92 mg/dL" /></div>
        <div class="field col-span-2"><label>Pathologist / Technician Notes</label><textarea class="textarea" name="notes">${esc(existing?.notes || '')}</textarea></div>
      </form>
    `,
    footerHtml: `<button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button><button type="submit" form="labReqForm" class="btn btn-primary">${existing ? 'Save Result' : 'Create Request'}</button>`,
    onMount: (root) => {
      root.querySelector('#labReqForm').onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const payload = {
          id: existing ? existing.id : uid('lr'),
          code,
          patientId: fd.get('patientId'),
          doctorId: fd.get('doctorId'),
          testId: fd.get('testId'),
          requestDate: fd.get('requestDate') || isoDateOffset(0),
          status: fd.get('status'),
          flag: fd.get('flag'),
          resultValue: fd.get('resultValue').trim(),
          notes: fd.get('notes').trim(),
        };
        if (existing) { Object.assign(existing, payload); toast('Lab request updated.'); }
        else { db.labRequests.unshift(payload); toast(`Created lab request ${code}.`); }
        saveDatabase();
        closeModal();
        renderCurrentView();
      };
    },
  });
}

/* ==========================================================================
   Module 11: Staff Management
   ========================================================================== */

function renderStaff() {
  const q = (ui.search.staff || '').toLowerCase();
  const list = db.staff.filter((s) =>
    (!q || `${s.code} ${s.name} ${s.role} ${s.phone}`.toLowerCase().includes(q)) && (!ui.filters.staffRole || s.role === ui.filters.staffRole)
  );
  const payroll = db.staff.reduce((sum, s) => sum + num(s.salary), 0);

  return `
    <div class="view-toolbar">
      <div class="toolbar-filters">
        <div class="search-field">
          <span class="search-field-icon">${ICONS.search}</span>
          <input type="search" class="input" data-search="staff" value="${esc(ui.search.staff || '')}" placeholder="Search staff name, ID, phone..." />
        </div>
        <select class="select toolbar-select" data-filter="staffRole">
          <option value="">All Roles</option>
          ${STAFF_ROLES.map((r) => `<option ${ui.filters.staffRole === r ? 'selected' : ''}>${esc(r)}</option>`).join('')}
        </select>
        <span class="cell-sub mono" style="margin-left:6px;">Monthly Payroll: ${formatMoney(payroll)}</span>
      </div>
      <div style="display:flex;gap:8px;">
        <button type="button" class="btn btn-secondary" data-action="export-staff">${ICONS.download}<span>Export CSV</span></button>
        <button type="button" class="btn btn-primary" data-action="open-staff-modal">${ICONS.plus}<span>Add Staff</span></button>
      </div>
    </div>

    <div class="surface">
      ${list.length ? `
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>Staff ID</th><th>Employee Name</th><th>Role / Position</th><th>Department</th><th>Contact</th><th class="num">Salary</th><th>Joined</th><th class="actions">Actions</th></tr></thead>
            <tbody>
              ${list.map((s) => `
                <tr>
                  <td class="id-code">${esc(s.code)}</td>
                  <td class="cell-primary">${esc(s.name)}</td>
                  <td>${esc(s.role)}</td>
                  <td>${esc(getDept(s.departmentId)?.name || 'General')}</td>
                  <td>${esc(s.phone)}</td>
                  <td class="num">${formatMoney(s.salary)}</td>
                  <td class="mono">${esc(formatDate(s.joiningDate))}</td>
                  <td class="actions">
                    <div class="row-actions">
                      <button type="button" class="icon-btn" title="Edit staff" data-action="open-staff-modal" data-id="${s.id}">${ICONS.edit}</button>
                      <button type="button" class="icon-btn danger" title="Delete staff" data-action="delete-staff" data-id="${s.id}">${ICONS.trash}</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : renderEmptyState('staff', 'No staff records found', 'Add nurses, technicians, pharmacists, and administrative staff.', 'Add Staff', 'open-staff-modal')}
    </div>
  `;
}

function openStaffModal(id = '') {
  const existing = id ? db.staff.find((s) => s.id === id) : null;
  const code = existing ? existing.code : nextCode('STF', db.staff, 'code', 501);
  openModal({
    title: existing ? `Edit Staff · ${existing.name}` : 'Add Hospital Staff',
    bodyHtml: `
      <form id="staffForm" class="form-grid" novalidate>
        <div class="field"><label>Staff ID</label><input class="input mono" name="code" value="${esc(code)}" readonly /></div>
        <div class="field"><label>Full Name <span class="req">*</span></label><input class="input" name="name" value="${esc(existing?.name || '')}" required /></div>
        <div class="field"><label>Role / Position</label><select class="select" name="role">${STAFF_ROLES.map((r) => `<option ${existing?.role === r ? 'selected' : ''}>${esc(r)}</option>`).join('')}</select></div>
        <div class="field"><label>Department</label><select class="select" name="departmentId">${db.departments.map((d) => `<option value="${d.id}" ${existing?.departmentId === d.id ? 'selected' : ''}>${esc(d.name)}</option>`).join('')}</select></div>
        <div class="field"><label>Contact Number <span class="req">*</span></label><input class="input" name="phone" value="${esc(existing?.phone || '')}" required /></div>
        <div class="field"><label>Monthly Salary (${esc(db.settings.currency)})</label><input class="input mono" type="number" min="0" name="salary" value="${num(existing?.salary ?? 30000)}" /></div>
        <div class="field col-span-2"><label>Joining Date</label><input class="input" type="date" name="joiningDate" value="${esc(existing?.joiningDate || isoDateOffset(0))}" /></div>
      </form>
    `,
    footerHtml: `<button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button><button type="submit" form="staffForm" class="btn btn-primary">${existing ? 'Save Changes' : 'Add Staff'}</button>`,
    onMount: (root) => {
      root.querySelector('#staffForm').onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const name = fd.get('name').trim();
        const phone = fd.get('phone').trim();
        if (!name || !phone) { toast('Name and contact number are required.', 'error'); return; }
        const payload = { id: existing ? existing.id : uid('stf'), code, name, role: fd.get('role'), departmentId: fd.get('departmentId'), phone, salary: Math.max(0, num(fd.get('salary'))), joiningDate: fd.get('joiningDate') || isoDateOffset(0) };
        if (existing) { Object.assign(existing, payload); toast(`Updated ${name}.`); }
        else { db.staff.push(payload); toast(`Added ${name} to staff.`); }
        saveDatabase();
        closeModal();
        renderCurrentView();
      };
    },
  });
}

/* ==========================================================================
   Module 12: Reports & Analytics
   ========================================================================== */

function getFilteredByRange(items, dateField) {
  const range = ui.filters.reportRange || 'all';
  if (range === 'all') return items;
  const now = new Date();
  let cutoff = '';
  if (range === '30d') cutoff = isoDateOffset(-30);
  else if (range === 'month') cutoff = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`;
  else if (range === 'year') cutoff = `${now.getFullYear()}-01-01`;
  return items.filter((item) => (item[dateField] || '') >= cutoff);
}

function renderReports() {
  const rPatients = getFilteredByRange(db.patients, 'registeredDate');
  const rAppts = getFilteredByRange(db.appointments, 'date');
  const rInvoices = getFilteredByRange(db.invoices, 'date');

  const billed = rInvoices.reduce((s, i) => s + computeInvoice(i).total, 0);
  const paid = rInvoices.reduce((s, i) => s + computeInvoice(i).paid, 0);
  const due = rInvoices.reduce((s, i) => s + computeInvoice(i).due, 0);
  const completedAppts = rAppts.filter((a) => a.status === 'Completed').length;

  const docPerf = db.doctors.map((d) => {
    const aList = rAppts.filter((a) => a.doctorId === d.id);
    const done = aList.filter((a) => a.status === 'Completed').length;
    const rev = rInvoices.filter((i) => i.doctorId === d.id).reduce((s, i) => s + computeInvoice(i).paid, 0);
    return { doctor: d, total: aList.length, done, rev };
  }).sort((a, b) => b.rev - a.rev);

  return `
    <div class="view-toolbar">
      <div class="segmented">
        ${[['all', 'All Time'], ['year', 'This Year'], ['month', 'This Month'], ['30d', 'Last 30 Days']].map(([val, lbl]) =>
          `<button type="button" class="seg-btn ${ui.filters.reportRange === val ? 'active' : ''}" data-action="set-report-range" data-range="${val}">${lbl}</button>`
        ).join('')}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn btn-secondary" data-action="export-doc-perf">${ICONS.download}<span>Export Performance CSV</span></button>
        <button type="button" class="btn btn-primary" data-action="print-analytics-report">${ICONS.print}<span>Print Report</span></button>
      </div>
    </div>

    <section class="kpi-grid" style="margin-bottom:20px;">
      <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Patient Registrations</span></div><div class="kpi-value">${rPatients.length}</div><div class="kpi-foot">Selected period</div></div>
      <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Appointments Completed</span></div><div class="kpi-value">${completedAppts} / ${rAppts.length}</div><div class="kpi-foot">${rAppts.length ? Math.round((completedAppts / rAppts.length) * 100) : 0}% completion rate</div></div>
      <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Collected Revenue</span></div><div class="kpi-value">${formatMoney(paid)}</div><div class="kpi-foot">Out of ${formatMoney(billed)} billed</div></div>
      <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Outstanding Due</span></div><div class="kpi-value">${formatMoney(due)}</div><div class="kpi-foot">${db.beds.filter((b) => b.patientId).length}/${db.beds.length} beds occupied now</div></div>
    </section>

    <section class="grid-charts">
      <div class="surface">
        <div class="surface-header"><div><h3 class="surface-title">7-Day Daily Patient Activity</h3><p class="surface-subtitle">Daily appointments and registrations over the last week</p></div></div>
        <div class="chart-box"><canvas id="repDailyChart"></canvas></div>
      </div>
      <div class="surface">
        <div class="surface-header"><div><h3 class="surface-title">Appointment Status Distribution</h3><p class="surface-subtitle">Breakdown across Scheduled, Confirmed, Completed & Cancelled</p></div></div>
        <div class="donut-wrap">
          <div class="donut-canvas-wrap">
            <canvas id="repApptDonut"></canvas>
            <div class="donut-center"><strong>${rAppts.length}</strong><span>Total</span></div>
          </div>
          <div class="ward-breakdown-list">
            ${APPOINTMENT_STATUSES.map((s) => {
              const cnt = rAppts.filter((a) => a.status === s).length;
              const pct = rAppts.length ? Math.round((cnt / rAppts.length) * 100) : 0;
              return `<div class="ward-row"><div class="ward-row-top"><strong>${s}</strong><span>${cnt} (${pct}%)</span></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%;background:${s === 'Completed' ? 'var(--success)' : s === 'Confirmed' ? 'var(--accent-primary)' : s === 'Scheduled' ? 'var(--warning)' : 'var(--danger)'};"></div></div></div>`;
            }).join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="surface" style="margin-bottom:20px;">
      <div class="surface-header">
        <div><h3 class="surface-title">Monthly Revenue & Payment Report</h3><p class="surface-subtitle">Six-month billing totals versus collected revenue</p></div>
        <button type="button" class="btn btn-secondary btn-sm" data-action="export-billing">${ICONS.download}<span>Export Billing CSV</span></button>
      </div>
      <div class="chart-box"><canvas id="repRevChart"></canvas></div>
    </section>

    <section class="surface">
      <div class="surface-header"><div><h3 class="surface-title">Doctor Performance Summary</h3><p class="surface-subtitle">Appointment load, completion volume, and attributed collections</p></div></div>
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>Doctor</th><th>Department</th><th class="num">Appointments</th><th class="num">Completed</th><th class="num">Revenue Collected</th></tr></thead>
          <tbody>
            ${docPerf.map(({ doctor, total, done, rev }) => `
              <tr>
                <td><div style="display:flex;align-items:center;gap:10px;">${renderAvatar(doctor.name, doctor.image)}<div><div class="cell-primary">${esc(doctor.name)}</div><div class="cell-sub">${esc(doctor.specialization)}</div></div></div></td>
                <td>${esc(getDept(doctor.departmentId)?.name || '—')}</td>
                <td class="num">${total}</td>
                <td class="num">${done}</td>
                <td class="num">${formatMoney(rev)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function hydrateReportCharts() {
  const days = [6, 5, 4, 3, 2, 1, 0].map((d) => isoDateOffset(-d));
  const dayLabels = days.map((iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { weekday: 'short' }));
  const dayAppts = days.map((iso) => db.appointments.filter((a) => a.date === iso).length);
  const dayRegs = days.map((iso) => db.patients.filter((p) => p.registeredDate === iso).length);
  drawGroupedBarChart('repDailyChart', dayLabels, dayAppts, dayRegs, { labelA: 'Appointments', labelB: 'New Patients', money: false });

  const rAppts = getFilteredByRange(db.appointments, 'date');
  drawDonutChart('repApptDonut', [
    { value: rAppts.filter((a) => a.status === 'Completed').length, color: cssVar('--success', '#86D6B0') },
    { value: rAppts.filter((a) => a.status === 'Confirmed').length, color: cssVar('--accent-primary', '#A9C7E8') },
    { value: rAppts.filter((a) => a.status === 'Scheduled').length, color: cssVar('--warning', '#E8C48A') },
    { value: rAppts.filter((a) => a.status === 'Cancelled').length, color: cssVar('--danger', '#E89696') },
  ]);

  const stats = getSixMonthStats();
  drawGroupedBarChart('repRevChart', stats.labels, stats.billed, stats.collected);
}

function printFullAnalyticsReport() {
  const billed = db.invoices.reduce((s, i) => s + computeInvoice(i).total, 0);
  const paid = db.invoices.reduce((s, i) => s + computeInvoice(i).paid, 0);
  const due = db.invoices.reduce((s, i) => s + computeInvoice(i).due, 0);
  const occBeds = db.beds.filter((b) => b.patientId).length;
  const html = `
    <div class="doc-preview">
      ${buildDocumentHeader('Executive Analytics Report', `RPT-${isoDateOffset(0).replace(/-/g, '')}`, isoDateOffset(0))}
      <div class="doc-info-grid">
        <div><strong>Total Patients:</strong> ${db.patients.length}<br/><strong>Total Doctors:</strong> ${db.doctors.length}<br/><strong>Departments:</strong> ${db.departments.length}</div>
        <div><strong>Appointments:</strong> ${db.appointments.length}<br/><strong>Bed Occupancy:</strong> ${occBeds} / ${db.beds.length}<br/><strong>Collected Revenue:</strong> ${formatMoney(paid)}</div>
      </div>
      <h3 style="margin:16px 0 8px;color:#101827;">Financial Summary</h3>
      <table class="doc-table">
        <tbody>
          <tr><td>Total Billed Invoices</td><td class="num">${formatMoney(billed)}</td></tr>
          <tr><td>Collected Payments</td><td class="num">${formatMoney(paid)}</td></tr>
          <tr><td>Pending Payments Due</td><td class="num">${formatMoney(due)}</td></tr>
        </tbody>
      </table>
      <h3 style="margin:16px 0 8px;color:#101827;">Doctor Performance</h3>
      <table class="doc-table">
        <thead><tr><th>Doctor</th><th>Department</th><th class="num">Appointments</th><th class="num">Collected</th></tr></thead>
        <tbody>
          ${db.doctors.map((d) => {
            const cnt = db.appointments.filter((a) => a.doctorId === d.id).length;
            const rev = db.invoices.filter((i) => i.doctorId === d.id).reduce((s, i) => s + computeInvoice(i).paid, 0);
            return `<tr><td>${esc(d.name)}</td><td>${esc(getDept(d.departmentId)?.name || '')}</td><td class="num">${cnt}</td><td class="num">${formatMoney(rev)}</td></tr>`;
          }).join('')}
        </tbody>
      </table>
      <div class="doc-footer"><div>Offline report compiled from LocalStorage database.</div><div>${esc(db.settings.hospitalName)}</div></div>
    </div>
  `;
  triggerPrintHtml(html);
}

/* ==========================================================================
   Module 13: Settings & LocalStorage Backup / Restore
   ========================================================================== */

function renderSettings() {
  const s = db.settings;
  const themes = [
    { id: 'moonlight', name: 'Moonlight Navy', desc: 'Default calm night slate', swatches: ['#101827', '#202D42', '#A9C7E8', '#B9A7E8'] },
    { id: 'eclipse', name: 'Deep Eclipse', desc: 'Deeper obsidian twilight', swatches: ['#0C121E', '#182336', '#B9A7E8', '#A9C7E8'] },
    { id: 'dawn', name: 'Dawn Porcelain', desc: 'Soft daylight mode', swatches: ['#F3F6FB', '#FFFFFF', '#2D5A8A', '#6852A5'] },
  ];

  return `
    <div class="settings-grid">
      <div class="surface">
        <div class="surface-header"><div><h3 class="surface-title">Hospital Profile & Preferences</h3><p class="surface-subtitle">Appears across the navigation bar, reports, prescriptions, and invoices.</p></div></div>
        <img class="hospital-preview-banner" src="${ASSET_IMAGES.facade}" alt="Hospital Campus" referrerpolicy="no-referrer" onerror="this.remove()" />
        <form id="settingsForm" class="form-grid" novalidate>
          <div class="field col-span-2">
            <label>Hospital Logo</label>
            <div class="logo-preview-row">
              <span class="brand-mark" style="width:50px;height:50px;">${renderBrandMarkHtml()}</span>
              <input class="input" type="file" accept="image/*" id="hospitalLogoInput" style="flex:1;" />
              ${s.logoDataUrl ? `<button type="button" class="btn btn-ghost btn-sm" data-action="clear-logo">Reset</button>` : ''}
            </div>
          </div>
          <div class="field"><label>Hospital Full Name <span class="req">*</span></label><input class="input" name="hospitalName" value="${esc(s.hospitalName)}" required /></div>
          <div class="field"><label>Short Brand Title</label><input class="input" name="shortName" value="${esc(s.shortName || '')}" placeholder="LunaCare" /></div>
          <div class="field col-span-2"><label>Hospital Address</label><input class="input" name="address" value="${esc(s.address)}" /></div>
          <div class="field"><label>Contact Phone</label><input class="input" name="phone" value="${esc(s.phone)}" /></div>
          <div class="field"><label>Contact Email</label><input class="input" type="email" name="email" value="${esc(s.email)}" /></div>
          <div class="field col-span-2">
            <label>Currency Setting</label>
            <select class="select" name="currency">
              ${Object.values(CURRENCIES).map((c) => `<option value="${c.code}" ${s.currency === c.code ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}
            </select>
          </div>
          <div class="col-span-2" style="display:flex;justify-content:flex-end;padding-top:8px;">
            <button type="submit" class="btn btn-primary">Save Hospital Settings</button>
          </div>
        </form>
      </div>

      <div style="display:flex;flex-direction:column;gap:20px;">
        <div class="surface">
          <div class="surface-header"><div><h3 class="surface-title">Theme Appearance</h3><p class="surface-subtitle">Switch between Moonlight dark palettes or soft daylight mode.</p></div></div>
          <div class="theme-picker">
            ${themes.map((t) => `
              <button type="button" class="theme-option ${s.theme === t.id ? 'active' : ''}" data-action="set-theme" data-theme="${t.id}">
                <div class="theme-swatches">${t.swatches.map((hex) => `<span style="background:${hex};"></span>`).join('')}</div>
                <strong>${esc(t.name)}</strong>
                <small>${esc(t.desc)}</small>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="surface">
          <div class="surface-header"><div><h3 class="surface-title">Backup, Restore & Data Safety</h3><p class="surface-subtitle">All data lives offline inside browser LocalStorage.</p></div></div>
          <div class="settings-action-list">
            <div class="settings-action-row">
              <div><strong>Export JSON Backup</strong><p>Download a complete snapshot of every hospital module.</p></div>
              <button type="button" class="btn btn-secondary btn-sm" data-action="quick-backup">${ICONS.download}<span>Export</span></button>
            </div>
            <div class="settings-action-row">
              <div><strong>Restore From JSON</strong><p>Import a previously saved LunaCare backup file.</p></div>
              <label class="btn btn-secondary btn-sm" style="cursor:pointer;">${ICONS.upload}<span>Import</span><input type="file" accept="application/json,.json" id="restoreJsonInput" hidden /></label>
            </div>
            <div class="settings-action-row">
              <div><strong>Reset Demo Data</strong><p>Restore the realistic hospital sample dataset.</p></div>
              <button type="button" class="btn btn-secondary btn-sm" data-action="reset-demo">${ICONS.refresh}<span>Reset</span></button>
            </div>
            <div class="settings-action-row">
              <div><strong class="status-danger">Clear All Data</strong><p>Permanently remove all stored patients, billing, and records.</p></div>
              <button type="button" class="btn btn-danger btn-sm" data-action="clear-all-data">${ICONS.trash}<span>Clear All</span></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function hydrateSettingsView() {
  const form = document.getElementById('settingsForm');
  if (form) {
    form.onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = fd.get('hospitalName').trim();
      if (!name) { toast('Hospital name is required.', 'error'); return; }
      db.settings.hospitalName = name;
      db.settings.shortName = fd.get('shortName').trim() || name.split(' ')[0];
      db.settings.address = fd.get('address').trim();
      db.settings.phone = fd.get('phone').trim();
      db.settings.email = fd.get('email').trim();
      db.settings.currency = fd.get('currency');
      saveDatabase();
      renderSidebar();
      updateTopbar();
      toast('Hospital settings saved.');
    };
  }
  const logoInput = document.getElementById('hospitalLogoInput');
  if (logoInput) {
    logoInput.onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        db.settings.logoDataUrl = String(reader.result || '');
        saveDatabase();
        renderSidebar();
        renderCurrentView();
        toast('Hospital logo updated.');
      };
      reader.readAsDataURL(file);
    };
  }
  const restoreInput = document.getElementById('restoreJsonInput');
  if (restoreInput) {
    restoreInput.onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || '{}'));
          if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.patients)) {
            toast('Invalid backup file format.', 'error');
            return;
          }
          confirmAction({
            title: 'Restore Backup Snapshot?',
            message: `This will replace current data with ${parsed.patients.length} patients and ${(parsed.appointments || []).length} appointments from the selected JSON file.`,
            confirmLabel: 'Restore Now',
            danger: false,
            onConfirm: () => {
              const seed = createSeedData();
              db = { ...seed, ...parsed, settings: { ...seed.settings, ...(parsed.settings || {}) } };
              saveDatabase();
              applyTheme(db.settings.theme);
              renderSidebar();
              updateTopbar();
              renderCurrentView();
              toast('Backup restored successfully.');
            },
          });
        } catch {
          toast('Could not parse JSON backup file.', 'error');
        }
      };
      reader.readAsText(file);
    };
  }
}

/* ==========================================================================
   View Router & Master Event Delegation
   ========================================================================== */

function renderCurrentView() {
  const root = document.getElementById('viewRoot');
  const map = {
    dashboard: renderDashboard,
    patients: renderPatients,
    doctors: renderDoctors,
    appointments: renderAppointments,
    departments: renderDepartments,
    beds: renderBeds,
    records: renderRecords,
    prescriptions: renderPrescriptions,
    billing: renderBilling,
    laboratory: renderLaboratory,
    staff: renderStaff,
    reports: renderReports,
    settings: renderSettings,
  };
  root.innerHTML = (map[ui.route] || renderDashboard)();

  if (ui.route === 'dashboard') requestAnimationFrame(hydrateDashboardCharts);
  if (ui.route === 'reports') requestAnimationFrame(hydrateReportCharts);
  if (ui.route === 'settings') hydrateSettingsView();
}

function handleTopbarCta() {
  const actions = {
    dashboard: () => openPatientModal(),
    patients: () => openPatientModal(),
    doctors: () => openDoctorModal(),
    appointments: () => openAppointmentModal(),
    departments: () => openDepartmentModal(),
    beds: () => openBedModal(),
    records: () => openRecordModal(),
    prescriptions: () => openPrescriptionModal(),
    billing: () => openInvoiceModal(),
    laboratory: () => openLabRequestModal(),
    staff: () => openStaffModal(),
    reports: () => printFullAnalyticsReport(),
    settings: () => exportJsonBackup(),
  };
  (actions[ui.route] || actions.dashboard)();
}

document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  // Dismiss global search dropdown on outside click
  if (!e.target.closest('.global-search-wrap')) {
    const panel = document.getElementById('globalSearchResults');
    if (panel) panel.hidden = true;
  }
  if (!btn) return;
  const action = btn.dataset.action;
  const id = btn.dataset.id || '';

  switch (action) {
    case 'navigate':
      document.getElementById('globalSearchResults').hidden = true;
      navigate(btn.dataset.route);
      break;
    case 'toggle-sidebar':
      ui.sidebarCollapsed = !ui.sidebarCollapsed;
      document.getElementById('appShell').classList.toggle('sidebar-collapsed', ui.sidebarCollapsed);
      setTimeout(() => {
        if (ui.route === 'dashboard') hydrateDashboardCharts();
        if (ui.route === 'reports') hydrateReportCharts();
      }, 240);
      break;
    case 'toggle-mobile-sidebar':
      document.getElementById('appShell').classList.toggle('mobile-sidebar-open');
      break;
    case 'topbar-cta':
      handleTopbarCta();
      break;
    case 'close-modal':
      closeModal();
      break;
    case 'close-confirm':
      closeConfirm();
      break;
    case 'quick-backup':
      exportJsonBackup();
      break;
    /* Patients */
    case 'open-patient-modal': openPatientModal(id); break;
    case 'view-patient': document.getElementById('globalSearchResults').hidden = true; viewPatientProfile(id); break;
    case 'delete-patient':
      confirmAction({
        title: 'Delete Patient Record?',
        message: 'Deleting this patient will also discharge any assigned bed. Related records remain auditable unless removed.',
        confirmLabel: 'Delete Patient',
        onConfirm: () => {
          db.beds.forEach((b) => { if (b.patientId === id) { b.patientId = ''; b.admittedDate = ''; } });
          db.patients = db.patients.filter((p) => p.id !== id);
          saveDatabase();
          renderSidebar();
          renderCurrentView();
          toast('Patient deleted.');
        },
      });
      break;
    /* Doctors */
    case 'open-doctor-modal': openDoctorModal(id); break;
    case 'view-doctor': document.getElementById('globalSearchResults').hidden = true; viewDoctorProfile(id); break;
    case 'delete-doctor':
      confirmAction({
        title: 'Remove Doctor Profile?',
        message: 'This removes the doctor from the active directory.',
        confirmLabel: 'Remove Doctor',
        onConfirm: () => { db.doctors = db.doctors.filter((d) => d.id !== id); saveDatabase(); renderSidebar(); renderCurrentView(); toast('Doctor removed.'); },
      });
      break;
    /* Appointments */
    case 'open-appt-modal': openAppointmentModal(id, btn.dataset.doctor || ''); break;
    case 'set-appt-status': {
      const appt = db.appointments.find((a) => a.id === id);
      if (appt) { appt.status = btn.dataset.status; saveDatabase(); renderSidebar(); renderCurrentView(); toast(`Appointment marked ${appt.status}.`); }
      break;
    }
    case 'clear-appt-date': ui.filters.apptDate = ''; renderCurrentView(); break;
    case 'delete-appt':
      confirmAction({
        title: 'Delete Appointment?',
        message: 'This appointment slot will be permanently removed.',
        confirmLabel: 'Delete',
        onConfirm: () => { db.appointments = db.appointments.filter((a) => a.id !== id); saveDatabase(); renderSidebar(); renderCurrentView(); toast('Appointment deleted.'); },
      });
      break;
    /* Departments */
    case 'open-dept-modal': openDepartmentModal(id); break;
    case 'filter-dept-doctors': ui.filters.doctorDept = id; navigate('doctors'); break;
    case 'delete-dept':
      confirmAction({
        title: 'Delete Department?',
        message: 'Are you sure you want to delete this department from the hospital catalog?',
        confirmLabel: 'Delete',
        onConfirm: () => { db.departments = db.departments.filter((d) => d.id !== id); saveDatabase(); renderCurrentView(); toast('Department deleted.'); },
      });
      break;
    /* Beds */
    case 'set-bed-ward': ui.filters.bedWard = btn.dataset.ward || ''; renderCurrentView(); break;
    case 'open-bed-modal': openBedModal(id); break;
    case 'assign-bed-modal': openAssignBedModal(id); break;
    case 'discharge-bed': {
      const bed = db.beds.find((b) => b.id === id);
      if (!bed) break;
      confirmAction({
        title: `Discharge Patient from ${bed.code}?`,
        message: `${getPatient(bed.patientId)?.name || 'Patient'} will be discharged and bed ${bed.code} will immediately become available.`,
        confirmLabel: 'Discharge Patient',
        danger: false,
        onConfirm: () => { bed.patientId = ''; bed.admittedDate = ''; saveDatabase(); renderSidebar(); renderCurrentView(); toast(`Patient discharged. Bed ${bed.code} is now available.`); },
      });
      break;
    }
    case 'delete-bed':
      confirmAction({
        title: 'Delete Bed?',
        message: 'Remove this bed from ward inventory?',
        confirmLabel: 'Delete Bed',
        onConfirm: () => { db.beds = db.beds.filter((b) => b.id !== id); saveDatabase(); renderSidebar(); renderCurrentView(); toast('Bed removed.'); },
      });
      break;
    /* Medical Records */
    case 'open-record-modal': openRecordModal(id); break;
    case 'view-record': viewRecord(id); break;
    case 'delete-record':
      confirmAction({
        title: 'Delete Medical Record?',
        message: 'This clinical note will be permanently removed.',
        confirmLabel: 'Delete',
        onConfirm: () => { db.records = db.records.filter((r) => r.id !== id); saveDatabase(); renderCurrentView(); toast('Medical record deleted.'); },
      });
      break;
    /* Prescriptions */
    case 'open-rx-modal': openPrescriptionModal(id); break;
    case 'remove-med-row': {
      const rows = document.querySelectorAll('#medRowsContainer .med-row');
      if (rows.length > 1) btn.closest('.med-row').remove();
      else toast('Keep at least one medicine row.', 'info');
      break;
    }
    case 'preview-rx': {
      const rx = db.prescriptions.find((x) => x.id === id);
      if (rx) previewPrintableDoc(`Prescription · ${rx.code}`, buildPrescriptionDoc(rx));
      break;
    }
    case 'delete-rx':
      confirmAction({
        title: 'Delete Prescription?',
        message: 'Remove this prescription permanently?',
        confirmLabel: 'Delete',
        onConfirm: () => { db.prescriptions = db.prescriptions.filter((x) => x.id !== id); saveDatabase(); renderCurrentView(); toast('Prescription deleted.'); },
      });
      break;
    /* Billing */
    case 'open-invoice-modal': openInvoiceModal(id); break;
    case 'preview-invoice': {
      document.getElementById('globalSearchResults').hidden = true;
      const inv = db.invoices.find((x) => x.id === id);
      if (inv) previewPrintableDoc(`Invoice · ${inv.code}`, buildInvoiceDoc(inv));
      break;
    }
    case 'delete-invoice':
      confirmAction({
        title: 'Delete Invoice?',
        message: 'Remove this billing invoice permanently?',
        confirmLabel: 'Delete',
        onConfirm: () => { db.invoices = db.invoices.filter((x) => x.id !== id); saveDatabase(); renderCurrentView(); toast('Invoice deleted.'); },
      });
      break;
    /* Laboratory */
    case 'set-lab-tab': ui.filters.labTab = btn.dataset.tab; renderCurrentView(); break;
    case 'open-lab-test-modal': openLabTestModal(id); break;
    case 'open-lab-req-modal': openLabRequestModal(id); break;
    case 'preview-lab': {
      const req = db.labRequests.find((x) => x.id === id);
      if (req) previewPrintableDoc(`Lab Report · ${req.code}`, buildLabReportDoc(req));
      break;
    }
    case 'delete-lab-req':
      confirmAction({
        title: 'Delete Lab Request?',
        message: 'Remove this test request and result?',
        confirmLabel: 'Delete',
        onConfirm: () => { db.labRequests = db.labRequests.filter((x) => x.id !== id); saveDatabase(); renderCurrentView(); toast('Lab request deleted.'); },
      });
      break;
    case 'delete-lab-test':
      confirmAction({
        title: 'Delete Test Type?',
        message: 'Remove this test from the laboratory catalog?',
        confirmLabel: 'Delete',
        onConfirm: () => { db.labTests = db.labTests.filter((x) => x.id !== id); saveDatabase(); renderCurrentView(); toast('Lab test removed.'); },
      });
      break;
    /* Staff */
    case 'open-staff-modal': openStaffModal(id); break;
    case 'delete-staff':
      confirmAction({
        title: 'Delete Staff Member?',
        message: 'Remove this employee record permanently?',
        confirmLabel: 'Delete',
        onConfirm: () => { db.staff = db.staff.filter((x) => x.id !== id); saveDatabase(); renderCurrentView(); toast('Staff member removed.'); },
      });
      break;
    /* Reports & Exports */
    case 'set-report-range': ui.filters.reportRange = btn.dataset.range; renderCurrentView(); break;
    case 'print-analytics-report': printFullAnalyticsReport(); break;
    case 'export-patients':
      exportCsv('lunacare-patients.csv', ['ID', 'Name', 'Age', 'Gender', 'Blood Group', 'Phone', 'Email', 'Allergies', 'Registered'], db.patients.map((p) => [p.code, p.name, p.age, p.gender, p.bloodGroup, p.phone, p.email, p.allergies, p.registeredDate]));
      break;
    case 'export-appointments':
      exportCsv('lunacare-appointments.csv', ['Ref', 'Patient', 'Doctor', 'Department', 'Date', 'Time', 'Status', 'Reason'], db.appointments.map((a) => [a.code, getPatient(a.patientId)?.name || '', getDoctor(a.doctorId)?.name || '', getDept(a.departmentId)?.name || '', a.date, a.time, a.status, a.reason]));
      break;
    case 'export-billing':
      exportCsv('lunacare-billing.csv', ['Invoice', 'Patient', 'Date', 'Subtotal', 'Discount', 'Total', 'Paid', 'Due', 'Status'], db.invoices.map((i) => { const c = computeInvoice(i); return [i.code, getPatient(i.patientId)?.name || '', i.date, c.subtotal, c.discount, c.total, c.paid, c.due, c.status]; }));
      break;
    case 'export-staff':
      exportCsv('lunacare-staff.csv', ['ID', 'Name', 'Role', 'Department', 'Phone', 'Salary', 'Joining Date'], db.staff.map((s) => [s.code, s.name, s.role, getDept(s.departmentId)?.name || '', s.phone, s.salary, s.joiningDate]));
      break;
    case 'export-doc-perf':
      exportCsv('lunacare-doctor-performance.csv', ['Doctor', 'Department', 'Appointments', 'Completed', 'Revenue Collected'], db.doctors.map((d) => [d.name, getDept(d.departmentId)?.name || '', db.appointments.filter((a) => a.doctorId === d.id).length, db.appointments.filter((a) => a.doctorId === d.id && a.status === 'Completed').length, db.invoices.filter((i) => i.doctorId === d.id).reduce((s, i) => s + computeInvoice(i).paid, 0)]));
      break;
    /* Settings */
    case 'set-theme':
      db.settings.theme = btn.dataset.theme;
      applyTheme(db.settings.theme);
      saveDatabase();
      renderCurrentView();
      toast(`Theme switched to ${btn.dataset.theme}.`, 'info');
      break;
    case 'clear-logo':
      db.settings.logoDataUrl = '';
      saveDatabase();
      renderSidebar();
      renderCurrentView();
      toast('Reset to default LunaCare emblem.', 'info');
      break;
    case 'reset-demo':
      confirmAction({
        title: 'Reset Demo Dataset?',
        message: 'Current records will be replaced with the fresh LunaCare demo hospital data.',
        confirmLabel: 'Reset Demo Data',
        danger: false,
        onConfirm: () => {
          db = createSeedData();
          saveDatabase();
          applyTheme(db.settings.theme);
          renderSidebar();
          updateTopbar();
          renderCurrentView();
          toast('Demo dataset restored.');
        },
      });
      break;
    case 'clear-all-data':
      confirmAction({
        title: 'Clear All Hospital Data?',
        message: 'This permanently deletes all patients, doctors, appointments, beds, records, prescriptions, lab orders, invoices, and staff from LocalStorage. Export a backup first if needed.',
        confirmLabel: 'Clear Everything',
        danger: true,
        onConfirm: () => {
          const savedSettings = { ...db.settings };
          db = { settings: savedSettings, departments: [], doctors: [], patients: [], appointments: [], beds: [], records: [], prescriptions: [], labTests: [], labRequests: [], invoices: [], staff: [] };
          saveDatabase();
          renderSidebar();
          renderCurrentView();
          toast('All hospital records cleared.', 'info');
        },
      });
      break;
    default:
      break;
  }
});

/* Live Search & Filter Bindings */
document.addEventListener('input', (e) => {
  if (e.target.id === 'globalSearchInput') {
    handleGlobalSearch(e.target.value);
    return;
  }
  const searchKey = e.target.dataset.search;
  if (searchKey) {
    ui.search[searchKey] = e.target.value;
    const caret = e.target.selectionStart;
    renderCurrentView();
    const restored = document.querySelector(`[data-search="${searchKey}"]`);
    if (restored) {
      restored.focus();
      try { restored.setSelectionRange(caret, caret); } catch {}
    }
  }
});

document.addEventListener('change', (e) => {
  const filterKey = e.target.dataset.filter;
  if (filterKey) {
    ui.filters[filterKey] = e.target.value;
    renderCurrentView();
  }
});

/* Close modal / sidebar backdrop & Escape key */
document.getElementById('sidebarBackdrop').onclick = () => {
  document.getElementById('appShell').classList.remove('mobile-sidebar-open');
};
document.getElementById('modalRoot').onclick = (e) => {
  if (e.target.id === 'modalRoot') closeModal();
};
document.getElementById('confirmRoot').onclick = (e) => {
  if (e.target.id === 'confirmRoot') closeConfirm();
};
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!document.getElementById('confirmRoot').hidden) closeConfirm();
    else if (activeModalClose) closeModal();
    document.getElementById('appShell').classList.remove('mobile-sidebar-open');
  }
});

/* Responsive Canvas Chart Redraw */
let resizeTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (ui.route === 'dashboard') hydrateDashboardCharts();
    if (ui.route === 'reports') hydrateReportCharts();
  }, 150);
});

/* Bootstrap Application */
function initApp() {
  applyTheme(db.settings.theme);
  renderSidebar();
  updateTopbar();
  renderCurrentView();
}

initApp();
