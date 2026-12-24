export function priceToNumber(text: string): number {
    return Number(text.replace('$', ''));
}


// console.log(priceToNumber('$29.99'));

