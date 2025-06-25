import { BackButton } from "@/Components/PUMK/Components/Buttons/BackButton";
import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import SelectForm from "@/Components/TJSL/Components/Forms/SelectForms";
import TextAreaForm from "@/Components/TJSL/Components/Forms/TextAreaForm";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import React from "react";

interface DetailProps {
    details: {
        id: number;
        name: string;
        type?: string;
        value?: string;
        options?: string[];
    };
    disableButtonDelete: boolean;
}

const Detail = ({ details, disableButtonDelete }: DetailProps) => {
    return (
        <MainTJSL
            header="General Setting"
            title="Daftar General Setting"
            secondTitle="Lihat Detil General Setting"
            titleLinks={[RouteTJSL.GeneralSetting]}
        >
            <CardForm formTitle="Lihat Detil General Setting">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama General Setting"
                            name="name"
                            value={details.name}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9 disabled"
                            readOnly={true}
                        />
                    </div>
                    {details.type && (
                        <div className="col-6">
                            <SelectForm
                                label="Tipe"
                                items={[
                                    { value: "text", label: "text" },
                                    { value: "textarea", label: "textarea" },
                                    { value: "option", label: "option" }
                                ]}
                                value={details.type}
                                disabled={true}
                                addClassLabel="text-primary-pumk fs-8"
                                addClassSelect="fs-9 disabled"
                            />
                        </div>
                    )}
                </div>
                {details.type === "text" && details.value && (
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <InputForm
                                type="text"
                                label="Value"
                                name="value"
                                value={details.value}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9 disabled"
                                readOnly={true}
                            />
                        </div>
                    </div>
                )}
                {details.type === "textarea" && details.value && (
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <TextAreaForm
                                label="Value"
                                name="value"
                                value={details.value}
                                addClassLabel="text-primary-tjsl fs-8"
                                readOnly={true}
                            />
                        </div>
                    </div>
                )}
                {details.type === "option" && details.options && details.options.length > 0 && (
                    <div>
                        {details.options.map((opt, idx) => (
                            <div className="row justify-content-center">
                                <div className="col-12">
                                    <InputForm
                                        key={idx}
                                        type="text"
                                        label={idx === 0 ? "Value Option" : undefined}
                                        name={`option_${idx}`}
                                        value={opt}
                                        addClassLabel="text-primary-tjsl fs-8"
                                        className="fs-9 disabled mb-1"
                                        readOnly={true}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <BackButton redirect={RouteTJSL.GeneralSetting} />
                            <EditButton label={" General Setting"} addClass="ml-2" url={`${RouteTJSL.EditGeneralSetting}/${details.id}`} />
                            {disableButtonDelete ? null : (
                                <DeleteButton
                                    addClass="ml-2"
                                    apiUrl={`${EndPointRouteTJSL.GeneralSettingDelete}/${details.id}`}
                                    redirectUrl={`${RouteTJSL.GeneralSetting}`}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Detail;
