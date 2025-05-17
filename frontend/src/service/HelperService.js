import axios from 'axios';

const charsList = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

export const createPassword = (length = 12) => {
    let password = '';
    for(let i = 0; i < length; i++){
       const charIndex = Math.round(Math.random() * charsList.length);
       password += charsList.charAt(charIndex);
    }
    return password;
};

export const api = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL,
    withCredentials: true
});

export const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
}