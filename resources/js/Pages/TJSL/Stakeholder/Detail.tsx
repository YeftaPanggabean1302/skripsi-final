import DeleteButton from "@/Components/PUMK/Components/Buttons/DeleteButton";
import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/TJSL/Components/LogHistoryAno/WorkLogHistory";
import VerticalTableTJSL from "@/Components/TJSL/Components/Table/VerticalTableTJSL";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import DetailPUMK from "@/Layouts/Components/DetailPUMK";
import MainTJSL from "@/Layouts/MainTJSL";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import React from "react";

interface Field {
    label: string;
    key: string;
}

interface DetailProps {
    data: any;
    fields: Field[];
    canDelete?: boolean;
}

const Detail = ({ data, fields = [], canDelete = true }: DetailProps) => {
    // Helper to get display value, especially for partai_id/nama_partai
    const getValue = (key: string) => {
        if (key === "partai_id") {
            return data.nama_partai || "-";
        }
        return data[key] ?? "-";
    };

    return (
        <MainTJSL
            header="Stakeholder"
            title="Daftar Stakeholder"
            secondTitle="Lihat Detil Stakeholder"
            titleLinks={[`${RouteTJSL.Stakeholder}`]}
        >
            <DetailPUMK>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}></div>
                    <div className="col-6 d-flex justify-content-end">
                        {PermissionCheck([
                            PermissionTJSL.tjslStakeholderEdit.toString(),
                        ]) && (
                            <EditButton
                                label={" Stakeholder"}
                                addClass="ml-2"
                                url={`${RouteTJSL.EditStakeholder}/${data.id}`}
                            />
                        )}

                        {canDelete &&
                            PermissionCheck([
                                PermissionTJSL.tjslStakeholderDelete.toString(),
                            ]) && (
                                <DeleteButton
                                    addClass="ml-2"
                                    apiUrl={`${RouteTJSL.DeleteStakeholder}/${data.id}`}
                                    redirectUrl={RouteTJSL.Stakeholder}
                                />
                            )}
                    </div>
                    <div className="col-12 mt-3">
                        <CardNoHeader>
                            <div className="col-12 mb-4 pl-0">
                                <label
                                    style={{
                                        color: "var(--primary-pumk)",
                                        fontSize: "x-large",
                                    }}
                                >
                                    <b style={{ color: "var(--blue-navtabs)" }}>
                                        Detil Stakeholder
                                    </b>
                                </label>
                            </div>
                            <VerticalTableTJSL labels={fields} data={data} />
                        </CardNoHeader>
                    </div>
                </div>

                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"Stakeholder"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRouteTJSL.StakeholderHistoryLog}/${data.id}`}
                    />
                </div>
            </DetailPUMK>
        </MainTJSL>
    );
};

export default Detail;
