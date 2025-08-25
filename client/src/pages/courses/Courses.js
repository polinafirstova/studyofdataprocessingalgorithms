import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CourseList from '../../components/lists/CourseList'
import Loading from '../../components/Loading'
import AddCourseModal from '../../components/modals/courseModals/AddCourseModal'
import ControlPanel from '../../components/ui/ControlPanel'
import { useStore } from '../../contexts/StoreContext'

export default function Courses() {
    const { courseStore, userStore, progressStore } = useStore()
    const navigate = useNavigate()

    const [courses, setCourses] = useState([])
    const [modalActive, setModalActive] = useState(false)

    useEffect(() => {
        async function fetchData() {
            const data = await courseStore.getAllCourses()
            if (data) {
                setCourses(data)
            }
        }

        fetchData()
    }, [])

    const handleCreateCourse = async (title, description) => {
        const isCreate = await courseStore.createCourse(title, description)
        if (isCreate) {
            navigate(`/courses/${courseStore.course._id}`)
        }
        return isCreate
    }

    return (
        <>
            {courseStore.isLoading ?
                <Loading /> :
                <div className="flex flex-col gap-8">
                    <h1 className="text-3xl font-semibold text-center">Курсы</h1>
                    {(userStore.isAdmin || userStore.isTeacher) && (
                        <>
                            <ControlPanel
                                add={{ tooltipText: 'Добавить курс', onClick: () => { setModalActive(true) } }}
                            />
                            <AddCourseModal
                                active={modalActive}
                                setActive={setModalActive}
                                onCreate={handleCreateCourse}
                            />
                        </>
                    )}
                    <CourseList
                        courses={courses}
                    />
                </div>
            }
        </>
    )
}