import { Navigate, useParams } from 'react-router-dom';
import { useStore } from '../contexts/StoreContext';
import Admin from '../pages/accounts/Admin';
import Student from '../pages/accounts/Student';
import Teacher from '../pages/accounts/Teacher';

export default function AccountDispatcher() {
    const rootStore = useStore();
    const { userID } = useParams();

    if (!rootStore.userStore.isAuth) {
        return <Navigate to="/login" />;
    }

    if (rootStore.userStore.isLoading) {
        return <div>Загрузка...</div>;
    }

    if (!userID) {
        return <div>Не указан ID пользователя</div>;
    }

    if (rootStore.userStore.isAdmin) {
        return <Admin />;
    } else if (rootStore.userStore.isTeacher) {
        return <Teacher />;
    } else if (rootStore.userStore.isStudent) {
        return <Student />;
    } else {
        return <div>Неизвестная роль пользователя</div>;
    }
};
