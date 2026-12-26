import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

const clickSidebar = (icon) => fireEvent.click(screen.getByRole('button', { name: new RegExp(icon) }));

const openProjectInfo = () => {
    render(<App />);
    clickSidebar('ℹ️');
    expect(screen.queryByTitle('Project Introduction')).not.toBeNull();
};

test('choosing a project leaves the project introduction', () => {
    openProjectInfo();

    clickSidebar('💧');

    expect(screen.queryByTitle('Project Introduction')).toBeNull();
    expect(screen.getByTitle('Project Content').getAttribute('src')).toContain('Effect-Ripple');
});

test('the home button leaves the project introduction', () => {
    openProjectInfo();

    clickSidebar('🏠');

    expect(screen.queryByTitle('Project Introduction')).toBeNull();
    expect(screen.queryByText('專案管理系統')).not.toBeNull();
});

test('the close button leaves the project introduction', () => {
    openProjectInfo();

    fireEvent.click(screen.getByRole('button', { name: '×' }));

    expect(screen.queryByTitle('Project Introduction')).toBeNull();
});

test('the project introduction can be opened from a project', () => {
    render(<App />);
    clickSidebar('💧');

    clickSidebar('ℹ️');

    expect(screen.queryByTitle('Project Introduction')).not.toBeNull();
    expect(screen.queryByTitle('Project Content')).toBeNull();
});
