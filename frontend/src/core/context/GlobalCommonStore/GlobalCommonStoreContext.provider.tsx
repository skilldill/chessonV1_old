import { FC, PropsWithChildren, useState } from 'react';
import { GlobalCommonStoreContext } from './GlobalCommonStoreContext';

// Используется в качестве хранения небольших значений
export const GlobalCommonStoreContextProvider: FC<PropsWithChildren> = ({
    children,
}) => {
    const [store, setStore] = useState<Record<string, any>>({});

    const addStoreItem = (value: Record<string, any>) => {
        setStore((prevStore) => ({ ...prevStore, ...value }));
    };

    const removeStoreItem = (key: string) =>
        setStore((prevStore) => {
            const preparedStore = { ...prevStore };
            preparedStore[key] = undefined;

            return preparedStore;
        });

    const contextValue = { store, addStoreItem, removeStoreItem };

    return (
        <GlobalCommonStoreContext.Provider value={contextValue}>
            {children}
        </GlobalCommonStoreContext.Provider>
    );
};
