import { GlobalCommonStoreContext } from 'core/context';
import { useContext } from 'react';

export const useGlobalCommonStore = () => useContext(GlobalCommonStoreContext);
