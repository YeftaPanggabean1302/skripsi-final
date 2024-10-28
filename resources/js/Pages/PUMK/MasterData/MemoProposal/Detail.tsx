import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import DownloadButton from "@/Components/PUMK/Components/Buttons/DownloadButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistory/WorkLogHistory";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";

const Detail = () => {
    return (
        <MainPUMK title="Memo Penyalur" secondTitle="Detail Memo Penyalur">
            <div className="col-9">
                <div className="col-6">
                    <label>Status Proposal : </label>
                    <button
                        type="button"
                        className="btn btn-secondary btn-sm ml-2"
                    >
                        Draft Proposal
                    </button>
                </div>
                <div className="col-6 d-flex justify-content-end">
                    <DownloadButton />
                    <EditButton label={"Memo Penyaluran"} addClass="ml-2" />
                    <DeleteButton addClass="ml-2" />
                </div>
                <div className="col-12 mt-3">
                    <CardNoHeader>
                        <></>
                    </CardNoHeader>
                </div>
            </div>
            <div className="col-3">
                <WorkLogHistory />
            </div>
        </MainPUMK>
    );
};

export default Detail;
