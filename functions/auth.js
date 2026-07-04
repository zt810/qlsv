import { demoAccount } from './data.js';
import { appState, saveState } from './state.js';

export function bindAuth({
  loginForm,
  loginMessage,
  loginSection,
  profileBox,
  profileName,
  dashboard,
  sidebar,
  contentArea,
  logoutBtn,
  onAuthChange
}) {
  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const studentId = document.getElementById('studentId').value.trim();
    const password = document.getElementById('password').value.trim();

    if (studentId === demoAccount.id && password === demoAccount.password) {
      appState.isLoggedIn = true;
      saveState();
      loginForm.reset();
      loginMessage.textContent = 'Đăng nhập thành công!';
      loginMessage.style.color = '#2f855a';
      onAuthChange();
    } else {
      loginMessage.textContent = 'Mã sinh viên hoặc mật khẩu không đúng.';
      loginMessage.style.color = '#c53030';
    }
  });

  logoutBtn.addEventListener('click', () => {
    appState.isLoggedIn = false;
    appState.registeredCourseIds = [];
    saveState();
    localStorage.removeItem('studentPortalLogin');
    localStorage.removeItem('studentPortalRegistrations');
    onAuthChange();
  });

  return { loginSection, dashboard, profileBox, profileName, loginMessage };
}

export function renderAuthView({ loginSection, dashboard, profileBox, profileName, loginMessage, gradesView, registrationView, appShell, sidebar, contentArea }) {
  if (!appState.isLoggedIn) {
    dashboard.classList.add('hidden');
    gradesView.classList.add('hidden');
    registrationView.classList.add('hidden');
    loginSection.classList.remove('hidden');
    profileBox.classList.add('hidden');
    sidebar.classList.remove('hidden');
    contentArea.classList.add('guest-view');
    appShell.classList.remove('hidden');
    loginMessage.textContent = '';
    return;
  }

  loginSection.classList.add('hidden');
  profileBox.classList.remove('hidden');
  sidebar.classList.remove('hidden');
  contentArea.classList.remove('guest-view');
  profileName.textContent = demoAccount.name;
  dashboard.classList.add('hidden');
  gradesView.classList.add('hidden');
  registrationView.classList.add('hidden');
  appShell.classList.remove('hidden');
}
