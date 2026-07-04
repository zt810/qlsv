import { allCourses, gradeData } from './data.js';
import { appState } from './state.js';

function scoreToGpaPoint(score) {
  return (score / 10) * 4;
}

function getLetterGrade(score) {
  if (score >= 9.0) return 'A';
  if (score >= 8.0) return 'B+';
  if (score >= 7.0) return 'B';
  if (score >= 6.0) return 'C+';
  if (score >= 5.0) return 'C';
  if (score >= 4.0) return 'D+';
  if (score >= 3.0) return 'D';
  return 'F';
}

export function renderGrades({ summaryCount, summaryCredits, summaryAvg, gradesList }) {
  const gradeEntries = gradeData.map((item) => {
    const course = allCourses.find((courseItem) => courseItem.name === item.subject);
    return {
      ...item,
      credits: course ? course.credits : 3
    };
  });

  const completedEntries = gradeEntries.filter((item) => item.score >= 0);
  const totalCredits = completedEntries.reduce((sum, item) => sum + item.credits, 0);
  const earnedCredits = completedEntries
    .filter((item) => item.score >= 3.0)
    .reduce((sum, item) => sum + item.credits, 0);
  const weightedGpa = completedEntries.reduce((sum, item) => {
    return sum + scoreToGpaPoint(item.score) * item.credits;
  }, 0);

  const gpa = totalCredits > 0 ? (weightedGpa / totalCredits) : 0;
  const gpaDisplay = gpa.toFixed(2);

  summaryAvg.textContent = gpaDisplay;
  summaryCount.textContent = appState.registeredCourseIds.length;
  summaryCredits.textContent = earnedCredits;

  gradesList.innerHTML = gradeEntries
    .map((item) => {
      const letterGrade = getLetterGrade(item.score);
      const isFailed = letterGrade === 'F';
      return `
        <div class="grade-card ${isFailed ? 'grade-failed' : ''}">
          <div>
            <h3>${item.subject}</h3>
            <p>${item.status}</p>
          </div>
          <div class="grade-right">
            <span class="score-badge">${item.score}/10</span>
            <span class="pill ${isFailed ? 'pill-failed' : ''}">${letterGrade}</span>
          </div>
        </div>
      `;
    })
    .join('');
}
