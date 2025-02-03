import React, { useState } from "react";
import SubMenu from "./SubMenu";

const MenuItem = ({
    icon,
    text,
    link = "#",
    isActive = false,
    submenuItems = null,
    subMenuOpen = false,
    onClick = () => {},
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isSubMenuOpen, setSubMenuOpen] = useState(subMenuOpen);

    const toggleSubmenu = () => {
        setIsOpen(!isOpen);
        setSubMenuOpen(false);
    };

    return (
        <li>
            {submenuItems ? (
                <div
                    className={`menu-item ${isActive ? "active" : ""}`}
                    onClick={toggleSubmenu}
                    style={{ cursor: "pointer" }}
                >
                    {icon && <i className={`${icon} icon`}></i>}
                    <span className="text">{text}</span>
                    <i
                        className={`ti ti-angle-down icon caret align-right fs-9 ${
                            isOpen
                                ? "rotate-180"
                                : isSubMenuOpen
                                ? "rotate-180"
                                : ""
                        }`}
                    ></i>
                </div>
            ) : (
                <a
                    href={`${link}`}
                    className={`menu-item ${isActive ? "active" : ""}`}
                >
                    {icon && <i className={`${icon} icon`}></i>}
                    <span className="text">{text}</span>
                </a>
            )}
            {submenuItems && (
                <SubMenu
                    isOpen={isOpen ? true : isSubMenuOpen}
                    submenuItems={submenuItems}
                />
            )}
        </li>
    );
};

export default MenuItem;
