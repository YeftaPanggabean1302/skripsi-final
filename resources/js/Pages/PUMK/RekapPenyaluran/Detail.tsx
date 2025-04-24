import React, { useEffect, useState } from "react";
import MainPUMK from "@/Layouts/MainPUMK";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import DoughnutProgress from "@/Components/PUMK/Components/ChartAno/DoughnutProgress";
import InfoBoxes from "@/Components/PUMK/Components/ChartAno/InfoBoxes";
import ProgressTracker from "@/Components/PUMK/Components/ChartAno/ProgressTracker";
import CollapseContent from "@/Components/PUMK/Components/Collapse/CollapseContent";
import VerticalTablePUMK from "@/Components/PUMK/Components/Table/VerticalTablePUMK";
import Axios from "axios";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import DownloadButton from "@/Components/PUMK/Components/Buttons/DownloadButton";
import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import {
    TableColumnDetailAngsuran,
    TableColumnReminderCovenant,
    TableColumnReminderCovenantRekap,
    TableLembagaPenyalurDetail,
} from "@/Modules/PUMK";
import InfoBox from "@/Components/PUMK/Components/ChartAno/InfoBox";
import { dateFormat, dateFormatMonth, toCurrency } from "@/Utils/utils";
import HorizontalTablePUMK from "@/Components/PUMK/Components/Table/HorizontalTablePUMK";
import Swal from "sweetalert2";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import DetailPUMK from "@/Layouts/Components/DetailPUMK";
import StatusCard from "@/Components/PUMK/Components/ChartAno/StatusBox";
import PdfPreview from "@/Components/PUMK/Components/IFrame/PdfPreview";
import { CardNested } from "@/Components/PUMK/Components/Cards/CardNested";
import TableReminderCovenantPUMK from "@/Components/PUMK/Components/Table/TableReminderCovenantPUMK";
import DoughnutProgressShadow from "@/Components/PUMK/Components/ChartAno/DoughnutProgressShadow";

const Detail = (data) => {
    const [isCollapseOpen, setCollapseOpen] = useState(false);
    const [collapseTitle, setCollapseTitle] = useState("");
    const [collapseDownloadUrl, setCollapseDownloadUrl] = useState("#");
    const [detailDokumenType, setDetailDokumenType] = useState("");
    const [detailDokumenLabels, setDetailDokumenLabels] = useState<[]>([]);
    const [detailDokumenData, setDetailDokumenData] = useState(null);
    const [detailDokumenToCurrencyColumn, setDetailDokumenToCurrencyColumn] =
        useState<[]>([]);
    const [detailDokumenDateFormatColumn, setDetailDokumenDateFormatColumn] =
        useState<[]>([]);

    const [dataHistoryPenyaluran, setDataHistoryPenyaluran] = useState<[]>([]);
    const [dataDetailJadwalAngsuran, setDataDetailJadwalAngsuran] = useState<
        []
    >([]);
    const [loading, setLoading] = useState(false);
    const [pdfScale, setPdfScale] = useState<number>(1);

    const [activeTab, setActiveTab] = React.useState("detail_lembaga_penyalur");

    const [pdfSource, setPdfSource] = useState("");

    const handleTabClick = (tabId) => {
        setActiveTab(tabId);
    };

    useEffect(() => {
        getDataHistoryPenyaluran();
        getDataDetailJadwalAngsuran();
    }, []);

    const getDataHistoryPenyaluran = async () => {
        try {
            const apiEndpoint = `${EndPointRoutePumk.LembagaPenyalurDetailTable}/${data.idLembagaPenyalur}`;
            const response = await Axios.get(apiEndpoint, {
                params: {
                    isPagination: false,
                    tahunPenyaluran: data.tahunPenyaluran,
                },
            });

            setDataHistoryPenyaluran(response.data?.data?.data ?? []); // Adjust based on API response structure
        } catch (error) {
            console.error("Error fetching data history penyaluran", error);
        }
    };

    const getDataDetailJadwalAngsuran = async () => {
        try {
            const apiEndpoint = `${EndPointRoutePumk.KartuAngsuranDetailJadwal}/${data.idKartuAngsuran}`;
            const response = await Axios.get(apiEndpoint, {
                params: {
                    isPagination: false,
                },
            });

            setDataDetailJadwalAngsuran(response.data?.data?.data ?? []); // Adjust based on API response structure
        } catch (error) {
            console.error("Error fetching data detail jadwal angsuran", error);
        }
    };

    const handleCollapeButton = async (type, title = "", downloadUrl = "#") => {
        setDetailDokumenLabels([]);
        setDetailDokumenData(null);
        if (isCollapseOpen && detailDokumenType == type) {
            setCollapseOpen(false);
        } else {
            setCollapseOpen(true);
            setCollapseTitle(title);
            setCollapseDownloadUrl(downloadUrl);
            setDetailDokumenType(type);

            try {
                const response = await Axios.post(
                    `${EndPointRoutePumk.RekapGetDetailDokumenPenyaluran}`,
                    {
                        id: data.idLembagaPenyalurDetail,
                        type: type,
                    },
                );

                setDetailDokumenLabels(response.data.labels);
                setDetailDokumenData(response.data.detailData);
                setDetailDokumenToCurrencyColumn(
                    response.data.toCurrencyColumn,
                );
                setDetailDokumenDateFormatColumn(
                    response.data.dateFormatColumn,
                );

                var fileName = response.data.detailData.upload_file;
                if (type == "spm_pum") {
                    fileName = response.data.detailData.upload_file_invoice;
                }
                const firstFileName = JSON.parse(fileName)[0];

                setPdfSource(`storage/uploads/${type}_pumk/${firstFileName}`);
            } catch (error) {
                console.error("Error fetching collapse data:", error);
            }
        }
    };

    const downloadPDF = () => {
        setLoading(true); // Start loading

        Axios({
            url: `${EndPointRoutePumk.RekapDownloadPDF}`,
            method: "POST",
            data: {
                id: data.idLembagaPenyalurDetail,
            },
            responseType: "blob", // Important for handling binary data
        })
            .then((response) => {
                // Create a link element, use it to download the file
                const url = window.URL.createObjectURL(
                    new Blob([response.data]),
                );
                const link = document.createElement("a");
                link.href = url;
                link.setAttribute("download", "data.pdf"); // File name
                document.body.appendChild(link);
                link.click();
                link.remove();

                setLoading(false); // Stop loading
                Swal.fire({
                    title: "Success!",
                    text: "Export Successfully!",
                    icon: "success",
                    showConfirmButton: false,
                    allowEscapeKey: false,
                    allowOutsideClick: false,
                    timer: 3000, // Show alert for 1,5 seconds
                    timerProgressBar: true,
                });
            })
            .catch((error) => {
                console.error(
                    "There was an error downloading the file!",
                    error,
                );
            });
    };
    // const response = await fetch(
    //     `${EndPointRoutePumk.RekapPreviewPDF}/${data.idLembagaPenyalurDetail}`,
    // );

    const exportPDF = async () => {
        setLoading(true); // Start loading

        // Fetch the HTML content from the Laravel view
        const response = await fetch(
            `${EndPointRoutePumk.RekapPreviewPDF}/${data.idLembagaPenyalurDetail}`,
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
        const scaledImgHeight = imgHeight * 0.7; // Apply height scaling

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
            "Rekap Penyaluran_" +
                data.namaLembagaPenyalur +
                "_" +
                data.tahunPenyaluran +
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
            header="Rekap Penyaluran"
            title="Data Rekap Penyaluran"
            secondTitle="Lihat Detil Rekap Penyaluran"
            titleLinks={[RoutePUMK.Rekap]}
        >
            <DetailPUMK>
                <div className="col-12 mt-3">
                    <div className="form-group text-right">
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
                    <DoughnutProgressShadow
                        percentage={
                            data.progressDokumentasiPenyaluran.percentage
                        }
                        label=""
                    />
                    <CardNoHeader addClassCard="border-0" addClass="m-4">
                        <div className="custom-tabs-pumk">
                            <ul className="nav nav-tabs">
                                <li
                                    onClick={() =>
                                        handleTabClick(
                                            "detail_lembaga_penyalur",
                                        )
                                    }
                                    className={`
                                        ${
                                            activeTab ===
                                            "detail_lembaga_penyalur"
                                                ? "active"
                                                : ""
                                        }
                                    `}
                                >
                                    <a
                                        className="fs-8"
                                        href="#tab_default_1"
                                        data-toggle="tab"
                                    >
                                        Detail Lembaga Penyalur
                                    </a>
                                </li>
                                <li
                                    onClick={() =>
                                        handleTabClick(
                                            "progress_dokumentasi_penyaluran",
                                        )
                                    }
                                    className={`
                                        ${
                                            activeTab ===
                                            "progress_dokumentasi_penyaluran"
                                                ? "active"
                                                : ""
                                        }`}
                                >
                                    <a
                                        className="fs-8"
                                        href="#tab_default_2"
                                        data-toggle="tab"
                                    >
                                        Progress Dokumentasi Penyaluran
                                    </a>
                                </li>
                                <li
                                    onClick={() =>
                                        handleTabClick("perhitungan_angsuran")
                                    }
                                    className={`
                                        ${
                                            activeTab === "perhitungan_angsuran"
                                                ? "active"
                                                : ""
                                        }
                                    `}
                                >
                                    <a
                                        className="fs-8"
                                        href="#tab_default_3"
                                        data-toggle="tab"
                                    >
                                        Perhitungan Angsuran
                                    </a>
                                </li>
                                <li
                                    onClick={() => handleTabClick("covenant")}
                                    className={`
                                        ${
                                            activeTab === "covenant"
                                                ? "active"
                                                : ""
                                        }
                                    `}
                                >
                                    <a
                                        className="fs-8"
                                        href="#tab_default_4"
                                        data-toggle="tab"
                                    >
                                        Covenant
                                    </a>
                                </li>
                            </ul>
                            <div className="tab-content">
                                <div
                                    className="tab-pane active"
                                    id="tab_default_1"
                                >
                                    <div className="row mt-5">
                                        <div className="col-12 text-center">
                                            <div className="fs-6">
                                                Penyaluran Dana PUMK
                                            </div>
                                            <div className="fw-bolder fs-3">
                                                {data.namaLembagaPenyalur} (
                                                {data.tahunPenyaluran})
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="mt-3 border shadow px-4 py-2"
                                        style={{ borderRadius: "10px" }}
                                    >
                                        <div className="fs-6 text-primary-pumk m-3 fw-bold">
                                            Detil Lembaga Penyalur
                                        </div>
                                        <div className="m-3">
                                            <VerticalTablePUMK
                                                addClass="rounded text-left"
                                                labels={
                                                    data.detailLembagaPenyalur
                                                        .lembagaPenyalurLabels
                                                }
                                                data={
                                                    data.detailLembagaPenyalur
                                                        .lembagaPenyalurData
                                                }
                                            />
                                        </div>
                                        <div className="fs-7 m-3 fw-bold">
                                            History Penyaluran
                                        </div>
                                        <div className="m-3">
                                            <HorizontalTablePUMK
                                                columns={
                                                    TableLembagaPenyalurDetail
                                                }
                                                data={dataHistoryPenyaluran}
                                                linkDetail={``}
                                                toCurrencyColumn={[
                                                    "jumlah_anggaran",
                                                ]}
                                                yearFormatColumn={[
                                                    "tahun_penyaluran",
                                                ]}
                                                addClassTable="table-bordered shadow-none"
                                            ></HorizontalTablePUMK>
                                        </div>
                                    </div>
                                </div>

                                <div className="tab-pane" id="tab_default_2">
                                    <div
                                        className="mt-5 border shadow px-4 py-2"
                                        style={{ borderRadius: "10px" }}
                                    >
                                        <div className="row">
                                            <div className="col-4">
                                                <div className="fs-6 text-primary-pumk m-3 fw-bold text-center">
                                                    Progress Dokumentasi
                                                    Penyaluran
                                                </div>
                                                <div
                                                    className="d-flex justify-content-center align-items-center"
                                                    style={{
                                                        position: "relative",
                                                    }}
                                                >
                                                    {activeTab ==
                                                        "progress_dokumentasi_penyaluran" && (
                                                        <DoughnutProgress
                                                            percentage={
                                                                data
                                                                    .progressDokumentasiPenyaluran
                                                                    .percentage
                                                            }
                                                            label=""
                                                        />
                                                    )}
                                                </div>
                                            </div>
                                            <div className="col-8">
                                                <ProgressTracker
                                                    steps={
                                                        data
                                                            .progressDokumentasiPenyaluran
                                                            .steps
                                                    }
                                                    handleCollapseButton={
                                                        handleCollapeButton
                                                    }
                                                />
                                                <div className="text-center">
                                                    <div
                                                        style={{
                                                            width: "100%",
                                                        }}
                                                    >
                                                        <CollapseContent
                                                            isOpen={
                                                                isCollapseOpen
                                                            }
                                                            addClass="mx-4"
                                                        >
                                                            <div className="mb-3 fs-6">
                                                                {collapseTitle}
                                                            </div>
                                                            <VerticalTablePUMK
                                                                addClass="table-bordered rounded-lg text-left"
                                                                labels={
                                                                    detailDokumenLabels
                                                                }
                                                                data={
                                                                    detailDokumenData
                                                                }
                                                                toCurrencyColumn={
                                                                    detailDokumenToCurrencyColumn
                                                                }
                                                                dateFormatColumn={
                                                                    detailDokumenDateFormatColumn
                                                                }
                                                            ></VerticalTablePUMK>
                                                        </CollapseContent>
                                                    </div>
                                                    {/* <div className="d-flex justify-content-center"> */}
                                                </div>
                                                {!isCollapseOpen ? (
                                                    <InfoBoxes
                                                        updateTerakhir={
                                                            data
                                                                .progressDokumentasiPenyaluran
                                                                .updateTerakhir
                                                        }
                                                        updateTerakhirBy={
                                                            data
                                                                .progressDokumentasiPenyaluran
                                                                .updateTerakhirBy
                                                        }
                                                        tanggalMulai={
                                                            data
                                                                .progressDokumentasiPenyaluran
                                                                .tanggalMulai
                                                        }
                                                        tanggalMulaiBy={
                                                            data
                                                                .progressDokumentasiPenyaluran
                                                                .tanggalMulaiBy
                                                        }
                                                        tahapanTerkini={
                                                            data
                                                                .progressDokumentasiPenyaluran
                                                                .tahapanTerkini
                                                        }
                                                        statusTerkini={
                                                            data
                                                                .progressDokumentasiPenyaluran
                                                                .statusTerkini
                                                        }
                                                    />
                                                ) : (
                                                    !detailDokumenData && (
                                                        <InfoBoxes
                                                            updateTerakhir={
                                                                data
                                                                    .progressDokumentasiPenyaluran
                                                                    .updateTerakhir
                                                            }
                                                            updateTerakhirBy={
                                                                data
                                                                    .progressDokumentasiPenyaluran
                                                                    .updateTerakhirBy
                                                            }
                                                            tanggalMulai={
                                                                data
                                                                    .progressDokumentasiPenyaluran
                                                                    .tanggalMulai
                                                            }
                                                            tanggalMulaiBy={
                                                                data
                                                                    .progressDokumentasiPenyaluran
                                                                    .tanggalMulaiBy
                                                            }
                                                            tahapanTerkini={
                                                                data
                                                                    .progressDokumentasiPenyaluran
                                                                    .tahapanTerkini
                                                            }
                                                            statusTerkini={
                                                                data
                                                                    .progressDokumentasiPenyaluran
                                                                    .statusTerkini
                                                            }
                                                        />
                                                    )
                                                )}

                                                {/* </div> */}
                                            </div>
                                            <div className="col-12 text-center">
                                                {isCollapseOpen &&
                                                    detailDokumenData && (
                                                        <>
                                                            <DownloadButton
                                                                addClass="btn-success btn-sm"
                                                                url={
                                                                    collapseDownloadUrl
                                                                }
                                                            />
                                                            <InfoBoxes
                                                                updateTerakhir={
                                                                    data
                                                                        .progressDokumentasiPenyaluran
                                                                        .updateTerakhir
                                                                }
                                                                updateTerakhirBy={
                                                                    data
                                                                        .progressDokumentasiPenyaluran
                                                                        .updateTerakhirBy
                                                                }
                                                                tanggalMulai={
                                                                    data
                                                                        .progressDokumentasiPenyaluran
                                                                        .tanggalMulai
                                                                }
                                                                tanggalMulaiBy={
                                                                    data
                                                                        .progressDokumentasiPenyaluran
                                                                        .tanggalMulaiBy
                                                                }
                                                                tahapanTerkini={
                                                                    data
                                                                        .progressDokumentasiPenyaluran
                                                                        .tahapanTerkini
                                                                }
                                                                statusTerkini={
                                                                    data
                                                                        .progressDokumentasiPenyaluran
                                                                        .statusTerkini
                                                                }
                                                                isCollapseOpen={
                                                                    isCollapseOpen
                                                                }
                                                            />
                                                        </>
                                                    )}
                                            </div>
                                            {detailDokumenData &&
                                                [
                                                    "assessment",
                                                    "memo_penyaluran",
                                                    "fpkk",
                                                    "spm_pum",
                                                ].includes(
                                                    detailDokumenType,
                                                ) && (
                                                    <div className="col-12">
                                                        <PdfPreview
                                                            addClass="mx-4 mb-2"
                                                            width="95%"
                                                            sourceFile={
                                                                pdfSource
                                                            }
                                                        />
                                                    </div>
                                                )}
                                        </div>
                                    </div>
                                </div>

                                <div className="tab-pane" id="tab_default_3">
                                    <div
                                        className="mt-5 border shadow px-4 py-2"
                                        style={{ borderRadius: "10px" }}
                                    >
                                        <div className="fs-6 text-primary-pumk m-3 fw-bold">
                                            Perhitungan Angsuran
                                        </div>
                                        <div className="m-3">
                                            <VerticalTablePUMK
                                                addClass="table-bordered rounded-lg text-left"
                                                labels={
                                                    data.perhitunganAngsuran
                                                        .perhitunganLabels
                                                }
                                                data={
                                                    data.perhitunganAngsuran
                                                        .perhitunganData
                                                }
                                                toCurrencyColumn={[
                                                    "jumlah_anggaran_pumk",
                                                ]}
                                            />
                                        </div>
                                        <div className="my-3">
                                            <div
                                                className="row pt-4 px-3 mx-3"
                                                style={{
                                                    backgroundColor: "#f0f2f4",
                                                }}
                                            >
                                                <div className="col-4 px-2">
                                                    <InfoBox
                                                        useWatermark={true}
                                                        // watermarkImage="https://static.promediateknologi.id/crop/0x0:0x0/x/photo/p2/92/2024/08/21/Ilustrasi-kupu-kupu-Freepik-858367928.jpg" // Replace with your image URL
                                                        watermarkImage="/images/watermark-cards/status-keterlambatan.png" // Replace with your image URL
                                                        title="Status Keterlambatan"
                                                        value={
                                                            data
                                                                .perhitunganAngsuran
                                                                .konklusiAngsuran
                                                                .statusKeterlambatan
                                                        }
                                                        footer={`Rata-rata terlambat ${data?.perhitunganAngsuran?.konklusiAngsuran?.rataRataKeterlambatan} hari`}
                                                        addClassBox="p-2"
                                                        addStyleBox={{
                                                            height: "120px",
                                                            backgroundColor:
                                                                "#5475D7",
                                                            color: "#FFFFFF",
                                                            borderRadius:
                                                                "20px",
                                                        }}
                                                        addStyleIcon={{
                                                            color: "#FFFFFF",
                                                        }}
                                                        addStyleTitle={{
                                                            color: "#FFFFFF",
                                                        }}
                                                        addClassTitle="fs-8 fw-bold"
                                                        addClassValue="mb-0 fs-5 py-2 fw-bold"
                                                        addStyleValue={{
                                                            color: "#FFFFFF",
                                                        }}
                                                        addClassFooter="fs-9"
                                                    />
                                                </div>
                                                <div className="col-4 px-2">
                                                    <InfoBox
                                                        useWatermark={true}
                                                        watermarkImage="/images/watermark-cards/total-dibayarkan.png" // Replace with your image URL
                                                        title="Total Telah Dibayarkan"
                                                        value={toCurrency(
                                                            data
                                                                .perhitunganAngsuran
                                                                .konklusiAngsuran
                                                                .totalPembayaranSaatIni,
                                                        )}
                                                        footer={
                                                            data
                                                                ?.perhitunganAngsuran
                                                                ?.konklusiAngsuran
                                                                ?.tglBayarTerakhir
                                                                ? `Per ${dateFormat(
                                                                      data
                                                                          ?.perhitunganAngsuran
                                                                          ?.konklusiAngsuran
                                                                          ?.tglBayarTerakhir,
                                                                  )}`
                                                                : ``
                                                        }
                                                        addClassBox="p-2"
                                                        addStyleBox={{
                                                            height: "120px",
                                                            backgroundColor:
                                                                "#5475D7",
                                                            color: "#FFFFFF",
                                                            borderRadius:
                                                                "20px",
                                                        }}
                                                        addStyleIcon={{
                                                            color: "#FFFFFF",
                                                        }}
                                                        addStyleTitle={{
                                                            color: "#FFFFFF",
                                                        }}
                                                        addClassTitle="fs-8 fw-bold"
                                                        addClassValue="mb-0 fs-5 py-2 fw-bold"
                                                        addStyleValue={{
                                                            color: "#FFFFFF",
                                                        }}
                                                        addClassFooter="fs-9"
                                                    />
                                                </div>
                                                <div className="col-4 px-2">
                                                    <InfoBox
                                                        useWatermark={true}
                                                        watermarkImage="/images/watermark-cards/persentase-pembayaran.png" // Replace with your image URL
                                                        title="Persentase Pembayaran"
                                                        value={
                                                            data
                                                                .perhitunganAngsuran
                                                                .konklusiAngsuran
                                                                .persentasePembayaran +
                                                            `%`
                                                        }
                                                        addClassBox="p-2"
                                                        addStyleBox={{
                                                            height: "120px",
                                                            backgroundColor:
                                                                "#5475D7",
                                                            color: "#FFFFFF",
                                                            borderRadius:
                                                                "20px",
                                                        }}
                                                        addStyleIcon={{
                                                            color: "#FFFFFF",
                                                        }}
                                                        addStyleTitle={{
                                                            color: "#FFFFFF",
                                                        }}
                                                        addClassTitle="fs-8 fw-bold"
                                                        addClassValue="mb-0 fs-5 py-2 fw-bold"
                                                        addStyleValue={{
                                                            color: "#FFFFFF",
                                                        }}
                                                        addClassFooter="fs-9"
                                                    />
                                                </div>
                                            </div>
                                            <div
                                                className="row pt-4 px-3 mx-3 my-3"
                                                style={{
                                                    backgroundColor: "#f0f2f4",
                                                }}
                                            >
                                                <div className="col-4 px-2">
                                                    <InfoBox
                                                        useWatermark={true}
                                                        watermarkImage="/images/watermark-cards/periode-angsuran.png" // Replace with your image URL
                                                        title="Periode Angsuran Terbayar"
                                                        value={
                                                            data
                                                                .perhitunganAngsuran
                                                                .konklusiAngsuran
                                                                .periodeAngsuranTerbayar
                                                        }
                                                        addClassBox="p-2"
                                                        addStyleBox={{
                                                            height: "120px",
                                                            backgroundColor:
                                                                "#5475D7",
                                                            color: "#FFFFFF",
                                                            borderRadius:
                                                                "20px",
                                                        }}
                                                        addStyleIcon={{
                                                            color: "#FFFFFF",
                                                        }}
                                                        addStyleTitle={{
                                                            color: "#FFFFFF",
                                                        }}
                                                        addClassTitle="fs-8 fw-bold"
                                                        addClassValue="mb-0 fs-5 py-2 fw-bold"
                                                        addStyleValue={{
                                                            color: "#FFFFFF",
                                                        }}
                                                        addClassFooter="fs-9"
                                                    />
                                                </div>
                                                <div className="col-4 px-2">
                                                    <InfoBox
                                                        useWatermark={true}
                                                        watermarkImage="/images/watermark-cards/jadwal-pembayaran.png" // Replace with your image URL
                                                        title="Jadwal Pembayaran Berikutnya"
                                                        value={
                                                            data
                                                                .perhitunganAngsuran
                                                                .konklusiAngsuran
                                                                .jadwalPembayaranBerikutnya
                                                                ? dateFormatMonth(
                                                                      data
                                                                          .perhitunganAngsuran
                                                                          .konklusiAngsuran
                                                                          .jadwalPembayaranBerikutnya,
                                                                  )
                                                                : "-"
                                                        }
                                                        addClassBox="p-2"
                                                        addStyleBox={{
                                                            height: "120px",
                                                            backgroundColor:
                                                                "#5475D7",
                                                            color: "#FFFFFF",
                                                            borderRadius:
                                                                "20px",
                                                        }}
                                                        addStyleIcon={{
                                                            color: "#FFFFFF",
                                                        }}
                                                        addStyleTitle={{
                                                            color: "#FFFFFF",
                                                        }}
                                                        addClassTitle="fs-8 fw-bold"
                                                        addClassValue="mb-0 fs-5 py-2 fw-bold"
                                                        addStyleValue={{
                                                            color: "#FFFFFF",
                                                        }}
                                                        addClassFooter="fs-9"
                                                    />
                                                </div>
                                                <div className="col-4 px-2">
                                                    <InfoBox
                                                        useWatermark={true}
                                                        watermarkImage="/images/watermark-cards/nilai-pembayaran.png" // Replace with your image URL
                                                        title="Nilai Pembayaran Berikutnya"
                                                        value={toCurrency(
                                                            data
                                                                .perhitunganAngsuran
                                                                .konklusiAngsuran
                                                                .nilaiPembayaranBerikutnya,
                                                        )}
                                                        addClassBox="p-2"
                                                        addStyleBox={{
                                                            height: "120px",
                                                            backgroundColor:
                                                                "#F39C12",
                                                            color: "#FFFFFF",
                                                            borderRadius:
                                                                "20px",
                                                        }}
                                                        addStyleIcon={{
                                                            color: "#FFFFFF",
                                                        }}
                                                        addStyleTitle={{
                                                            color: "#FFFFFF",
                                                        }}
                                                        addClassTitle="fs-8 fw-bold"
                                                        addClassValue="mb-0 fs-5 py-2 fw-bold"
                                                        addStyleValue={{
                                                            color: "#FFFFFF",
                                                        }}
                                                        addClassFooter="fs-9"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mx-3 mt-3">
                                            <div className="text-left fs-9 fw-bold">
                                                <i>(Dalam rupiah)</i>
                                            </div>
                                        </div>
                                        <div className="mx-3 mb-3">
                                            <HorizontalTablePUMK
                                                columns={
                                                    data.perhitunganAngsuran
                                                        .detailAngsuranLabels
                                                }
                                                data={dataDetailJadwalAngsuran}
                                                linkDetail={``}
                                                toCurrencyOnlyColumn={[
                                                    "pokok",
                                                    "bunga",
                                                    "nilai_angsuran_per_bulan",
                                                    "jasa_admin_porsi_BUMN",
                                                    "jasa_admin_porsi_BAV_PMVD",
                                                    "total_bayar_ke_SMI",
                                                    "sisa_pokok",
                                                ]}
                                                addClassTable="shadow-none"
                                                headerBorder={false}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="tab-pane" id="tab_default_4">
                                    <div
                                        className="mt-5 border shadow px-4 py-2"
                                        style={{ borderRadius: "10px" }}
                                    >
                                        <div className="fs-6 text-primary-pumk m-3 fw-bold">
                                            Covenant
                                        </div>
                                        {data.covenant?.covenantData ? (
                                            <>
                                                <div className="m-3">
                                                    <VerticalTablePUMK
                                                        labels={[
                                                            {
                                                                label: "Nama Covenant",
                                                                key: "nama_covenant",
                                                            },
                                                            {
                                                                label: "Tahun Penyaluran",
                                                                key: "tahun_penyaluran",
                                                            },
                                                            {
                                                                label: "Nama Lembaga Penyalur",
                                                                key: "nama_lembaga",
                                                            },
                                                            {
                                                                label: "Nomor PKS / Surat Pernyataan",
                                                                key: "nomor_pks",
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
                                                                key: "nama_dokumen",
                                                            },
                                                        ]}
                                                        data={
                                                            data.covenant
                                                                ?.covenantData
                                                        }
                                                    />
                                                </div>

                                                <div className="m-3">
                                                    <CardNested
                                                        formTitle="Reminder"
                                                        addClass="shadow-sm"
                                                    >
                                                        <TableReminderCovenantPUMK
                                                            linkDetail=""
                                                            columns={
                                                                TableColumnReminderCovenantRekap
                                                            }
                                                            apiEndpoint={
                                                                `${EndPointRoutePumk.CovenantReminderList}` +
                                                                `/${data.covenant?.covenantData?.id}`
                                                            }
                                                            yearFormatColumn={[
                                                                "tahun_penyaluran",
                                                            ]}
                                                            showSearch={false}
                                                            showYearFilter={
                                                                false
                                                            }
                                                            showStatusFilter={
                                                                false
                                                            }
                                                            showButtonAdd={
                                                                false
                                                            }
                                                            isPagination={false}
                                                        />
                                                    </CardNested>
                                                </div>
                                            </>
                                        ) : (
                                            <div className="m-3">
                                                <div className="text-center">
                                                    <i className="fs-8 text-secondary-pumk">
                                                        Data tidak ditemukan
                                                    </i>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardNoHeader>
                </div>
            </DetailPUMK>
        </MainPUMK>
    );
};

export default Detail;
