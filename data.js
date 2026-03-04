'use strict';
/* ============================================================
   EMS UI — data.js   (hardcoded seed data + localStorage)
   ============================================================ */

/* ---------- CREDENTIALS ---------- */
const ADMIN_CREDENTIALS = { username: 'admin', password: 'Admin@123' };

/* ---------- SEED CUSTOMERS ---------- */
const SEED_CUSTOMERS = [
    { consumerId: '1234567890001', billNumber: '90001', title: 'Mr', name: 'Ramesh Kumar', email: 'ramesh@gmail.com', countryCode: '+91', mobile: '9876543210', userId: 'ramesh01', password: 'Pass@1234' },
    { consumerId: '1234567890002', billNumber: '90002', title: 'Mrs', name: 'Priya Suresh', email: 'priya@yahoo.com', countryCode: '+91', mobile: '9812345678', userId: 'priya02', password: 'Pass@5678' },
    { consumerId: '1234567890003', billNumber: '90003', title: 'Mr', name: 'Amit Shah', email: 'amit@hotmail.com', countryCode: '+91', mobile: '9700123456', userId: 'amitshah', password: 'Amit@999' },
    { consumerId: '1234567890004', billNumber: '90004', title: 'Ms', name: 'Divya Reddy', email: 'divya@gmail.com', countryCode: '+91', mobile: '9988776655', userId: 'divya04', password: 'Divya@007' }
];

/* ---------- SEED BILLS ---------- */
const SEED_BILLS = {
    ramesh01: { billAmount: 1500, pgCharge: 30, paid: false, month: 'February 2026' },
    priya02: { billAmount: 2200, pgCharge: 44, paid: true, month: 'February 2026' },
    amitshah: { billAmount: 980, pgCharge: 20, paid: false, month: 'February 2026' },
    divya04: { billAmount: 3100, pgCharge: 62, paid: false, month: 'February 2026' }
};

/* ---------- SEED COMPLAINTS ---------- */
const SEED_COMPLAINTS = [
    { id: 'CMP0001', consumerId: '1234567890001', userId: 'ramesh01', type: 'Billing related', category: 'Wrong Bill Amount', contact: 'Ramesh Kumar', landmark: 'Near City Park', description: 'Bill amount wrong this month.', mobile: '9876543210', address: '12 MG Road, Bengaluru', status: 'Open', date: '2026-02-10' },
    { id: 'CMP0002', consumerId: '1234567890002', userId: 'priya02', type: 'Voltage related', category: 'Low Voltage', contact: 'Priya Suresh', landmark: 'Opp Bus Stand', description: 'Low voltage supply since 3 days.', mobile: '9812345678', address: '34 Anna Nagar, Chennai', status: 'In Progress', date: '2026-02-15' },
    { id: 'CMP0003', consumerId: '1234567890003', userId: 'amitshah', type: 'Street light related', category: 'Not Working', contact: 'Amit Shah', landmark: 'Main Road Junction', description: 'Street light not working 1 week.', mobile: '9700123456', address: '56 Juhu, Mumbai', status: 'Resolved', date: '2026-02-20' }
];

/* ---------- COMPLAINT CATEGORIES ---------- */
const COMPLAINT_CATEGORIES = {
    'Billing related': ['Wrong Bill Amount', 'Duplicate Bill', 'Non-receipt of Bill', 'Excess Amount Charged'],
    'Voltage related': ['Low Voltage', 'High Voltage', 'Voltage Fluctuation'],
    'Frequent disruption': ['Scheduled Outage', 'Unscheduled Outage', 'Load Shedding'],
    'Street light related': ['Not Working', 'Damaged Pole', 'Flickering Light'],
    'Pole related': ['Leaning Pole', 'Broken Wire', 'Exposed Cable', 'Fallen Pole'],
    'Meter related': ['Meter Not Working', 'Meter Burnt', 'Slow Meter', 'Fast Meter'],
    'New Connection': ['New Service Request', 'Additional Connection', 'Temporary Connection']
};

/* ---------- COUNTRY CODES ---------- */
const COUNTRY_CODES = [
    { code: '+91', label: 'India (+91)' }, { code: '+1', label: 'USA/Canada (+1)' }, { code: '+44', label: 'UK (+44)' },
    { code: '+61', label: 'Australia (+61)' }, { code: '+971', label: 'UAE (+971)' }, { code: '+65', label: 'Singapore (+65)' },
    { code: '+60', label: 'Malaysia (+60)' }, { code: '+49', label: 'Germany (+49)' }, { code: '+33', label: 'France (+33)' }
];

const TITLES = ['Mr', 'Mrs', 'Ms', 'Dr', 'Prof'];

/* ============================================================
   localStorage KEYS
   ============================================================ */
const LS = {
    CUSTOMERS: 'ems_customers',
    COMPLAINTS: 'ems_complaints',
    PAYMENTS: 'ems_payments',
    BILLS: 'ems_bills',
    USER: 'ems_logged_in_user',
    ROLE: 'ems_logged_in_role',
    INIT: 'ems_initialized'
};

/* ============================================================
   INIT  — call once on any page load
   ============================================================ */
function initStorage() {
    if (localStorage.getItem(LS.INIT)) return;
    localStorage.setItem(LS.CUSTOMERS, JSON.stringify(SEED_CUSTOMERS));
    localStorage.setItem(LS.COMPLAINTS, JSON.stringify(SEED_COMPLAINTS));
    localStorage.setItem(LS.PAYMENTS, JSON.stringify([]));
    localStorage.setItem(LS.BILLS, JSON.stringify(SEED_BILLS));
    localStorage.setItem(LS.INIT, '1');
}

/* ============================================================
   GETTERS / SETTERS
   ============================================================ */
const getCustomers = () => JSON.parse(localStorage.getItem(LS.CUSTOMERS) || '[]');
const getComplaints = () => JSON.parse(localStorage.getItem(LS.COMPLAINTS) || '[]');
const getPayments = () => JSON.parse(localStorage.getItem(LS.PAYMENTS) || '[]');
const getBills = () => JSON.parse(localStorage.getItem(LS.BILLS) || '{}');

const saveCustomers = arr => localStorage.setItem(LS.CUSTOMERS, JSON.stringify(arr));
const saveComplaints = arr => localStorage.setItem(LS.COMPLAINTS, JSON.stringify(arr));
const savePayments = arr => localStorage.setItem(LS.PAYMENTS, JSON.stringify(arr));
const saveBills = obj => localStorage.setItem(LS.BILLS, JSON.stringify(obj));

/* --- Customer helpers --- */
function findCustomerByUserId(id) { return getCustomers().find(c => c.userId === id) || null; }
function findCustomerByConsumerId(id) { return getCustomers().find(c => c.consumerId === id) || null; }
function addCustomer(customer) { const l = getCustomers(); l.push(customer); saveCustomers(l); }
function updateCustomer(userId, data) {
    const l = getCustomers(), i = l.findIndex(c => c.userId === userId);
    if (i !== -1) { l[i] = { ...l[i], ...data }; saveCustomers(l); }
}

/* --- Bill helpers --- */
function getBillForUser(userId) { const b = getBills(); return b[userId] || { billAmount: 0, pgCharge: 0, paid: false, month: '—' }; }
function markBillPaid(userId) { const b = getBills(); if (b[userId]) { b[userId].paid = true; saveBills(b); } }

/* --- Complaint helpers --- */
function addComplaint(c) { const l = getComplaints(); l.push(c); saveComplaints(l); }
function getComplaintsByUser(userId) { return getComplaints().filter(c => c.userId === userId); }

/* --- Payment helpers --- */
function addPayment(p) { const l = getPayments(); l.push(p); savePayments(l); }

/* --- Session --- */
function setSession(userId, role) { localStorage.setItem(LS.USER, userId); localStorage.setItem(LS.ROLE, role); }
function getSession() { return { userId: localStorage.getItem(LS.USER), role: localStorage.getItem(LS.ROLE) }; }
function clearSession() { localStorage.removeItem(LS.USER); localStorage.removeItem(LS.ROLE); }
function isLoggedIn() { return !!localStorage.getItem(LS.USER); }
function isAdmin() { return localStorage.getItem(LS.ROLE) === 'admin'; }
function isCustomer() { return localStorage.getItem(LS.ROLE) === 'customer'; }

/* --- Auth --- */
function authenticateAdmin(u, p) { return u === ADMIN_CREDENTIALS.username && p === ADMIN_CREDENTIALS.password; }
function authenticateCustomer(id, p) { const c = findCustomerByUserId(id); return c && c.password === p ? c : null; }

/* --- ID generators --- */
function generateConsumerId() { return '1' + String(Date.now()).slice(-8) + String(Math.floor(Math.random() * 9999)).padStart(4, '0'); }
function generateComplaintId() { return 'CMP' + Date.now().toString().slice(-7); }
function generateTransactionId() { return 'TXN' + Date.now(); }

/* --- Formatters --- */
function formatINR(n) { return '₹' + Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2 }); }
function formatDate(d) { if (!d) return '—'; return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }); }
function todayStr() { return new Date().toISOString().slice(0, 10); }
function todayDisplay() { return new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }); }
