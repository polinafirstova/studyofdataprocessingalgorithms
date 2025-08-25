import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { useHideHeaderFooter } from '../contexts/HideHeaderFooterContext';
import Home from '../pages/Home';
import Account from '../pages/accounts/Account';
import AccountEdit from '../pages/accounts/AccountEdit';
import Authorisation from '../pages/auth/Authorisation';
import Registration from '../pages/auth/Registration';
import Course from '../pages/courses/Course';
import CourseEdit from '../pages/courses/CourseEdit';
import Courses from '../pages/courses/Courses';
import Question from '../pages/questions/Question';
import QuestionEdit from '../pages/questions/QuestionEdit';
import Questions from '../pages/questions/Questions';
import CourseAssessment from '../pages/statistics/CourseAssessment';
import StudentCourseStatistics from '../pages/statistics/StudentCourseStatistics';
import TeacherTestResult from '../pages/statistics/TeacherTestResult';
import TestAttempts from '../pages/statistics/TestAttempts';
import UserTestAttempts from '../pages/statistics/UserTestAttempts';
import Test from '../pages/tests/Test';
import TestLanding from '../pages/tests/TestLanding';
import TestResult from '../pages/tests/TestResult';
import Topic from '../pages/topics/Topic';
import TopicEdit from '../pages/topics/TopicEdit';
import Topics from '../pages/topics/Topics';
import User from '../pages/users/User';
import UserEdit from '../pages/users/UserEdit';
import Users from '../pages/users/Users';
import VisualizationEditor from '../pages/visualization/VisualizationEditor';
import VisualizationViewer from '../pages/visualization/VisualizationViewer';
import AccountDispatcher from './AccountDispatcher';

export default function ContentRoutes() {
    const { setHideHeaderFooter } = useHideHeaderFooter();
    const location = useLocation();

    useEffect(() => {
        const pathSegments = location.pathname.split('/');

        const isVisualizationPage = pathSegments.length > 6 &&
            pathSegments[1] === 'courses' &&
            pathSegments[3] === 'topics' &&
            pathSegments[5] === 'visualization'

        setHideHeaderFooter(isVisualizationPage);
    }, [location, setHideHeaderFooter]);

    return (
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/courses' element={<Courses />} />
            <Route path='/courses/:courseID' element={<Course />} />
            <Route path='/courses/:courseID/edit' element={<CourseEdit />} />
            <Route path='/courses/:courseID/topics' element={<Topics />} />
            <Route path='/courses/:courseID/topics/:topicID' element={<Topic />} />
            <Route path='/courses/:courseID/topics/:topicID/tests' element={<TestLanding />} />
            <Route path='/courses/:courseID/topics/:topicID/tests/:testID' element={<Test />} />
            <Route path='/courses/:courseID/topics/:topicID/tests/:testID/result' element={<TestResult />} />
            <Route path='/courses/:courseID/topics/:topicID/edit' element={<TopicEdit />} />
            <Route path='/courses/:courseID/topics/:topicID/visualization/:visualizationID' element={<VisualizationViewer />} />
            <Route path='/courses/:courseID/topics/:topicID/visualization/edit' element={<VisualizationEditor />} />
            <Route path='/courses/:courseID/topics/:topicID/visualization/:visualizationID/edit' element={<VisualizationEditor />} />
            <Route path='/courses/:courseID/topics/:topicID/questions' element={<Questions />} />
            <Route path='/courses/:courseID/topics/:topicID/questions/:questionID' element={<Question />} />
            <Route path='/courses/:courseID/topics/:topicID/questions/:questionID/edit' element={<QuestionEdit />} />
            <Route path='/courses/:courseID/tests' element={<TestLanding />} />
            <Route path='/courses/:courseID/tests/:testID' element={<Test />} />
            <Route path='/courses/:courseID/tests/:testID/result' element={<TestResult />} />
            <Route path='/courses/:courseID/assessment' element={<CourseAssessment />} />
            <Route path='/courses/:courseID/assessment/:topicID/attempts' element={<TestAttempts />} />
            <Route path='/courses/:courseID/assessment/:topicID/attempts/:userID' element={<UserTestAttempts />} />
            <Route path='/courses/:courseID/assessment/:topicID/attempts/:userID/:testResultID' element={<TeacherTestResult />} />
            <Route path='/courses/:courseID/assessment/attempts' element={<TestAttempts />} />
            <Route path='/courses/:courseID/assessment/attempts/:userID' element={<UserTestAttempts />} />
            <Route path='/courses/:courseID/assessment/attempts/:userID/:testResultID' element={<TeacherTestResult />} />
            <Route path='/courses/:courseID/statistics' element={<StudentCourseStatistics />} />
            <Route path='/account' element={<Account />} />
            <Route path='/account/:userID' element={<AccountDispatcher />} />
            <Route path='/account/:userID/edit' element={<AccountEdit />} />
            <Route path='/login' element={<Authorisation />} />
            <Route path='/registration' element={<Registration />} />
            <Route path='/users' element={<Users />} />
            <Route path='/users/:userID' element={<User />} />
            <Route path='/users/:userID/edit' element={<UserEdit />} />
        </Routes>
    );
};
