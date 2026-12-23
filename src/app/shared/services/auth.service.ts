import { Service, computed, inject, signal } from '@angular/core';
import {
    User as FirebaseUser,
    createUserWithEmailAndPassword,
    deleteUser,
    onAuthStateChanged,
    sendPasswordResetEmail,
    signInWithEmailAndPassword,
    signOut,
} from 'firebase/auth';
import { AuthResult, toAuthResult } from '../utils/auth-result';
import { normalizeEmail } from '../utils/validation';
import { FirebaseService } from './firebase.service';
import { UserService } from './user.service';

/** Handles registration, login and logout and knows who is logged in. */
@Service()
export class AuthService {
    /** Provides the login of Firebase. */
    private auth = inject(FirebaseService).auth;

    /** Loads and saves the profiles. */
    private userService = inject(UserService);

    /** Id of the logged in user, null if nobody is logged in. */
    userId = signal<string | null>(null);

    /** Profile of the logged in user, undefined until it is loaded. */
    user = computed(() => this.userService.users().find((user) => user.id == this.userId()));

    /** Updates the user at the start and after every login and logout. */
    constructor() {
        onAuthStateChanged(this.auth, (firebaseUser) => this.updateUser(firebaseUser));
    }

    /**
     * Creates an account together with its profile.
     * @param name - First and last name.
     * @param email - Email address of the new account.
     * @param password - Password of the new account.
     * @param avatar - Path of the chosen avatar image.
     */
    async signUp(name: string, email: string, password: string, avatar: string) {
        return this.run(async () => {
            const address = normalizeEmail(email);
            const { user } = await createUserWithEmailAndPassword(this.auth, address, password);
            await this.createProfile(user, name.trim(), address, avatar);
        });
    }

    /**
     * Logs in with email and password.
     * @param email - Email address of the account.
     * @param password - Password of the account.
     */
    async logIn(email: string, password: string) {
        return this.run(() =>
            signInWithEmailAndPassword(this.auth, normalizeEmail(email), password),
        );
    }

    /**
     * Sends an email with a link to set a new password.
     * @param email - Email address of the account.
     */
    async sendPasswordReset(email: string) {
        return this.run(() => sendPasswordResetEmail(this.auth, normalizeEmail(email)));
    }

    /** Logs the current user out. */
    async logOut() {
        return this.run(() => signOut(this.auth));
    }

    /** Tells whether somebody is logged in, also right after a reload. */
    async isLoggedIn() {
        await this.auth.authStateReady();
        return this.auth.currentUser != null;
    }

    /**
     * Saves the profile of a new account and removes the account again if that fails.
     * @param account - Account that Firebase has just created.
     * @param name - First and last name.
     * @param email - Email address in lower case.
     * @param avatar - Path of the chosen avatar image.
     */
    private async createProfile(
        account: FirebaseUser,
        name: string,
        email: string,
        avatar: string,
    ) {
        try {
            await this.userService.saveUser({ id: account.uid, name, email, avatar });
        } catch (error) {
            await deleteUser(account);
            throw error;
        }
    }

    /**
     * Runs a request and returns its outcome instead of throwing an error.
     * @param request - Request to Firebase.
     */
    private async run(request: () => Promise<unknown>): Promise<AuthResult> {
        try {
            await request();
            return 'success';
        } catch (error) {
            return toAuthResult(error);
        }
    }

    /**
     * Stores the id of the user and loads or removes the profiles.
     * @param firebaseUser - User of Firebase, null after a logout.
     */
    private updateUser(firebaseUser: FirebaseUser | null) {
        this.userId.set(firebaseUser?.uid ?? null);
        if (firebaseUser) {
            this.userService.connect();
        } else {
            this.userService.disconnect();
        }
    }
}
