/** One @, no spaces, no empty domain parts and an ending with at least two letters. */
const EMAIL_PATTERN = /^[^\s@]+@([^\s@.]+\.)+[a-zA-Z]{2,}$/;

/** Shortest password that is accepted. */
const MIN_PASSWORD_LENGTH = 8;

/**
 * Removes spaces around the email address and turns it into lower case.
 * @param email - Email address as the user typed it.
 */
export function normalizeEmail(email: string) {
    return email.trim().toLowerCase();
}

/**
 * Returns the error message for a name, empty if the name is valid.
 * @param name - Name as the user typed it.
 */
export function getNameError(name: string) {
    return name.trim() == '' ? 'Bitte gib deinen Namen ein.' : '';
}

/**
 * Returns the error message for an email address, empty if it is valid.
 * @param email - Email address as the user typed it.
 */
export function getEmailError(email: string) {
    if (email.trim() == '') {
        return 'Bitte gib deine E-Mail-Adresse ein.';
    }
    if (!EMAIL_PATTERN.test(normalizeEmail(email))) {
        return 'Diese E-Mail-Adresse ist leider ungültig.';
    }
    return '';
}

/**
 * Returns the error message for a new password, empty if it is valid.
 * @param password - Password as the user typed it.
 */
export function getPasswordError(password: string) {
    if (password == '') {
        return 'Bitte gib ein Passwort ein.';
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
        return `Das Passwort muss mindestens ${MIN_PASSWORD_LENGTH} Zeichen lang sein.`;
    }
    return '';
}
