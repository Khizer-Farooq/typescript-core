import { Student } from "./types.js";

export function calculateAverage(scores: number[]): number {
  const total = scores.reduce((sum, score) => sum + score, 0);
  return scores.length ? total / scores.length : 0;
}

export function getTopStudent(students: Student[]): Student | null {
  if (students.length === 0) return null;

  return students.reduce((top, current) => {
    const currentAvg = calculateAverage(current.scores);
    const topAvg = calculateAverage(top.scores);

    return currentAvg > topAvg ? current : top;
  });
}

export function getLowestStudent(students: Student[]): Student | null {
  if (students.length === 0) return null;

  return students.reduce((low, current) => {
    const currentAvg = calculateAverage(current.scores);
    const lowAvg = calculateAverage(low.scores);

    return currentAvg < lowAvg ? current : low;
  });
}