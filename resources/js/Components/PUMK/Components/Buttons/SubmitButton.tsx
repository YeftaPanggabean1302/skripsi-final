import { EndpointRoute } from "@/Enums/Route";
import { Inertia } from "@inertiajs/inertia";
import Axios from "axios";
import React, { useState } from "react";
import Swal from "sweetalert2";

interface SubmitButtonProps {
    addClass?: string;
    data: Record<string, any>;
    url: string;
    onSuccess?: (response: any) => void;
    requiredFields?: string[]; // New prop for required fields
    redirectUrl?: string;
}

export const SubmitButton = ({
    addClass = "",
    data,
    url,
    onSuccess,
    requiredFields = [], // Default to an empty array if not provided
    redirectUrl = "/",
}: SubmitButtonProps) => {
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validateData = () => {
        for (const field of requiredFields) {
            if (!data[field]) {
                return `Field "${field}" is required.`;
            }
        }
        return null;
    };

    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();

        // Validate the form data
        const validationError = validateData();
        setError(null); // Clear previous errors

        if (validationError) {
            // Show SweetAlert for validation error
            Swal.fire({
                title: "Validation Error",
                text: validationError,
                icon: "error",
                confirmButtonText: "OK",
            });
            return; // Stop if validation fails
        }

        // Set loading state
        setIsSubmitting(true);

        try {
            const response = await Axios.post(url, data); // Make POST request with Axios

            // Call the onSuccess handler if provided
            if (onSuccess) {
                onSuccess(response.data);
            }

            // Show success SweetAlert
            Swal.fire({
                title: "Success!",
                text: "Your data has been saved successfully.",
                icon: "success",
                showConfirmButton: false,
                allowEscapeKey: false,
                timer: 1000, // Show alert for 3 seconds
            }).then(() => {
                // window.location.href = redirectUrl; // Redirect to the specified URL
            });
        } catch (error: any) {
            // Handle any error during the POST request
            let errorMessage = "Something went wrong. Please try again.";

            if (error.response && error.response.status === 419) {
                // Handle the session expired case here (e.g., redirect to login)
                Swal.fire({
                    title: "Warning!",
                    text: "Session has been expired!",
                    icon: "warning",
                    showConfirmButton: false,
                    allowEscapeKey: false,
                    timer: 1500, // Show alert for 1,5 seconds
                }).then(() => {
                    Inertia.post(EndpointRoute.Logout); // Logout
                });
            }

            if (error.response && error.response.data) {
                // If server returns a message, use it
                errorMessage = error.response.data.messages || errorMessage;
            }

            // Show SweetAlert for error
            Swal.fire({
                title: "Error!",
                text: errorMessage,
                icon: "error",
                confirmButtonText: "OK",
            });
        } finally {
            // Reset loading state
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <button
                type="button"
                className={`btn btn-success ${addClass}`}
                onClick={handleSubmit}
            >
                <i className="fa fa-save"></i> Simpan
            </button>
            {error && (
                <div className="error-message" style={{ color: "red" }}>
                    {error}
                </div>
            )}
        </>
    );
};
