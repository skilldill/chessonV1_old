import { createContext } from 'react';
import { GlobalCommonStoreContextModel } from './GlobalCommonStoreContext.model';

export const GlobalCommonStoreContext =
    createContext<GlobalCommonStoreContextModel>({
        store: {},
        addStoreItem: () => {},
        removeStoreItem: () => {},
    });
