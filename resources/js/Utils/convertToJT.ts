export function convertToJT(number) {
    const jtValue = number / 1000000;

    return jtValue.toLocaleString('id-ID', { maximumFractionDigits: 0 }) + " JT";
}
