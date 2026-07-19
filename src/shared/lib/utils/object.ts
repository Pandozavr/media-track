export const getTypedKeys = Object.keys as <T extends object>(obj: T) => (keyof T)[];

export const getTypedEntries = <T extends object>(obj: T) =>
    Object.entries(obj) as {
        [K in keyof T]: [K, T[K]];
    }[keyof T][];

export const getTypedValues = <T extends object>(obj: T) => Object.values(obj) as T[keyof T][];
