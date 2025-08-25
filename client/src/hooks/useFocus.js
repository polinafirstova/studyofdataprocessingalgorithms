import { useCallback, useRef } from 'react';

export default function useFocus() {
    const ref = useRef(null);

    const setFocus = useCallback(() => {
        if (ref.current) {
            requestAnimationFrame(() => {
                ref.current.focus();
            });
        }
    }, [ref]);

    return [ref, setFocus];
}
