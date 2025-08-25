import React from 'react'
import Modal from '../Modal'
import CourseForm from '../../forms/CourseForm'

export default function AddCourseModal({ active, setActive, course, onCreate }) {
    return (
        <Modal active={active} setActive={setActive}>
            <h1 className="text-xl font-semibold">Добавление курса</h1>
            <CourseForm course={course} onSave={onCreate} setActive={setActive} buttonTitle={'Добавить курс'} />
        </Modal>
    )
}
