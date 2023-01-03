export const getRangeYears = (minYear: number, maxYear: number) => {
    const lengthYear = maxYear - minYear + 1;

    const years = new Array(lengthYear).fill(null).map((_, i) => {
        const year = maxYear - i;
        return {
            label: year.toString(),
            value: year,
        };
    });
    return years;
};
