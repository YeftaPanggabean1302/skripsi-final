import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import Table from "@/Components/PUMK/Components/Table/Main/Table";
import VerticalTablePUMK from "@/Components/PUMK/Components/Table/VerticalTablePUMK";
import { PeriodePembayaran } from "@/Enums/PeriodePembayaran";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import DetailPUMK from "@/Layouts/Components/DetailPUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import {
    TableColumnDetailAngsuran,
    TableColumnJadwalAngsuran,
    TableColumnJadwalAngsuranViewOnly,
} from "@/Modules/PUMK";
import { toCurrency } from "@/Utils/utils";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import React, { useEffect, useState } from "react";

interface DetailProps {
    details: {
        status: string;
        id: number;
        tahun_penyaluran: string;
        nama_lembaga_penyalur: string;
        suku_bunga: string;
        persentase_jasa_admin_porsi_BUMN: number;
        persentase_jasa_admin_porsi_BAV_PMVD: number;
        jumlah_anggaran_pumk: string;
        jangka_waktu_pembayaran: string;
        angsuran: string;
        grace_periode: string;
        total_bayar_ke_SMI: string;
        deleteable: boolean;
    };
}

const Detail = ({ details }: DetailProps) => {
    const [activeTab, setActiveTab] = React.useState("detail_angsuran");
    const [loading, setLoading] = useState(false);

    const handleTabClick = (tabId) => {
        setActiveTab(tabId);
    };

    const exportPDF = async () => {
        setLoading(true); // Start loading

        // Fetch the HTML content from the Laravel view
        const response = await fetch(
            `${EndPointRoutePumk.KartuAngsuranPreviewPDF}/${details.id}`,
        ); // Adjust the route as necessary
        if (!response.ok) {
            console.error("Failed to fetch the PDF view:", response.statusText);
            return;
        }
        const htmlContent = await response.text();

        // Create a temporary div to hold the fetched HTML
        const tempDiv = document.createElement("div");
        tempDiv.style.position = "fixed";
        tempDiv.style.top = "-10000px";
        tempDiv.style.zIndex = "-9999";

        const shadowRoot = tempDiv.attachShadow({ mode: "open" });
        shadowRoot.innerHTML = htmlContent;

        document.body.appendChild(tempDiv);

        // Wait for fonts and resources to load
        await new Promise((resolve) => setTimeout(resolve, 100)); // Slight delay helps render

        // Use html2canvas to capture the content
        const pdf = new jsPDF("p", "mm", "a4");
        const imgWidth = 210; // A4 width in mm scaled
        const pageHeight = 295; // A4 height in mm scaled
        const contentHeight = tempDiv.scrollHeight; // Total height of the content

        // Calculate the height of the image based on the scaled width
        const imgHeight = (contentHeight * imgWidth) / tempDiv.clientWidth; // Original height based on width
        const scaledImgHeight = imgHeight * 1; // Apply height scaling

        let heightLeft = scaledImgHeight;

        // Capture the first page
        await html2canvas(tempDiv, { scale: 2 }).then((canvas) => {
            const imgData = canvas.toDataURL("image/png");
            pdf.addImage(imgData, "PNG", 0, 0, imgWidth, scaledImgHeight); // Use scaled height
            heightLeft -= pageHeight;
            let page = 1;
            // Add additional pages if necessary
            while (heightLeft >= 0) {
                pdf.addPage();
                pdf.addImage(
                    imgData,
                    "PNG",
                    0,
                    -(pageHeight * page),
                    imgWidth,
                    scaledImgHeight,
                ); // Use scaled height
                heightLeft -= pageHeight;
                page++;
            }
        });

        pdf.save(
            "Kartu Angsuran_" +
                details.nama_lembaga_penyalur +
                "_" +
                details.tahun_penyaluran +
                ".pdf",
        ); // This triggers the download

        // Create a Blob URL for the PDF
        // const pdfBlob = pdf.output("blob");
        // const pdfUrl = URL.createObjectURL(pdfBlob);
        // setPdfUrl(pdfUrl); // Set the PDF URL for preview

        // Clean up the temporary div
        document.body.removeChild(tempDiv);
        setLoading(false); // End  loading

        // onClose();
    };

    return (
        <MainPUMK
            header="Kartu Angsuran"
            title="Daftar Kartu Angsuran"
            secondTitle="Lihat Detil Kartu Angsuran"
            titleLinks={[`${RoutePUMK.KartuAngsuranView}`]}
        >
            <DetailPUMK>
                <div className="col-10">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status Kartu Angsuran : </label>
                        {details.status == "draft" ? (
                            <button
                                type="button"
                                className="badge badge-warning-pumk ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Draft Kartu Angsuran
                            </button>
                        ) : (
                            <button
                                type="button"
                                className="badge badge-success-pumk ml-2"
                                style={{ pointerEvents: "none" }}
                            >
                                Kartu Angsuran Selesai
                            </button>
                        )}
                    </div>
                    <div className="col-6 d-flex justify-content-end">
                        <button
                            className={`btn btn-outline-primary-pumk mx-1`}
                            disabled={loading}
                            onClick={() => exportPDF()}
                            style={{
                                borderRadius: "8px",
                                fontSize: "14px",
                            }}
                        >
                            {loading ? (
                                <>
                                    <span
                                        className="spinner-border spinner-border-sm"
                                        role="status"
                                        aria-hidden="true"
                                    ></span>{" "}
                                    Downloading...
                                </>
                            ) : (
                                <>
                                    <svg
                                        width="24"
                                        height="24"
                                        viewBox="0 0 30 26"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M12 15.575C11.8667 15.575 11.7417 15.5543 11.625 15.513C11.5083 15.4717 11.4 15.4007 11.3 15.3L7.7 11.7C7.5 11.5 7.404 11.2667 7.412 11C7.42 10.7333 7.516 10.5 7.7 10.3C7.9 10.1 8.13767 9.996 8.413 9.988C8.68833 9.98 8.92567 10.0757 9.125 10.275L11 12.15V5C11 4.71667 11.096 4.47934 11.288 4.288C11.48 4.09667 11.7173 4.00067 12 4C12.2827 3.99934 12.5203 4.09534 12.713 4.288C12.9057 4.48067 13.0013 4.718 13 5V12.15L14.875 10.275C15.075 10.075 15.3127 9.979 15.588 9.987C15.8633 9.995 16.1007 10.0993 16.3 10.3C16.4833 10.5 16.5793 10.7333 16.588 11C16.5967 11.2667 16.5007 11.5 16.3 11.7L12.7 15.3C12.6 15.4 12.4917 15.471 12.375 15.513C12.2583 15.555 12.1333 15.5757 12 15.575ZM6 20C5.45 20 4.97933 19.8043 4.588 19.413C4.19667 19.0217 4.00067 18.5507 4 18V16C4 15.7167 4.096 15.4793 4.288 15.288C4.48 15.0967 4.71733 15.0007 5 15C5.28267 14.9993 5.52033 15.0953 5.713 15.288C5.90567 15.4807 6.00133 15.718 6 16V18H18V16C18 15.7167 18.096 15.4793 18.288 15.288C18.48 15.0967 18.7173 15.0007 19 15C19.2827 14.9993 19.5203 15.0953 19.713 15.288C19.9057 15.4807 20.0013 15.718 20 16V18C20 18.55 19.8043 19.021 19.413 19.413C19.0217 19.805 18.5507 20.0007 18 20H6Z"
                                            fill="#016A4B"
                                        />
                                    </svg>
                                    Download PDF
                                </>
                            )}
                        </button>
                    </div>
                    <div className="col-12 mt-3">
                        <CardNoHeader addClass="mt-3">
                            <div className="col-12 mb-4">
                                <label
                                    style={{
                                        color: "var(--primary-pumk)",
                                        fontSize: "x-large",
                                    }}
                                >
                                    <b>Detil Kartu Angsuran</b>
                                </label>
                            </div>
                            <VerticalTablePUMK
                                labels={[
                                    {
                                        label: "Tahun Penyaluran",
                                        key: "tahun_penyaluran",
                                    },
                                    {
                                        label: "Nama Lembaga Penyalur",
                                        key: "nama_lembaga_penyalur",
                                    },
                                    {
                                        label: "Suku Bunga",
                                        key: "suku_bunga",
                                    },
                                    {
                                        label: "Jumlah Anggaran PUMK (Rp)",
                                        key: "jumlah_anggaran_pumk",
                                    },
                                    {
                                        key: "persentase_jasa_admin_porsi_BUMN",
                                        label: "Persentase Jasa Admin PT SMI",
                                    },
                                    {
                                        key: "persentase_jasa_admin_porsi_BAV_PMVD",
                                        label: "Persentase Jasa Admin Penyalur",
                                    },
                                    {
                                        label: "Jangka Waktu Pembayaran",
                                        key: "jangka_waktu_pembayaran",
                                    },
                                    {
                                        label: "Periode Pembayaran Angsuran",
                                        key: "angsuran",
                                    },
                                    {
                                        label: "Grace Period Penyaluran",
                                        key: "grace_periode",
                                    },
                                    {
                                        label: "Total Pembayaran ke SMI (Rp)",
                                        key: "total_bayar_ke_SMI",
                                    },
                                ]}
                                data={{
                                    tahun_penyaluran: details.tahun_penyaluran,
                                    nama_lembaga_penyalur:
                                        details.nama_lembaga_penyalur,
                                    suku_bunga: details.suku_bunga,
                                    persentase_jasa_admin_porsi_BUMN:
                                        details.persentase_jasa_admin_porsi_BUMN +
                                        "%",
                                    persentase_jasa_admin_porsi_BAV_PMVD:
                                        details.persentase_jasa_admin_porsi_BAV_PMVD +
                                        "%",
                                    jumlah_anggaran_pumk:
                                        details.jumlah_anggaran_pumk,
                                    jangka_waktu_pembayaran:
                                        details.jangka_waktu_pembayaran,
                                    angsuran:
                                        Object.values(PeriodePembayaran).find(
                                            (p: any) =>
                                                p.value === details.angsuran,
                                        )?.label || details.angsuran,
                                    grace_periode: details.grace_periode,
                                    total_bayar_ke_SMI:
                                        details.total_bayar_ke_SMI,
                                }}
                                toCurrencyColumn={[
                                    "jumlah_anggaran_pumk",
                                    "total_bayar_ke_SMI",
                                ]}
                            />
                            <div className="mt-4 col-12 px-0">
                                <div className="tabbable-line">
                                    <ul className="nav nav-tabs ">
                                        <li
                                            onClick={() =>
                                                handleTabClick(
                                                    "detail_angsuran",
                                                )
                                            }
                                            className={
                                                activeTab === "detail_angsuran"
                                                    ? "active"
                                                    : ""
                                            }
                                        >
                                            <a
                                                href="#tab_default_1"
                                                data-toggle="tab"
                                            >
                                                {activeTab ===
                                                "detail_angsuran" ? (
                                                    <b>Tabel Detail Angsuran</b>
                                                ) : (
                                                    "Tabel Detail Angsuran"
                                                )}
                                            </a>
                                        </li>
                                        <li
                                            onClick={() =>
                                                handleTabClick(
                                                    "jadwal_angsuran",
                                                )
                                            }
                                            className={
                                                activeTab === "jadwal_angsuran"
                                                    ? "active"
                                                    : ""
                                            }
                                        >
                                            <a
                                                href="#tab_default_2"
                                                data-toggle="tab"
                                            >
                                                {activeTab ===
                                                "jadwal_angsuran" ? (
                                                    <b>Tabel Jadwal Angsuran</b>
                                                ) : (
                                                    "Tabel Jadwal Angsuran"
                                                )}
                                            </a>
                                        </li>
                                    </ul>
                                    <div className="tab-content">
                                        <div
                                            className="tab-pane active"
                                            id="tab_default_1"
                                        >
                                            <div className="text-left fs-10 mb-2">
                                                <i>(Dalam rupiah)</i>
                                            </div>
                                            <Table
                                                linkDetail={``}
                                                columns={
                                                    TableColumnDetailAngsuran
                                                }
                                                apiEndpoint={`${EndPointRoutePumk.KartuAngsuranDetailAngsuran}/${details.id}`}
                                                showYearFilter={false}
                                                showEntries={false}
                                                addClassTable="table-bordered shadow-none table-responsive"
                                                toCurrencyColumn={[]}
                                                toCurrencyOnlyColumn={[
                                                    "pokok",
                                                    "bunga",
                                                    "nilai_angsuran_per_bulan",
                                                    "jasa_admin_porsi_BUMN",
                                                    "jasa_admin_porsi_BAV_PMVD",
                                                    "total_bayar_ke_SMI",
                                                    "sisa_pokok",
                                                ]}
                                                dateFormatColumn={[""]}
                                                yearFormatColumn={[""]}
                                            />
                                        </div>

                                        <div
                                            className="tab-pane"
                                            id="tab_default_2"
                                        >
                                            <div className="text-left fs-10 mb-2">
                                                <i>(Dalam rupiah)</i>
                                            </div>
                                            <Table
                                                linkDetail={""}
                                                columns={
                                                    TableColumnJadwalAngsuranViewOnly
                                                }
                                                apiEndpoint={`${EndPointRoutePumk.KartuAngsuranDetailJadwal}/${details.id}`}
                                                showYearFilter={false}
                                                showEntries={false}
                                                addClassTable="table-bordered shadow-none table-responsive"
                                                toCurrencyColumn={[]}
                                                toCurrencyOnlyColumn={[
                                                    "pokok",
                                                    "bunga",
                                                    "nilai_angsuran_per_bulan",
                                                    "jasa_admin_porsi_BUMN",
                                                    "jasa_admin_porsi_BAV_PMVD",
                                                    "total_bayar_ke_SMI",
                                                    "sisa_pokok",
                                                ]}
                                                dateFormatColumn={[
                                                    "jatuh_tempo",
                                                ]}
                                                yearFormatColumn={[""]}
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
                        header={"kartu Angsuran"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRoutePumk.KartuAngsuranGetHistory}/${details.id}`}
                    />
                </div>
            </DetailPUMK>
        </MainPUMK>
    );
};

export default Detail;
