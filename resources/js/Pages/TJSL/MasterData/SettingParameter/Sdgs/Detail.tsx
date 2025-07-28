import { BackButton } from "@/Components/PUMK/Components/Buttons/BackButton";
import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import ImageShow from "@/Components/TJSL/Components/images/ImageShow";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { usePage } from "@inertiajs/inertia-react";
import React, { useState, useEffect } from "react";

interface DetailProps {
    details: {
        id: number;
        nama: string;
        image_url?: string;
        status: string;
    };
    disableButtonDelete: boolean;
}

const Detail = ({ details, disableButtonDelete }: DetailProps) => {

    return (
        <MainTJSL
            header="SDGs"
            title="Daftar SDGs"
            secondTitle="Lihat Detil SDGs"
            titleLinks={[RouteTJSL.Sdgs]}
        >
            <CardForm formTitle="Lihat Detil SDGs">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama SDGs"
                            name="sdgs"
                            value={details.nama}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9 disabled"
                            readOnly={true}
                        />
                    </div>
                    <div className="col-6 text-center">
                        <ImageShow
                            imageUrl={details.image_url}
                            alt="SDGs Image"
                            label="Gambar SDGs"
                            addClassLabel="text-primary-tjsl fs-8"
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Status"
                            name="status"
                            value={details.status}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
                        />
                    </div>
                    <div className="col-6">
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <BackButton redirect={RouteTJSL.Sdgs} />
                            <EditButton label={" SDGs"} addClass="ml-2" url={`${RouteTJSL.EditSdgs}/${details.id}`} />
                            {disableButtonDelete ? null : (<DeleteButton
                                addClass="ml-2"
                                apiUrl={`${EndPointRouteTJSL.SdgsDelete}/${details.id}`}
                                redirectUrl={`${RouteTJSL.Sdgs}`}
                                disabled={disableButtonDelete}
                            />)}
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Detail;
