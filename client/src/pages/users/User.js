import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import Button from '../../components/buttons/Button'
import DeleteUserModal from '../../components/modals/userModals/DeleteUserModal'
import UserInfo from '../../components/UserInfo'
import { useStore } from '../../contexts/StoreContext'

export default function User() {
    const { userStore } = useStore()
    const { userID } = useParams()
    const navigate = useNavigate()

    const [user, setUser] = useState(null)
    const [modalActive, setModalActive] = useState(false)

    // useEffect(() => {
    //     if (localStorage.getItem('accessToken')) {
    //         userStore.checkAuth()
    //     }
    // }, [userStore])

    useEffect(() => {
        async function fetchUser() {
            try {
                if (!userID) return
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

    const handleDeleteUser = async () => {
        try {
            const isDelete = await userStore.deleteUser(userID)
            if (isDelete) {
                navigate('/users')
            }
            setModalActive(false)
        } catch (e) {
            console.log(e)
        }
    }

    if (!userStore.isAdmin && userID !== userStore.user._id) {
        return <Navigate to={`/account/${userStore.user._id}`} />
    }

    if (!userStore.isAuth) {
        return <Navigate to="/login" />
    }

    if (!user) {
        return <div>Пользователь не найден</div>
    }

    return (
        <>
            {user && (
                <div className="flex flex-col gap-8">
                    <h1 className="text-3xl font-semibold self-center">Пользователь</h1>
                    <Button
                        className="self-start"
                        onClick={() => {
                            navigate('/users')
                        }}
                    >
                        Назад
                    </Button>
                    <div className="flex flex-row gap-8">
                        <Link to={`edit`}>
                            <Button>Редактировать пользователя</Button>
                        </Link>
                        {userStore.isAdmin && (
                            <Button
                                onClick={() => {
                                    setModalActive(true)
                                }}
                                danger
                            >
                                Удалить пользователя
                            </Button>
                        )}
                        <DeleteUserModal
                            active={modalActive}
                            setActive={setModalActive}
                            onSave={handleDeleteUser}
                        />
                    </div>
                    <UserInfo user={user} />
                </div>
            )}
        </>
    )
}