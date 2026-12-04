/*
Course: CIT2011 Web Programming
Project: Group Project - Immaculate Conception High School Portal
File: immaculateconceptionhigh-constantspringroad-grading.js
Lab: Friday 8-9:50AM

Group Members:
1. Avalei March - 2509865
2. Brandon Cole - 2405942
3. Gerry Brown - 2506281
4. Antonique Tulloch - 2401011
*/

(function () {
  const SCALE = [
    { min: 80, letter: 'A', points: 4 },
    { min: 70, letter: 'B', points: 3 },
    { min: 60, letter: 'C', points: 2 },
    { min: 50, letter: 'D', points: 1 },
    { min: 40, letter: 'E', points: 0 },
    { min: 0, letter: 'F', points: 0 }
  ];

  function letterFor(score) {
    const value = Number(score);

    if (!Number.isFinite(value)) {
      return '—';
    }

    const row = SCALE.find((entry) => value >= entry.min);
    return row ? row.letter : 'F';
  }

  function pointsFor(score) {
    const letter = letterFor(score);
    const row = SCALE.find((entry) => entry.letter === letter);
    return row ? row.points : 0;
  }

  function badge(score) {
    const letter = letterFor(score);

    if (letter === '—') {
      return '';
    }

    return `<span class="grade-letter grade-${letter}">${letter}</span>`;
  }

  function average(scores) {
    const usable = scores.map(Number).filter(Number.isFinite);

    if (!usable.length) {
      return null;
    }

    return usable.reduce((total, score) => total + score, 0) / usable.length;
  }

  function gpa(scores) {
    const usable = scores.map(Number).filter(Number.isFinite);

    if (!usable.length) {
      return null;
    }

    const total = usable.reduce((sum, score) => sum + pointsFor(score), 0);
    return total / usable.length;
  }

  function legend() {
    return 'Grading scale: A 80–100 · B 70–79 · C 60–69 · D 50–59 · E 40–49 · F below 40';
  }

  function legendBlock() {
    return `<p class="grade-legend">${legend()}</p>`;
  }

  window.portalGrades = {
    SCALE,
    letterFor,
    pointsFor,
    badge,
    average,
    gpa,
    legend,
    legendBlock
  };
})();
