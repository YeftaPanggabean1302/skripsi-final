import React from "react";

interface CardSideMenuItem {
    title: string;
    description: string;
}

interface CardSideMenuProps {
    width?: string | number;
    maxWidth?: string | number;
    minWidth?: string | number;
    items?: CardSideMenuItem[];
    onSelect?: (index: number) => void;
}

const styles = {
    container: (width?: string | number, maxWidth?: string | number, minWidth?: string | number) => ({
        width: width || "100%",
        maxWidth: maxWidth || "400px",
        minWidth: minWidth || "200px",
        borderRadius: "20px",
        marginTop: "5px",
        backgroundColor: "#fff",
        boxShadow: "rgba(224, 224, 224, 0) 0px 0px 9px 3px, rgba(0, 0, 0, 0.15) 0px 0px 7px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        overflow: "hidden",
        display: "flex" as React.CSSProperties['display'],
        flexDirection: "column" as React.CSSProperties['flexDirection'],
    }),
    item: {
        padding: "20px 24px",
        borderBottom: "1px solid #eee",
        color: "#8a8a8a",
        cursor: "pointer",
        userSelect: "none" as React.CSSProperties["userSelect"],
        whiteSpace: "nowrap",
        textOverflow: "ellipsis",
        overflow: "hidden",
    },
    title: (cardWidth?: string | number) => ({
        fontWeight: "600",
        fontSize: typeof cardWidth === "number"
            ? `${Math.max(12, Math.round(cardWidth / 25))}px`
            : cardWidth === "100%"
                ? "1.1rem"
                : "12px",
        marginBottom: "6px",
    }),
    description: (cardWidth?: string | number) => ({
        fontSize: typeof cardWidth === "number"
            ? `${Math.max(10, Math.round(cardWidth / 32))}px`
            : cardWidth === "100%"
                ? "0.95rem"
                : "10px",
        lineHeight: "1.4",
        color: "#b1b1b1",
        whiteSpace: "normal",
        wordBreak: "break-word" as React.CSSProperties['wordBreak'],
    }),
    selected: {
        color: "#003366",
        boxShadow: "0px 8px 16px -6px #00000055",
        borderLeft: "6px solid #003366",
        backgroundColor: "#fff",
    },
};

const menuData = [
    {
        title: "",
        description: "",
    },
];

const CardSideMenu: React.FC<CardSideMenuProps> = ({ width, maxWidth, minWidth, items, onSelect }) => {
    const [selectedIndex, setSelectedIndex] = React.useState(0);
    const menuItems = items && items.length > 0 ? items : menuData;
    const cardWidth = typeof width === "number" ? width : undefined;

    const handleSelect = (index: number) => {
        setSelectedIndex(index);
        if (onSelect) onSelect(index);
    };

    return (
        <div style={styles.container(width, maxWidth, minWidth)}>
            {menuItems.map((item, index) => {
                const isSelected = index === selectedIndex;
                return (
                    <div
                        key={index}
                        onClick={() => handleSelect(index)}
                        style={{
                            ...styles.item,
                            ...(isSelected ? styles.selected : {}),
                        }}
                    >
                        <div
                            style={{
                                ...styles.title(cardWidth),
                                color: isSelected ? "#003366" : "#b1b1b1",
                                fontWeight: isSelected ? "700" : "600",
                            }}
                        >
                            {item.title}
                        </div>
                        <div style={styles.description(cardWidth)}>{item.description}</div>
                    </div>
                );
            })}
        </div>
    );
};

export default CardSideMenu;
