import React from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import Button from '../../components/buttons/Button'
import UserForm from '../../components/forms/UserForm'
import { useStore } from '../../contexts/StoreContext'

export default function Authorisation() {

    const { userStore } = useStore();

    const navigate = useNavigate()

    if (userStore.isAuth) {
        return <Navigate to={`/account/${userStore.user._id}`} />;
    }

    const handleLogin = async (email, password) => {
        try {
            const user = await userStore.login(email, password)
            if (user) {
                navigate(`/account/${user.id}`)
            }
        } catch (error) {
            console.error('Ошибка при входе:', error)
        }
    }

    return (
        <div className="flex w-full h-full justify-center items-center">
            <div className="border border-solid border-black rounded-xl p-8 flex flex-col min-w-[400px] gap-8">
                <div className="flex justify-between items-center">
                    <h1 className="text-xl m-0">Войти</h1>
                    <Link to="/registration">
                        <Button>Регистрация</Button>
                    </Link>
                </div>
                <UserForm
                    onSave={handleLogin}
                    isLogin={true}
                />
                <Link to="/authorisation/forget_password" className="account-login-forget-password">
                    Забыли пароль?
                </Link>
            </div>
        </div>
    )
}