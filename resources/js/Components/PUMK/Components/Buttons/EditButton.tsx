import Link from "antd/lib/typography/Link";
import React from "react";

interface EditButtonProps {
    label: string;
    addClass?: string;
    url: string;
}

const EditButton = ({ label, addClass = "", url }) => {
    return (
        <>
            <Link href={url}>
                <button type="button" className={`btn btn-info ${addClass}`}>
                    Edit {label}
                </button>
            </Link>
        </>
    );
};

export default EditButton;
