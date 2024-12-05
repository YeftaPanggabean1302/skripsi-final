import React from "react";

interface DownloadButtonProps {
    addClass?: string;
    url?: string;
}

const DownloadButton = ({ addClass, url }: DownloadButtonProps) => {
    const handleClick = () => {
        window.open(url, "_blank"); // Open URL in a new tab
    };

    return (
        <>
            <button
                type="reset"
                className={`btn btn-primary ${addClass}`}
                onClick={handleClick}
            >
                <i className="fa fa-download"></i> Download Dokumen
            </button>
        </>
    );
};

export default DownloadButton;
