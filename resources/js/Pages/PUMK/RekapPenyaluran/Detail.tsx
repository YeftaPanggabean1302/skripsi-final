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
    TableLembagaPenyalurDetail,
} from "@/Modules/PUMK";
import InfoBox from "@/Components/PUMK/Components/ChartAno/InfoBox";
import { dateFormat, dateFormatMonth, toCurrency } from "@/Utils/utils";
import HorizontalTablePUMK from "@/Components/PUMK/Components/Table/HorizontalTablePUMK";
import Swal from "sweetalert2";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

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
        tempDiv.innerHTML = htmlContent;
        document.body.appendChild(tempDiv);

        // Use html2canvas to capture the content
        const pdf = new jsPDF("p", "mm", "a4");
        const imgWidth = 210; // A4 width in mm scaled
        const pageHeight = 295; // A4 height in mm scaled
        const contentHeight = tempDiv.scrollHeight; // Total height of the content

        // Calculate the height of the image based on the scaled width
        const imgHeight = (contentHeight * imgWidth) / tempDiv.clientWidth; // Original height based on width
        const scaledImgHeight = imgHeight * pdfScale; // Apply height scaling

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
            title="Daftar Rekap Penyaluran"
            secondTitle="Lihat Detail Rekap Penyaluran"
        >
            <div className="col-12 mt-3">
                <div className="form-group text-right">
                    <button
                        className={`btn btn-primary mx-1`}
                        disabled={loading}
                        onClick={() => exportPDF()}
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
                            "Download PDF"
                        )}
                    </button>
                </div>
                <CardNoHeader addClass="m-4">
                    <div className="row">
                        <div className="col-12 text-center">
                            <h4 style={{ fontSize: "1.5rem" }}>
                                Penyaluran Dana PUMK
                            </h4>
                            <h2 className="font-weight-bold">
                                {data.namaLembagaPenyalur} (
                                {data.tahunPenyaluran})
                            </h2>
                        </div>
                    </div>
                    <div className="mt-3 text-center border rounded">
                        <h4 style={{ fontSize: "1.5rem" }} className="m-3">
                            Progress Dokumentasi Penyaluran
                        </h4>
                        <div className="d-flex justify-content-center align-items-center">
                            <DoughnutProgress
                                percentage={
                                    data.progressDokumentasiPenyaluran
                                        .percentage
                                }
                                label=""
                            />
                            <ProgressTracker
                                steps={data.progressDokumentasiPenyaluran.steps}
                                handleCollapseButton={handleCollapeButton}
                            />
                        </div>
                        <div className="d-flex justify-content-center">
                            <div style={{ width: "100%" }}>
                                <CollapseContent
                                    isOpen={isCollapseOpen}
                                    addClass="m-4"
                                >
                                    <h4
                                        className="mb-3"
                                        style={{ fontSize: "1.5rem" }}
                                    >
                                        {collapseTitle}
                                    </h4>
                                    <VerticalTablePUMK
                                        addClass="table-bordered rounded-lg text-left"
                                        labels={detailDokumenLabels}
                                        data={detailDokumenData}
                                        toCurrencyColumn={
                                            detailDokumenToCurrencyColumn
                                        }
                                        dateFormatColumn={
                                            detailDokumenDateFormatColumn
                                        }
                                    ></VerticalTablePUMK>
                                    {detailDokumenData && (
                                        <DownloadButton
                                            addClass="btn-success btn-sm"
                                            url={collapseDownloadUrl}
                                        />
                                    )}
                                </CollapseContent>
                            </div>
                        </div>
                        {/* <div className="d-flex justify-content-center"> */}
                        <InfoBoxes
                            updateTerakhir={
                                data.progressDokumentasiPenyaluran
                                    .updateTerakhir
                            }
                            updateTerakhirBy={
                                data.progressDokumentasiPenyaluran
                                    .updateTerakhirBy
                            }
                            tanggalMulai={
                                data.progressDokumentasiPenyaluran.tanggalMulai
                            }
                            tanggalMulaiBy={
                                data.progressDokumentasiPenyaluran
                                    .tanggalMulaiBy
                            }
                            tahapanTerkini={
                                data.progressDokumentasiPenyaluran
                                    .tahapanTerkini
                            }
                            statusTerkini={
                                data.progressDokumentasiPenyaluran.statusTerkini
                            }
                        />
                        {/* </div> */}
                    </div>
                    <div className="mt-3 border rounded">
                        <h4 style={{ fontSize: "1.5rem" }} className="m-3">
                            Detail Lembaga Penyalur
                        </h4>
                        <div className="m-3">
                            <VerticalTablePUMK
                                addClass="table-bordered rounded-lg text-left"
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
                        <h5 className="m-3">History Penyaluran</h5>
                        <div className="m-3">
                            <HorizontalTablePUMK
                                columns={TableLembagaPenyalurDetail}
                                data={dataHistoryPenyaluran}
                                linkDetail={``}
                                toCurrencyColumn={["jumlah_anggaran"]}
                                yearFormatColumn={["tahun_penyaluran"]}
                                addClassTable="table-bordered shadow-none"
                            ></HorizontalTablePUMK>
                        </div>
                    </div>
                    <div className="mt-3 border rounded">
                        <h4 style={{ fontSize: "1.5rem" }} className="m-3">
                            Perhitungan Angsuran
                        </h4>
                        <div className="m-3">
                            <VerticalTablePUMK
                                addClass="table-bordered rounded-lg text-left"
                                labels={
                                    data.perhitunganAngsuran.perhitunganLabels
                                }
                                data={data.perhitunganAngsuran.perhitunganData}
                                toCurrencyColumn={["jumlah_anggaran_pumk"]}
                            />
                        </div>
                        <div className="my-3">
                            <div
                                className="row pt-4 px-3 mx-3"
                                style={{ backgroundColor: "#f0f2f4" }}
                            >
                                <div className="col-4">
                                    <InfoBox
                                        title="Status Keterlambatan"
                                        value={
                                            data.perhitunganAngsuran
                                                .konklusiAngsuran
                                                .statusKeterlambatan
                                        }
                                        addClassValue="font-weight-bold h4 py-2"
                                        addClassBox="p-2"
                                        footer={`Rata-rata terlambat ${data?.perhitunganAngsuran?.konklusiAngsuran?.rataRataKeterlambatan} hari`}
                                        addStyleBox={{ height: "17vh" }}
                                    />
                                </div>
                                <div className="col-4">
                                    <InfoBox
                                        title="Total Telah Dibayarkan"
                                        value={toCurrency(
                                            data.perhitunganAngsuran
                                                .konklusiAngsuran
                                                .totalPembayaranSaatIni,
                                        )}
                                        addClassValue="font-weight-bold h4 py-2"
                                        addClassBox="p-2"
                                        footer={
                                            data?.perhitunganAngsuran
                                                ?.konklusiAngsuran
                                                ?.tglBayarTerakhir
                                                ? `Per ${dateFormat(
                                                      data?.perhitunganAngsuran
                                                          ?.konklusiAngsuran
                                                          ?.tglBayarTerakhir,
                                                  )}`
                                                : ``
                                        }
                                        addStyleBox={{ height: "17vh" }}
                                    />
                                </div>
                                <div className="col-4">
                                    <InfoBox
                                        title="Persentase Pembayaran"
                                        value={
                                            data.perhitunganAngsuran
                                                .konklusiAngsuran
                                                .persentasePembayaran + `%`
                                        }
                                        addClassValue="font-weight-bold h4 py-2"
                                        addClassBox="p-2"
                                        addStyleBox={{ height: "17vh" }}
                                    />
                                </div>
                            </div>
                            <div
                                className="row pt-4 px-3 mx-3 my-3"
                                style={{ backgroundColor: "#f0f2f4" }}
                            >
                                <div className="col-4">
                                    <InfoBox
                                        title="Periode Angsuran (Terbayar)"
                                        value={
                                            data.perhitunganAngsuran
                                                .konklusiAngsuran
                                                .periodeAngsuranTerbayar
                                        }
                                        addClassValue="font-weight-bold h4 py-2"
                                        addClassBox="p-2"
                                        addStyleBox={{ height: "17vh" }}
                                    />
                                </div>
                                <div className="col-4">
                                    <InfoBox
                                        title="Jadwal Pembayaran Berikutnya"
                                        value={
                                            data.perhitunganAngsuran
                                                .konklusiAngsuran
                                                .jadwalPembayaranBerikutnya
                                                ? dateFormatMonth(
                                                      data.perhitunganAngsuran
                                                          .konklusiAngsuran
                                                          .jadwalPembayaranBerikutnya,
                                                  )
                                                : "-"
                                        }
                                        addClassValue="font-weight-bold h4 py-2"
                                        addClassBox="p-2"
                                        addStyleBox={{ height: "17vh" }}
                                    />
                                </div>
                                <div className="col-4">
                                    <InfoBox
                                        title="Nilai Pembayaran Berikutnya"
                                        value={toCurrency(
                                            data.perhitunganAngsuran
                                                .konklusiAngsuran
                                                .nilaiPembayaranBerikutnya,
                                        )}
                                        addClassValue="font-weight-bold h4 py-2"
                                        addClassBox="p-2"
                                        addStyleBox={{ height: "17vh" }}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="m-3">
                            <HorizontalTablePUMK
                                columns={
                                    data.perhitunganAngsuran
                                        .detailAngsuranLabels
                                }
                                data={dataDetailJadwalAngsuran}
                                linkDetail={``}
                                toCurrencyColumn={[
                                    "pokok",
                                    "bunga",
                                    "nilai_angsuran_per_bulan",
                                    "jasa_admin_porsi_BUMN",
                                    "jasa_admin_porsi_BAV_PMVD",
                                    "total_bayar_ke_SMI",
                                    "sisa_pokok",
                                ]}
                                addClassTable="table-bordered shadow-none"
                            />
                        </div>
                    </div>
                </CardNoHeader>
            </div>
        </MainPUMK>
    );
};

export default Detail;
