import DeleteButton from "@/Components/TJSL/Components/Buttons/DeleteButton";
import DownloadButton from "@/Components/TJSL/Components/Buttons/DownloadButton";
import EditButton from "@/Components/TJSL/Components/Buttons/EditButton";
import EditPicButton from "@/Components/TJSL/Components/Buttons/EditPicButton";
import CardNoHeader from "@/Components/TJSL/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/TJSL/Components/LogHistoryAno/WorkLogHistory";
import VerticalTableTJSL from "@/Components/TJSL/Components/Table/VerticalTableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import DetailTJSL from "@/Layouts/Components/DetailTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import React from "react";
import { usePage } from "@inertiajs/inertia-react";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";
import TableDetail from "@/Components/TJSL/Components/Table/SPM_PUM/TableDetail";
import DecisionButton from "@/Components/TJSL/Components/Buttons/DecisionButton";

const Detail = () => {
    const { details, termin_detail, picOptions = [] } = usePage().props as any;
    return (
        <MainTJSL
            header="SPM/PUM"
            title="Daftar SPM/PUM"
            secondTitle="Lihat Detil SPM/PUM"
            titleLinks={[`${RouteTJSL.SPM_PUM}`, "Detail SPM/PUM"]}
        >
            <DetailTJSL>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status SPM/PUM : </label>
                        {details?.status === "Draft" ? (
                            <button
                                type="button"
                                className="badge badge-warning-tjsl ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Draft
                            </button>
                        ) : details?.status === "Diproses" ? (
                            <button
                                type="button"
                                className="badge badge-secondary-tjsl ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                {details.status}
                            </button>
                        ) : (
                            <button
                                type="button"
                                className="badge badge-success-tjsl ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                {details?.status}
                            </button>
                        )}
                    </div>
                    <div className="col-6 d-flex justify-content-end">
                        <DownloadButton
                            url={`${EndPointRouteTJSL.SPM_PUMDownload}/${details.id}`}
                        />

                        {PermissionCheck([
                            PermissionTJSL.tjslSpmPumChangePic.toString(),
                        ]) ? (
                            <EditPicButton
                                addClass="ml-2"
                                url={`${EndPointRouteTJSL.SPM_PUMEditPic}/${details.id}`}
                                picOptions={picOptions}
                                currentPic={details.pic_pt_smi}
                            />
                        ) : (
                            <>
                                {PermissionCheck([
                                    PermissionTJSL.tjslSpmPumEdit.toString(),
                                ]) && (
                                        <EditButton
                                            label={" SPM/PUM"}
                                            addClass="ml-2"
                                            url={`${RouteTJSL.EditSPM_PUM}/${details.id}`}
                                        />
                                    )}
                                {PermissionCheck([
                                    PermissionTJSL.tjslSpmPumDelete.toString(),
                                ]) &&
                                    details?.status === "Draft" && (
                                        <DeleteButton
                                            addClass="ml-2"
                                            apiUrl={`${EndPointRouteTJSL.SPM_PUMDelete}/${details.id}`}
                                            redirectUrl={`${RouteTJSL.SPM_PUM}`}
                                        />
                                    )}
                            </>
                        )}

                        {PermissionCheck([
                            PermissionTJSL.tjslSpmPumApprove.toString(),
                        ]) && (
                            <DecisionButton
                                addClass="ml-2"
                                url={`${RouteTJSL.DecisionSPM_PUM}/${details.id}`}
                            />
                        )}
                    </div>
                    <div className="col-12 mt-3">
                        <CardNoHeader>
                            <div className="col-12 mb-4 pl-0">
                                <label
                                    style={{
                                        color: "var(--primary-tjsl)",
                                        fontSize: "x-large",
                                    }}
                                >
                                    <b style={{ color: "var(--blue-navtabs)" }}>
                                        Detil SPM/PUM
                                    </b>
                                </label>
                            </div>
                            <VerticalTableTJSL
                                labels={[
                                    { label: "Tahun Penyaluran", key: "tahun" },
                                    {
                                        label: "Nomor Proposal",
                                        key: "no_proposal",
                                    },
                                    {
                                        label: "Nama File Assessment",
                                        key: "nama_file_assessment",
                                    },
                                    {
                                        label: "Nilai Pencairan",
                                        key: "nilai_pencairan",
                                    },
                                    {
                                        label: "Program Kegiatan",
                                        key: "program_kegiatan",
                                    },
                                    {
                                        label: "Sektor TJSL",
                                        key: "sektor_tjsl",
                                    },
                                    {
                                        label: "Nama PIC PT SMI",
                                        key: "pic_pt_smi",
                                    },
                                ]}
                                data={details}
                                toCurrencyColumn={["nilai_pencairan"]}
                            />
                            <div
                                className="col-12 px-1 mb-1 text-center"
                                style={{
                                    overflow: "hidden",
                                    paddingLeft: "1.1em",
                                }}
                            >
                                <svg
                                    width="100%"
                                    height="1"
                                    viewBox="0.5 0 90 1.6"
                                    preserveAspectRatio="none"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <line
                                        y1="0.5"
                                        x2="100"
                                        y2="0.5"
                                        stroke="#C6C6C9"
                                        strokeDasharray="1 1"
                                    />
                                </svg>
                            </div>
                            <div className="col-12 px-0">
                                <TableDetail
                                    numberOfRows={details?.termin}
                                    initialData={termin_detail}
                                    readOnly
                                />
                            </div>
                        </CardNoHeader>
                    </div>
                </div>

                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"SPM/PUM"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRouteTJSL.SPM_PUMHistoryLog}/${details?.id ?? 1
                            }`}
                    />
                </div>
            </DetailTJSL>
        </MainTJSL>
    );
};

export default Detail;
