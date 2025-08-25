import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../../contexts/StoreContext'
import DeleteAccountModal from '../modals/userModals/DeleteAccountModal'
import ControlPanel from '../ui/ControlPanel'

export default function AccountLayout({ children }) {
    const { userStore } = useStore()
    const navigate = useNavigate()

    const [modalActive, setModalActive] = useState(false)

    const handleDeleteAccount = async () => {
        try {
            const isDelete = await userStore.deleteUser(userStore.user._id)
            if (isDelete) {
                navigate(`/login`)
            }
            setModalActive(false)
        } catch (e) {
            console.log(e)
        }
    }

    const role = useMemo(() => {
        switch (userStore.user?.role) {
            case 'admin':
                return 'администратора';
            case 'student':
                return 'студента';
            case 'teacher':
                return 'преподавателя';
            default:
                return null;
        }
    }, [userStore.user?.role])

    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-8">
                <h1 className="text-3xl font-semibold self-center">Личный кабинет {role}</h1>
                <ControlPanel
                    editAccount={{ tooltipText: 'Редактировать профиль', onClick: () => navigate('edit') }}
                    deleteAccount={{ tooltipText: 'Удалить аккаунт', onClick: () => setModalActive(true) }}
                    out={{
                        tooltipText: 'Выйти из аккаунта', onClick: () => {
                            navigate(`/login`)
                            userStore.logout()
                        }
                    }}
                />
                <p>Имя пользователя: {userStore.user.lastname} {userStore.user.firstname} {userStore.user.patronymic}</p>
                <p>Адрес электронной почты: {userStore.user.email}</p>
                <DeleteAccountModal
                    active={modalActive}
                    setActive={setModalActive}
                    onSave={handleDeleteAccount}
                />
            </div>
            {children}
        </div>
    )
}
