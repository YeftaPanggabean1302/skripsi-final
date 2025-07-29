import React, { useState, useEffect, useRef, ChangeEvent } from "react";
import "../../../../../css/filterbox-pic-tjsl.css";

interface FilterBoxSearchItem {
    value: string | number;
    label: any;
}

interface FilterBoxSearchProps {
    addClass?: string;
    addStyle?: {};
    items: FilterBoxSearchItem[];
    defaultValue?: string | number;
    onChange?: (value: string | number) => void;
    placeholderOptions?: string;
    showPlaceHolder?: boolean;
    showError?: string;
    disabled?: boolean;
    selectAll?: boolean;
}

const FilterBoxSearch: React.FC<FilterBoxSearchProps> = ({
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
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState<any>(
        defaultValue || (showPlaceHolder ? placeholderOptions : items[0].value),
    );
    const [selectLabel, setSelectLabel] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [filteredItems, setFilteredItems] =
        useState<FilterBoxSearchItem[]>(items);

    const filterBoxRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setFilteredItems(
            items.filter((item) =>
                item.label.toLowerCase().includes(searchTerm.toLowerCase()),
            ),
        );
    }, [searchTerm, items]);

    useEffect(() => {
        if (defaultValue) {
            setSelectedOption(defaultValue);
            const foundLabel =
                items.find((item) => item.value === defaultValue)?.label ?? "";
            setSelectLabel(foundLabel);
        }
    }, [defaultValue, items]);

    const toggleDropdown = () => {
        if (!disabled) {
            setIsOpen(!isOpen);
        }
    };

    const handleOptionClick = (option: FilterBoxSearchItem) => {
        setSelectedOption(option.value);
        setSelectLabel(option.label);
        if (onChange) {
            onChange(option.value);
        }
        setIsOpen(false);
        setSearchTerm(""); // clear input setelah memilih
    };

    const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
        const relatedTarget = event.relatedTarget as Node;
        if (
            filterBoxRef.current &&
            !filterBoxRef.current.contains(relatedTarget)
        ) {
            setIsOpen(false);
        }
    };

    return (
        <div
            className={`filter-box-container-pic ${addClass}`}
            style={addStyle}
            onBlur={handleBlur}
            tabIndex={0}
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
                        : selectedOption === ""
                        ? `Semua ${placeholderOptions}`
                        : selectLabel}
                </div>
                {isOpen && (
                    <div className="filter-box-dropdown">
                        <div className="filter-box-search-wrapper">
                            <span className="search-icon-pic">
                                <i
                                    className="fa fa-search"
                                    aria-hidden="true"
                                ></i>
                            </span>
                            <input
                                type="text"
                                placeholder="Cari PIC"
                                className="filter-box-search-input"
                                value={searchTerm}
                                onClick={(e) => e.stopPropagation()}
                                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                                    setSearchTerm(e.target.value)
                                }
                            />
                        </div>

                        {filteredItems.length > 0 ? (
                            filteredItems.map((option, index) => (
                                <div
                                    key={index}
                                    className={`filter-box-option ${
                                        selectedOption === option.value
                                            ? "selected"
                                            : ""
                                    }`}
                                    onClick={() => handleOptionClick(option)}
                                >
                                    {option.label}
                                </div>
                            ))
                        ) : (
                            <div className="filter-box-option text-muted">
                                Tidak ditemukan
                            </div>
                        )}
                    </div>
                )}
            </div>
            {showError && <div className="filter-box-error">{showError}</div>}
        </div>
    );
};

export default FilterBoxSearch;
