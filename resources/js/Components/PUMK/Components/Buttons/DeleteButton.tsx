import React from "react";

interface DeleteButtonProps {
    addClass?: string;
}

const DeleteButton = ({ addClass = "" }: DeleteButtonProps) => {
    return (
        <>
            <button type="reset" className={`btn btn-danger ${addClass}`}>
                Hapus
            </button>
        </>
    );
};

export default DeleteButton;
