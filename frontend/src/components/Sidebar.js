import React, { useState, useLayoutEffect } from 'react';
import { useProject } from '../context/ProjectContext';
import '../styles/sidebar.css';

const Sidebar = ({ isMenuOpen, onSelect }) => {
    const { projects, setSelectedProject } = useProject();
    const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
    const [isTransitioning, setIsTransitioning] = useState(false);

    // 處理過渡效果。要在畫面更新前完成，否則收合的第一格畫面會沒有文字
    useLayoutEffect(() => {
        if (isSidebarExpanded) {
            setIsTransitioning(true);
            const timer = setTimeout(() => setIsTransitioning(false), 350);
            return () => clearTimeout(timer);
        } else {
            setIsTransitioning(true);
            const timer = setTimeout(() => setIsTransitioning(false), 300);
            return () => clearTimeout(timer);
        }
    }, [isSidebarExpanded, isMenuOpen]);    // 處理專案介紹顯示
    const { setShowProjectInfo } = useProject();
    const handleProjectInfoClick = () => {
        setSelectedProject(null);
        setShowProjectInfo(true);
        onSelect?.();
    };
    const handleProjectClick = (projectPath) => {
        setSelectedProject(projectPath);
        onSelect?.();
    };
    const showText = isMenuOpen || isSidebarExpanded || isTransitioning;

    return (
        <nav id="project-menu"
             aria-label="專案選單"
             className={`sidebar ${isSidebarExpanded ? 'expanded' : ''} ${isTransitioning ? 'transitioning' : ''} ${isMenuOpen ? 'menu-open' : ''}`} 
             onMouseEnter={() => setIsSidebarExpanded(true)}
             onMouseLeave={() => setIsSidebarExpanded(false)}>
            <div className="sidebar-content">
                <div className="project-list">
                    <button 
                        className="project-item home-button"
                        onClick={() => handleProjectClick(null)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            textDecoration: 'none',
                            cursor: 'pointer',
                            border: 'none',
                            background: 'none',
                            color: 'inherit',
                            width: '100%'
                        }}
                    >
                        <div className="project-icon">🏠</div>
                        {showText && (
                            <div className="project-text">
                                <h3>回首頁</h3>
                                <p>返回歡迎頁面</p>
                            </div>
                        )}
                    </button>

                    <button 
                        className="project-item info-button"
                        onClick={handleProjectInfoClick}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            textDecoration: 'none',
                            cursor: 'pointer',
                            border: 'none',
                            background: 'none',
                            color: 'inherit',
                            width: '100%'
                        }}
                    >
                        <div className="project-icon">ℹ️</div>
                        {showText && (
                            <div className="project-text">
                                <h3>專案介紹</h3>
                                <p>查看完整專案說明文件</p>
                            </div>
                        )}
                    </button>

                    <hr style={{ margin: '10px 5px', borderColor: '#ddd', opacity: 0.5 }} />
                    {projects.map((project) => (
                        <button 
                            key={project.id}
                            className="project-item"
                            onClick={() => handleProjectClick(project.path)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                textDecoration: 'none',
                                cursor: 'pointer',
                                border: 'none',
                                background: 'none',
                                color: 'inherit',
                                width: '100%'
                            }}
                        >
                            <div className="project-icon">{project.icon}</div>
                            {showText && (
                                <div className="project-text">
                                    <h3>{project.name}</h3>
                                    <p>{project.description}</p>
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default Sidebar;