import { MenuItem } from 'models';
import { FC, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import styles from './NavbarMenuItem.module.css';
import cn from 'classnames';

export interface NavbarMenuItemProps {
    menuItem: MenuItem;
    active?: boolean;
}

export const NavbarMenuItem: FC<NavbarMenuItemProps> = (props) => {
    const { menuItem } = props;

    const navigateTo = useNavigate();
    const currentLocation = useLocation();

    const [showSubmenu, setShowSubmenu] = useState(false);

    if (!!menuItem.children && menuItem.children.length > 0) {
        return (
            <div
                className={styles.menuItem}
                onMouseMove={() => setShowSubmenu(true)}
                onMouseLeave={() => setShowSubmenu(false)}
            >
                {menuItem.name}

                {showSubmenu && (
                    <div className={styles.dropdown}>
                        <div className={styles.dropdownContent}>
                            {menuItem.children.map((subItem) => (
                                <div
                                    key={subItem.path}
                                    className={cn(styles.dropdownItem, {
                                        [styles.active]:
                                            menuItem.path ===
                                            currentLocation.pathname,
                                    })}
                                    onClick={() =>
                                        navigateTo(subItem.path || '/')
                                    }
                                >
                                    {subItem.name}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div
            className={cn(styles.menuItem, {
                [styles.active]: menuItem.path === currentLocation.pathname,
            })}
            onClick={() => navigateTo(menuItem.path || '/')}
        >
            {menuItem.name}
        </div>
    );
};
