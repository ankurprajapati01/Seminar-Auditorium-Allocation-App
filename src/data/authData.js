/**
 * Predefined demo credentials and simple frontend-only session helpers
 * for the Seminar & Auditorium Allocation App.
 *
 * Note: This uses plain JavaScript matching and localStorage for demo purposes
 * only (no backend, database, JWT, or OAuth).
 */

export const ROLES = {
  ADMIN: 'Admin',
  FACULTY: 'Faculty',
  STUDENT: 'Student',
};

export const ROLE_OPTIONS = [
  {
    role: ROLES.ADMIN,
    label: 'Admin',
    description: 'Manage venues, booking approvals, and schedules',
  },
  {
    role: ROLES.FACULTY,
    label: 'Faculty / Organizer',
    description: 'Submit and manage seminar or auditorium requests',
  },
  {
    role: ROLES.STUDENT,
    label: 'Student',
    description: 'Browse upcoming approved seminars and events',
  },
];

export const DEMO_ACCOUNTS = [
  {
    username: 'admin',
    password: 'Admin@123',
    role: ROLES.ADMIN,
    name: 'System Administrator',
  },
  {
    username: 'faculty',
    password: 'Faculty@123',
    role: ROLES.FACULTY,
    name: 'Faculty Organizer',
  },
  {
    username: 'student',
    password: 'Student@123',
    role: ROLES.STUDENT,
    name: 'Student Viewer',
  },
];

export const SESSION_STORAGE_KEY = 'seminar_auditorium_demo_session';

/**
 * Validates username, password, and selected role against DEMO_ACCOUNTS.
 * Returns { success: true, user } or { success: false, message }.
 */
export function authenticateUser(username, password, selectedRole) {
  const trimmedUsername = username.trim();

  if (!trimmedUsername || !password) {
    return {
      success: false,
      message: 'Please enter both username and password.',
    };
  }

  const matchedAccount = DEMO_ACCOUNTS.find(
    (account) =>
      account.username === trimmedUsername && account.password === password
  );

  if (!matchedAccount) {
    return {
      success: false,
      message: 'Invalid username or password.',
    };
  }

  if (selectedRole && matchedAccount.role !== selectedRole) {
    return {
      success: false,
      message: `These credentials belong to the ${matchedAccount.role} role. Please select ${matchedAccount.role} login.`,
    };
  }

  return {
    success: true,
    user: {
      username: matchedAccount.username,
      role: matchedAccount.role,
      name: matchedAccount.name,
    },
  };
}

/**
 * Reads the current demo login session from localStorage.
 */
export function getStoredSession() {
  try {
    const rawSession = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!rawSession) {
      return null;
    }

    const parsed = JSON.parse(rawSession);
    if (!parsed || !parsed.username || !parsed.role) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

/**
 * Saves the authenticated demo user session to localStorage.
 */
export function saveSession(user) {
  try {
    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user));
  } catch {
    // Ignore storage quota or private-mode errors in demo mode.
  }
}

/**
 * Clears the stored demo login session from localStorage.
 */
export function clearSession() {
  try {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    // Ignore storage errors in demo mode.
  }
}
