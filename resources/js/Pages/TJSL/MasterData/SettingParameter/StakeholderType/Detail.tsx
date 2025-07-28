import { BackButton } from "@/Components/PUMK/Components/Buttons/BackButton";
import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { usePage } from "@inertiajs/inertia-react";
import React, { useState, useEffect } from "react";

interface DetailProps {
    details: {
        id: number;
        nama: string;
        status: string;
    };
    disableButtonDelete: boolean;
}

const Detail = ({ details, disableButtonDelete }: DetailProps) => {

    return (
        <MainTJSL
            header="Jenis Stakeholder"
            title="Daftar Jenis Stakeholder"
            secondTitle="Lihat Detil Jenis Stakeholder"
            titleLinks={[RouteTJSL.StakeholderType]}
        >
            <CardForm formTitle="Lihat Detil Jenis Stakeholder">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama Jenis Stakeholder"
                            name="nama_jenis_stakeholder"
                            value={details.nama}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9 disabled"
                            readOnly={true}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Status"
                            name="status"
                            value={details.status}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9 disabled"
                            readOnly={true}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <BackButton redirect={RouteTJSL.StakeholderType} />
                            <EditButton label={" Jenis Stakeholder"} addClass="ml-2" url={`${RouteTJSL.EditStakeholderType}/${details.id}`} />
                            {disableButtonDelete ? null : (<DeleteButton
                                addClass="ml-2"
                                apiUrl={`${EndPointRouteTJSL.StakeholderTypeDelete}/${details.id}`}
                                redirectUrl={`${RouteTJSL.StakeholderType}`}
                                disabled={disableButtonDelete} // Assuming ID 1 is a default or protected type
                            />)}
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Detail;
