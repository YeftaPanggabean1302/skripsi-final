import React from "react";
import Swal from "sweetalert2";
import Axios from "axios";

interface ButtonTidakSurveiProps {
    apiUrl: string;
    onSuccess?: () => void;
    disabled?: boolean;
    addClass?: string;
}

const TidakButuhSurveiButton = ({
    addClass = "",
    apiUrl,
    onSuccess,
    disabled = false,
}: ButtonTidakSurveiProps) => {
    const handleClick = async () => {
        const result = await Swal.fire({
            title: "Apakah Anda Yakin Tidak Membutuhkan Survei?",
            imageUrl: "/images/alert/alert-cancel.svg", // Replace with your image URL
            imageWidth: 150,
            imageHeight: 150,
            imageAlt: "Custom Image",
            showCancelButton: true,
            confirmButtonColor: "#0096F2",
            cancelButtonColor: "#E7242A",
            confirmButtonText: "Ya, Tidak Butuh Survei",
            cancelButtonText: "Cancel",
            reverseButtons: true,
            customClass: {
                confirmButton: "border-radius-pumk fs-8",
                cancelButton: "border-radius-pumk fs-8",
                title: "fw-bolder fs-5",
            },
        });

        if (result.isConfirmed) {
            try {
                await Axios.post(apiUrl, { status_id: 8 });
                Swal.fire({
                    title: "Berhasil!",
                    icon: "success",
                    timer: 2000,
                    showConfirmButton: false,
                });
                if (onSuccess) onSuccess();
            } catch (error: any) {
                Swal.fire({
                    title: "Gagal!",
                    text: error.response?.data?.message || "Terjadi kesalahan.",
                    icon: "error",
                });
            }
        }
    };

    return (
        <button
            type="button"
            className={`btn btn-danger ${addClass}`}
            onClick={handleClick}
            style={{
                borderRadius: "8px",
                fontSize: "14px",
                background: "#E7242A",
                borderColor: "#E7242A",
            }}
            disabled={disabled}
        >
            <svg
                width="24"
                height="24"
                viewBox="0 0 30 26"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M6 19C6 20.1 6.9 21 8 21H16C17.1 21 18 20.1 18 19V7H6V19ZM19 4H15.5L14.5 3H9.5L8.5 4H5V6H19V4Z"
                    fill="white"
                />
            </svg>
            Tidak Survei
        </button>
    );
};

export default TidakButuhSurveiButton;
