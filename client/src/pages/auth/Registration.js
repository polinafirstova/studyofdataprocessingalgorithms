import React from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import Button from '../../components/buttons/Button'
import UserForm from '../../components/forms/UserForm'
import { useStore } from '../../contexts/StoreContext'

export default function Registration() {
    const { userStore } = useStore()

    const navigate = useNavigate()

    if (userStore.isAuth) {
        return <Navigate to="/account" />
    }

    const handleRegistration = async (firstname, lastname, patronimyc, email, password) => {
        try {
            const user = await userStore.registration(firstname, lastname, patronimyc, email, password)
            if (user) {
                navigate(`/account/${user.id}`)
            }
        } catch (error) {
            console.error('Ошибка при регистрации:', error)
        }
    }

    return (
        <div className="flex w-full h-full justify-center items-center">
            <div className="border border-solid border-black rounded-xl p-8 flex flex-col size-fit gap-8">
                <div className="flex justify-between items-center">
                    <h1 className="text-xl m-0">Регистрация</h1>
                    <Link to="/login">
                        <Button className="account-login-button">Войти</Button>
                    </Link>
                </div>
                <UserForm
                    onSave={handleRegistration}
                    isLogin={false}
                />
            </div>
        </div>
    )
}