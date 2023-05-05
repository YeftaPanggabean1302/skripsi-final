export const debounce = (fn: (...args: any) => any, delay: number) => {
    let timer;
    return (...args2) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args2), delay);
    };
};
