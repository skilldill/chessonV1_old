import './App.css';
import { BrowserRouter } from 'react-router-dom';
import { Navigation } from 'navigation';
import {
    GlobalCommonStoreContextProvider,
    NotificationsContextProvider,
} from 'core/context';
import { ProfileProvider } from 'core/context/Profile';

function App() {
    return (
        <BrowserRouter>
            <GlobalCommonStoreContextProvider>
                <NotificationsContextProvider>
                    <ProfileProvider>
                        <Navigation />
                    </ProfileProvider>
                </NotificationsContextProvider>
            </GlobalCommonStoreContextProvider>
        </BrowserRouter>
    );
}

export default App;
