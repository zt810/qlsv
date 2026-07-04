import { loadState, appState } from './state.js';
import { bindAuth, renderAuthView } from './auth.js';
import { renderCourseSections, bindCourseActions } from './courses.js';
import { renderGrades } from './grades.js';

const loginSection = document.getElementById('loginForm');
const loginForm = loginSection.querySelector('form');
const loginMessage = document.getElementById('loginMessage');
const appShell = document.getElementById('appShell');
const profileBox = document.getElementById('profileBox');
const profileName = document.getElementById('profileName');
const sidebar = document.querySelector('.sidebar');
const contentArea = document.querySelector('.content-area');
const dashboard = document.getElementById('dashboard');
const gradesView = document.getElementById('gradesView');
const registrationView = document.getElementById('registrationView');
const registeredList = document.getElementById('registeredList');
const registrationCoursesList = document.getElementById('registrationCoursesList');
const gradesList = document.getElementById('gradesList');
const summaryCount = document.getElementById('summaryCount');
const summaryCredits = document.getElementById('summaryCredits');
const summaryAvg = document.getElementById('summaryAvg');
const logoutBtn = document.getElementById('logoutBtn');
const tabButtons = document.querySelectorAll('.tab-btn');
let activeView = 'dashboard';

function showView(viewName) {
  activeView = viewName;
  [dashboard, gradesView, registrationView].forEach((view) => view.classList.add('hidden'));
  if (viewName === 'dashboard') {
    dashboard.classList.remove('hidden');
  } else if (viewName === 'grades') {
    gradesView.classList.remove('hidden');
  } else if (viewName === 'registration') {
    registrationView.classList.remove('hidden');
  }

  tabButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.view === viewName);
  });
}

function clearDashboardContent() {
  registeredList.innerHTML = '';
  registrationCoursesList.innerHTML = '';
  gradesList.innerHTML = '';
  summaryCount.textContent = '0';
  summaryCredits.textContent = '0';
  summaryAvg.textContent = '0.0';
}

function render() {
  renderAuthView({ loginSection, dashboard, profileBox, profileName, loginMessage, registrationView, gradesView, appShell, sidebar, contentArea });
  if (appState.isLoggedIn) {
    showView(activeView);
    renderCourseSections({ registeredList, registrationCoursesList });
    renderGrades({ summaryCount, summaryCredits, summaryAvg, gradesList });
  } else {
    clearDashboardContent();
  }
}

bindAuth({
  loginForm,
  loginMessage,
  loginSection,
  profileBox,
  profileName,
  dashboard,
  sidebar,
  contentArea,
  logoutBtn,
  registrationView,
  onAuthChange: render
});

bindCourseActions({
  registeredList,
  registrationCoursesList,
  onStateChange: render,
  showRegistrationView: () => showView('registration'),
  showDashboardView: () => showView('dashboard')
});

tabButtons.forEach((button) => {
  button.addEventListener('click', () => showView(button.dataset.view));
});

loadState();
render();
