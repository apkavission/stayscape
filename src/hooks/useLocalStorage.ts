
"use client";

import { useCallback, useEffect, useState } from "react";

export function useLocalStorage<T>(
    key: string,
    initialValue: T
) {
    const [value, setValue] = useState<T>(initialValue);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        try {
            const saved = localStorage.getItem(key);

            if (saved !== null) {
                setValue(JSON.parse(saved) as T);
            }
        } catch (error) {
            console.error("LocalStorage loading failed:", error);
        } finally {
            setIsLoaded(true);
        }
    }, [key]);

    const updateValue = useCallback(
        (newValue: T | ((previous: T) => T)) => {
            setValue((previous) => {
                const updated =
                    typeof newValue === "function"
                        ? (newValue as (previous: T) => T)(previous)
                        : newValue;

                try {
                    localStorage.setItem(key, JSON.stringify(updated));
                } catch (error) {
                    console.error("LocalStorage saving failed:", error);
                }

                return updated;
            });
        },
        [key]
    );

    const removeValue = useCallback(() => {
        localStorage.removeItem(key);
        setValue(initialValue);
    }, [key, initialValue]);

    return {
        value,
        setValue: updateValue,
        removeValue,
        isLoaded,
    };
}
