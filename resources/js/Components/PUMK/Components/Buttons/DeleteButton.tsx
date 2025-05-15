import React from "react";
import Swal from "sweetalert2";
import Axios from "axios";
import { Inertia } from "@inertiajs/inertia";
import { EndpointRoute } from "@/Enums/Route";

interface DeleteButtonProps {
    addClass?: string;
    apiUrl: string; // API link for the delete action
    redirectUrl: string;
    disabled?: boolean;
}

const DeleteButton = ({
    addClass = "",
    apiUrl,
    redirectUrl,
    disabled = false,
}: DeleteButtonProps) => {
    const handleDelete = async () => {
        const result = await Swal.fire({
            title: "Apakah Anda Yakin Untuk Menghapus Data Ini?",
            imageUrl: "/images/alert/alert-delete.svg",
            imageWidth: 195,
            imageHeight: 195,
            showCancelButton: true,
            confirmButtonColor: "#0096F2",
            cancelButtonColor: "#E7242A",
            confirmButtonText: "Ya, Hapus!",
            cancelButtonText: "Cancel",
            reverseButtons: true,
            customClass: {
                confirmButton: "border-radius-pumk fs-8",
                cancelButton: "border-radius-pumk fs-8 mr-2",
                title: "fw-bolder fs-5",
            },
        });

        if (result.isConfirmed) {
            if (result.isConfirmed) {
                try {
                    await Axios.post(apiUrl);
                    Swal.fire({
                        title: "Berhasil!",
                        text: "Data Berhasil dihapus.",
                        icon: "success",
                        showConfirmButton: false,
                        allowEscapeKey: false,
                        allowOutsideClick: false,
                        timer: 3000, // Show alert for 3 seconds
                        timerProgressBar: true,
                    }).then(() => {
                        window.location.href = redirectUrl; // Redirect to the specified URL
                    });
                } catch (error: any) {
                    let messages = error.response.data?.messages ?? "";

                    if (error.response && error.response.status === 419) {
                        // Handle the session expired case here (e.g., redirect to login)
                        Swal.fire({
                            title: "Warning!",
                            text: "Sesi telah expired!",
                            icon: "warning",
                            showConfirmButton: false,
                            allowEscapeKey: false,
                            allowOutsideClick: false,
                            timer: 3000, // Show alert for 1,5 seconds
                            timerProgressBar: true,
                        }).then(() => {
                            Inertia.post(EndpointRoute.Logout); // Logout
                        });
                    }

                    // Swal.fire("Error!", messages, "error");
                    Swal.fire({
                        title: "Data tidak bisa dihapus!",
                        text: messages,
                        imageUrl: "/images/alert/alert-delete.svg",
                        imageWidth: 195,
                        imageHeight: 195,
                        confirmButtonColor: "#0096F2",
                        showConfirmButton: true, // Remove the confirmation button
                        allowOutsideClick: false, // Disable closing by clicking outside
                        allowEscapeKey: false, // Disable closing with the ESC key
                        confirmButtonText: "Kembali",
                        customClass: {
                            confirmButton: "border-radius-pumk fs-8",
                            title: "fw-bolder fs-6",
                        },
                    });
                }
            }
        }
    };

    return (
        <button
            type="button"
            className={`btn btn-danger ${addClass}`}
            onClick={handleDelete}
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
            Hapus
        </button>
    );
};

export default DeleteButton;
