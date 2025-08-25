import React, { useEffect, useState } from 'react';
import Button from '../buttons/Button';
import TextField from './fields/TextField';
import TextareaField from './fields/TextareaField';

export default function CourseForm({ course, setTitle1, setDescription1, onSave, setActive, buttonTitle, setOnCheck }) {
    const [title, setTitle] = useState(course ? course.title : '');
    const [description, setDescription] = useState(course ? course.description : '');
    const [titleMessage, setTitleMessage] = useState('');
    const [descriptionMessage, setDescriptionMessage] = useState('');

    function checker() {
        let flag = true;
        if (title.trim() === '') {
            setTitleMessage('Заполните это поле!');
            flag = false;
        } else {
            setTitleMessage('');
        }
        if (description.trim() === '') {
            setDescriptionMessage('Заполните это поле!');
            flag = false;
        } else {
            setDescriptionMessage('');
        }
        return flag;
    }

    useEffect(() => {
        if (setOnCheck) {
            const isValid = checker();
            console.log(isValid)
            setOnCheck(isValid);
        }
    }, [title, description]);

    return (
        <>
            <TextField
                label={'Название курса'}
                className={`${setActive && 'w-[70vw]'}`}
                message={titleMessage}
                onChange={(e) => {
                    setTitle(e.target.value)
                    if (setTitle1) { setTitle1(e.target.value) }
                }}
                value={title}
                type={"text"}
                placeholder={"Введите название курса"}
            />
            <TextareaField
                label={'Описание курса'}
                className={`${setActive && 'w-[70vw]'}`}
                message={descriptionMessage}
                onChange={(e) => {
                    setDescription(e.target.value)
                    if (setDescription1) { setDescription1(e.target.value) }
                }}
                value={description}
                placeholder={"Введите описание курса"}
                markdown={true}
            />
            {onSave &&
                <Button
                    className={'self-center'}
                    onClick={async () => {
                        if (checker()) {
                            const formattedContent = description.split('\n').map(paragraph => ` ${paragraph} `).join('\n')
                            const isCreate = await onSave(title, formattedContent);
                            if (isCreate) {
                                setActive(false);
                            }
                        }
                    }}
                >
                    {buttonTitle}
                </Button>
            }
        </>
    )
}