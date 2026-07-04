import { allCourses } from './data.js';
import { appState, saveState } from './state.js';

export function renderCourseSections({ registeredList, registrationCoursesList }) {
  if (appState.registeredCourseIds.length === 0) {
    registeredList.innerHTML = '<li class="empty-state">Bạn chưa đăng ký lớp nào.</li>';
  } else {
    registeredList.innerHTML = appState.registeredCourseIds
      .map((id) => {
        const course = allCourses.find((item) => item.id === id);
        if (!course) return '';
        return `
          <li class="item-card">
            <div>
              <strong>${course.name}</strong>
              <p>${course.teacher} • ${course.schedule}</p>
            </div>
            <button class="ghost-btn" data-remove-id="${course.id}">Hủy đăng ký</button>
          </li>
        `;
      })
      .join('');
  }

  registrationCoursesList.innerHTML = allCourses
    .map((course) => {
      const isRegistered = appState.registeredCourseIds.includes(course.id);
      return `
        <article class="course-card">
          <div class="course-title-row">
            <h3>${course.name}</h3>
            <span class="pill">${course.credits} tín chỉ</span>
          </div>
          <p><strong>Giảng viên:</strong> ${course.teacher}</p>
          <p><strong>Thời gian:</strong> ${course.schedule}</p>
          <button class="primary-btn" data-register-id="${course.id}" ${isRegistered ? 'disabled' : ''}>
            ${isRegistered ? 'Đã đăng ký' : 'Đăng ký ngay'}
          </button>
        </article>
      `;
    })
    .join('');
}

export function bindCourseActions({
  registeredList,
  registrationCoursesList,
  onStateChange
}) {
  registeredList.addEventListener('click', (event) => {
    const removeButton = event.target.closest('[data-remove-id]');
    if (!removeButton) return;

    const courseId = removeButton.getAttribute('data-remove-id');
    appState.registeredCourseIds = appState.registeredCourseIds.filter((id) => id !== courseId);
    saveState();
    onStateChange();
  });

  registrationCoursesList.addEventListener('click', (event) => {
    const registerButton = event.target.closest('[data-register-id]');
    if (!registerButton) return;

    const courseId = registerButton.getAttribute('data-register-id');
    if (!appState.registeredCourseIds.includes(courseId)) {
      appState.registeredCourseIds.push(courseId);
      saveState();
      onStateChange();
    }
  });
}
