import { useEffect, useState } from 'react';
import { FaUser } from "react-icons/fa";
import { NavLink } from 'react-router-dom';
import { useStore } from '../../contexts/StoreContext';
// import RoleSwitcher from '../RoleSwitcher';

export default function Header() {
    const rootStore = useStore();
    const [isHide, setIsHide] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    let lastScroll = 0;
    const defaultOffset = 50;

    // useEffect(() => {
    //     if (localStorage.getItem('accessToken')) {
    //         userStore.checkAuth(userStore.user.email, userStore.user.password)
    //     }
    // }, [])

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > lastScroll && !isHide && window.scrollY > defaultOffset) {
                setIsHide(true);
            } else if (window.scrollY < lastScroll && isHide) {
                setIsHide(false);
            }
            lastScroll = window.scrollY;
        };

        document.addEventListener('scroll', handleScroll);
        return () => {
            document.removeEventListener('scroll', handleScroll);
        };
    }, [isHide]);

    useEffect(() => {
        if (localStorage.getItem('userRole') === 'admin') {
            setIsAdmin(true)
        } else {
            setIsAdmin(false)
        }
    }, [localStorage])

    return (
        <header className={isHide ? 'fixed top-0 left-0 right-0 flex items-center justify-center z-20 transition-transform duration-300 translate-y-[-100px]' : 'fixed top-0 left-0 right-0 flex items-center justify-center z-10 transition-transform duration-300'}>
            <div className='flex items-center justify-center relative container pt-6 pb-6 text-lg'>
                <div className='container flex items-center justify-center w-fit'>
                    <ul className='flex list-none gap-6'>
                        <li className='relative'>
                            <NavLink
                                to='/'
                                className={({ isActive }) =>
                                    `flex items-center justify-center w-full h-full px-6 py-2 text-primary rounded-full transition-colors duration-200 hover:bg-secondary hover:text-primary ${isActive ? 'underline decoration-secondary hover:decoration-primary' : ''}`
                                }
                            >
                                Главная
                            </NavLink>
                        </li>
                        <li className='relative'>
                            <NavLink
                                to='/courses'
                                className={({ isActive }) =>
                                    `flex items-center justify-center w-full h-full px-6 py-2 text-primary rounded-full transition-colors duration-200 hover:bg-secondary hover:text-primary ${isActive ? 'underline decoration-secondary hover:decoration-primary' : ''}`
                                }
                            >
                                Курсы
                            </NavLink>
                        </li>
                        {isAdmin && (
                            <li className='relative'>
                                <NavLink
                                    to='/users'
                                    end
                                    className={({ isActive }) =>
                                        `flex items-center justify-center w-full h-full px-6 py-2 text-primary rounded-full transition-colors duration-200 hover:bg-secondary hover:text-primary ${isActive ? 'underline decoration-secondary hover:decoration-primary' : ''}`
                                    }
                                >
                                    Пользователи
                                </NavLink>
                            </li>
                        )}
                    </ul>
                </div>
                <div className='absolute right-0'>
                    <ul className='flex list-none p-0 gap-2'>
                        {/* <li className='header__icons-item icons-item'>
                            <RoleSwitcher />
                        </li> */}
                        <li className=''>
                            <NavLink
                                to='/account'
                                className={({ isActive }) =>
                                    `flex items-center justify-center p-2 rounded-full transition-colors duration-200 text-primary hover:bg-secondary hover:text-primary ${isActive ? 'border border-secondary hover:border-primary' : ''}`
                                }
                            >
                                <FaUser className='h-6 w-6' />
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </header>
    )
}