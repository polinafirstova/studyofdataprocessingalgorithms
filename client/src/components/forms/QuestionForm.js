import { useState } from 'react'
import Button from '../../components/buttons/Button'
import OptionList from '../lists/OptionList'
import SelectItem from '../selects/SelectItem'
import TextareaField from './fields/TextareaField'

export default function QuestionForm({ question, onSave, setActive, buttonTitle }) {
    const [newQuestion, setNewQuestion] = useState(question ? question : {
        text: '',
        options: [
            { text: '', isCorrect: false },
            { text: '', isCorrect: false },
            { text: '', isCorrect: false },
            { text: '', isCorrect: false }
        ],
        questionType: 'single-choice',
    })

    const [textMessage, setTextMessage] = useState('')
    const [optionsMessage, setOptionsMessage] = useState('')
    const [optionIndexMessage, setOptionIndexMessage] = useState(['', '', '', ''])
    const [answerMessage, setAnswerMessage] = useState('')
    const [answersMessage, setAnswersMessage] = useState('')

    const questionTypes = [
        { value: 'single-choice', label: 'Один ответ' },
        { value: 'multiple-choice', label: 'Несколько ответов' },
        { value: 'open-ended', label: 'Развернутый ответ' },
    ]

    function checkerQuestion(correctAnswer) {
        var flag = true
        if (newQuestion.text === '') {
            setTextMessage('Введите текст вопроса!')
            flag = false
        } else {
            setTextMessage('')
        }
        if (newQuestion.questionType !== 'open-ended') {
            if (newQuestion.options.length < 4) {
                setOptionsMessage('Должно быть не менее 4-х вариантов ответа!')
                flag = false
            } else {
                setOptionsMessage('')
            }
            const updatedCreateOptionIndex = newQuestion.options.map((el) => {
                if (el.text === '') {
                    return true;
                } else {
                    return false;
                }
            })
            setOptionIndexMessage(updatedCreateOptionIndex.map(el => el ? 'Введите вариант ответа!' : ''))
            if (updatedCreateOptionIndex.some(el => el)) {
                flag = false
            }
            if (correctAnswer.length === 0) {
                if (newQuestion.questionType === 'single-choice') {
                    setAnswerMessage('Выберите правильный ответ!')
                    flag = false
                } else {
                    setAnswersMessage('Выберите правильные ответы!')
                    flag = false
                }
            } else if (correctAnswer.length === 1) {
                if (newQuestion.questionType === 'multiple-choice') {
                    setAnswersMessage('Выберите правильные ответы!')
                    flag = false
                } else if (newQuestion.questionType === 'single-choice') {
                    setAnswerMessage('')
                }
            } else {
                setAnswerMessage('')
                setAnswersMessage('')
            }
        }
        return flag
    }

    const handleQuestionTypeChange = (selectedOption) => {
        setNewQuestion((prev) => {
            const updatedOptions = [...prev.options]

            if (selectedOption.value === 'single-choice') {
                updatedOptions.length = 4
                updatedOptions[0] = { text: '', isCorrect: false }
                updatedOptions[1] = { text: '', isCorrect: false }
                updatedOptions[2] = { text: '', isCorrect: false }
                updatedOptions[3] = { text: '', isCorrect: false }
                setOptionIndexMessage(['', '', '', ''])
            } else if (selectedOption.value === 'multiple-choice') {
                if (updatedOptions?.length > 0) {
                    updatedOptions.forEach((option) => {
                        option.isCorrect = false
                    })
                } else {
                    updatedOptions.length = 1
                    updatedOptions[0] = { text: '', isCorrect: false }
                }
            } else if (selectedOption.value === 'open-ended') {
                updatedOptions.length = 0
            }

            return {
                ...prev,
                questionType: selectedOption.value,
                options: updatedOptions,
            }
        })
    }

    return (
        <>
            <TextareaField
                label={'Текст вопроса'}
                className={`!h-[20vh] ${setActive && 'w-[70vw]'}`}
                message={textMessage}
                onChange={(e) => { setNewQuestion({ ...newQuestion, text: e.target.value }) }}
                value={newQuestion.text}
                placeholder={"Введите текст вопроса"}
            />
            {newQuestion.questionType !== 'open-ended' &&
                <OptionList
                    question={newQuestion}
                    setQuestion={setNewQuestion}
                    optionsMessage={optionsMessage}
                    answerMessage={answerMessage}
                    answersMessage={answersMessage}
                    optionIndexMessage={optionIndexMessage}
                />
            }
            <SelectItem
                value={questionTypes.find(option => option.value === newQuestion.questionType)}
                onChange={(selectedOption) => handleQuestionTypeChange(selectedOption)}
                options={questionTypes}
            />
            <Button
                className={'self-center'}
                onClick={async () => {
                    const correctAnswer = newQuestion.options.filter((el) => el.isCorrect).map((el) => el.text);
                    if (checkerQuestion(correctAnswer)) {
                        await onSave(newQuestion);
                    }
                }}>
                {buttonTitle}
            </Button>
        </>
    )
}
