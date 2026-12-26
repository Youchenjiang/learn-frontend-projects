import React, { forwardRef } from 'react';
import { useProject } from '../context/ProjectContext';

// 只在手機版顯示 (見 styles/layout.css)：選單按鈕、目前頁面名稱和原始碼連結
const MobileHeader = forwardRef(({ isMenuOpen, onToggleMenu }, menuButtonRef) => {
    const { currentProject, showProjectInfo } = useProject();
    const title = showProjectInfo ? '專案介紹' : currentProject?.name || '首頁';

    return (
        <header className="mobile-header">
            <button
                ref={menuButtonRef}
                type="button"
                className="menu-button"
                aria-label={isMenuOpen ? '關閉選單' : '開啟選單'}
                aria-expanded={isMenuOpen}
                aria-controls="project-menu"
                onClick={onToggleMenu}
            >
                <span aria-hidden="true">{isMenuOpen ? '✕' : '☰'}</span>
            </button>
            <span className="mobile-title">{title}</span>
            {currentProject?.reference && (
                <a className="mobile-reference" href={currentProject.reference} target="_blank" rel="noreferrer">
                    查看原始碼
                </a>
            )}
        </header>
    );
});

export default MobileHeader;
