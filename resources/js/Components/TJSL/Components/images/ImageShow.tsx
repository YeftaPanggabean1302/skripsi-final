import React from "react";

interface ImageShowProps {
    imageUrl?: string;
    alt?: string;
    maxWidth?: number;
    maxHeight?: number;
    label?: string;
    name?: string;
    required?: boolean;
    addClassLabel?: string;
}

const ImageShow: React.FC<ImageShowProps> = ({
    imageUrl,
    alt = "Image",
    maxWidth = 200,
    maxHeight = 200,
    label,
    name,
    required = false,
    addClassLabel = ""
}) => {
    if (!imageUrl) return null;
    return (
        <div className="form-group m-0">
            <div className="d-flex align-items-center mb-2">
                {label && (
                    <label
                        className={`text-primary-tjsl fs-8 ${addClassLabel}`}
                        htmlFor={name}
                        style={{ marginBottom: 0, whiteSpace: 'nowrap' }}
                    >
                        <span>{label}</span>
                        {required && <span style={{ color: "red" }}> *</span>}
                    </label>
                )}
            </div>
            <img
                src={encodeURI(imageUrl)}
                alt={alt}
                style={{ maxWidth, maxHeight, display: 'block', margin: '0 auto' }}
            />
        </div>
    );
};

export default ImageShow;
