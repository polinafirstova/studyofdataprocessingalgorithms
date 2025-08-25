import React, { useEffect } from 'react';
import Select from 'react-select';
import { useStore } from '../contexts/StoreContext';

export default function RoleSwitcher() {
    const rootStore = useStore();

    const roles = [
        { value: 'unauthorized', label: 'Не авторизован' },
        { value: 'student', label: 'Студент' },
        { value: 'teacher', label: 'Преподаватель' },
        { value: 'admin', label: 'Администратор' },
    ];

    useEffect(() => {
        console.log('RoleSwitcher useEffect start');
        rootStore.userStore.loadUserRoleFromLocalStorage();
        console.log('RoleSwitcher useEffect end:', localStorage.getItem('userRole'));
    }, [rootStore.userStore,
    rootStore.userStore.isAuth,
    rootStore.userStore.isAdmin,
    rootStore.userStore.isStudent,
    rootStore.userStore.isTeacher]);

    const handleRoleChange = (selectedOption) => {
        switch (selectedOption.value) {
            case 'unauthorized':
                rootStore.userStore.logout()
                break;
            case 'student':
                rootStore.userStore.login('student@student.student', 'student')
                break;
            case 'teacher':
                rootStore.userStore.login('teacher@teacher.teacher', 'teacher')
                break;
            case 'admin':
                rootStore.userStore.login('admin@admin.admin', 'admin')
                break;
            default:
                rootStore.userStore.logout();
                break;
        }
    }

    return (
        <div className="ml-4">
            <Select
                value={roles.find(role => role.value === (rootStore.userStore.isAdmin ? 'admin' :
                    rootStore.userStore.isTeacher ? 'teacher' :
                        rootStore.userStore.isStudent ? 'student' : 'unauthorized'))}
                onChange={handleRoleChange}
                options={roles}
                className="w-full"
                styles={{
                    control: (baseStyles, state) => ({
                        ...baseStyles,
                        borderColor: state.isFocused ? 'indigo-500' : 'gray-300',
                        boxShadow: state.isFocused ? '0 0 0 2px rgba(79, 70, 229, 0.5)' : 'none',
                        borderRadius: '0.375rem',
                        height: '3rem',
                    }),
                    menu: (baseStyles) => ({
                        ...baseStyles,
                        backgroundColor: 'white',
                        borderRadius: '0.375rem',
                        boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
                    }),
                    option: (baseStyles, { isSelected }) => ({
                        ...baseStyles,
                        backgroundColor: isSelected ? 'indigo-100' : 'white',
                        color: isSelected ? 'indigo-900' : 'black',
                        cursor: 'pointer',
                        ':hover': {
                            backgroundColor: 'indigo-50',
                        },
                    }),
                }}
            />
        </div>
    );
}