/** A person with an account in the app. */
export interface User {
    /** Unique id that Firebase gives the account. */
    id: string;
    /** First and last name. */
    name: string;
    /** Email address in lower case. */
    email: string;
    /** Path of the chosen avatar image. */
    avatar: string;
}
