import Link from "antd/lib/typography/Link";
import React from "react";

interface DecisionButtonProps {
    addClass?: string;
    url: string;
}

const DecisionButton = ({ addClass = "", url }) => {
    return (
        <>
            <Link href={url}>
                <button
                    type="button"
                    className={`btn btn-warning ${addClass}`}
                    style={{
                        borderRadius: "8px",
                        fontSize: "14px",
                        background: "#f0ad4e",
                        borderColor: "#eea236",
                        color: "white"
                    }}
                >
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"
                            fill="white"
                        />
                    </svg>
                    Keputusan / Approval
                </button>
            </Link>
        </>
    );
};

export default DecisionButton;
