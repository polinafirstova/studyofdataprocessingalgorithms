import { useEffect, useState } from 'react';

export default function Up() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const toggleVisible = () => {
            const scrolled = document.documentElement.scrollTop;
            if (scrolled > 50) {
                setVisible(true);
            } else {
                setVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisible);

        return () => {
            window.removeEventListener('scroll', toggleVisible);
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <button
            className='fixed bottom-8 right-8 w-12 h-12 text-3xl text-center rounded-full border-2 border-primary bg-white text-primary hover:bg-primary-500 hover:text-secondary transition-colors duration-200 z-10 flex items-center justify-center'
            onClick={scrollToTop}
            style={{ opacity: visible ? '1' : '0', visibility: visible ? 'visible' : 'hidden' }}
        >
            ↑
        </button>
    );
}