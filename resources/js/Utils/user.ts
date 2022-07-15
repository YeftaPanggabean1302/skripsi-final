import { TDataUser } from '../Modules/User';

export const getLoggedInUser = (): TDataUser | null => {
    const userItem = localStorage.getItem('user');
    if (userItem) {
        const loggedInUser: TDataUser = JSON.parse(userItem);
        return loggedInUser;
    }

    return null;
};

export const setLoggedInUser = (user: TDataUser) => {
    return localStorage.setItem('user', JSON.stringify(user));
};
