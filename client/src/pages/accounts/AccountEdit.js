import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import UserForm from '../../components/forms/UserForm'
import DeleteAccountModal from '../../components/modals/userModals/DeleteAccountModal'
import ControlPanel from '../../components/ui/ControlPanel'
import { useStore } from '../../contexts/StoreContext'

export default function AccountEdit() {
    const { userStore } = useStore()
    const navigate = useNavigate()

    const [modalActive, setModalActive] = useState(false)

    // useEffect(() => {
    //     if (localStorage.getItem('accessToken')) {
    //         userStore.checkAuth()
    //     }
    // }, [])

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

    const handleUpdateAccount = async (lastname, firstname, patronymic, email) => {
        try {
            const isUpdate = await userStore.updateUser(userStore.user.id, lastname, firstname, patronymic, email)
            if (isUpdate) {
                navigate(`/login`)
            }
        } catch (e) {
            console.log(e)
        }
    }

    return (
        <>{userStore.user &&
            <div className='flex flex-col gap-8'>
                <h1 className='self-center text-3xl font-semibold'> Редактирование аккаунта</h1>
                <ControlPanel
                    back={{ tooltipText: 'Вернуться к личной странице', onClick: () => navigate(`/account`) }}
                    deleteAccount={{ tooltipText: 'Удалить аккаунт', onClick: () => setModalActive(true) }}
                />
                <DeleteAccountModal
                    active={modalActive}
                    setActive={setModalActive}
                    onSave={handleDeleteAccount}
                />
                <UserForm
                    user={userStore.user}
                    onSave={handleUpdateAccount}
                />
            </div >
        }</>
    )
}