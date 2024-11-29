import Link from "antd/lib/typography/Link";
import React from "react";

interface SimulasiButtonProps {
    label: string;
    addClass?: string;
    url: string;
}

const SimulasiButton = ({ label, addClass = "", url }) => {
    return (
        <>
            <Link href={url}>
                <button type="button" className={`btn btn-primary ${addClass}`}>
                    Simulasi {label}
                </button>
            </Link>
        </>
    );
};

export default SimulasiButton;
