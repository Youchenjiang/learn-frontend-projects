import React, { createContext, useCallback, useState, useContext } from 'react';
import { projects } from '../data/projects.js';

// 創建Context
const ProjectContext = createContext();

// 創建Provider組件
export const ProjectProvider = ({ children }) => {
    const [selectedProject, setSelectedProjectState] = useState(null);
    const [showProjectInfo, setShowProjectInfo] = useState(false);

    // 選擇專案或回首頁時一併離開專案介紹，否則介紹頁會一直蓋住選擇的內容
    const setSelectedProject = useCallback((projectPath) => {
        setSelectedProjectState(projectPath);
        setShowProjectInfo(false);
    }, []);
    
    // 獲取當前選中項目的詳細信息
    const currentProject = selectedProject 
        ? projects.find(p => p.path === selectedProject) 
        : null;
    
    // 提供給子組件的值
    const value = {
        projects,
        selectedProject,
        setSelectedProject,
        currentProject,
        showProjectInfo,
        setShowProjectInfo
    };
    
    return (
        <ProjectContext.Provider value={value}>
            {children}
        </ProjectContext.Provider>
    );
};

// 創建自定義Hook以便於使用Context
export const useProject = () => {
    const context = useContext(ProjectContext);
    if (!context) {
        throw new Error('useProject must be used within a ProjectProvider');
    }
    return context;
};