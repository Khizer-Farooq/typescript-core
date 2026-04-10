"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateAverage = calculateAverage;
exports.getTopStudent = getTopStudent;
exports.getLowestStudent = getLowestStudent;
function calculateAverage(scores) {
    const total = scores.reduce((sum, score) => sum + score, 0);
    return scores.length ? total / scores.length : 0;
}
function getTopStudent(students) {
    if (students.length === 0)
        return null;
    return students.reduce((top, current) => {
        const currentAvg = calculateAverage(current.scores);
        const topAvg = calculateAverage(top.scores);
        return currentAvg > topAvg ? current : top;
    });
}
function getLowestStudent(students) {
    if (students.length === 0)
        return null;
    return students.reduce((low, current) => {
        const currentAvg = calculateAverage(current.scores);
        const lowAvg = calculateAverage(low.scores);
        return currentAvg < lowAvg ? current : low;
    });
}
//# sourceMappingURL=utils.js.map