import React from "react";
import { Inertia } from "@inertiajs/inertia";
import Swal from "sweetalert2";

interface DraftButtonProps {
    addClass?: string;
    url: string; // URL to navigate to
    data?: Record<string, any>; // Data to send to the link
}

export const DraftButton: React.FC<DraftButtonProps> = ({
    addClass = "",
    url,
    data,
}) => {
    const handleClick = () => {
        Swal.fire({
            title: "Apakah Anda Yakin Untuk Masukkan ke Draft?",
            imageUrl: "/images/alert/alert-draft.svg", // Replace with your image URL
            imageWidth: 250,
            imageHeight: 250,
            imageAlt: "Custom Image",
            showCancelButton: true,
            confirmButtonColor: "#0096F2",
            cancelButtonColor: "#E7242A",
            confirmButtonText: "Ya, Simpan!",
            cancelButtonText: "Cancel",
            reverseButtons: true,
            customClass: {
                confirmButton: "border-radius-pumk fs-8",
                cancelButton: "border-radius-pumk fs-8",
                title: "fw-bolder fs-5",
            },
        }).then((result) => {
            if (result.isConfirmed) {
                // Use Inertia to send data as a POST request
                Inertia.post(url, data);
            }
        });
    };

    return (
        <button
            type="button"
            className={`btn btn-secondary-pumk fs-8 ${addClass}`}
            onClick={handleClick}
            style={{
                borderRadius: "8px",
                minWidth: "120px",
                minHeight: "40px",
            }}
        >
            Draft
        </button>
    );
};
