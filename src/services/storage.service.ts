
const isBrowser = typeof window !== "undefined";

export const storageService = {
    get<T>(key: string, fallback: T): T {
        if (!isBrowser) return fallback;

        try {
            const value = localStorage.getItem(key);

            if (!value) return fallback;

            return JSON.parse(value) as T;
        } catch (error) {
            console.error(`Storage read failed for ${key}:`, error);
            return fallback;
        }
    },

    set<T>(key: string, value: T): boolean {
        if (!isBrowser) return false;

        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error(`Storage write failed for ${key}:`, error);
            return false;
        }
    },

    remove(key: string): void {
        if (!isBrowser) return;

        localStorage.removeItem(key);
    },

    clear(): void {
        if (!isBrowser) return;

        localStorage.clear();
    },

    exists(key: string): boolean {
        if (!isBrowser) return false;

        return localStorage.getItem(key) !== null;
    },
};
