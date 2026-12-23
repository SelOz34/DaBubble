import { Service } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { environment } from '../../../environments/environment';

/** Connects to the Firebase project once and provides it to the whole app. */
@Service()
export class FirebaseService {
    /** Connection to the Firebase project. */
    private app = initializeApp(environment.firebase);

    /** Manages registration, login and logout. */
    auth = getAuth(this.app);

    /** Database with users, channels and messages. */
    firestore = getFirestore(this.app);
}
