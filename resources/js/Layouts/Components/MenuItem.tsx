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
                <>
                    <div
                        className={`menu-item ${isActive ? "active" : ""}`}
                        onClick={toggleSubmenu}
                        style={{ cursor: "pointer" }}
                    >
                        {icon && <i className={`${icon} icon`}></i>}
                        <span className="text">{text}</span>
                        <i
                            className={`ti ti-angle-down icon caret align-right fs-9 ${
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
                    className={`menu-item ${isActive ? "active" : ""}`}
                >
                    {icon && <i className={`${icon} icon`}></i>}
                    <span className="text">{text}</span>
                </a>
            )}
        </li>
    );
};

export default MenuItem;
