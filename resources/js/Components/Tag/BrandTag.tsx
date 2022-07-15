import { Tag, TagProps } from "antd";
import React from "react";

interface BrandTagProps extends TagProps {
    children?: React.ReactNode;
    variant?: "green" | "yellow" | "red";
}

export const BrandTag: React.FC<BrandTagProps> = ({
    children,
    variant = "green",
    ...rest
}) => {
    const className = (() => {
        if (variant === "green") return "brand-tag-green";
        if (variant === "yellow") return "brand-tag-yellow";
        if (variant === "red") return "brand-tag-red";
    })();

    return (
        <Tag className={className} style={{ border: "none" }} {...rest}>
            {children}
        </Tag>
    );
};
