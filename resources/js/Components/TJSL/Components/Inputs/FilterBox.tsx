import React, { useState, useEffect, useRef } from "react";
import "../../../../../css/filterbox-tjsl.css";

interface FilterBoxItem {
    value: string | number;
    label: any;
}

interface FilterBoxProps {
    addClass?: string;
    addStyle?: {};
    items: FilterBoxItem[];
    defaultValue?: string | number;
    onChange?: (value: string | number) => void;
    placeholderOptions?: string;
    showPlaceHolder?: boolean;
    showError?: string;
    disabled?: boolean;
    selectAll?: boolean;
    HasSelectedAll?: boolean; // renamed from showSemuaOption
}

const FilterBox: React.FC<FilterBoxProps> = ({
    addClass = "",
    addStyle = {},
    items,
    defaultValue,
    onChange,
    placeholderOptions = "Select Options",
    showPlaceHolder = true,
    showError = "",
    disabled = false,
    selectAll = false,
    HasSelectedAll = true, // renamed from showSemuaOption
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState<any>(
        defaultValue || (showPlaceHolder ? placeholderOptions : items[0].value),
    );
    const [selectLabel, setSelectLabel] = useState("");

    const filterBoxRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (defaultValue) {
            setSelectedOption(defaultValue);
            const selectedItem = items.find(
                (item) => item.value === defaultValue,
            );
            if (selectedItem) {
                setSelectLabel(selectedItem.label);
            }
        }
    }, [defaultValue]);

    const toggleDropdown = () => {
        if (!disabled) {
            setIsOpen(!isOpen);
        }
    };

    const handleOptionClick = (option: FilterBoxItem) => {
        setSelectedOption(option.value);
        setSelectLabel(option.label);
        if (onChange) {
            onChange(option.value);
        }
        setIsOpen(false);
    };

    const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
        // Check if the click was outside the filter box
        const relatedTarget = event.relatedTarget as Node; // Type assertion
        if (
            filterBoxRef.current &&
            !filterBoxRef.current.contains(relatedTarget)
        ) {
            setIsOpen(false);
        }
    };

    return (
        <div
            className={`filter-box-container ${addClass}`}
            style={addStyle}
            onBlur={handleBlur}
            tabIndex={0} // Make the container focusable
            ref={filterBoxRef}
        >
            <div
                className={`filter-box ${disabled ? "disabled" : ""}`}
                onClick={toggleDropdown}
            >
                <span className="select-icon fs-9">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        className="bi bi-funnel"
                        viewBox="0 0 16 16"
                    >
                        <path d="M1.5 1.5A.5.5 0 0 1 2 1h12a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.128.334L10 8.692V13.5a.5.5 0 0 1-.342.474l-3 1A.5.5 0 0 1 6 14.5V8.692L1.628 3.834A.5.5 0 0 1 1.5 3.5zm1 .5v1.308l4.372 4.858A.5.5 0 0 1 7 8.5v5.306l2-.666V8.5a.5.5 0 0 1 .128-.334L13.5 3.308V2z" />
                    </svg>
                </span>
                <div className="filter-box-selected fs-9">
                    {selectedOption === placeholderOptions
                        ? `Filter ${placeholderOptions}`
                        : selectedOption == ""
                        ? `Semua ${placeholderOptions}`
                        : selectLabel}
                </div>
                {isOpen && (
                    <div className="filter-box-dropdown">
                        {showPlaceHolder &&
                            HasSelectedAll && ( // renamed from showSemuaOption
                                <div
                                    className={`filter-box-option fs-9 ${
                                        selectedOption === placeholderOptions
                                            ? "selected"
                                            : ""
                                    }`}
                                    onClick={() =>
                                        handleOptionClick({
                                            value: "",
                                            label: `Semua ${placeholderOptions}`,
                                        })
                                    }
                                >
                                    Semua {placeholderOptions}
                                </div>
                            )}
                        {items.map((option, index) => (
                            <div
                                key={index}
                                className={`filter-box-option fs-9 ${
                                    selectedOption === option.value
                                        ? "selected"
                                        : ""
                                }`}
                                onClick={() => handleOptionClick(option)}
                            >
                                {option.label}
                            </div>
                        ))}
                    </div>
                )}
            </div>
            {showError && <div className="filter-box-error">{showError}</div>}
        </div>
    );
};

export default FilterBox;
