import { FirebaseError } from 'firebase/app';

/** Outcome of a request to Firebase Authentication. */
export type AuthResult = 'success' | 'email-in-use' | 'wrong-data' | 'error';

/** Error codes of Firebase and the outcome they stand for. */
const RESULTS: Record<string, AuthResult> = {
    'auth/email-already-in-use': 'email-in-use',
    'auth/invalid-credential': 'wrong-data',
    'auth/user-not-found': 'wrong-data',
    'auth/wrong-password': 'wrong-data',
};

/**
 * Translates an error of Firebase into an outcome of the app.
 * @param error - Error that was thrown by Firebase.
 */
export function toAuthResult(error: unknown): AuthResult {
    if (error instanceof FirebaseError) {
        return RESULTS[error.code] ?? 'error';
    }
    return 'error';
}
