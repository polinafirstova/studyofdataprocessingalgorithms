import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import UserList from '../../components/lists/UserList'
import { useStore } from '../../contexts/StoreContext'

export default function Users() {
    const { userStore } = useStore()
    const [users, setUsers] = useState(null)

    // useEffect(() => {
    //     if (localStorage.getItem('accessToken')) {
    //         userStore.checkAuth()
    //     }
    // }, [userStore])

    useEffect(() => {
        async function fetchUsers() {
            try {
                const data = await userStore.getAllUsers()
                console.log(data)
                if (data) {
                    setUsers(data)
                }
            } catch (error) {
                console.error('Ошибка при загрузке пользователей:', error)
            }
        }
        if (!users) {
            fetchUsers()
        }
    }, [users, userStore])

    if (!userStore.isAuth || !userStore.isAdmin) {
        return <Navigate to="/" />
    }

    return (
        <>
            {userStore.isAdmin && (
                <div className="flex flex-col items-center gap-8">
                    <h1 className="text-3xl font-semibold">Пользователи</h1>
                    <UserList
                        users={users}
                    />
                </div>
            )}
        </>
    )
}