import fs from 'fs';
import path from 'path';
import { webcrypto } from 'crypto';
import { TextEncoder } from 'util';
import { fireEvent, screen } from '@testing-library/react';

const PAGE_DIR = path.join(__dirname, '../public/projects/Password-Check');

// SHA-1 of the test input "password" is 5BAA6 followed by this suffix.
const MATCHING_LINE = '1E4C9B93F3F0682250B6CF8331B7EE68FD8:42';
const OTHER_LINE = '0018A45C4D1DEF81644B54AB7F969B88D65:1';

const respond = (body, status = 200) => () =>
    Promise.resolve({ ok: status >= 200 && status < 300, status, text: () => Promise.resolve(body) });

const checkWith = (fetchImplementation) => {
    global.fetch = fetchImplementation;
    fireEvent.change(screen.getByPlaceholderText('輸入密碼'), { target: { value: 'password' } });
    fireEvent.click(screen.getByText('檢查密碼安全性'));
};

beforeAll(() => {
    Object.defineProperty(global, 'crypto', { value: webcrypto, configurable: true });
    global.TextEncoder = TextEncoder;
});

beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    const html = fs.readFileSync(path.join(PAGE_DIR, 'index.html'), 'utf8');
    document.body.innerHTML = html.match(/<body>([\s\S]*)<\/body>/)[1];
    jest.isolateModules(() => {
        require('../public/projects/Password-Check/password-check.js');
    });
    document.dispatchEvent(new Event('DOMContentLoaded'));
});

test('reports a password that is in the list', async () => {
    checkWith(respond(`${OTHER_LINE}\r\n${MATCHING_LINE}`));

    expect((await screen.findByText(/已被外洩/)).className).toContain('danger');
});

test('reports a password that is not in the list', async () => {
    checkWith(respond(OTHER_LINE));

    expect((await screen.findByText(/未收錄此密碼/)).className).toContain('success');
});

test.each([
    ['the request is blocked', () => Promise.reject(new TypeError('Failed to fetch'))],
    ['the server answers with an error', respond('Service Unavailable', 503)],
    ['the answer is not a hash list', respond('<html>Sign in to Wi-Fi</html>')],
    ['the answer is empty', respond('')],
])('does not call the password safe when %s', async (_reason, fetchImplementation) => {
    checkWith(fetchImplementation);

    expect((await screen.findByText(/查詢失敗/)).className).toContain('warning');
    expect(screen.queryByText(/未收錄此密碼/)).toBeNull();
});
