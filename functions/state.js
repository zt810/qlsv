export const appState = {
  registeredCourseIds: ['CS101', 'ENG201'],
  isLoggedIn: false
};

export function loadState() {
  const savedLogin = localStorage.getItem('studentPortalLogin');
  const savedRegistrations = localStorage.getItem('studentPortalRegistrations');

  if (savedLogin === 'true') {
    appState.isLoggedIn = true;
  }

  if (savedRegistrations) {
    const parsed = JSON.parse(savedRegistrations);
    if (Array.isArray(parsed)) {
      appState.registeredCourseIds = parsed;
    }
  }
}

export function saveState() {
  localStorage.setItem('studentPortalLogin', String(appState.isLoggedIn));
  localStorage.setItem('studentPortalRegistrations', JSON.stringify(appState.registeredCourseIds));
}
