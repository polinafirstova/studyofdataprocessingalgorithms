import React from 'react'

export default function UserInfo({ user }) {
    return (
        <>
            <p>
                Имя пользователя: {user.lastname} {user.firstname} {user.patronymic}
            </p>
            <p>Адрес электронной почты: {user.email}</p>
            <p>
                Роль пользователя:{' '}
                {user.role === 'student'
                    ? 'Студент'
                    : user.role === 'teacher'
                        ? 'Преподаватель'
                        : user.role === 'admin'
                            ? 'Администратор' :
                            'Не определена'}
            </p>
        </>
    )
}
