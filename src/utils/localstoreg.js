export const getRec = (key) => {
    return JSON.parse(localStorage.getItem(key)) || []
};

export const setRec = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
};