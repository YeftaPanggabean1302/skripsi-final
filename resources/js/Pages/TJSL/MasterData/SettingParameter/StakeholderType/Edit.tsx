import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import React, { useState } from "react";

interface IFormState {
    id: number;
    nama: string;
}

interface IEditProps {
    details: {
        id: number;
        nama: string;
    };
}

const Edit = ({ details }: IEditProps) => {
    const [formState, setFormState] = useState<IFormState>({
        id: details.id,
        nama: details.nama
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama: null,
    });

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const handleChange = (key: keyof IFormState) => (value: string | number) => {
        setFormState((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };

    return (
        <MainTJSL
            header="Jenis Stakeholder"
            title="Daftar Jenis Stakeholder"
            secondTitle="Edit Jenis Stakeholder"
            titleLinks={[RouteTJSL.StakeholderType]}
            hasSecondTitle={true}
        >
            <CardForm formTitle="Edit Jenis Stakeholder">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama Jenis Stakeholder"
                            placeholder={"Masukan nama jenis stakeholder"}
                            name="nama"
                            onChange={handleChange("nama")}
                            value={formState.nama}
                            required={true}
                            errorMessage={errors.nama}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            maxLength={150}
                        />
                    </div>
                    <div className="col-6"></div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton
                                addClass="mr-2"
                                redirect={RouteTJSL.StakeholderType}
                            />
                            <SubmitButton
                                data={{ form: formState, status: "Selesai" }}
                                url={EndPointRouteTJSL.StakeholderTypeUpdate}
                                addClass="ml-2 fs-8"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "nama",
                                ]}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Edit;
