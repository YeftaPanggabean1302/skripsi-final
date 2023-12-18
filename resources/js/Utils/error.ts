import { usePage } from "@inertiajs/inertia-react";
import { FormInstance, notification } from "antd";
import { useEffect } from "react";
import { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { ErrorType } from "../Modules/Common";
import {  AxiosResponse } from "axios";

export const useServerFormError = (form: FormInstance<any>) => {
  // Handle Server Validation Errors
  useServerError((error) => {
    setServerError(error, (key, obj) =>
      form.setFields([
        {
          name: key,
          errors: [obj.message],
        },
      ]),
    );
  });
};
// Hook for handling error from server
export const useServerError = (callback: (error: ErrorType) => void) => {
  const error = usePage().props.error as unknown as ErrorType;

  useEffect(() => {
    callback(error);
  }, [error]);
};

export const setServerError = <TFieldValues extends FieldValues>(
  error: ErrorType,
  setError: UseFormSetError<TFieldValues>,
): void => {
  if (error?.statusCode === 422 && Object.keys(error?.errors)?.length > 0) {
    // set server error validation
    Object.keys(error?.errors).map((key: Path<TFieldValues>) => {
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

export const setAxiosServerError = <TFieldValues extends FieldValues>(
  error: AxiosResponse,
  setError: UseFormSetError<TFieldValues>,
): void => {
  if (error?.status === 422 && Object.keys(error?.data.errors)?.length > 0) {
    // set server error validation
    Object.keys(error?.data.errors).map((key: Path<TFieldValues>) => {
      setError(key, {
        type: "server",
        message: error?.data.errors[key],
      });
    });
  } else if (error?.data.message) {
    notification.open({
      message: "Error",
      description: error.data.message,
    });
  }
};