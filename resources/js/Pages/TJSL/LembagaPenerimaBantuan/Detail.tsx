import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import DetailPUMK from "@/Layouts/Components/DetailPUMK";
import CardSideMenu from "@/Components/TJSL/Components/Cards/CardSideMenu";
import MainTJSL from "@/Layouts/MainTJSL";
import React from "react";
import { usePage } from "@inertiajs/inertia-react";
import { CardFormWithSubTitle } from "@/Components/TJSL/Components/Cards/CardFormWithSubTitle";
import VerticalTableTJSL from "@/Components/PUMK/Components/Table/VerticalTableTJSL";
import {
    TableColumnCovenantView,
    TableColumnCovenantViewOnly,
    TableLembagaPenerimaBantuanViewOnlyDetailColumns,
} from "@/Modules/TJSL/Data/Table";
import TableDetailView from "@/Components/TJSL/Components/Table/LembagaPenerimaBantuan/TableDetailView";
import CardDetailTableProgress from "@/Components/TJSL/Components/Buttons/LembagaPenerimaBantuan/CardDetailTableProgress";
import Axios from "axios";
import { Table } from "antd";
import TableReminderCovenantTJSL from "@/Components/TJSL/Components/Table/TableReminderCovenantTJSL";
import { CardNested } from "@/Components/TJSL/Components/Cards/CardNested";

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

const Detail = () => {
    const { details: initialDetails, statuses } = usePage().props as any as {
        details: DetailProps["details"];
        statuses: any;
    };

    const [details, setDetails] = React.useState(initialDetails);
    const [activeMenu, setActiveMenu] = React.useState(0);
    // Replace shared state with per-menu states
    const [showRiwayatDetailCard, setShowRiwayatDetailCard] =
        React.useState(false);
    const [showCovenantDetailCard, setShowCovenantDetailCard] =
        React.useState(false);
    const [detailCardData, setDetailCardData] = React.useState<any>(null);
    const [proposalId, setProposalId] = React.useState<any>(null);

    // Flexible height for activeMenu === 1
    const riwayatListRef = React.useRef<HTMLDivElement>(null);
    const riwayatDetailRef = React.useRef<HTMLDivElement>(null);
    const [riwayatHeight, setRiwayatHeight] = React.useState<number>(0);
    // bump this when the detail content changes to re-measure height
    const [riwayatContentVersion, setRiwayatContentVersion] =
        React.useState<number>(0);

    // Flexible height for activeMenu === 2 (Covenant)
    const covenantListRef = React.useRef<HTMLDivElement>(null);
    const covenantDetailRef = React.useRef<HTMLDivElement>(null);
    const [covenantHeight, setCovenantHeight] = React.useState<number>(0);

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
            description: "Informasi mengenai data dari covenant",
        },
    ];

    // Reset detail states when switching menu
    React.useEffect(() => {
        setShowRiwayatDetailCard(false);
        setShowCovenantDetailCard(false);
        setDetailCardData(null);
        setProposalId(null);
    }, [activeMenu]);

    // Recalculate container height based on visible child (list or detail) for Riwayat
    React.useLayoutEffect(() => {
        if (activeMenu !== 1) return;

        const getActiveEl = () =>
            (showRiwayatDetailCard
                ? riwayatDetailRef.current
                : riwayatListRef.current) as HTMLElement | null;

        const update = () => {
            const el = getActiveEl();
            if (el) {
                // use rAF to wait for DOM to settle before measuring
                requestAnimationFrame(() => {
                    setRiwayatHeight(el.offsetHeight + 200);
                });
            }
        };

        update();
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, [
        activeMenu,
        showRiwayatDetailCard,
        detailCardData,
        proposalId,
        riwayatContentVersion, // re-measure when child content changes
    ]);

    // Recalculate container height based on visible child (list or detail) for Covenant
    React.useLayoutEffect(() => {
        if (activeMenu !== 2) return;

        const getActiveEl = () =>
            (showCovenantDetailCard
                ? covenantDetailRef.current
                : covenantListRef.current) as HTMLElement | null;

        const update = () => {
            const el = getActiveEl();

            if (el) setCovenantHeight(el.offsetHeight);
        };

        update();
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, [activeMenu, showCovenantDetailCard, detailCardData, proposalId]);

    const getDetailCovenant = async (id: number) => {
        try {
            const response = await Axios.get(
                `${EndPointRouteTJSL.CovenantDetailByLembaga}/${id}`,
                {
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json",
                    },
                },
            );

            if (response.status === 200) {
                setDetailCardData(response.data.data);
            }
        } catch (error) {
            console.error("Error fetching detail covenant:", error);
        }
    };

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
                                        height: riwayatHeight
                                            ? `${riwayatHeight}px`
                                            : undefined,
                                        overflow: "hidden",
                                        transition: "height 0.2s ease",
                                    }}
                                >
                                    <div
                                        ref={riwayatListRef}
                                        style={{
                                            position: "absolute",
                                            top: 0,
                                            left: 0,
                                            width: "100%",
                                            transition:
                                                "transform 0.4s cubic-bezier(.4,0,.2,1), opacity 0.4s",
                                            transform: showRiwayatDetailCard
                                                ? "translateX(-100%)"
                                                : "translateX(0)",
                                            opacity: showRiwayatDetailCard
                                                ? 0
                                                : 1,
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
                                                linkDetail={``}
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
                                                    setShowRiwayatDetailCard(
                                                        true,
                                                    );
                                                }}
                                            />
                                        </CardFormWithSubTitle>
                                    </div>
                                    <div
                                        ref={riwayatDetailRef}
                                        style={{
                                            position: "absolute",
                                            top: 0,
                                            left: 0,
                                            width: "100%",
                                            transition:
                                                "transform 0.4s cubic-bezier(.4,0,.2,1), opacity 0.4s",
                                            transform: showRiwayatDetailCard
                                                ? "translateX(0)"
                                                : "translateX(100%)",
                                            opacity: showRiwayatDetailCard
                                                ? 1
                                                : 0,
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
                                                        setShowRiwayatDetailCard(
                                                            false,
                                                        );
                                                        setDetailCardData(null);
                                                        setProposalId(null);
                                                        setRiwayatContentVersion(
                                                            (v) => v + 1,
                                                        );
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
                                                onContentChange={() =>
                                                    setRiwayatContentVersion(
                                                        (v) => v + 1,
                                                    )
                                                }
                                            />
                                        </CardFormWithSubTitle>
                                    </div>
                                </div>
                            )}
                            {activeMenu === 2 && (
                                <div
                                    style={{
                                        position: "relative",
                                        width: "100%",
                                        height: covenantHeight
                                            ? `${covenantHeight}px`
                                            : undefined,
                                        overflow: "hidden",
                                        transition: "height 0.2s ease",
                                    }}
                                >
                                    <div
                                        ref={covenantListRef}
                                        style={{
                                            position: "absolute",
                                            top: 0,
                                            left: 0,
                                            width: "100%",
                                            transition:
                                                "transform 0.4s cubic-bezier(.4,0,.2,1), opacity 0.4s",
                                            transform: showCovenantDetailCard
                                                ? "translateX(-100%)"
                                                : "translateX(0)",
                                            opacity: showCovenantDetailCard
                                                ? 0
                                                : 1,
                                            zIndex: 1,
                                        }}
                                    >
                                        <CardFormWithSubTitle
                                            formTitle="Covenant"
                                            subTitle="Informasi mengenai data dari covenant"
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
                                                linkDetail={``}
                                                columns={
                                                    TableColumnCovenantViewOnly
                                                }
                                                apiEndpoint={`${EndPointRouteTJSL.CovenantListByLembaga}/${details.id}`}
                                                dateFormatColumn={["tanggal"]}
                                                toCurrencyColumn={[
                                                    "nominal_bantuan_disetujui",
                                                ]}
                                                yearFormatColumn={[
                                                    "tahun_penyaluran",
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
                                                    getDetailCovenant(
                                                        rowData.id,
                                                    );
                                                    setShowCovenantDetailCard(
                                                        true,
                                                    );
                                                }}
                                            />
                                        </CardFormWithSubTitle>
                                    </div>
                                    <div
                                        ref={covenantDetailRef}
                                        style={{
                                            position: "absolute",
                                            top: 0,
                                            left: 0,
                                            width: "100%",
                                            transition:
                                                "transform 0.4s cubic-bezier(.4,0,.2,1), opacity 0.4s",
                                            transform: showCovenantDetailCard
                                                ? "translateX(0)"
                                                : "translateX(100%)",
                                            opacity: showCovenantDetailCard
                                                ? 1
                                                : 0,
                                            zIndex: 2,
                                        }}
                                    >
                                        <CardFormWithSubTitle
                                            formTitle={"Detail Covenant"}
                                            subTitle="Informasi mengenai data detail covenant"
                                            style={{
                                                margin: "5px",
                                                boxShadow:
                                                    "0 2px 10px rgba(0, 0, 0, 0.1)",
                                            }}
                                            showBackButton={
                                                <button
                                                    className="btn btn-link p-0"
                                                    onClick={() =>
                                                        setShowCovenantDetailCard(
                                                            false,
                                                        )
                                                    }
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
                                            <VerticalTableTJSL
                                                labels={[
                                                    {
                                                        label: "Nama Covenant",
                                                        key: "nama_covenant",
                                                    },
                                                    {
                                                        label: "Nomor Proposal",
                                                        key: "nomor_proposal",
                                                    },
                                                    {
                                                        label: "Nama Lembaga Penerima",
                                                        key: "nama_lembaga_penerima",
                                                    },
                                                    {
                                                        label: "Tahun Penyaluran",
                                                        key: "tahun_penyaluran",
                                                    },
                                                    {
                                                        label: "Nomor PKS / Surat Pernyataan",
                                                        key: "nomor_pks_surat_pernyataan",
                                                    },
                                                    {
                                                        label: "Sektor Penyaluran",
                                                        key: "sektor_penyaluran",
                                                    },
                                                    {
                                                        label: "Tanggal PKS",
                                                        key: "tanggal_pks",
                                                    },
                                                    {
                                                        label: "Pasal / Nomor",
                                                        key: "pasal",
                                                    },
                                                    {
                                                        label: "Periode",
                                                        key: "periode",
                                                    },
                                                    {
                                                        label: "Jenis Dokumen",
                                                        key: "jenis_dokumen",
                                                    },
                                                ]}
                                                data={detailCardData}
                                            />

                                            <div className="mt-2">
                                                <CardNested
                                                    formTitle="Reminder"
                                                    addClass="shadow"
                                                    style={{
                                                        minHeight: "400px",
                                                    }}
                                                >
                                                    <TableReminderCovenantTJSL
                                                        apiEndpoint={`${EndPointRouteTJSL.CovenantReminderList}/${detailCardData?.id}`}
                                                        covenantId={
                                                            detailCardData?.id ==
                                                                undefined ||
                                                            detailCardData?.id ===
                                                                0
                                                                ? 0
                                                                : detailCardData?.id
                                                        }
                                                        showsActionMenu={false}
                                                    />
                                                </CardNested>
                                            </div>
                                        </CardFormWithSubTitle>
                                    </div>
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
