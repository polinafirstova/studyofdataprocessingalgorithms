import { Navigate } from 'react-router-dom'
import { useStore } from '../../contexts/StoreContext'

export default function Account() {
    const rootStore = useStore()

    // useEffect(() => {
    //     if (localStorage.getItem('accessToken')) {
    //         userStore.checkAuth()
    //     }
    // }, [userStore])

    if (!rootStore.userStore.isAuth) {
        return <Navigate to="/login" />
    }

    if (rootStore.userStore.isAuth) {
        return <Navigate to={`/account/${rootStore.userStore.user?._id}`} />
    }

    return (
        <div>
            <h1>Профиль</h1>
            <p>Ваша роль не определена.</p>
        </div>
    )
}