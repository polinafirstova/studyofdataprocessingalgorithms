import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import AccountLayout from '../../components/layout/AccountLayout'
import ActiveCourseList from '../../components/lists/ActiveCourseList'
import CompletedCourseList from '../../components/lists/CompletedCourseList'
import { useStore } from '../../contexts/StoreContext'

export default function Student() {
    const rootStore = useStore()
    const [activeCourses, setActiveCourses] = useState([]);
    const [completedCourses, setCompletedCourses] = useState([]);
    const [redirectTo, setRedirectTo] = useState(null);

    useEffect(() => {
        if (!rootStore.userStore.isLoading && !rootStore.userStore.isAuth) {
            setRedirectTo("/login");
            return;
        }

        if (!rootStore.userStore.isStudent) {
            setRedirectTo("/account");
            return;
        }

        const fetchCourses = async () => {
            const allCourses = await rootStore.progressStore.getAllCourseProgresses();
            const active = allCourses.filter(c => !c.isCompleted)
            setActiveCourses(active);
            const completed = allCourses.filter(c => c.isCompleted)
            setCompletedCourses(completed);
        };

        fetchCourses();

    }, [rootStore.userStore.isLoading, rootStore.userStore.isAuth, rootStore.userStore.isStudent, rootStore.courseStore, rootStore.progressStore]);

    if (redirectTo) {
        return <Navigate to={redirectTo} />
    }

    return (
        <div className="flex flex-col gap-8">
            <AccountLayout>
                <div className="flex flex-col gap-4">
                    <h1 className="text-lg font-semibold self-center">Активные курсы</h1>
                    <ActiveCourseList activeCourses={activeCourses} />
                </div>
                <div className="flex flex-col gap-4">
                    <h1 className="text-lg font-semibold self-center">Завершенные курсы</h1>
                    <CompletedCourseList completedCourses={completedCourses} />
                </div>
            </AccountLayout>
        </div>
    )
}