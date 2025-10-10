import VerticalTableTJSL from "@/Components/TJSL/Components/Table/VerticalTableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import DetailPUMK from "@/Layouts/Components/DetailPUMK";
import MainTJSL from "@/Layouts/MainTJSL";
import React, { useState } from "react";
import { usePage } from "@inertiajs/inertia-react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL"; // Import TableTJSL
import { TableRekapPenyaluranViewColumns } from "@/Modules/TJSL/Data/Table";
import CardSideMenu from "@/Components/TJSL/Components/Cards/CardSideMenu";
import { CardFormWithSubTitle } from "@/Components/TJSL/Components/Cards/CardFormWithSubTitle";

interface Field {
    label: string;
    key: string;
}

interface DetailProps {
    data: any;
    fields: Field[];
    canDelete?: boolean;
    details: {
        id: number;
        jenis: string;
        partai: string;
        komisi: string;
        nama_narahubung: string;
        nomor_kontak_narahubung: string;
        email_narahubung: string;
        nama_wilayah: string;
        jabatan: string;
        nama_lembaga: string;
        nama_pengusul: string;
        nama_pemda: string;
    };
}

const Detail = ({ data, fields = [], canDelete = true }: DetailProps) => {
    const { details: initialDetails } = usePage().props as any as {
        details: DetailProps["details"];
        // Helper to get display value, especially for partai_id/nama_partai
    };

    const [details, setDetails] = React.useState(initialDetails);
    const [activeMenu, setActiveMenu] = React.useState(0);
    const [showDetailCard, setShowDetailCard] = React.useState(false);
    const [detailCardData, setDetailCardData] = React.useState<any>(null);

    const menuItems = [
        {
            title: "Stakeholder",
            description: "Informasi mengenai data dari stakeholder",
        },
        {
            title: "Riwayat Penyaluran",
            description: "Informasi mengenai data dari riwayat penyaluran",
        },
    ];

    return (
        <MainTJSL
            header="Stakeholder"
            title="Daftar Stakeholder"
            secondTitle="Lihat Detil Stakeholder"
            titleLinks={[`${RouteTJSL.ViewStakeholder}`]}
        >
            <DetailPUMK>
                <div className="col-12 pl-0 card card-rounded">
                    <div className="card-body">
                        <div className="col-3 mt-3">
                            <CardSideMenu
                                items={menuItems}
                                onSelect={setActiveMenu}
                            />
                        </div>
                        <div className="col-9 mt-3">
                            {activeMenu === 0 && (
                                <CardFormWithSubTitle
                                    formTitle="Stakeholder"
                                    subTitle="Informasi mengenai data dari stakeholder"
                                    style={{
                                        margin: "5px",
                                        boxShadow:
                                            "rgb(224 224 224 / 0%) 0px 0px 9px 3px, rgba(0, 0, 0, 0.15) 0px 8px 24px",
                                    }}
                                >
                                    <VerticalTableTJSL
                                        labels={fields}
                                        data={data}
                                    />
                                </CardFormWithSubTitle>
                            )}
                            {activeMenu === 1 && (
                                <div
                                    style={{
                                        position: "relative",
                                        width: "100%",
                                        minHeight: "1200px",
                                        overflow: "hidden",
                                    }}
                                >
                                    <div
                                        style={{
                                            position: "absolute",
                                            top: 0,
                                            left: 0,
                                            width: "100%",
                                            transition:
                                                "transform 0.4s cubic-bezier(.4,0,.2,1), opacity 0.4s",
                                            transform: showDetailCard
                                                ? "translateX(-100%)"
                                                : "translateX(0)",
                                            opacity: showDetailCard ? 0 : 1,
                                            zIndex: 1,
                                        }}
                                    >
                                        <CardFormWithSubTitle
                                            formTitle="Riwayat Penyaluran"
                                            subTitle="Informasi mengenai data dari riwayat penyaluran"
                                            style={{
                                                margin: "5px",
                                                boxShadow:
                                                    "rgb(224 224 224 / 0%) 0px 0px 9px 3px, rgba(0, 0, 0, 0.15) 0px 0px 7px",
                                            }}
                                        >
                                            <TableTJSL
                                                linkAdd={`${RouteTJSL.CreateStakeholder}`}
                                                linkDetail={`${RouteTJSL.DetailViewStakeholder}`} // kirim id dari detail, stakeholder.id
                                                columns={
                                                    TableRekapPenyaluranViewColumns
                                                }
                                                apiEndpoint={`${EndPointRouteTJSL.StakeholderDetailView}/${data.id}`}
                                                toCurrencyColumn={[
                                                    "nominal_bantuan_disetujui",
                                                ]}
                                                filterShown={false}
                                                showButtonAdd={false}
                                                showSearch={false}
                                                showStatusFilter={false}
                                                showYearFilter={false}
                                                addStyle={{ whiteSpace: "nowrap" }}
                                                yearFormatColumn={["tahun_penyaluran"]}
                                            />
                                        </CardFormWithSubTitle>
                                    </div>
                                    <div
                                        style={{
                                            position: "absolute",
                                            top: 0,
                                            left: 0,
                                        }}
                                    ></div>
                                    <div
                                        style={{
                                            position: "absolute",
                                            top: 0,
                                            left: 0,
                                            width: "100%",
                                            transition:
                                                "transform 0.4s cubic-bezier(.4,0,.2,1), opacity 0.4s",
                                            transform: showDetailCard
                                                ? "translateX(0)"
                                                : "translateX(100%)",
                                            opacity: showDetailCard ? 1 : 0,
                                            zIndex: 2,
                                        }}
                                    ></div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </DetailPUMK>
        </MainTJSL>
    );
};

export default Detail;
