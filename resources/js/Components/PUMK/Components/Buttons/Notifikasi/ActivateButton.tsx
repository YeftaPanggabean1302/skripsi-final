import React from "react";
import Swal from "sweetalert2";
import Axios from "axios";
import { Inertia } from "@inertiajs/inertia";
import { EndpointRoute } from "@/Enums/Route";

interface ActivateButtonProps {
    addClass?: string;
    apiUrl: string; // API link for the delete action
    redirectUrl: string;
    disabled?: boolean;
    currentStatus?: string;
}

const ActivateButton = ({
    addClass = "",
    apiUrl,
    redirectUrl,
    disabled = false,
    currentStatus = "active",
}: ActivateButtonProps) => {
    const handleDelete = async () => {
        const result = await Swal.fire({
            title:
                currentStatus === "active"
                    ? "Apakah anda yakin untuk Menon-aktifkan Notifikasi ini?"
                    : "Apakah anda yakin untuk Mengaktifkan Notifikasi",
            imageUrl: "/images/alert/alert-delete.svg",
            imageWidth: 195,
            imageHeight: 195,
            showCancelButton: true,
            confirmButtonColor: "#0096F2",
            cancelButtonColor: "#E7242A",
            confirmButtonText:
                currentStatus === "active"
                    ? "Ya, Non Aktifkan!"
                    : "Ya, Aktifkan!",
            cancelButtonText: "Batal",
            reverseButtons: true,
            customClass: {
                confirmButton: "border-radius-pumk fs-8",
                cancelButton: "border-radius-pumk fs-8",
                title: "fw-bolder fs-5",
            },
        });

        if (result.isConfirmed) {
            if (result.isConfirmed) {
                try {
                    await Axios.post(apiUrl);
                    Swal.fire({
                        title: "Berhasil!",
                        text: "Notifikasi status berhasil diubah!",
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
                }
            }
        }
    };

    return (
        <button
            type="button"
            className={`btn btn-primary ${addClass}`}
            onClick={handleDelete}
            style={{
                borderRadius: "8px",
                fontSize: "14px",
                background: "#1B6EFE",
                borderColor: "#1B6EFE",
            }}
            disabled={disabled}
        >
            <svg
                width="20"
                height="19"
                viewBox="0 0 20 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M8.875 9V1.5C8.875 1.20163 8.99353 0.915483 9.2045 0.704505C9.41548 0.493526 9.70163 0.375 10 0.375C10.2984 0.375 10.5845 0.493526 10.7955 0.704505C11.0065 0.915483 11.125 1.20163 11.125 1.5V9C11.125 9.29837 11.0065 9.58452 10.7955 9.79549C10.5845 10.0065 10.2984 10.125 10 10.125C9.70163 10.125 9.41548 10.0065 9.2045 9.79549C8.99353 9.58452 8.875 9.29837 8.875 9ZM15.1141 1.3125C14.8643 1.15868 14.5642 1.10853 14.278 1.17274C13.9917 1.23694 13.7419 1.41043 13.5817 1.6562C13.4215 1.90197 13.3637 2.2006 13.4205 2.4884C13.4774 2.77621 13.6444 3.03043 13.8859 3.19687C15.9447 4.53469 17.125 6.65625 17.125 9C17.125 10.8897 16.3743 12.7019 15.0381 14.0381C13.7019 15.3743 11.8897 16.125 10 16.125C8.11033 16.125 6.29806 15.3743 4.96186 14.0381C3.62567 12.7019 2.875 10.8897 2.875 9C2.875 6.65625 4.05531 4.53469 6.11406 3.19219C6.34278 3.02077 6.49768 2.76871 6.54729 2.48722C6.5969 2.20573 6.5375 1.9159 6.38116 1.67662C6.22482 1.43734 5.98326 1.26653 5.70555 1.1989C5.42783 1.13127 5.13479 1.17189 4.88594 1.3125C2.1775 3.07313 0.625 5.87719 0.625 9C0.625 11.4864 1.61272 13.871 3.37087 15.6291C5.12903 17.3873 7.5136 18.375 10 18.375C12.4864 18.375 14.871 17.3873 16.6291 15.6291C18.3873 13.871 19.375 11.4864 19.375 9C19.375 5.87719 17.8225 3.07313 15.1141 1.3125Z"
                    fill="white"
                />
            </svg>{" "}
            {currentStatus === "active" ? " Non Aktifkan" : " Aktifkan"}
        </button>
    );
};

export default ActivateButton;
