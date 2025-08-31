import { ROUTE_NAMES } from 'constants/urls.consts';
import { BaseLayout } from 'core/components/BaseLayout';
import { SuperuserRequired } from 'core/components/SuperuserRequired';
import {
    AdminPage,
    BoardBuilderPage,
    ChatPage,
    Game,
    GameAnalize,
    Main,
    NotFoundPage,
    PlayerPage,
    PlayerSettingsPage,
} from 'pages';
import { Authorization } from 'pages/Authorization';
import { PoliciesPage } from 'pages/Policies';
import { FC, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { MockPage } from 'shared/components/MockPage';

const PageInDeveloping: FC = () => (
    <div style={{ paddingTop: '80px' }}>
        <MockPage />
    </div>
);

const RedirectToNotFound = () => {
    const navigateTo = useNavigate();

    useEffect(() => {
        navigateTo(ROUTE_NAMES.notFound);
    }, []);

    return <></>;
};

export const Navigation: FC = () => {
    return (
        <BaseLayout>
            <Routes>
                <Route path="/" element={<Main />} />

                <Route path={ROUTE_NAMES.room} element={<Game />} />

                <Route path={ROUTE_NAMES.player} element={<PlayerPage />} />

                <Route path={ROUTE_NAMES.game} element={<GameAnalize />} />

                <Route
                    path={ROUTE_NAMES.settings}
                    element={<PlayerSettingsPage />}
                />

                <Route path={ROUTE_NAMES.chat} element={<ChatPage />} />

                <Route
                    path={ROUTE_NAMES.tourments}
                    element={<PageInDeveloping />}
                />

                <Route
                    path={ROUTE_NAMES.tourmentCreate}
                    element={<PageInDeveloping />}
                />

                <Route
                    path={ROUTE_NAMES.players}
                    element={<PageInDeveloping />}
                />

                <Route path={ROUTE_NAMES.news} element={<PageInDeveloping />} />

                <Route
                    path={ROUTE_NAMES.boardBuilder}
                    element={<BoardBuilderPage />}
                />

                <Route
                    path={ROUTE_NAMES.about}
                    element={<PageInDeveloping />}
                />

                <Route
                    path={ROUTE_NAMES.authorization}
                    element={<Authorization />}
                />

                <Route
                    path={ROUTE_NAMES.admin}
                    element={
                        <SuperuserRequired>
                            <AdminPage />
                        </SuperuserRequired>
                    }
                ></Route>

                <Route path={ROUTE_NAMES.policy} element={<PoliciesPage />} />

                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </BaseLayout>
    );
};
