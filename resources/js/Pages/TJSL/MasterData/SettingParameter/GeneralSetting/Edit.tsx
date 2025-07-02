import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import SelectForm from "@/Components/TJSL/Components/Forms/SelectForms";
import TextAreaForm from "@/Components/TJSL/Components/Forms/TextAreaForm";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import React, { useState } from "react";

interface IFormState {
    id: number;
    name: string;
    type: string;
    value: string;
    options: string[];
}

interface IEditProps {
    details: {
        id: number;
        name: string;
        type?: string;
        value?: string;
        options?: string[];
    };
}

const Edit = ({ details }: IEditProps) => {
    const [formState, setFormState] = useState<IFormState>({
        id: details.id,
        name: details.name,
        type: details.type || "",
        value: details.value || "",
        options: details.options || [""],
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_general_setting: null,
        type: null,
        value: null,
        options: null,
    });

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const handleChange =
        (key: keyof IFormState) => (value: string | number) => {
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
            secondTitle={["Lihat General Setting", "Edit General Setting"]}
            titleLinks={[
                RouteTJSL.GeneralSetting,
                `${RouteTJSL.DetailGeneralSetting}/${formState.id}`,
            ]}
        >
            <CardForm formTitle="Edit General Setting">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama General Setting"
                            placeholder={"Masukan nama general setting"}
                            name="nama_general_setting"
                            onChange={handleChange("name")}
                            value={formState.name}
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
                            onChange={handleChange("type")}
                            value={formState.type}
                            required={true}
                            errorMessage={errors.type}
                            addClassLabel="text-primary-pumk fs-8"
                            addClassSelect="fs-9"
                        />
                    </div>
                </div>
                {formState.type === "text" && (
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
                {formState.type === "textarea" && (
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
                {formState.type === "option" && (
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
                            <CancelButton
                                addClass="mr-2"
                                redirect={`${RouteTJSL.DetailGeneralSetting}/${details.id}`}
                            />
                            <SubmitButton
                                data={{ form: formState, status: "Selesai" }}
                                url={EndPointRouteTJSL.GeneralSettingUpdate}
                                addClass="ml-2 fs-8"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "name",
                                    "type",
                                    formState.type === "text" ? "value" : "",
                                    formState.type === "textarea"
                                        ? "value"
                                        : "",
                                    formState.type === "option"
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

export default Edit;
