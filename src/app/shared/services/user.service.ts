import { Service, inject, signal } from '@angular/core';
import { collection, doc, onSnapshot, setDoc } from 'firebase/firestore';
import { User } from '../../interfaces/user';
import { FirebaseService } from './firebase.service';

/** Loads and saves the profiles of all users. */
@Service()
export class UserService {
    /** Provides the database. */
    private firebaseService = inject(FirebaseService);

    /** Profiles of all users, updated in real time. */
    users = signal<User[]>([]);

    /** Stops the real time updates, null while there are none. */
    private stopUpdates: (() => void) | null = null;

    /** Starts the real time updates of all profiles. */
    connect() {
        this.disconnect();
        this.stopUpdates = onSnapshot(
            collection(this.firebaseService.firestore, 'users'),
            (snapshot) => this.users.set(snapshot.docs.map((entry) => entry.data() as User)),
            () => this.users.set([]),
        );
    }

    /** Stops the real time updates and removes the loaded profiles. */
    disconnect() {
        this.stopUpdates?.();
        this.stopUpdates = null;
        this.users.set([]);
    }

    /**
     * Saves the profile of a user.
     * @param user - Profile to save, its id is the name of the document.
     */
    async saveUser(user: User) {
        await setDoc(doc(this.firebaseService.firestore, 'users', user.id), user);
    }
}
