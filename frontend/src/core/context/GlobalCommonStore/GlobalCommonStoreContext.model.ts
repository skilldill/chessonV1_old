export interface GlobalCommonStoreContextModel {
    store: Record<string, any>;

    addStoreItem: (value: Record<string, any>) => void;
    removeStoreItem: (key: string) => void;
}
