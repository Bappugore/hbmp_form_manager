import { google } from 'googleapis';

/**
 * Build a GoogleAuth client for the service account.
 *
 * On hosted platforms (e.g. Zeabur) there is no key file on disk, so the
 * service account JSON is provided via the GOOGLE_SERVICE_ACCOUNT_JSON env var
 * (either raw JSON or base64-encoded JSON). Locally we fall back to the
 * GOOGLE_APPLICATION_CREDENTIALS file path.
 *
 * @param {string[]} scopes
 * @returns {import('google-auth-library').GoogleAuth}
 */
export function createServiceAccountAuth(scopes) {
    const rawJson = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;

    if (rawJson) {
        const credentials = parseCredentials(rawJson);
        return new google.auth.GoogleAuth({ credentials, scopes });
    }

    return new google.auth.GoogleAuth({
        keyFile: process.env.GOOGLE_APPLICATION_CREDENTIALS,
        scopes,
    });
}

function parseCredentials(rawJson) {
    const trimmed = rawJson.trim();
    const jsonString = trimmed.startsWith('{')
        ? trimmed
        : Buffer.from(trimmed, 'base64').toString('utf8');

    return JSON.parse(jsonString);
}
