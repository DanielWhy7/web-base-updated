export function rangeSum(start, end) {
    let sum = 0;

    for (let i = start; i <= end; i++) {
        if (i % 2 === 0) sum += i;
    }

    return sum;
}

export function iterationCount(a) {
    let value = a;
    let count = 0;

    while (value > 0.1) {
        value /= 2;
        count++;
    }

    return count;
}

export function symbolsReplace(message) {
    let result = '';
    let index = 0;

    if (message.length === 0) return result;

    do {
        result += (index + 1) % 3 === 0 ? '_' : message[index];
        index++;
    } while (index < message.length);

    return result;
}
