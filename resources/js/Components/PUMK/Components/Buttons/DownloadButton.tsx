import React from "react";

interface DownloadButtonProps {
    addClass?: string;
}

const DownloadButton = ({ addClass }: DownloadButtonProps) => {
    return (
        <>
            <button type="reset" className={`btn btn-primary ${addClass}`}>
                <i className="fa fa-download"></i> Download Dokumen
            </button>
        </>
    );
};

export default DownloadButton;
