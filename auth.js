'use strict';
/* ============================================================
   EMS UI — auth.js
   Session guards, login handlers, logout
   ============================================================ */

/* Guard: call at top of every protected page */
function requireRole(role) {
    const { userId, role: r } = getSession();
    if (!userId) {
        window.location.href = role === 'admin' ? '../pages/admin-login.html' : '../index.html';
        return false;
    }
    if (role && r !== role) {
        window.location.href = role === 'admin' ? '../pages/admin-login.html' : '../index.html';
        return false;
    }
    return true;
}

/* Logout functions */
function logout() { clearSession(); window.location.href = '../index.html'; }
function adminLogout() { clearSession(); window.location.href = 'admin-login.html'; }

/* Populate "Welcome <name>" in navbar */
function populateNavUser(elementId) {
    const el = document.getElementById(elementId || 'nav-username');
    if (!el) return;
    const { userId } = getSession();
    const c = findCustomerByUserId(userId);
    if (c) el.textContent = c.name.split(' ')[0];
}

/* Redirect already-logged-in users away from login pages */
function redirectIfLoggedIn(fromRoot) {
    const { userId, role } = getSession();
    if (!userId) return;
    const base = fromRoot ? 'pages/' : '';
    if (role === 'admin') window.location.href = base + 'admin-dashboard.html';
    if (role === 'customer') window.location.href = base + 'customer-dashboard.html';
}

/* Customer login handler (index.html) */
function handleCustomerLogin(e) {
    e.preventDefault();
    const userId = document.getElementById('login-userid').value.trim();
    const password = document.getElementById('login-password').value;
    const errEl = document.getElementById('login-error');
    const customer = authenticateCustomer(userId, password);
    if (customer) {
        setSession(userId, 'customer');
        window.location.href = 'pages/customer-dashboard.html';
    } else {
        errEl.textContent = 'Invalid User ID or Password.';
        errEl.classList.remove('alert-hidden');
    }
}

/* Admin login handler (admin-login.html) */
function handleAdminLogin(e) {
    e.preventDefault();
    const username = document.getElementById('admin-username').value.trim();
    const password = document.getElementById('admin-password').value;
    const errEl = document.getElementById('admin-login-error');
    if (authenticateAdmin(username, password)) {
        setSession('admin', 'admin');
        window.location.href = 'admin-dashboard.html';
    } else {
        errEl.textContent = 'Invalid admin credentials.';
        errEl.classList.remove('alert-hidden');
    }
}
