export interface MenuItem {
    name: string;
    path?: string;
    children?: Omit<MenuItem, 'children'>[];
}
