export default function getQuestionsSuffix(count) {
    const lastDigit = count % 10;
    const lastTwoDigits = count % 100;
    if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
        return 'вопросов';
    }
    if (lastDigit === 1) {
        return 'вопрос';
    }
    if (lastDigit >= 2 && lastDigit <= 4) {
        return 'вопроса';
    }
    return 'вопросов';
}