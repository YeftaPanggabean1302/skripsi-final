import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import ActivateButton from "@/Components/PUMK/Components/Buttons/Notifikasi/ActivateButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import VerticalTablePUMK from "@/Components/PUMK/Components/Table/VerticalTablePUMK";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import DetailPUMK from "@/Layouts/Components/DetailPUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { formatSnakeCase, Ucfirst } from "@/Utils/StringUtils";
import React from "react";

interface DetailProps {
    details: {
        id: number;
        status: string;
        media: string;
        modul: string;
        subject: string;
        trigger: string;
        to: string;
        cc: string;
        bcc: string;
        message: string;
    };
}

const Detail = ({ details }: DetailProps) => {
    return (
        <MainPUMK
            header="Notifikasi"
            title="Daftar Notifikasi"
            secondTitle="Lihat Detil Notifikasi"
            titleLinks={[`${RoutePUMK.Notifikasi}`]}
        >
            <DetailPUMK>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status Notifikasi : </label>
                        {details.status == "draft" ? (
                            <button
                                type="button"
                                className="badge badge-warning-pumk ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Draft
                            </button>
                        ) : details.status == "inactive" ? (
                            <button
                                type="button"
                                className="badge badge-danger-pumk ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Non Aktif
                            </button>
                        ) : (
                            <button
                                type="button"
                                className="badge badge-success-pumk ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Aktif
                            </button>
                        )}
                    </div>

                    <div className="col-6 d-flex justify-content-end">
                        {PermissionCheck([
                            PermissionPUMK.pumkNotifikasiEdit.toString(),
                        ]) && (
                            <EditButton
                                label={"Notifikasi"}
                                addClass="ml-2"
                                url={`${RoutePUMK.NotifikasiEdit}/${details.id}`}
                            />
                        )}

                        {PermissionCheck([
                            PermissionPUMK.pumkNotifikasiDelete.toString(),
                        ]) && (
                            <DeleteButton
                                addClass="ml-2"
                                apiUrl={`${EndPointRoutePumk.NotifikasiDelete}/${details.id}`}
                                redirectUrl={`${RoutePUMK.Notifikasi}`}
                            />
                        )}

                        <ActivateButton
                            addClass="ml-2"
                            apiUrl={`${EndPointRoutePumk.NotifikasiActivate}/${details.id}`}
                            redirectUrl={`${RoutePUMK.NotifikasiDetail}/${details.id}`}
                            currentStatus={details.status}
                        />
                    </div>

                    <div className="col-12 mt-3">
                        <CardNoHeader addClass="mt-3">
                            <div className="col-12 mb-4 pl-0">
                                <label
                                    style={{
                                        color: "var(--primary-pumk)",
                                        fontSize: "x-large",
                                    }}
                                >
                                    <b>Detil Notifikasi</b>
                                </label>
                            </div>
                            <div className="col-12 p-0">
                                <div className="tabbable-line">
                                    <ul className="nav nav-tabs ">
                                        <li className={"active"}>
                                            <a
                                                href="#tab_default_1"
                                                data-toggle="tab"
                                            >
                                                {details.media == "email"
                                                    ? "Informasi Email"
                                                    : "Informasi System"}
                                            </a>
                                        </li>
                                    </ul>
                                    <div className="tab-content">
                                        <div
                                            className="tab-pane active"
                                            id="tab_default_1"
                                        >
                                            <VerticalTablePUMK
                                                labels={[
                                                    {
                                                        label: "Media",
                                                        key: "media",
                                                    },
                                                    {
                                                        label: "Modul",
                                                        key: "modul",
                                                    },
                                                    {
                                                        label: "Subject",
                                                        key: "subject",
                                                    },
                                                    {
                                                        label: "Trigger",
                                                        key: "trigger",
                                                    },
                                                    {
                                                        label: "To",
                                                        key: "to",
                                                    },
                                                    {
                                                        label: "CC",
                                                        key: "cc",
                                                    },
                                                    {
                                                        label: "BCC",
                                                        key: "bcc",
                                                    },
                                                    {
                                                        label: "Body",
                                                        key: "body",
                                                    },
                                                ]}
                                                data={{
                                                    media: Ucfirst(
                                                        details.media,
                                                    ),
                                                    modul: formatSnakeCase(
                                                        details.modul,
                                                    ),
                                                    subject: details.subject,
                                                    trigger: Ucfirst(
                                                        details.trigger,
                                                    ),
                                                    to: details.to,
                                                    cc: details.cc,
                                                    bcc: details.bcc,
                                                    body: details.message,
                                                }}
                                                htmlColumn={["body"]}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardNoHeader>
                    </div>
                </div>
                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"Notifikasi"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRoutePumk.NotifikasiGetHistory}/${details.id}`}
                    />
                </div>
            </DetailPUMK>
        </MainPUMK>
    );
};

export default Detail;
