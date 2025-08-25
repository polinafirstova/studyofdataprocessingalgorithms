import React, { createContext, useContext, useMemo } from 'react';

const StoreContext = createContext(null);

export const useStore = () => {
    return useContext(StoreContext);
};

export const StoreProvider = ({ children, rootStore }) => {
    const memoizedValue = useMemo(() => rootStore, [rootStore]);

    return (
        <StoreContext.Provider value={memoizedValue}>
            {children}
        </StoreContext.Provider>
    );
};

export default StoreContext;