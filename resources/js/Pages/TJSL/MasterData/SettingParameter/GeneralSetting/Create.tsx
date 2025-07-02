import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import SelectForm from "@/Components/TJSL/Components/Forms/SelectForms";
import TextAreaForm from "@/Components/TJSL/Components/Forms/TextAreaForm";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import React, { useState, useEffect } from "react";

interface FormState {
    nama_general_setting: string;
    tipe: string;
    value: string;
    options: string[];
}

const Create = () => {
    const [formState, setFormState] = useState<FormState>({
        nama_general_setting: "",
        tipe: "",
        value: "",
        options: [""],
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_general_setting: null,
        tipe: null,
        value: null,
        options: null,
    });

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const handleChange = (key: keyof FormState) => (value: any) => {
        setFormState((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };

    // Handler untuk input option
    const handleOptionChange = (idx: number) => (val: string) => {
        setFormState((prev) => {
            const newOptions = [...prev.options];
            newOptions[idx] = val;
            return { ...prev, options: newOptions };
        });
    };
    const handleAddOption = () => {
        setFormState((prev) => ({ ...prev, options: [...prev.options, ""] }));
    };
    const handleDeleteOption = (idx: number) => {
        setFormState((prev) => {
            const newOptions = prev.options.filter((_, i) => i !== idx);
            return { ...prev, options: newOptions };
        });
    };

    const TypeSetting = [
        { value: "text", label: "text" },
        { value: "textarea", label: "textarea" },
        { value: "option", label: "option" },
    ];

    return (
        <MainTJSL
            header="General Setting"
            title="Daftar General Setting"
            secondTitle="Tambah Baru General Setting"
            titleLinks={[RouteTJSL.GeneralSetting]}
        >
            <CardForm formTitle="Tambah Baru General Setting">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama General Setting"
                            placeholder={"Masukan nama general setting"}
                            name="nama_general_setting"
                            onChange={handleChange("nama_general_setting")}
                            value={formState.nama_general_setting}
                            required={true}
                            errorMessage={errors.nama_general_setting}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                        />
                    </div>
                    <div className="col-6">
                        <SelectForm
                            label="Tipe"
                            items={TypeSetting}
                            onChange={handleChange("tipe")}
                            value={formState.tipe}
                            required={true}
                            errorMessage={errors.tipe}
                            addClassLabel="text-primary-pumk fs-8"
                            addClassSelect="fs-9"
                        />
                    </div>
                </div>
                {formState.tipe === "text" && (
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <InputForm
                                type="text"
                                label="Value"
                                placeholder="Masukan value"
                                name="value"
                                onChange={handleChange("value")}
                                value={formState.value}
                                required={true}
                                errorMessage={errors.value}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                            />
                        </div>
                    </div>
                )}
                {formState.tipe === "textarea" && (
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <TextAreaForm
                                label="Value"
                                placeholder="Masukan value"
                                name="value"
                                onChange={handleChange("value")}
                                value={formState.value}
                                required={true}
                                errorMessage={errors.value}
                                addClassLabel="text-primary-tjsl fs-8"
                            />
                        </div>
                    </div>
                )}
                {formState.tipe === "option" && (
                    <div className="row justify-content-center">
                        <div className="col-12">
                            {formState.options.map((opt, idx) => (
                                <div
                                    key={idx}
                                    className="row align-items-center mb-2"
                                >
                                    <div className="col-10">
                                        <InputForm
                                            type="text"
                                            label={
                                                idx === 0
                                                    ? "Value Option"
                                                    : undefined
                                            }
                                            placeholder="Masukan value option"
                                            name={`option_${idx}`}
                                            onChange={handleOptionChange(idx)}
                                            value={opt}
                                            required={true}
                                            errorMessage={errors.value}
                                            addClassLabel="text-primary-tjsl fs-8"
                                            className="fs-9"
                                        />
                                    </div>
                                    {formState.options.length > 1 &&
                                        idx !== 0 && (
                                            <div className="col-2">
                                                <button
                                                    type="button"
                                                    className="btn btn-link text-danger"
                                                    style={{ fontSize: 20 }}
                                                    onClick={() =>
                                                        handleDeleteOption(idx)
                                                    }
                                                    tabIndex={-1}
                                                    aria-label="Hapus Option"
                                                >
                                                    <i className="fa fa-trash" />
                                                </button>
                                            </div>
                                        )}
                                </div>
                            ))}
                            <button
                                type="button"
                                className="btn btn-sm btn-primary mt-2"
                                onClick={handleAddOption}
                            >
                                <i className="fa fa-plus mr-1" />
                                Tambah Option
                            </button>
                        </div>
                    </div>
                )}
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton addClass="fs-8" />
                            <SubmitButton
                                data={{ form: formState, status: "Selesai" }}
                                url={EndPointRouteTJSL.GeneralSettingStore}
                                addClass="ml-2 fs-8"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "nama_general_setting",
                                    "tipe",
                                    formState.tipe === "text" ? "value" : "",
                                    formState.tipe === "textarea"
                                        ? "value"
                                        : "",
                                    formState.tipe === "option"
                                        ? "options"
                                        : "",
                                ].filter(Boolean)}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Create;
