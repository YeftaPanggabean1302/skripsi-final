import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import DownloadButton from "@/Components/TJSL/Components/Buttons/DownloadButton";
import UpdateStatusButton from "@/Components/TJSL/Components/Buttons/LembagaPenerimaBantuan/UpdateStatusButton";
import UploadDokumenButton from "@/Components/TJSL/Components/Buttons/LembagaPenerimaBantuan/UploadDokumenButton";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import DetailPUMK from "@/Layouts/Components/DetailPUMK";
import MainTJSL from "@/Layouts/MainTJSL";
import React from "react";
import { usePage } from "@inertiajs/inertia-react";
import axios from "axios";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";
import VerticalTableTJSL from "@/Components/TJSL/Components/Table/VerticalTableTJSL";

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
        cabang_bank: string;
        nama_akun_rekening: string;
        nomor_rekening: string;
        wilayah: string;
        provinsi: string;
        kota_kabupaten: string;
        dokument: string;
        kriteria: string;
    };
}

const Detail = () => {
    const { details: initialDetails, statuses } = usePage().props as any as {
        details: DetailProps["details"];
        statuses: any;
    };

    const [details, setDetails] = React.useState(initialDetails);

    // Parse dokument safely
    let dokumentList: string[] = [];
    try {
        dokumentList = details.dokument ? JSON.parse(details.dokument) : [];
    } catch {
        dokumentList = [];
    }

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

    return (
        <MainTJSL
            header="Lembaga Penerima Bantuan"
            title="Daftar Lembaga Penerima Bantuan"
            secondTitle="Lihat Detil Lembaga Penerima Bantuan"
            titleLinks={[`${RouteTJSL.LembagaPenerimaBantuan}`]}
        >
            <DetailPUMK>
                <div className="col-10 pl-0">
                    <div className="col-6"></div>
                    <div className="col-6 d-flex justify-content-end">
                        <DownloadButton
                            url={`${EndPointRouteTJSL.LembagaPenerimaBantuanDownloadDokumen}/${details.id}`}
                        />
                        {details.kriteria === "Dicek Lebih Lanjut" &&
                            PermissionCheck([
                                PermissionTJSL.tjslLembagaPenerimaBantuanView.toString(),
                            ]) &&
                            !PermissionCheck([
                                PermissionTJSL.tjslLembagaPenerimaBantuanApprove.toString(),
                            ]) && (
                                <UploadDokumenButton
                                    addClass="ml-2"
                                    uploadUrl={`${EndPointRouteTJSL.LembagaPenerimaBantuanUploadDokumen}/${details.id}`}
                                    onSuccess={refreshDetails}
                                    acceptTypes={["pdf", "png", "jpg", "jpeg"]}
                                />
                            )}

                        {PermissionCheck([
                            PermissionTJSL.tjslLembagaPenerimaBantuanEdit.toString(),
                        ]) && (
                            <EditButton
                                label={" Lembaga Penerima"}
                                addClass="ml-2"
                                url={`${RouteTJSL.EditLembagaPenerimaBantuan}/${details.id}`}
                            />
                        )}

                        {details.kriteria === "Dicek Lebih Lanjut" &&
                            PermissionCheck([
                                PermissionTJSL.tjslLembagaPenerimaBantuanApprove.toString(),
                            ]) && (
                                <UpdateStatusButton
                                    url={`${EndPointRouteTJSL.LembagaPenerimaUpdateStatus}/${details.id}`}
                                    statuses={statuses}
                                    addClass="ml-2"
                                    onSuccess={refreshDetails}
                                ></UpdateStatusButton>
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
                                        Detil Lembaga Penerima Bantuan
                                    </b>
                                </label>
                            </div>

                            <VerticalTableTJSL
                                labels={[
                                    {
                                        label: "Nama Lembaga Penerima Bantuan",
                                        key: "nama_lembaga_penerima_bantuan",
                                    },
                                    {
                                        label: "Alamat Lembaga Penerima Bantuan",
                                        key: "alamat_lembaga_penerima_bantuan",
                                    },
                                    {
                                        label: "Deskripsi",
                                        key: "deskripsi_lembaga_penerima_bantuan",
                                    },
                                    {
                                        label: "NPWP Lembaga Penerima Bantuan",
                                        key: "npwp_lembaga_penerima_bantuan",
                                    },
                                    {
                                        label: "NIB Lembaga Penerima Bantuan",
                                        key: "nib_lembaga_penerima_bantuan",
                                    },
                                    {
                                        label: "Nama PIC",
                                        key: "nama_pic",
                                    },
                                    {
                                        label: "Nomor Kontak PIC",
                                        key: "nomor_kontak_pic",
                                    },
                                    {
                                        label: "Email",
                                        key: "email",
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
                                        label: "Nama Akun Rekening Lembaga",
                                        key: "nama_akun_rekening",
                                    },
                                    {
                                        label: "Nomor Rekening Lembaga",
                                        key: "nomor_rekening",
                                    },
                                    {
                                        label: "Wilayah",
                                        key: "wilayah",
                                    },
                                    {
                                        label: "Provinsi",
                                        key: "provinsi",
                                    },
                                    {
                                        label: "Kota/Kabupaten",
                                        key: "kota_kabupaten",
                                    },
                                    {
                                        label: "Dokumen",
                                        key: "dokumen",
                                    },
                                    {
                                        label: "Status Lembaga Penerima Bantuan",
                                        key: "status_lembaga_penerima_bantuan",
                                    },
                                ]}
                                data={{
                                    nama_lembaga_penerima_bantuan: details.nama,
                                    alamat_lembaga_penerima_bantuan:
                                        details.alamat,
                                    deskripsi_lembaga_penerima_bantuan:
                                        details.deskripsi,
                                    npwp_lembaga_penerima_bantuan: details.npwp,
                                    nib_lembaga_penerima_bantuan: details.nib,
                                    nama_pic: details.nama_pic,
                                    nomor_kontak_pic: details.nomor_kontak_pic,
                                    email: details.email,
                                    nama_bank: details.nama_bank,
                                    cabang_bank: details.cabang_bank,
                                    nama_akun_rekening:
                                        details.nama_akun_rekening,
                                    nomor_rekening: details.nomor_rekening,
                                    wilayah: details.wilayah,
                                    provinsi: details.provinsi,
                                    kota_kabupaten: details.kota_kabupaten,
                                    dokumen:
                                        dokumentList.length > 0 ? (
                                            <ul
                                                style={{
                                                    margin: 0,
                                                    paddingLeft: 20,
                                                }}
                                            >
                                                {dokumentList.map(
                                                    (item, idx) => (
                                                        <li key={idx}>
                                                            {item}
                                                        </li>
                                                    ),
                                                )}
                                            </ul>
                                        ) : (
                                            ""
                                        ),
                                    status_lembaga_penerima_bantuan:
                                        details.kriteria,
                                }}
                            />
                        </CardNoHeader>
                    </div>
                </div>

                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"Lembaga Penerima Bantuan"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRouteTJSL.LembagaPenerimaHistoryLog}/${details.id}`}
                    />
                </div>
            </DetailPUMK>
        </MainTJSL>
    );
};

export default Detail;
