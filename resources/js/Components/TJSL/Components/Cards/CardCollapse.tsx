import React, { useState } from "react";

const CardCollapse = ({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) => {
    const [open, setOpen] = useState(true);

    return (
        <div className="card card-rounded mb-3">
            <div
                className="card-header-tjsl d-flex justify-content-between align-items-center cursor-pointer mt-1"
                onClick={() => setOpen((prev) => !prev)}
                style={{ userSelect: "none" }}
            >
                <div className="fs-6 fw-bold text-primary-tjsl">{title}</div>
                <span
                    style={{
                        transition: "transform 0.3s",
                        transform: open ? "rotate(180deg)" : "rotate(0deg)",
                        display: "flex",
                        alignItems: "center",
                    }}
                >
                    {/* Up arrow SVG, rotates down when open */}
                    <svg width="20" height="20" viewBox="0 0 20 20">
                        <polyline
                            points="5 13 10 7 15 13"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </span>
            </div>
            {open && <div className="card-body">{children}</div>}
        </div>
    );
};

export default CardCollapse;
