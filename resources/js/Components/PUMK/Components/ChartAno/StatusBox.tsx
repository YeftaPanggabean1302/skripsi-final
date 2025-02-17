// src/ImageWatermarkCard.js
import React from "react";
// import "./StatusCard.css"; // Import the CSS file for styling

const StatusBox = ({ title, content, watermarkImage }) => {
    return (
        <div className="card position-relative" style={{ width: "18rem" }}>
            {/* Watermark */}
            <div
                className="watermark position-absolute top-0 start-0 w-100 h-100"
                style={{
                    backgroundImage: `url(${watermarkImage})`,
                    backgroundSize: "50%",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "center",
                    opacity: 0.2,
                    pointerEvents: "none",
                    zIndex: 1,
                }}
            ></div>

            {/* Card Body */}
            <div className="card-body position-relative" style={{ zIndex: 2 }}>
                <h5 className="card-title">{title}</h5>
                <p className="card-text">{content}</p>
            </div>
        </div>
    );
};

export default StatusBox;
