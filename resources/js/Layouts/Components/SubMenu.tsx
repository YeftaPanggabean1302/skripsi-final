import React from "react";
import MenuItem from "./MenuItem";

const SubMenu = ({ isOpen, submenuItems, onClick = () => {} }) => {
    return (
        <ul className={`submenu ${isOpen ? "" : "hidden"}`}>
            {submenuItems.map(
                (item, index) =>
                    item.havePermission && (
                        <li key={index}>
                            {item.submenuItems ? (
                                <MenuItem
                                    icon={item.icon}
                                    text={item.text}
                                    submenuItems={item.submenuItems}
                                    subMenuOpen={item.subMenuOpen}
                                    onClick={onClick}
                                />
                            ) : (
                                <a
                                    href={item.link}
                                    className={`submenu-item ${
                                        item.isActive ? "active" : ""
                                    }`}
                                    onClick={onClick}
                                >
                                    <span className="text">{item.text}</span>
                                </a>
                            )}
                        </li>
                    ),
            )}
        </ul>
    );
};

export default SubMenu;
