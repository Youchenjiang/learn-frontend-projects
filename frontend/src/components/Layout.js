import React, { useCallback, useEffect, useRef, useState } from 'react';
import MobileHeader from './MobileHeader';
import Sidebar from './Sidebar';
import ContentArea from './ContentArea';

// 與 styles 裡的手機版 @media 條件相同
const MOBILE_QUERY = '(max-width: 768px), (hover: none)';

const Layout = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuButtonRef = useRef(null);

    // 選單關閉後會隱藏，把焦點還給 ☰，鍵盤使用者才不會迷路
    const closeMenu = useCallback(() => {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
    }, []);

    useEffect(() => {
        if (!isMenuOpen) return undefined;

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') closeMenu();
        };
        // 視窗變寬回到電腦版時收起選單，否則主內容會一直停在 inert
        const mobileQuery = window.matchMedia?.(MOBILE_QUERY);
        const handleLayoutChange = (event) => {
            if (!event.matches) setIsMenuOpen(false);
        };

        document.addEventListener('keydown', handleKeyDown);
        mobileQuery?.addEventListener('change', handleLayoutChange);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            mobileQuery?.removeEventListener('change', handleLayoutChange);
        };
    }, [isMenuOpen, closeMenu]);

    return (
        <div className="app-container">
            <MobileHeader
                ref={menuButtonRef}
                isMenuOpen={isMenuOpen}
                onToggleMenu={() => setIsMenuOpen((isOpen) => !isOpen)}
            />
            {isMenuOpen && <div className="menu-backdrop" data-testid="menu-backdrop" onClick={closeMenu} />}
            <Sidebar isMenuOpen={isMenuOpen} onSelect={isMenuOpen ? closeMenu : undefined} />
            <main className="main-content" inert={isMenuOpen}>
                <ContentArea />
            </main>
        </div>
    );
};

export default Layout;
