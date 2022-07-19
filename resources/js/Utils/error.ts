import { usePage } from "@inertiajs/inertia-react";
import { notification } from "antd";
import { useEffect } from "react";
import { UseFormSetError } from "react-hook-form";
import { ErrorType } from "../Modules/Common";

// Hook for handling error from server
export const useServerError = (callback: (error: ErrorType) =>  void) => {
    const error = usePage().props.error as unknown as ErrorType;

    useEffect(() => {
        callback(error);
    }, [error]);
}

export const setServerError = (
    error: ErrorType,
    setError: UseFormSetError<any>
): void => {
    if (error?.statusCode === 422 && Object.keys(error?.errors)?.length > 0) {
        // set server error validation
        Object.keys(error?.errors).map((key) => {
            setError(key, {
                type: "server",
                message: error?.errors[key],
            });
        });
    } else if (error?.message) {
        notification.open({
            message: "Error",
            description: error.message,
        });
    }
};