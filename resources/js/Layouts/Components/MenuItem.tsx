import React, { useState } from "react";
import SubMenu from "./SubMenu";

const MenuItem = ({
    icon = "",
    text,
    link = "#",
    isActive = false,
    submenuItems = null,
    subMenuOpen = false,
    onClick = () => {},
    svgIcon = null, // new prop for SVG icon
    svgIconSize = 20, // new prop for SVG icon size
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isSubMenuOpen, setSubMenuOpen] = useState(subMenuOpen);

    // Track hover state
    const [isHovered, setIsHovered] = useState(false);

    const toggleSubmenu = () => {
        setIsOpen(!isOpen);
        setSubMenuOpen(false);
    };

    // Helper to render icon
    const renderIcon = () => {
        if (svgIcon) {
            // Set color to blue if active or hovered
            const color = isActive || isHovered ? "#163B63" : "white";
            return (
                <span
                    className={`svg-icon${
                        isActive || isHovered ? " svg-icon-active" : ""
                    }`}
                    style={{
                        width: svgIconSize,
                        height: svgIconSize,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    {React.cloneElement(svgIcon, {
                        width: svgIconSize,
                        height: svgIconSize,
                        color: color,
                        style: { color }, // for some SVGs
                        fill: isActive || isHovered ? "#163B63" : "white", // for SVGs that use fill
                    })}
                </span>
            );
        }
        if (icon) {
            return <i className={`${icon} icon fs-8`}></i>;
        }
        return null;
    };

    return (
        <li>
            {submenuItems ? (
                <>
                    <div
                        className={`menu-item mb-2${isActive ? " active" : ""}`}
                        onClick={toggleSubmenu}
                        style={{ cursor: "pointer" }}
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                    >
                        {renderIcon()}
                        <span
                            className="text fs-8"
                            style={{
                                marginLeft: svgIcon ? "0.8em" : undefined,
                            }}
                        >
                            {text}
                        </span>
                        <i
                            className={`ti ti-angle-down icon caret align-right fs-9 mr-0 ${
                                isOpen || isSubMenuOpen ? "rotate-180" : ""
                            }`}
                        ></i>
                    </div>
                    <ul>
                        <SubMenu
                            isOpen={isOpen || isSubMenuOpen}
                            submenuItems={submenuItems}
                        />
                    </ul>
                </>
            ) : (
                <a
                    href={`${link}`}
                    className={`menu-item mb-2${isActive ? " active" : ""}`}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    {renderIcon()}
                    <span
                        className="text fs-8"
                        style={{
                            marginLeft: svgIcon ? "0.8em" : undefined,
                        }}
                    >
                        {text}
                    </span>
                </a>
            )}
        </li>
    );
};

export default MenuItem;
