import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { HideHeaderFooterProvider } from './contexts/HideHeaderFooterContext';
import { StoreProvider } from './contexts/StoreContext';
import './index.css';
import RootStore from './stores/root-store';

const rootStore = new RootStore();

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
    <StoreProvider rootStore={rootStore} >
        <BrowserRouter>
            <HideHeaderFooterProvider>
                <App />
            </HideHeaderFooterProvider>
        </BrowserRouter>
    </StoreProvider>
);