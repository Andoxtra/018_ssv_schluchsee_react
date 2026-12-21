import {resolve} from "node:path";
import type {AppConfig} from "./types.ts";
import {readCredentials} from "./lib/credentials.ts";

export const loadCredentials = readCredentials;

export const loadConfig = (env: NodeJS.ProcessEnv): AppConfig => {
    // Docker Compose passes `NAME: ${NAME:-}` as an empty string when .env leaves a
    // setting out, so an empty value must mean "use the default", not "use nothing".
    const setting = (name: string): string | undefined => env[name] === "" ? undefined : env[name];
    const dataDir = resolve(setting("DATA_DIR") ?? "var");
    const origin = setting("SITE_ORIGIN") ?? "http://localhost:5173";
    const smtpHost = setting("SMTP_HOST");
    const smtpUser = setting("SMTP_USER");
    const mail = smtpHost && smtpUser ? {
        from: setting("MAIL_FROM") ?? "info@ssv-schluchsee.de",
        to: setting("MAIL_TO") ?? "info@ssv-schluchsee.de",
        smtp: {
            host: smtpHost,
            port: Number(setting("SMTP_PORT") ?? 465),
            secure: (setting("SMTP_SECURE") ?? "true") !== "false",
            user: smtpUser,
            pass: setting("SMTP_PASS") ?? "",
        },
    } : undefined;
    return {
        dataDir,
        origin,
        port: Number(setting("PORT") ?? 3001),
        host: setting("HOST") ?? "127.0.0.1",
        credentials: loadCredentials(dataDir),
        trustProxy: env.TRUST_PROXY === "1",
        secureCookies: origin.startsWith("https://"),
        localDevelopment: env.NODE_ENV !== "production",
        distDir: resolve("dist"),
        seedDir: resolve("src/data/news"),
        mail,
    };
};
