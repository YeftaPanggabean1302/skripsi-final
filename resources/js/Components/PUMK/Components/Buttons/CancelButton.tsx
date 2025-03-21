import React from "react";
import Swal from "sweetalert2";

interface CancelButtonProps {
    addClass?: string;
    redirect?: string;
}

export const CancelButton: React.FC<CancelButtonProps> = ({
    addClass = "",
    redirect = "",
}) => {
    const handleClick = () => {
        Swal.fire({
            title: "Apakah Anda Yakin Untuk Membatalkan Data Ini?",
            imageUrl: "/images/alert/alert-cancel.svg", // Replace with your image URL
            imageWidth: 150,
            imageHeight: 150,
            imageAlt: "Custom Image",
            showCancelButton: true,
            confirmButtonColor: "#0096F2",
            cancelButtonColor: "#E7242A",
            confirmButtonText: "Ya, Batalkan!",
            cancelButtonText: "Cancel",
            reverseButtons: true,
            customClass: {
                confirmButton: "border-radius-pumk fs-8",
                cancelButton: "border-radius-pumk fs-8",
                title: "fw-bolder fs-5",
            },
        }).then((result) => {
            if (result.isConfirmed) {
                if (redirect == "") {
                    window.history.back();
                } else {
                    window.location.href = `${redirect}`;
                }
            }
        });

        // Navigate to the previous page
    };

    return (
        <button
            type="button"
            className={`btn btn-danger fs-8 ${addClass}`}
            onClick={handleClick}
            style={{
                borderRadius: "8px",
                minWidth: "120px",
                minHeight: "40px",
            }}
        >
            Batal
        </button>
    );
};
