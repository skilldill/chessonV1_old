import { MenuItem } from 'models';
import { FC, useMemo, useState } from 'react';
import styles from './NavbarMenuItem.module.css';
import cn from 'classnames';
import { useNavigate, useRoute } from '@tramvai/module-router';

export interface NavbarMenuItemProps {
  menuItem: MenuItem;
  active?: boolean;
}

export const NavbarMenuItem: FC<NavbarMenuItemProps> = (props) => {
  const { menuItem } = props;

  const navigateTo = useNavigate();
  const route = useRoute();

  const [showSubmenu, setShowSubmenu] = useState(false);

  const isActive = useMemo(() => {
    if (!menuItem.path) return false;

    const clearRoutePath = route.path.replace(/\//g, '');
    const clearMenuItemPath = menuItem.path.replace(/\//g, '');

    return clearRoutePath === clearMenuItemPath;
  }, [route, menuItem]);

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
                    [styles.active]: isActive,
                  })}
                  onClick={() => navigateTo(subItem.path || '/')}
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
        [styles.active]: isActive,
      })}
      onClick={() => navigateTo(menuItem.path || '/')}
    >
      {menuItem.name}
    </div>
  );
};
