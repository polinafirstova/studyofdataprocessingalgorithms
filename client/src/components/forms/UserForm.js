import React, { useState } from 'react'
import Button from '../buttons/Button'
import TextField from './fields/TextField'
import PasswordField from './fields/PasswordField'
import RoleSelect from '../selects/RoleSelect'

export default function UserForm({ user, onSave, isLogin, isAdmin }) {
    const [lastname, setLastname] = useState(user ? user.lastname : '')
    const [firstname, setFirstname] = useState(user ? user.firstname : '')
    const [patronimyc, setPatronimyc] = useState(user ? user.patronymic : '')
    const [email, setEmail] = useState(user ? user.email : '')
    const [role, setRole] = useState(isAdmin && user ? user.role : null)
    const [password, setPassword] = useState('')
    const [password2, setPassword2] = useState('')
    const [lastnameMessage, setLastnameMessage] = useState('')
    const [firstnameMessage, setFirstnameMessage] = useState('')
    const [patronimycMessage, setPatronimycMessage] = useState('')
    const [emailMessage, setEmailMessage] = useState('')
    const [passwordMessage, setPasswordMessage] = useState('')
    const [password2Message, setPassword2Message] = useState('')

    const checker = () => {
        let flag = true

        if (!isLogin || user) {
            if (lastname.trim() === '') {
                setLastnameMessage('Заполните это поле!')
                flag = false
            } else {
                setLastnameMessage('')
            }

            if (firstname.trim() === '') {
                setFirstnameMessage('Заполните это поле!')
                flag = false
            } else {
                setFirstnameMessage('')
            }

            if (patronimyc.trim() === '') {
                setPatronimycMessage('Заполните это поле!')
                flag = false
            } else {
                setPatronimycMessage('')
            }

            if (!user) {
                if (password2.trim() === '') {
                    setPassword2Message('Заполните это поле!')
                    flag = false
                } else if (password !== password2) {
                    setPasswordMessage('Пароли не совпадают!')
                    setPassword2Message('Пароли не совпадают!')
                    flag = false
                } else {
                    setPasswordMessage('')
                    setPassword2Message('')
                }
            }
        }

        if (email.trim() === '') {
            setEmailMessage('Заполните это поле!')
            flag = false
        } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
            setEmailMessage('Email введен некорректно!')
            flag = false
        } else {
            setEmailMessage('')
        }

        if (!user) {
            if (password.trim() === '') {
                setPasswordMessage('Заполните это поле!')
                flag = false
            } else {
                setPasswordMessage('')
            }
        }

        return flag
    }

    return (
        <div className={`flex flex-col gap-8`}>
            <div className={`flex ${(isLogin || user) ? 'flex-col' : 'flex-row'} gap-8`}>
                {(!isLogin || user) &&
                    <div className={`flex flex-col ${!isLogin && 'min-w-[400px]'} ${user && 'w-full'} size-fit gap-8`}>
                        <TextField
                            label={'Фамилия'}
                            message={lastnameMessage}
                            onChange={(e) => setLastname(e.target.value)}
                            value={lastname}
                            type={"text"}
                            placeholder={"Введите фамилию"}
                        />
                        <TextField
                            label={'Имя'}
                            message={firstnameMessage}
                            onChange={(e) => setFirstname(e.target.value)}
                            value={firstname}
                            type={"text"}
                            placeholder={"Введите имя"}
                        />
                        <TextField
                            label={'Отчество'}
                            message={patronimycMessage}
                            onChange={(e) => setPatronimyc(e.target.value)}
                            value={patronimyc}
                            type={"text"}
                            placeholder={"Введите отчество"}
                        />
                    </div>
                }
                <div className={`flex flex-col ${isLogin ? 'w-full' : 'min-w-[400px]'} ${user && 'w-full'} size-fit gap-8`}>
                    <TextField
                        label={'Электронная почта'}
                        message={emailMessage}
                        onChange={(e) => setEmail(e.target.value)}
                        value={email}
                        type={"email"}
                        placeholder={"Введите электронную почту"}
                    />
                    {!user &&
                        <>
                            <PasswordField
                                label={'Пароль'}
                                message={passwordMessage}
                                onChange={(e) => setPassword(e.target.value)}
                                value={password}
                                placeholder={"Введите пароль"}
                            />
                            {!isLogin &&
                                <PasswordField
                                    label={'Повторите пароль'}
                                    message={password2Message}
                                    onChange={(e) => setPassword2(e.target.value)}
                                    value={password2}
                                    placeholder={"Повторите пароль"}
                                />
                            }
                        </>
                    }
                </div>
            </div>
            {isAdmin &&
                <RoleSelect
                    role={role}
                    setRole={setRole}
                />
            }
            <Button
                className="self-center"
                onClick={async () => {
                    if (checker()) {
                        if (isLogin) {
                            onSave(email, password)
                        } else if (user) {
                            onSave(firstname, lastname, patronimyc, email, role)
                        } else {
                            onSave(firstname, lastname, patronimyc, email, password)
                        }
                    }
                }}
            >
                {(isLogin ? 'Войти' : (user ? 'Сохранить' : 'Зарегистрироваться'))}
            </Button>
        </div>
    )
}
