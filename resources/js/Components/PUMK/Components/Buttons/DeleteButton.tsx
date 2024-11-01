import React from "react";
import Swal from "sweetalert2";
import Axios from "axios";

interface DeleteButtonProps {
    addClass?: string;
    apiUrl: string; // API link for the delete action
    redirectUrl: string;
}

const DeleteButton = ({
    addClass = "",
    apiUrl,
    redirectUrl,
}: DeleteButtonProps) => {
    const handleDelete = async () => {
        const result = await Swal.fire({
            title: "Apa Anda Yakin?",
            text: "Data akan terhapus selamanya",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Ya, hapus!",
            cancelButtonText: "Batal",
        });

        if (result.isConfirmed) {
            if (result.isConfirmed) {
                try {
                    await Axios.post(apiUrl);
                    Swal.fire({
                        title: "Deleted!",
                        text: "Your item has been deleted.",
                        icon: "success",
                        showConfirmButton: false,
                        timer: 3000, // Show alert for 3 seconds
                    }).then(() => {
                        window.location.href = redirectUrl; // Redirect to the specified URL
                    });
                } catch (error) {
                    Swal.fire(
                        "Error!",
                        "There was a problem deleting your item.",
                        "error",
                    );
                }
            }
        }
    };

    return (
        <button
            type="button"
            className={`btn btn-danger ${addClass}`}
            onClick={handleDelete}
        >
            Hapus
        </button>
    );
};

export default DeleteButton;
