export const debounce = (fn: (...args: any) => any, delay: number) => {
    let timer;
    return () => {
        clearTimeout(timer);
        timer = setTimeout(fn, delay);
    };
};
