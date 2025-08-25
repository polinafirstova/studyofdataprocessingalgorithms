const QuestionModel = require('../models/question-model');
const TopicModel = require('../models/topic-model');
const ApiError = require('../exceptions/api-error');
const axios = require('axios');

class QuestionService {
    async generateQuestionsForTopic(topicID, singleChoiceCount, multipleChoiceCount, openEndedCount) {
        try {
            const topic = await TopicModel.findById(topicID).populate('courseID');
            if (!topic) {
                throw ApiError.NotFound(`Тема с ID ${topicID} не найдена`);
            }

            const prompt = `Сгенерируй ${singleChoiceCount} вопросов с одним вариантом ответа,
                            ${multipleChoiceCount} вопросов с несколькими вариантами ответа и
                            ${openEndedCount} вопросов с развернутым ответом по теме "${topic.title}"
                            и содержанию "${topic.content}".
                            
                            Представь каждый вопрос в формате JSON:
                            {
                                "text": "Текст вопроса",
                                "options": [
                                    {"text": "Вариант 1", "isCorrect": true/false},
                                    {"text": "Вариант 2", "isCorrect": true/false},
                                    {"text": "Вариант 3", "isCorrect": true/false},
                                    {"text": "Вариант 4", "isCorrect": true/false}
                                ],
                                "questionType": "single-choice" или "multiple-choice" или "open-ended"
                            }
                            
                            *   Для вопросов с одним вариантом ответа ровно один из вариантов должен иметь "isCorrect": true. Количество вариантов ответов должно быть не менее 4.
                            *   Для вопросов с несколькими вариантами ответа должно быть не менее одного правильного ответа (с "isCorrect": true). Количество вариантов ответов должно быть не менее 4.
                            *   Для вопросов с развернутым ответом поле "options" должно быть пустым.
    
                            Выведи только JSON массив, без каких-либо дополнительных символов или пояснений.
                            `;

            const payload = {
                model: "Qwen/Qwen2.5-72B-Instruct-Turbo",
                messages: [
                    {
                        role: "user",
                        content: prompt,
                    },
                ],
                stream: false
            };

            const aiResponse = await axios.post(process.env.TOGETHER_API_URL, payload, {
                headers: {
                    Authorization: `Bearer ${process.env.TOGETHER_API_KEY}`,
                    "Content-Type": "application/json"
                }
            });

            let jsonString = aiResponse.data.choices[0]?.message?.content;

            jsonString = jsonString.replace("```json", "").replace("```", "").trim();

            let generatedQuestions;
            try {
                generatedQuestions = JSON.parse(jsonString);
            } catch (error) {
                console.error("Ошибка при парсинге JSON:", error);
                throw ApiError.BadRequest("Не удалось распарсить ответ от нейросети");
            }

            const savedQuestions = await Promise.all(
                generatedQuestions.map(async (questionData) => {
                    const question = await QuestionModel.create({
                        topicID: topic._id,
                        text: questionData.text,
                        options: questionData.options,
                        questionType: questionData.questionType,
                    });
                    topic.questions.push(question._id)
                    return question;
                })
            );

            await topic.save();
            return savedQuestions;
        }
        catch (e) {
            console.error('Произошла ошибка:', e);
            throw ApiError.BadRequest("Ошибка при создании вопросов для темы");
        }
    }

    async createQuestion(topicID, text, options, questionType, correctAnswer) {
        const topic = await TopicModel.findById(topicID);
        if (!topic) {
            throw ApiError.NotFound(`Тема с ID ${topicID} не найдена`);
        }

        const question = await QuestionModel.create({
            text,
            options,
            questionType,
            correctAnswer,
            topicID,
        });

        topic.questions.push(question._id)
        await topic.save()

        return question;
    }

    async updateQuestion(questionID, text, options, questionType, correctAnswer) {
        const question = await QuestionModel.findByIdAndUpdate(questionID, { text, options, questionType, correctAnswer }, { new: true })
        if (!question) {
            throw ApiError.NotFound(`Вопрос с ID ${questionID} не найден`);
        }

        return question;
    }

    async deleteQuestion(questionID) {
        try {
            const question = await QuestionModel.findById(questionID);
            if (!question) {
                throw ApiError.NotFound(`Вопрос с ID ${questionID} не найден`);
            }

            const topic = await TopicModel.findById(question.topicID);
            if (!topic) {
                console.warn(`Тема с ID ${question.topicID} не найдена`);
                return question;
            }

            topic.questions = topic.questions.filter(q => !q.equals(questionID));
            await topic.save();
            await QuestionModel.findByIdAndDelete(questionID);
        } catch (error) {
            throw error;
        }
    }

    async getQuestionsForTopic(topicID) {
        return await QuestionModel.find({ topicID });
    }

    async getQuestionByID(questionID) {
        const question = await QuestionModel.findById(questionID);
        return question;
    }

    evaluateSingleChoiceQuestion(question, userAnswer) {
        const selectedOption = question.options.find(option => option._id.toString() === userAnswer);

        if (!selectedOption) {
            return 0;
        }

        if (selectedOption.isCorrect) {
            return 1;
        } else {
            return 0;
        }
    }

    evaluateMultipleChoiceQuestion(question, userAnswer) {
        const correctAnswersCount = question.options.filter(option => option.isCorrect).length;
        let correctlySelectedCount = 0;
        let incorrectlySelectedCount = 0;

        if (!Array.isArray(userAnswer)) {
            return 0;
        }

        for (const userAnswerId of userAnswer) {
            const selectedOption = question.options.find(option => option._id.toString() === userAnswerId);

            if (!selectedOption) {
                incorrectlySelectedCount++;
                continue;
            }

            if (selectedOption.isCorrect) {
                correctlySelectedCount++;
            } else {
                incorrectlySelectedCount++;
            }
        }

        let score = (correctlySelectedCount / correctAnswersCount) - (incorrectlySelectedCount / correctAnswersCount);
        score = Math.max(0, Math.min(1, score));
        return parseFloat(score.toFixed(2));
    }

    async evaluateOpenEndedQuestion(question, userAnswer) {
        try {
            const topic = await TopicModel.findById(question.topicID);
            const topicContent = topic ? topic.content : "Описание темы отсутствует";

            const prompt = `Оцени ответ на вопрос: "${question.text}" по шкале от 0 до 1, учитывая тему вопроса и текст темы.

                            Тема вопроса: "${topicContent}"
                            Ответ, который нужно оценить: "${userAnswer}"

                            Предоставь оценку и комментарий в формате JSON.

                            **Критерии оценки:**
                            * Оценка должна отражать степень правильности и полноты ответа.
                            * 1 балл: Ответ полностью правильный, демонстрирует отличное понимание темы, логичен и точен. Небольшие стилистические неточности допустимы.
                            * 0 баллов: Ответ неправильный или отсутствует.
                            * Промежуточные значения (например, 0.25, 0.5, 0.75) следует использовать для ответов, которые являются частично правильными.

                            **Требования к результату:**
                            * Оценка: Число от 0 до 1 (допускаются любые значения в этом диапазоне, не только те, которые указаны в примере выше).
                            * Комментарий: Краткое объяснение причины оценки (не более 300 символов).

                            **Примеры комментариев:**
                            * Полный ответ: "Правильный ответ".
                            * Частично правильный: "Частично правильно, но нужно исправить [укажите на ошибки]".
                            * Неправильный: "Неправильный ответ. Ошибка в [укажите на ошибки]".
                            * **Примечание:** Приведенные выше примеры являются лишь ориентировочными. Вы можете использовать любые другие формулировки, которые наилучшим образом объясняют причину оценки.

                            **Особенности оценки вопросов:**
                            * Если вопрос требует привести пример, то пример должен быть понятным и демонстрировать понимание сути работы алгоритма. Пример не должен быть слишком большим или подробным, если это не указано в задании. У пользователя может быть ограниченное время на ответ, поэтому он может дать только краткий пример, демонстирующий суть.
                            * Не требуется приводить подробное описание или реализацию алгоритма, если это явно не указано в вопросе. Самое главное, чтобы ответ отражал верное понимание основных принципов темы.
                            * Стилистические, орфографические или грамматические ошибки не должны влиять на оценку, если они не затрудняют понимание ответа. Однако, если какая-то формулировка явно указывает на то, что пользователь не до конца разобрался с темой, то нужно снижать балл и в комментарии указывать на это.
                            * Если ответ в основном правильный, но не хватает более подробных описаний, то не нужно за это снижать балл, можно просто в комментарии указать это без снижений баллов.

                            **Формат JSON:**
                            {
                                "score": Оценка (от 0 до 1),
                                "comment": "Комментарий (не более 300 символов)"
                            }

                            Выведи только JSON, без лишних символов.`;

            const payload = {
                model: "Qwen/Qwen2.5-72B-Instruct-Turbo",
                messages: [
                    {
                        role: "user",
                        content: prompt,
                    },
                ],
                stream: false
            };

            const aiResponse = await axios.post(process.env.TOGETHER_API_URL, payload, {
                headers: {
                    Authorization: `Bearer ${process.env.TOGETHER_API_KEY}`,
                    "Content-Type": "application/json"
                }
            });

            let jsonString = aiResponse.data.choices[0]?.message?.content;

            jsonString = jsonString.replace("```json", "").replace("```", "").trim();
            console.log('jsonString ', jsonString)
            let aiResult;
            try {
                aiResult = JSON.parse(jsonString);
            } catch (error) {
                console.error("Ошибка при парсинге JSON:", error);
                return { score: 0, comment: "Не удалось распарсить ответ от нейросети" };
            }

            let score = aiResult.score || 0;
            let comment = aiResult.comment || "Без комментариев";

            if (typeof score !== 'number' || score < 0 || score > 1) {
                console.warn(`Invalid score from AI: ${score}. Using default score 0.`);
                score = 0;
            }

            if (typeof comment === 'string') {
                comment = comment.slice(0, 300);
            } else {
                comment = "Invalid comment format from AI.";
            }

            return { score: score, comment: comment };

        } catch (error) {
            console.error("Error calling neural network:", error);
            return { score: 0, comment: "Ошибка при обращении к нейросети" };
        }
    }
}

module.exports = new QuestionService();
