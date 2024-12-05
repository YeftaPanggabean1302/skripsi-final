import React, { useState } from "react";

interface SelectSearchProps {
    label: string;
}

const SelectSearch = ({ label }: SelectSearchProps) => {
    return (
        <>
            <div className="form-group">
                <label>
                    <strong>{label}</strong>
                </label>
            </div>
        </>
    );
};

export default SelectSearch;
