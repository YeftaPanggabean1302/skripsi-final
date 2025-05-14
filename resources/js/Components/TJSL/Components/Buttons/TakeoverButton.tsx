import React from "react";
import Swal from "sweetalert2";
import Axios from "axios";
import { Inertia } from "@inertiajs/inertia";
import { EndpointRoute } from "@/Enums/Route";

interface TakeoverButtonProps {
    addClass?: string;
    apiUrl: string; // API link for the delete action
    redirectUrl: string;
    disabled?: boolean;
}

const TakeoverButton = ({
    addClass = "",
    apiUrl,
    redirectUrl,
    disabled = false,
}: TakeoverButtonProps) => {
    const handleDelete = async () => {
        const result = await Swal.fire({
            title: "Apakah Anda Yakin Untuk Mengambil Data Ini ?",
            imageUrl: "/images/alert/alert-simpan.svg",
            imageWidth: 195,
            imageHeight: 195,
            showCancelButton: true,
            confirmButtonColor: "#0096F2",
            cancelButtonColor: "#E7242A",
            confirmButtonText: "Ya, Ambil!",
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
                        text: "Data Berhasil di ambil.",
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
                        title: "Data tidak bisa di ambil!",
                        text: messages,
                        imageUrl: "/images/alert/alert-simpan.svg",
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
                background: "#A2845E",
                borderColor: "#A2845E",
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
                    d="M19.375 13.625V17C19.375 18.2984 19.2222 19.4862 18.9457 20.345C18.9023 20.4879 18.8309 20.6207 18.7356 20.7357C18.6403 20.8507 18.5231 20.9456 18.3908 21.0149C18.2585 21.0841 18.1137 21.1263 17.9649 21.139C17.8161 21.1517 17.6663 21.1347 17.5242 21.0889C17.382 21.0431 17.2504 20.9694 17.137 20.8722C17.0236 20.7751 16.9308 20.6563 16.8638 20.5228C16.7968 20.3893 16.757 20.2439 16.7468 20.0949C16.7366 19.9459 16.7562 19.7963 16.8044 19.655C17.005 19.0316 17.125 18.0387 17.125 17V13.625C17.125 13.4261 17.046 13.2353 16.9054 13.0947C16.7647 12.954 16.574 12.875 16.375 12.875C16.1761 12.875 15.9854 12.954 15.8447 13.0947C15.7041 13.2353 15.625 13.4261 15.625 13.625V14C15.625 14.2984 15.5065 14.5845 15.2955 14.7955C15.0846 15.0065 14.7984 15.125 14.5 15.125C14.2017 15.125 13.9155 15.0065 13.7045 14.7955C13.4936 14.5845 13.375 14.2984 13.375 14V12.125C13.375 11.9261 13.296 11.7353 13.1554 11.5947C13.0147 11.454 12.824 11.375 12.625 11.375C12.4261 11.375 12.2354 11.454 12.0947 11.5947C11.9541 11.7353 11.875 11.9261 11.875 12.125V13.25C11.875 13.5484 11.7565 13.8345 11.5455 14.0455C11.3346 14.2565 11.0484 14.375 10.75 14.375C10.4517 14.375 10.1655 14.2565 9.95455 14.0455C9.74357 13.8345 9.62504 13.5484 9.62504 13.25V6.875C9.62504 6.67609 9.54602 6.48532 9.40537 6.34467C9.26472 6.20402 9.07395 6.125 8.87504 6.125C8.67613 6.125 8.48536 6.20402 8.34471 6.34467C8.20406 6.48532 8.12504 6.67609 8.12504 6.875V17C8.12476 17.2442 8.04502 17.4817 7.89784 17.6767C7.75067 17.8716 7.54406 18.0133 7.30923 18.0804C7.0744 18.1475 6.82411 18.1364 6.59616 18.0487C6.36821 17.9611 6.17498 17.8016 6.04567 17.5944L4.29442 14.7819L4.27473 14.75C4.17627 14.5768 4.01304 14.4499 3.82096 14.397C3.62889 14.3442 3.42369 14.3698 3.25051 14.4683C3.07733 14.5667 2.95036 14.73 2.89753 14.922C2.84469 15.1141 2.87033 15.3193 2.96879 15.4925L5.33785 19.4188C5.49189 19.6744 5.53807 19.9807 5.46625 20.2703C5.39443 20.56 5.21049 20.8092 4.95488 20.9633C4.69928 21.1173 4.39296 21.1635 4.1033 21.0917C3.81365 21.0199 3.56439 20.8359 3.41035 20.5803L1.03754 16.6428L1.02629 16.6241C0.654041 15.9796 0.534603 15.2199 0.691178 14.4923C0.847753 13.7648 1.26916 13.1214 1.87355 12.6871C2.47794 12.2529 3.22215 12.0588 3.96163 12.1425C4.70112 12.2263 5.38308 12.5819 5.87504 13.1403V6.875C5.87504 6.07935 6.19111 5.31629 6.75372 4.75368C7.31633 4.19107 8.07939 3.875 8.87504 3.875C9.67069 3.875 10.4338 4.19107 10.9964 4.75368C11.559 5.31629 11.875 6.07935 11.875 6.875V9.21875C12.5454 9.04572 13.255 9.10988 13.8835 9.40036C14.5119 9.69085 15.0206 10.1898 15.3232 10.8125C15.7772 10.6425 16.2658 10.5851 16.7469 10.6452C17.228 10.7053 17.6874 10.8811 18.0857 11.1576C18.484 11.434 18.8094 11.8029 19.0339 12.2327C19.2585 12.6624 19.3755 13.1401 19.375 13.625ZM3.25004 8C3.54841 8 3.83456 7.88147 4.04554 7.6705C4.25651 7.45952 4.37504 7.17337 4.37504 6.875C4.37504 5.68153 4.84915 4.53693 5.69306 3.69302C6.53697 2.84911 7.68157 2.375 8.87504 2.375C10.0685 2.375 11.2131 2.84911 12.057 3.69302C12.9009 4.53693 13.375 5.68153 13.375 6.875C13.375 7.17337 13.4936 7.45952 13.7045 7.6705C13.9155 7.88147 14.2017 8 14.5 8C14.7984 8 15.0846 7.88147 15.2955 7.6705C15.5065 7.45952 15.625 7.17337 15.625 6.875C15.625 5.08479 14.9139 3.3679 13.648 2.10203C12.3821 0.836159 10.6653 0.125 8.87504 0.125C7.08483 0.125 5.36794 0.836159 4.10207 2.10203C2.8362 3.3679 2.12504 5.08479 2.12504 6.875C2.12504 7.17337 2.24357 7.45952 2.45455 7.6705C2.66552 7.88147 2.95167 8 3.25004 8Z"
                    fill="white"
                />
            </svg>
            Request Ambil
        </button>
    );
};

export default TakeoverButton;
