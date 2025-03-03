import React from "react";

interface PdfPreviewProps {
    sourceFile?: string;
    width?: string;
    height?: string;
    addClass?: string;
}

const PdfPreview = ({
    sourceFile,
    width = "100%",
    height = "50vh",
    addClass = "",
}: PdfPreviewProps) => {
    return (
        <div className={addClass} style={{ width: width, height: height }}>
            <iframe
                src={`${window.location.protocol}//${window.location.host}/${sourceFile}`}
                style={{ width: "100%", height: "100%" }}
                title="PDF Preview"
                frameBorder="0"
            />
        </div>
    );
};

export default PdfPreview;
