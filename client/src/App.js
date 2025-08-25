import Up from "./components/buttons/Up";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import Main from "./components/layout/Main";
import { useHideHeaderFooter } from './contexts/HideHeaderFooterContext';
import './index.css';

export default function App() {
    const { hideHeaderFooter } = useHideHeaderFooter()
    return (
        <div className="bg-[#f5f5f5]">
            <Up />
            {!hideHeaderFooter && <Header />}
            <Main />
            {!hideHeaderFooter && <Footer />}
        </div>
    )
};
