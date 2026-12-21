import {afterEach, beforeEach, describe, expect, test} from 'vitest';
import {mkdtempSync, readFileSync, writeFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {loadConfig, loadCredentials} from '../../server/config.ts';

describe('loadConfig', () => {
    test('applies development defaults', () => {
        const config = loadConfig({});
        expect(config.origin).toBe('http://localhost:5173');
        expect(config.port).toBe(3001);
        expect(config.host).toBe('127.0.0.1');
        expect(config.secureCookies).toBe(false);
        expect(config.trustProxy).toBe(false);
        expect(config.localDevelopment).toBe(true);
    });

    test('honours environment overrides', () => {
        const config = loadConfig({PORT: '4000', HOST: '0.0.0.0', SITE_ORIGIN: 'https://club.example.org', TRUST_PROXY: '1', NODE_ENV: 'production'});
        expect(config.port).toBe(4000);
        expect(config.host).toBe('0.0.0.0');
        expect(config.origin).toBe('https://club.example.org');
        expect(config.secureCookies).toBe(true);
        expect(config.trustProxy).toBe(true);
        expect(config.localDevelopment).toBe(false);
    });

    test('enables mail only when SMTP host and user are set, with defaults for the rest', () => {
        expect(loadConfig({SMTP_HOST: 'mail.example.org'}).mail).toBeUndefined();
        expect(loadConfig({SMTP_HOST: 'mail.example.org', SMTP_USER: 'info@example.org', SMTP_PASS: 'secret'}).mail).toEqual({
            from: 'info@ssv-schluchsee.de',
            to: 'info@ssv-schluchsee.de',
            smtp: {host: 'mail.example.org', port: 465, secure: true, user: 'info@example.org', pass: 'secret'},
        });
    });

    test('treats empty settings as unset, as Docker Compose passes them when .env leaves them out', () => {
        const empty = {SMTP_HOST: '', SMTP_USER: '', SMTP_PASS: '', SMTP_PORT: '', SMTP_SECURE: '', MAIL_FROM: '', MAIL_TO: '', PORT: '', HOST: '', SITE_ORIGIN: '', DATA_DIR: ''};
        const unset = loadConfig({});
        const config = loadConfig(empty);
        expect(config.mail).toBeUndefined();
        expect({port: config.port, host: config.host, origin: config.origin, dataDir: config.dataDir})
            .toEqual({port: unset.port, host: unset.host, origin: unset.origin, dataDir: unset.dataDir});
        const mail = loadConfig({...empty, SMTP_HOST: 'mail.example.org', SMTP_USER: 'info@example.org'}).mail;
        expect(mail).toMatchObject({from: 'info@ssv-schluchsee.de', to: 'info@ssv-schluchsee.de', smtp: {port: 465, secure: true, pass: ''}});
    });
});

describe('compose.yaml', () => {
    test('passes every mail setting from .env into the app container', () => {
        const compose = readFileSync('compose.yaml', 'utf8');
        const app = compose.slice(compose.indexOf('  app:'), compose.indexOf('  web:'));
        for (const name of ['SMTP_HOST', 'SMTP_PORT', 'SMTP_SECURE', 'SMTP_USER', 'SMTP_PASS', 'MAIL_FROM', 'MAIL_TO']) {
            expect(app, name).toContain(`${name}: ${'$'}{${name}:-}`);
        }
    });
});

describe('loadCredentials', () => {
    let dataDir: string;
    beforeEach(() => {
        dataDir = mkdtempSync(join(tmpdir(), 'ssv-config-'));
    });
    afterEach(() => rmSync(dataDir, {recursive: true, force: true}));

    test('returns undefined when no admin file exists', () => {
        expect(loadCredentials(dataDir)).toBeUndefined();
    });

    test('reads the configured credentials', () => {
        writeFileSync(join(dataDir, 'admin.json'), JSON.stringify({username: 'admin', salt: 's', hash: 'h'}));
        expect(loadCredentials(dataDir)).toEqual({username: 'admin', salt: 's', hash: 'h'});
    });
});
