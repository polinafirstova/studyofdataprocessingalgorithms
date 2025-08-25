import { useHideHeaderFooter } from '../../contexts/HideHeaderFooterContext';
import { useStore } from '../../contexts/StoreContext';
import ContentRoutes from '../ContentRoutes';
import Loading from '../Loading';

export default function Main() {
    const rootStore = useStore();
    const { hideHeaderFooter } = useHideHeaderFooter();

    const isLoading = rootStore.courseStore.isLoading ||
        rootStore.progressStore.isLoading ||
        rootStore.questionStore.isLoading ||
        rootStore.testStore.isLoading ||
        rootStore.topicStore.isLoading ||
        rootStore.userStore.isLoading ||
        rootStore.visualizationStore.isLoading

    const paddingTop = hideHeaderFooter ? 'pt-0' : 'pt-[92px]';
    const minHeight = hideHeaderFooter ? 'min-h-[100vh]' : 'min-h-[calc(100vh-144px)]';

    return (
        <main className={`${paddingTop} flex justify-center ${minHeight}`}>
            <div className={`max-h-full ${hideHeaderFooter ? 'pt-0 w-[100%]' : 'pt-8 container'}`}>
                {isLoading ?
                    <Loading /> :
                    <ContentRoutes />
                }
            </div>
        </main>
    );
}