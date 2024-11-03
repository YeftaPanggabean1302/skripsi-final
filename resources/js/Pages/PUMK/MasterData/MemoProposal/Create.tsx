import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import SelectSearch from "@/Components/PUMK/Components/Forms/SelectSearch";
import MainPUMK from "@/Layouts/MainPUMK";
import React, { useState } from "react";
import Typeahead from "react-bootstrap-typeahead/types/core/Typeahead";

const items = [
    { id: 2023, label: "2023" },
    { id: 2024, label: "2024" },
    { id: 2025, label: "2025" },
    { id: 2026, label: "2026" },
];

const Create = () => {
    const handleChange = () => (value: string | number) => {
        // setFormState((prevState) => ({
        //     ...prevState,
        //     [key]: value,
        // }));

        console.log(value);
    };

    return (
        <MainPUMK title="Memo Penyalur" secondTitle="Tambah Baru Memo Penyalur">
            <CardForm formTitle="Tambah Baru Memo Penyalur">
                <div className="row justify-content-center">
                    <div className="col-8"></div>
                </div>
            </CardForm>
        </MainPUMK>
    );
};

export default Create;
