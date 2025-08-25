import CourseStore from './course-store'
import ProgressStore from './progress-store'
import QuestionStore from './question-store'
import TestConfigCourseStore from './test-config-course-store'
import TestConfigTopicStore from './test-config-topic-store'
import TestStore from './test-store'
import TopicStore from './topic-store'
import UserStore from './user-store'
import VisualizationStore from './visualization-store'

export default class RootStore {
    userStore = new UserStore()
    courseStore = new CourseStore()
    topicStore = new TopicStore()
    testConfigTopicStore = new TestConfigTopicStore()
    testConfigCourseStore = new TestConfigCourseStore()
    testStore = new TestStore()
    questionStore = new QuestionStore()
    progressStore = new ProgressStore()
    visualizationStore = new VisualizationStore()

    constructor() {
    }
}