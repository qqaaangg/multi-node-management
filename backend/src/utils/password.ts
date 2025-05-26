const charsList = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

export const createPassword = (length = 16) => {
    let password = '';
    for (let i = 0; i < length; i++) {
        const charIndex = Math.round(Math.random() * charsList.length);
        password += charsList.charAt(charIndex);
    }
    return password;
};
