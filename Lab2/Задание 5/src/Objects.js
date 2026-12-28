export function personUpdate(data) {
    if (data.gender === 'female') {
        delete data.age;
    } else if (data.gender === 'male' && !('income' in data)) {
        data.income = 100000;
    }

    return data;
}

export function objectFieldsList(obj1, obj2, obj3) {
    const fields = [
        ...Object.keys(obj1),
        ...Object.keys(obj2),
        ...Object.keys(obj3),
    ];

    return [...new Set(fields)].sort();
}

export function objectClone(obj, count) {
    const deepClone = (value) => {
        if (Array.isArray(value)) return value.map(deepClone);

        if (value !== null && typeof value === 'object') {
            return Object.keys(value).reduce((copy, key) => {
                copy[key] = deepClone(value[key]);
                return copy;
            }, {});
        }

        return value;
    };

    const result = [];

    for (let i = 0; i < count; i++) {
        const clone = deepClone(obj);
        clone.id = i;
        result.push(clone);
    }

    return result;
}
