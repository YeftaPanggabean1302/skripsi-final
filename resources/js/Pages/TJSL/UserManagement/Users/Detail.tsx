import EditButton from "@/Components/TJSL/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/TJSL/Components/Cards/CardNoHeader";
import VerticalTableTJSL from "@/Components/TJSL/Components/Table/VerticalTableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import DetailTJSL from "@/Layouts/Components/DetailTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import React from "react";
import { usePage } from "@inertiajs/inertia-react";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";

const Detail = () => {
    const { details } = usePage().props as any;

    return (
        <MainTJSL
            header="Pengguna"
            title="Daftar Pengguna"
            secondTitle="Lihat Detil Pengguna"
            titleLinks={[`${RouteTJSL.Users}`, "Detail Pengguna"]}
        >
            <DetailTJSL>
                <div className="col-12 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}></div>
                    <div className="col-6 d-flex justify-content-end">
                        {PermissionCheck([
                            PermissionTJSL.detailUser.toString(),
                        ]) && (
                            <EditButton
                                label="Pengguna"
                                addClass="ml-2"
                                url={`${RouteTJSL.EditUser}/${details.id}`}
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
                                        Detil Pengguna
                                    </b>
                                </label>
                            </div>
                            <VerticalTableTJSL
                                labels={[
                                    { label: "Name", key: "name" },
                                    { label: "Email", key: "email" },
                                    { label: "Username", key: "username" },
                                    { label: "Divisi", key: "division" },
                                    {
                                        label: "Posisi",
                                        key: "posisi",
                                    },
                                    {
                                        label: "Nomor Telepon",
                                        key: "phone_numbers",
                                    },
                                    {
                                        label: "Nomor WhatsApp",
                                        key: "whatsapp_number",
                                    },
                                    {
                                        label: "Status",
                                        key: "status",
                                    },
                                ]}
                                data={details}
                            />
                        </CardNoHeader>
                    </div>
                </div>
            </DetailTJSL>
        </MainTJSL>
    );
};

export default Detail;
