import {
    FC,
    PropsWithChildren,
    useCallback,
    MouseEvent,
    useMemo,
    useState,
    useEffect,
} from 'react';
import { Navbar } from './components';
import styles from './BaseLayout.module.css';
import { useLocation } from 'react-router-dom';
import cn from 'classnames';
import { ROUTE_NAMES } from 'constants/urls.consts';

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

export const BaseLayout: FC<PropsWithChildren<{}>> = (props) => {
    const { children } = props;
    const [showMenu, setShowMenu] = useState(true);

    const { pathname } = useLocation();

    const alwaysShow = useMemo(
        // @ - страница профиля
        () =>
            FOR_SHOW_ROUTES.includes(pathname.split('/')[1]) ||
            pathname.includes('@'),
        [pathname]
    );

    const handleMouseMove = useCallback((event: MouseEvent) => {
        const { clientY, clientX } = event;
        // Показываем меню если курсор находится на нужной высотке
        // и на Х в промежутке половинка экрана -350px и +350px
        const screenHalf = window.innerWidth / 2;
        const delta = 350;
        setShowMenu(
            clientY <= 100 &&
                clientX > screenHalf - delta &&
                clientX < screenHalf + delta
        );
    }, []);

    return (
        <div className={styles.layout} onMouseMove={handleMouseMove}>
            {!pathname.includes(
                ROUTE_NAMES.authorization.replace(':formName', '')
            ) && (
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
