import EditButton from "@/Components/PUMK/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/PUMK/Components/LogHistoryAno/WorkLogHistory";
import VerticalTablePUMK from "@/Components/PUMK/Components/Table/VerticalTablePUMK";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import DetailPUMK from "@/Layouts/Components/DetailPUMK";
import MainTJSL from "@/Layouts/MainTJSL";
import React from "react";

interface DetailProps {
    details: {
        id: number;
        nama_lembaga_penyalur_bantuan: string;
        alamat_lembaga_penyalur_bantuan: string;
        npwp_lembaga_penyalur_bantuan: string;
        nib_lembaga_penyalur_bantuan: string;
        nama_akun_rekening_lembaga_penyalur_bantuan: string;
        nomor_rekening_lembaga_penyalur_bantuan: string;
        nama_bank_lembaga_penyalur_bantuan: string;
        nama_pic_pt_smi: string;
        alasan_pesetujuan_proposal: string;
        deskripsi_lembaga_penyalur_bantuan: string;
        master_lembaga_penyalur: {
            alamat: string;
            nama: string;
            npwp: string;
            nib: string;
            no_rekening: string;
            nama_akun_rekening: string;
            nama_bank: string;
        };
        tahun: string;
        nomor_memo: string;
        perihal_memo: string;
        dokument: string;
    };
}

const Detail = ({ details }: DetailProps) => {
    return (
        <MainTJSL
            header="Lembaga Penyalur Bantuan"
            title="Daftar Lembaga Penyalur Bantuan"
            secondTitle="Lihat Detil Lembaga Penyalur Bantuan"
            titleLinks={[`${RouteTJSL.LembagaPenyalurBantuan}`]}
        >
            <DetailPUMK>
                <div className="col-10 pl-0">
                     <div className="col-6"></div>
                    <div className="col-6 d-flex justify-content-end">
                        <EditButton
                            label={" Lembaga Penyalur"}
                            addClass="ml-2"
                            url={`${RouteTJSL.EditLembagaPenyalurBantuan}/${details.id}`}
                        />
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
                                    <b>Detil Lembaga Penyalur Bantuan</b>
                                </label>
                            </div>

                            <VerticalTablePUMK
                                labels={[
                                    {
                                        label: "Stakeholder Pengusul",
                                        key: "stakeholder_id",
                                    },
                                    {
                                        label: "Nama Yayasan/ Lembaga/ Kelompok Penyalur*",
                                        key: "nama",
                                    },
                                    { label: "Nama PIC", key: "pic_penerima" },
                                    {
                                        label: "Nomor Kontak PIC",
                                        key: "pic_kontak",
                                    },
                                ]}
                                data={{
                                    tahun: details.tahun,
                                    nomor_memo: details.nomor_memo,
                                    perihal_memo: details.perihal_memo,
                                    dokument: details.dokument,
                                }}
                            />

                            <div
                                className="col-12 px-0 py-3 text-center"
                                style={{ overflow: "hidden" }}
                            >
                                <svg
                                    width="100%"
                                    height="1"
                                    viewBox="0 0 100 1"
                                    preserveAspectRatio="none"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <line
                                        y1="0.5"
                                        x2="100"
                                        y2="0.5"
                                        stroke="#C6C6C9"
                                        strokeDasharray="1 1"
                                    />
                                </svg>
                            </div>

                            <div className="col-12 px-0">
                                <VerticalTablePUMK
                                    labels={[
                                        {
                                            label: "Nama Lembaga Penyalur Bantuan",
                                            key: "nama_lembaga_penyalur_bantuan",
                                        },
                                        {
                                            label: "Alamat Lembaga Penyalur Bantuan",
                                            key: "alamat_lembaga_penyalur_bantuan",
                                        },
                                        {
                                            label: "NPWP Lembaga Penyalur Bantuan",
                                            key: "npwp_lembaga_penyalur_bantuan",
                                        },
                                        {
                                            label: "NIB Lembaga Penyalur Bantuan",
                                            key: "nib_lembaga_penyalur_bantuan",
                                        },
                                        {
                                            label: "Nomor Rekening Lembaga Penyalur Bantuan",
                                            key: "nomor_rekening_lembaga_penyalur_bantuan",
                                        },
                                        {
                                            label: "Nama Akun Lembaga Penyalur Bantuan",
                                            key: "nama_akun_rekening_lembaga_penyalur_bantuan",
                                        },
                                        {
                                            label: "Nama Bank",
                                            key: "nama_bank_lembaga_penyalur_bantuan",
                                        },
                                        {
                                            label: "Nama PIC PT.SMI",
                                            key: "nama_pic_pt_smi",
                                        },
                                        {
                                            label: "Deskripsi",
                                            key: "deskripsi_lembaga_penyalur_bantuan",
                                        },
                                    ]}
                                    data={{
                                        nama_lembaga_penyalur_bantuan:
                                            details.master_lembaga_penyalur
                                                .nama,
                                        alamat_lembaga_penyalur_bantuan:
                                            details.master_lembaga_penyalur
                                                .alamat,
                                        npwp_lembaga_penyalur_bantuan:
                                            details.master_lembaga_penyalur
                                                .npwp,
                                        nib_lembaga_penyalur_bantuan:
                                            details.master_lembaga_penyalur.nib,
                                        nomor_rekening_lembaga_penyalur_bantuan:
                                            details.master_lembaga_penyalur
                                                .no_rekening,
                                        nama_akun_rekening_lembaga_penyalur_bantuan:
                                            details.master_lembaga_penyalur
                                                .nama_akun_rekening,
                                        nama_bank_lembaga_penyalur_bantuan:
                                            details.master_lembaga_penyalur
                                                .nama_bank,
                                        nama_pic_pt_smi:
                                            details.nama_pic_pt_smi,
                                        deskripsi_lembaga_penyalur_bantuan:
                                            details.deskripsi_lembaga_penyalur_bantuan,
                                    }}
                                />
                            </div>
                        </CardNoHeader>
                    </div>
                </div>

                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"Lembaga Penyalur"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRouteTJSL.MemoPayungHistoryLog}/${details.id}`}
                    />
                </div>
            </DetailPUMK>
        </MainTJSL>
    );
};

export default Detail;
