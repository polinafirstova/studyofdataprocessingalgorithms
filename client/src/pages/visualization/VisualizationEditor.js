import { Navigate, useParams } from 'react-router-dom'
import Visualization from '../../components/visualization/Visualization'
import { useStore } from '../../contexts/StoreContext'

export default function VisualizationEditor() {
    const { courseID, topicID } = useParams()
    const rootStore = useStore()

    if (!rootStore.userStore.isAuth && (!rootStore.userStore.isAdmin || !rootStore.userStore.isTeacher)) {
        return <Navigate to={`/courses/${courseID}/topics/${topicID}`} />
    }

    return (
        <Visualization type='editor' />
    );
}