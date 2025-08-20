import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import VerticalTablePUMK from "@/Components/PUMK/Components/Table/VerticalTablePUMK";
import DownloadButton from "@/Components/TJSL/Components/Buttons/DownloadButton";
import UpdateStatusButton from "@/Components/TJSL/Components/Buttons/LembagaPenerimaBantuan/UpdateStatusButton";
import UploadDokumenButton from "@/Components/TJSL/Components/Buttons/LembagaPenerimaBantuan/UploadDokumenButton";
import DragnDropFileInputForm from "@/Components/TJSL/Components/Forms/DragnDropFileInputForm";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import DetailPUMK from "@/Layouts/Components/DetailPUMK";
import CardSideMenu from "@/Components/TJSL/Components/Cards/CardSideMenu";
import MainTJSL from "@/Layouts/MainTJSL";
import React from "react";
import { usePage } from "@inertiajs/inertia-react";
import axios from "axios";
import { CardFormWithSubTitle } from "@/Components/TJSL/Components/Cards/CardFormWithSubTitle";
import VerticalTableTJSL from "@/Components/PUMK/Components/Table/VerticalTableTJSL";
import TableDetail from "@/Components/TJSL/Components/Table/SPM_PUM/TableDetail";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import TableReminderCovenantTJSL from "@/Components/TJSL/Components/Table/TableReminderCovenantTJSL";
import { TableLembagaPenerimaBantuanViewOnlyDetailColumns } from "@/Modules/TJSL/Data/Table";
import TableDetailView from "@/Components/TJSL/Components/Table/LembagaPenerimaBantuan/TableDetailView";
import CardDetailTableProgress from "@/Components/TJSL/Components/Buttons/LembagaPenerimaBantuan/CardDetailTableProgress";

interface DetailProps {
    details: {
        id: number;
        nama: string;
        alamat: string;
        deskripsi: string;
        npwp: string;
        nib: string;
        nama_pic: string;
        nomor_kontak_pic: string;
        email: string;
        nama_bank: string;
        nama_akun_rekening: string;
        nomor_rekening: string;
        provinsi: string;
        kabupaten_kota: string;
        dokument: string;
        kriteria: string;
        cabang_bank: string;
        created_at: string;
        status: {
            id: number;
            status: string;
        };
        wilayah: {
            id: number;
            nama: string;
        };
        kriteria_lembaga_penyalur: {
            id: number;
            kriteria: string;
        };
    };
}

interface ProposalSelectProps {
    id: number;
}

const Detail = () => {
    const { details: initialDetails, statuses } = usePage().props as any as {
        details: DetailProps["details"];
        statuses: any;
    };

    const [details, setDetails] = React.useState(initialDetails);
    const [activeMenu, setActiveMenu] = React.useState(0);
    const [showDetailCard, setShowDetailCard] = React.useState(false);
    const [detailCardData, setDetailCardData] = React.useState<any>(null);
    const [proposalId, setProposalId] = React.useState<any>(null);

    // Function to refresh details from backend
    const refreshDetails = async () => {
        try {
            const res = await axios.post(
                `${EndPointRouteTJSL.LembagaPenerimaRefreshDetail}/${details.id}`,
            );

            // Inertia returns a full page, so extract the props
            if (res.data) {
                setDetails(res.data.details);
            }
        } catch (e) {
            // Optionally handle error
        }
    };

    const refreshProgressDokumentasi = async (id: number) => {
        setProposalId((prev: any) => ({
            ...prev,
            id: id,
        }));
    };

    // Function to refresh card data
    const refreshCardData = async () => {
        try {
        } catch (e) {}
    };

    const menuItems = [
        {
            title: "Lembaga Penerima Bantuan",
            description:
                "Informasi mengenai data dari lembaga penerima bantuan",
        },
        {
            title: "Riwayat Penyaluran",
            description: "Informasi mengenai data dari riwayat penyaluran",
        },
        {
            title: "Covenant",
            description: "Informasi mengenai data dari proposal",
        },
    ];

    return (
        <MainTJSL
            header="Lembaga Penerima Bantuan"
            title="Daftar Lembaga Penerima Bantuan"
            secondTitle="Lihat Detil Lembaga Penerima Bantuan"
            titleLinks={[`${RouteTJSL.ViewLembagaPenerimaBantuan}`]}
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
                                    formTitle="Lembaga Penerima Bantuan"
                                    subTitle="Informasi mengenai data dari lembaga penerima bantuan"
                                    style={{
                                        margin: "5px",
                                        boxShadow:
                                            "rgb(224 224 224 / 0%) 0px 0px 9px 3px, rgba(0, 0, 0, 0.15) 0px 8px 24px",
                                    }}
                                >
                                    <VerticalTableTJSL
                                        labels={[
                                            {
                                                label: "Nama",
                                                key: "nama_lembaga_penerima_bantuan",
                                            },
                                            {
                                                label: "Alamat",
                                                key: "alamat_lembaga",
                                            },
                                            {
                                                label: "Deskripsi",
                                                key: "deskripsi",
                                            },
                                            {
                                                label: "NPWP",
                                                key: "npwp",
                                            },
                                            {
                                                label: "NIB",
                                                key: "nib",
                                            },
                                            {
                                                label: "Nama Akun Rekening",
                                                key: "nama_akun_rekening",
                                            },
                                            {
                                                label: "Nomor Rekening",
                                                key: "nomor_rekening",
                                            },
                                            {
                                                label: "Nama Bank",
                                                key: "nama_bank",
                                            },
                                            {
                                                label: "Cabang Bank",
                                                key: "cabang_bank",
                                            },
                                            {
                                                label: "Nama PIC PT SMI",
                                                key: "nama_pic_pt_smi",
                                            },
                                            {
                                                label: "Tahun Registrasi Lembaga Penerima Bantuan",
                                                key: "tahun_registrasi_lembaga_penerima_bantuan",
                                            },
                                            {
                                                label: "Status Lembaga",
                                                key: "status_lembaga",
                                            },
                                        ]}
                                        data={{
                                            nama_lembaga_penerima_bantuan:
                                                details.nama,
                                            alamat_lembaga: details.alamat,
                                            deskripsi: details.deskripsi,
                                            npwp: details.npwp,
                                            nib: details.nib,
                                            nama_akun_rekening:
                                                details.nama_akun_rekening
                                                    ? details.nama_akun_rekening.slice(
                                                          0,
                                                          3,
                                                      ) + "***"
                                                    : "-",
                                            nomor_rekening:
                                                details.nomor_rekening
                                                    ? "***" +
                                                      details.nomor_rekening.slice(
                                                          -3,
                                                      )
                                                    : "-",
                                            nama_bank: details.nama_bank,
                                            cabang_bank: details.cabang_bank,
                                            nama_pic_pt_smi: details.nama_pic,
                                            nomor_kontak_pic:
                                                details.nomor_kontak_pic,
                                            email: details.email,
                                            kota_kabupaten:
                                                details.kabupaten_kota,
                                            provinsi: details.provinsi,
                                            wilayah: details.wilayah.nama,
                                            tahun_registrasi_lembaga_penerima_bantuan:
                                                details.created_at.split(
                                                    "-",
                                                )[0],
                                            status_lembaga:
                                                details
                                                    .kriteria_lembaga_penyalur
                                                    ?.kriteria || "-",
                                        }}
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
                                            <TableDetailView
                                                showButtonAdd={false}
                                                showSearch={false}
                                                showYearFilter={false}
                                                showStatusFilter={false}
                                                linkDetail={`${RouteTJSL.DetailBast}`}
                                                columns={
                                                    TableLembagaPenerimaBantuanViewOnlyDetailColumns
                                                }
                                                apiEndpoint={`${EndPointRouteTJSL.LembagaPenerimaGetDataProposalViewOnly}/${details.id}`}
                                                dateFormatColumn={["tanggal"]}
                                                toCurrencyColumn={[
                                                    "nominal_bantuan_disetujui",
                                                ]}
                                                showRangedDateFilter={false}
                                                showLembagaFilter={false}
                                                showAllLembagaFilter={false}
                                                textNoWrapDot={[
                                                    "program_kegiatan",
                                                ]}
                                                onActionClick={(rowData) => {
                                                    refreshProgressDokumentasi(
                                                        rowData.id,
                                                    );
                                                    setDetailCardData(rowData);
                                                    setShowDetailCard(true);
                                                }}
                                            />
                                        </CardFormWithSubTitle>
                                    </div>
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
                                    >
                                        <CardFormWithSubTitle
                                            formTitle={
                                                "Progress Dokumentasi Penyaluran"
                                            }
                                            subTitle="Informasi mengenai data progress dokumentasi penyaluran"
                                            style={{
                                                margin: "5px",
                                                boxShadow:
                                                    "rgb(224 224 224 / 0%) 0px 0px 9px 3px, rgba(0, 0, 0, 0.15) 0px 0px 7px",
                                                transition: "none",
                                                transform: "none",
                                            }}
                                            showBackButton={
                                                <button
                                                    className="btn btn-link p-0"
                                                    style={{
                                                        border: "none",
                                                        background: "none",
                                                    }}
                                                    onClick={() => {
                                                        setShowDetailCard(
                                                            false,
                                                        );
                                                        setDetailCardData(null);
                                                    }}
                                                >
                                                    <i
                                                        className="fa fa-arrow-left"
                                                        style={{
                                                            color: "var(--primary-tjsl)",
                                                        }}
                                                    ></i>
                                                </button>
                                            }
                                        >
                                            <CardDetailTableProgress
                                                onRefresh={refreshCardData}
                                                proposalId={proposalId}
                                            />
                                        </CardFormWithSubTitle>
                                    </div>
                                </div>
                            )}
                            {activeMenu === 2 && (
                                <CardNoHeader>
                                    {/* Card 3 content */}
                                    Covenant Card
                                </CardNoHeader>
                            )}
                        </div>
                    </div>
                </div>
            </DetailPUMK>
        </MainTJSL>
    );
};

export default Detail;
