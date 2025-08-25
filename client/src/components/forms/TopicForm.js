import { useEffect, useState } from 'react';
import Button from '../buttons/Button';
import TextField from './fields/TextField';
import TextareaField from './fields/TextareaField';

export default function TopicForm({ topic, setTitle1, setContent1, onSave, setActive, buttonTitle, setOnCheck }) {
    const [title, setTitle] = useState(topic ? topic.title : '');
    const [content, setContent] = useState(topic ? topic.content : '');
    const [titleMessage, setTitleMessage] = useState('');
    const [contentMessage, setContentMessage] = useState('');

    const checker = () => {
        let flag = true;
        if (title.trim() === '') {
            setTitleMessage('Заполните это поле!');
            flag = false;
        } else {
            setTitleMessage('');
        }
        if (content.trim() === '') {
            setContentMessage('Заполните это поле!');
            flag = false;
        } else {
            setContentMessage('');
        }
        return flag;
    };

    useEffect(() => {
        if (setOnCheck) {
            const isValid = checker();
            console.log(isValid)
            setOnCheck(isValid);
        }
    }, [title, content]);

    return (
        <>
            <TextField
                label={'Название темы'}
                className={`${setActive && 'w-[70vw]'}`}
                message={titleMessage}
                onChange={(e) => {
                    setTitle(e.target.value)
                    if (setTitle1) { setTitle1(e.target.value) }
                }}
                value={title}
                type={"text"}
                placeholder={"Введите название темы"}
            />
            <TextareaField
                label={'Текст темы'}
                className={`${setActive && 'w-[70vw]'}`}
                message={contentMessage}
                onChange={(e) => {
                    setContent(e.target.value)
                    if (setContent1) { setContent1(e.target.value) }
                }}
                value={content}
                placeholder={"Введите текст темы"}
                markdown={true}
            />
            {onSave &&
                <Button
                    className={'self-center'}
                    onClick={async () => {
                        if (checker()) {
                            const isCreate = await onSave(title, content);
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