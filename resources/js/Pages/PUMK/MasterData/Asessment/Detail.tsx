import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import DownloadButton from "@/Components/PUMK/Components/Buttons/DownloadButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import { RoutePUMK } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";

interface DetailProps {
    details: {
        status: string;
        id: number;
    };
}

const Detail = ({ details }: DetailProps) => {
    return (
        <MainPUMK title="Memo Penyalur" secondTitle="Detail Memo Penyalur">
            <div className="col-10">
                <div className="col-6">
                    <label>Status Proposal : </label>
                    {details.status == "draft" ? (
                        <button
                            type="button"
                            className="btn btn-secondary btn-sm ml-2"
                        >
                            Draft Proposal
                        </button>
                    ) : (
                        <button
                            type="button"
                            className="btn btn-success btn-sm ml-2"
                        >
                            Proposal Selesai
                        </button>
                    )}
                </div>
                <div className="col-6 d-flex justify-content-end">
                    <DownloadButton />
                    <EditButton
                        label={"Memo Penyaluran"}
                        addClass="ml-2"
                        url={`${RoutePUMK.EditAssessment}/${details.id}`}
                    />
                    <DeleteButton addClass="ml-2" />
                </div>
                <div className="col-12 mt-3">
                    <CardNoHeader>
                        <></>
                    </CardNoHeader>
                </div>
            </div>
            <div className="col-2"></div>
        </MainPUMK>
    );
};

export default Detail;
