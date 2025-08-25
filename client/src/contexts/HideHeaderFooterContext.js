import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

const HideHeaderFooterContext = createContext({
    hideHeaderFooter: false,
    setHideHeaderFooter: () => { }
});

export const useHideHeaderFooter = () => useContext(HideHeaderFooterContext);

export const HideHeaderFooterProvider = ({ children }) => {
    const [hideHeaderFooter, setHideHeaderFooter] = useState(false);

    const memoizedSetHideHeaderFooter = useCallback(
        (value) => {
            setHideHeaderFooter(value);
        },
        []
    );

    const value = useMemo(
        () => ({
            hideHeaderFooter: hideHeaderFooter,
            setHideHeaderFooter: memoizedSetHideHeaderFooter,
        }),
        [hideHeaderFooter, memoizedSetHideHeaderFooter]
    );

    return (
        <HideHeaderFooterContext.Provider value={value}>
            {children}
        </HideHeaderFooterContext.Provider>
    );
};