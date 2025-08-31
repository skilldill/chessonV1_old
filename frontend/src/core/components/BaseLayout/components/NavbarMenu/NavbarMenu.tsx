import { MenuItem } from 'models';
import { FC } from 'react';
import { NavbarMenuItem } from './components';
import styles from './NavbarMenu.module.css';

export interface NavbarMenuProps {
    menuItems: MenuItem[];
}

export const NavbarMenu: FC<NavbarMenuProps> = (props) => {
    const { menuItems } = props;

    return (
        <div className={styles.navbarMenu}>
            {menuItems.map((item, i) => (
                <NavbarMenuItem key={i} menuItem={item} />
            ))}
        </div>
    );
};
