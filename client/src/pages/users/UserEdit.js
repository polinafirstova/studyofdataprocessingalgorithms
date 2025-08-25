import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import Button from '../../components/buttons/Button'
import UserForm from '../../components/forms/UserForm'
import DeleteUserModal from '../../components/modals/userModals/DeleteUserModal'
import { useStore } from '../../contexts/StoreContext'

export default function UserEdit() {
    const { userID } = useParams()
    const { userStore } = useStore()

    const navigate = useNavigate()

    const [user, setUser] = useState(null);
    const [modalActive, setModalActive] = useState(false)

    // useEffect(() => {
    //     if (localStorage.getItem('accessToken')) {
    //         userStore.checkAuth()
    //     }
    // }, [userStore]);

    useEffect(() => {
        async function fetchUser() {
            try {
                const response = await userStore.getUserByID(userID)
                setUser(response)
            } catch (error) {
                console.error('Ошибка при загрузке данных пользователя:', error)
            }
        }

        if (userID) {
            fetchUser()
        }
    }, [userID, userStore])

    const handleUpdateUser = async (lastname, firstname, patronymic, email, role) => {
        try {
            const isUpdated = await userStore.updateUser(userID, lastname, firstname, patronymic, email, role)
            if (isUpdated) {
                navigate(`/users/${userID}`)
            }
        } catch (error) {
            console.error('Ошибка при обновлении пользователя:', error)
        }
    }

    const handleDeleteUser = async () => {
        try {
            const isDeleted = await userStore.deleteUser(userID)
            if (isDeleted) {
                navigate('/users')
            }
        } catch (error) {
            console.error('Ошибка при удалении пользователя:', error)
        }
    }

    if (!userStore.isAuth || !userStore.isAdmin) {
        return <Navigate to="/login" />
    }

    if (!user) {
        return <div>Пользователь не найден</div>
    }

    return (
        <>
            {user ? (
                <div className="flex flex-col gap-8">
                    <h1 className="self-center text-3xl font-semibold">Редактирование пользователя</h1>
                    <Button className="self-start" onClick={() => navigate(`/users/${userID}`)}>
                        Назад
                    </Button>
                    <Button
                        className="self-start"
                        onClick={() => setModalActive(true)}
                        danger
                    >
                        Удалить пользователя
                    </Button>
                    <DeleteUserModal
                        active={modalActive}
                        setActive={setModalActive}
                        onSave={handleDeleteUser}
                    />
                    <UserForm
                        user={user}
                        onSave={handleUpdateUser}
                        isAdmin={true}
                    />
                </div>
            ) : (
                <div>Пользователь не найден</div>
            )}
        </>
    )
}