import '@testing-library/jest-dom';
import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

const clickSidebar = (icon) => fireEvent.click(screen.getByRole('button', { name: new RegExp(icon) }));

const openProjectInfo = () => {
    render(<App />);
    clickSidebar('ℹ️');
    expect(screen.getByTitle('Project Introduction')).not.toBeNull();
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
    expect(screen.getByText('專案管理系統')).not.toBeNull();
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

    expect(screen.getByTitle('Project Introduction')).not.toBeNull();
    expect(screen.queryByTitle('Project Content')).toBeNull();
});

describe('phone menu', () => {
    const menu = () => screen.getByRole('navigation', { name: '專案選單' });

    const openMenu = () => {
        render(<App />);
        fireEvent.click(screen.getByRole('button', { name: '開啟選單' }));
        expect(menu()).toHaveClass('menu-open');
        expect(screen.getByRole('button', { name: '關閉選單' })).toHaveAttribute('aria-expanded', 'true');
    };

    const expectMenuClosed = () => {
        const menuButton = screen.getByRole('button', { name: '開啟選單' });
        expect(menu()).not.toHaveClass('menu-open');
        expect(menuButton).toHaveAttribute('aria-expanded', 'false');
        expect(menuButton).toHaveFocus();
    };

    test.each([
        ['a project', '💧', 'Ripple Effect'],
        ['the project introduction', 'ℹ️', '專案介紹'],
        ['the home button', '🏠', '首頁'],
    ])('choosing %s closes the menu and updates the title', (_, icon, title) => {
        openMenu();

        clickSidebar(icon);

        expectMenuClosed();
        expect(within(screen.getByRole('banner')).getByText(title)).toBeInTheDocument();
    });

    test('Escape closes the menu', () => {
        openMenu();

        fireEvent.keyDown(document, { key: 'Escape' });

        expectMenuClosed();
    });

    test('tapping outside closes the menu', () => {
        openMenu();

        fireEvent.click(screen.getByTestId('menu-backdrop'));

        expectMenuClosed();
    });
});
