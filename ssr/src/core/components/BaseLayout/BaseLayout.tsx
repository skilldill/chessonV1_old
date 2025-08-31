import { useCallback, MouseEvent, useState, useMemo } from 'react';
import { Navbar } from './components';
import styles from './BaseLayout.module.css';
import cn from 'classnames';
import { ROUTE_NAMES } from 'constants/urls.consts';
import { NestedLayoutComponent } from '@tramvai/react';
import { useRoute } from '@tramvai/module-router';
import { useWindowOffset } from 'hooks/useWindowOffset';

// Список страниц на которых меню постояно видно
const FOR_SHOW_ROUTES = [
  ROUTE_NAMES.base,
  ROUTE_NAMES.about,
  ROUTE_NAMES.feedback,
  ROUTE_NAMES.news,
  ROUTE_NAMES.players,
  ROUTE_NAMES.settings,
  ROUTE_NAMES.chat,
].map((routeName) => routeName.split('/')[1]);

export const BaseLayout: NestedLayoutComponent = (props) => {
  const { children } = props;
  const [showMenu, setShowMenu] = useState(true);

  const { path } = useRoute();
  const { windowWidth } = useWindowOffset();

  const alwaysShow = useMemo(
    // @ - страница профиля
    () => FOR_SHOW_ROUTES.includes(path.split('/')[1]) || path.includes('@'),
    [path]
  );

  const handleMouseMove = useCallback((event: MouseEvent) => {
    const { clientY, clientX } = event;
    // Показываем меню если курсор находится на нужной высотке
    // и на Х в промежутке половинка экрана -350px и +350px

    const screenHalf = windowWidth / 2;
    const delta = 350;
    setShowMenu(
      clientY <= 100 &&
        clientX > screenHalf - delta &&
        clientX < screenHalf + delta
    );
  }, []);

  return (
    <div className={styles.layout} onMouseMove={handleMouseMove}>
      {!path.includes(ROUTE_NAMES.authorization.replace(':formName', '')) && (
        <div
          className={cn(styles.layoutTop, {
            [styles.show]: alwaysShow || showMenu,
          })}
          onMouseMove={(event) => event.stopPropagation()}
        >
          <div className={styles.layoutNavbar}>
            <Navbar />
          </div>
        </div>
      )}

      <div className={styles.layoutBody}>{children}</div>
    </div>
  );
};
