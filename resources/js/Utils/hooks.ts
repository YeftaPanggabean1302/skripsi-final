import { useEffect, useRef, useState } from "react";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
export const useDidUpdateEffect = (fn: () => void, inputs: any) => {
    const didMountRef = useRef(false);

    useEffect(() => {
        if (didMountRef.current) return fn();
        else didMountRef.current = true;
    }, inputs);
};

interface IStateFetch<T> {
    data?: T | undefined;
    error?: any;
    isLoading: boolean;
    isSuccess: boolean;
    isError: boolean;
}

export const useFetch = <T>(dep: any[], fn: () => any) => {
    const [state, setState] = useState<IStateFetch<T>>({
        data: undefined,
        error: undefined,
        isLoading: true,
        isSuccess: false,
        isError: false,
    });

    const fetcher = async () => {
        setState((old) => ({
            ...old,
            isLoading: true,
            isSuccess: false,
            isError: false,
        }));
        try {
            const data = await fn();
            setState((old) => ({
                ...old,
                data,
                error: undefined,
                isLoading: false,
                isSuccess: true,
                isError: false,
            }));
        } catch (error) {
            setState((old) => ({
                ...old,
                error,
                data: undefined,
                isLoading: false,
                isSuccess: false,
                isError: true,
            }));
        }
    };

    useEffect(() => {
        fetcher();
    }, [...dep]);

    return { ...state, refetch: fetcher };
};
