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
    };
}

const Detail = ({ details }: DetailProps) => {    
    const { props } = usePage();

    return (
        <MainTJSL
            header="Partai"
            title="Daftar Partai"
            secondTitle="Lihat Detil Partai"
            titleLinks={[RouteTJSL.Partai]}
        >
            <CardForm formTitle="Lihat Detil Partai">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama Partai"
                            name="nama_partai"
                            value={details.nama}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9 disabled"
                            readOnly={true}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <EditButton label={" Partai"} addClass="ml-2" url={`${RouteTJSL.EditPartai}/${details.id}`}/>
                            <DeleteButton
                                addClass="ml-2"
                                apiUrl={`${EndPointRouteTJSL.PartaiDelete}/${details.id}`}
                                redirectUrl={`${RouteTJSL.Partai}`}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Detail;
