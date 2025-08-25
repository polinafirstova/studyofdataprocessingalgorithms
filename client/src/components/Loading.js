import React from 'react';
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { BsPatchQuestion } from "react-icons/bs";
import { HiOutlineUser } from "react-icons/hi2";
import { PiGraduationCap } from "react-icons/pi";
import { RiQuestionMark } from "react-icons/ri";
import { RxReader } from "react-icons/rx";
// GiProcessor
import { useStore } from '../contexts/StoreContext';

function LoadingComponent() {
    const { courseStore, progressStore, questionStore, testStore, topicStore, userStore } = useStore();

    let icon = AiOutlineLoading3Quarters;
    let text = "Загрузка…";

    const isLoading = courseStore.isLoading ||
        progressStore.isLoading ||
        questionStore.isLoading ||
        testStore.isLoading ||
        topicStore.isLoading ||
        userStore.isLoading;

    if (isLoading) {
        if (userStore.isLoading) {
            icon = HiOutlineUser;
            text = "Загрузка пользователей…";
        } else if (questionStore.isLoading) {
            icon = RiQuestionMark;
            text = "Загрузка вопросов…";
        } else if (testStore.isLoading) {
            icon = BsPatchQuestion;
            text = "Загрузка тестов…";
        } else if (courseStore.isLoading) {
            icon = RxReader;
            text = "Загрузка курсов…";
        } else if (topicStore.isLoading) {
            icon = RxReader;
            text = "Загрузка тем…";
        } else if (progressStore.isLoading) {
            icon = PiGraduationCap;
            text = "Загрузка прогресса…";
        }
    }

    return (
        <div className="flex flex-col gap-4 justify-center items-center h-full">
            <div className="animate-spin">
                {React.createElement(icon, { size: 32 })}
            </div>
            <h1>{text}</h1>
        </div>
    );
}

const Loading = React.memo(LoadingComponent);

export default Loading;