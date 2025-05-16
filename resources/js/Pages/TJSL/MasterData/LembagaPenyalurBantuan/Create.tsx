import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/TJSL/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import CardCollapse from "@/Components/TJSL/Components/Cards/CardCollapse";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import PenyalurLembagaPenerimaBantuanList from "@/Components/TJSL/Components/Forms/LembagaPenyalurBantuan/PenyalurLembagaPenerimaBantuanList";
import LembagaPenerimaBantuanList from "@/Components/TJSL/Components/Forms/Proposal/LembagaPenerimaBantuanList";
import SelectForm from "@/Components/TJSL/Components/Forms/SelectForms";
import TextAreaForm from "@/Components/TJSL/Components/Forms/TextAreaForm";
import SearchLdap from "@/Components/TJSL/Components/LDAP/SearchLdap";
import { FraksiList } from "@/Enums/TJSL/FraksiList";
import { KementerianList } from "@/Enums/TJSL/KementerianList";
import { KomisiList } from "@/Enums/TJSL/KomisiList";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { JSONParser } from "@amcharts/amcharts5";
import { usePage } from "@inertiajs/inertia-react";
import Axios from "axios";
import React, { useEffect, useState } from "react";
import Select from "react-dropdown-select";

const Stakeholder = [
    { value: "umum", label: "Umum" },
    { value: "kementerian", label: "Kementerian" },
    { value: "dpr", label: "DPR" },
];

interface FormState {
    proposal_id: number;
    nomor_proposal: string;
}

interface StakeholderUmum {
    stakeholder_type: "umum";
    nama_yayasan: string;
    nama_pic: string;
    nomor_kontak_pic: string;
}

interface StakeholderKementerian {
    stakeholder_type: "kementerian";
    kementerian: string;
    nama_pic_kementerian: string;
    nomor_kontak_kementerian: string;
}

interface StakeholderDPR {
    stakeholder_type: "dpr";
    komisi: string;
    fraksi: string;
    nama_anggota_pengusul: string;
    nama_lembaga_penyalur: string;
    nama_pic: string;
    nomor_kontak_pic: string;
}

type StakeholderForm =
    | StakeholderUmum
    | StakeholderKementerian
    | StakeholderDPR;

interface FormLembagaPenyalurBantuan {
    proposal_id?: number;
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
}

interface FormLembagaPenerimaBantuan {
    nama_penerima_bantuan: string;
    bulan_penerima_bantuan: string;
    pic_penerima_bantuan: string;
    nomor_telepon_penerima_bantuan: string;
    jumlah_anggaran_bantuan: string;
    alamat_penerima_bantuan: string;
    provinsi_penerima_bantuan: string;
    kabupaten_penerima_bantuan: string;
    wilayah_penerima_bantuan: string;
    deskripsi_penerima_bantuan: string;
}

interface CardWithForm {
    id: number;
    form: FormLembagaPenerimaBantuan;
}

const Create = () => {
    const { props } = usePage();

    const [selectedStakeholder, setSelectedStakeholder] = useState("");
    const [stakeholder, setStakeholder] = useState<any>(null);

    const [proposalLembagaPenyaulurBantuan, setProposalLembagaPenyalurBantuan] =
        useState<any>(null);

    const [loading, setLoading] = useState(false);
    const [formState, setFormState] = useState<FormState>({
        proposal_id: 0,
        nomor_proposal: "",
    });
    const [proposalList, setProposalList] = useState<any>([]);
    const [selectedProposal, setSelectedProposal] = useState<[]>(null);
    const [selectedProposalId, setSelectedProposalId] = useState<
        string | number
    >(null);

    const [formLembagaPenyalurBantuan, setFormLembagaPenyalurBantuan] =
        useState<FormLembagaPenyalurBantuan>({
            proposal_id: 0,
            nama_lembaga_penyalur_bantuan: "",
            alamat_lembaga_penyalur_bantuan: "",
            npwp_lembaga_penyalur_bantuan: "",
            nib_lembaga_penyalur_bantuan: "",
            nama_akun_rekening_lembaga_penyalur_bantuan: "",
            nomor_rekening_lembaga_penyalur_bantuan: "",
            nama_bank_lembaga_penyalur_bantuan: "",
            nama_pic_pt_smi: "",
            alasan_pesetujuan_proposal: "",
            deskripsi_lembaga_penyalur_bantuan: "",
        });

    const [cards, setCards] = useState<CardWithForm[]>([
        {
            id: Date.now(),
            form: {
                nama_penerima_bantuan: "",
                bulan_penerima_bantuan: "",
                pic_penerima_bantuan: "",
                nomor_telepon_penerima_bantuan: "",
                jumlah_anggaran_bantuan: "",
                alamat_penerima_bantuan: "",
                provinsi_penerima_bantuan: "",
                kabupaten_penerima_bantuan: "",
                wilayah_penerima_bantuan: "",
                deskripsi_penerima_bantuan: "",
            },
        },
    ]);

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        proposal_id: null,
        nomor_proposal: null,
        nama_lembaga_penyalur_bantuan: null,
        alamat_lembaga_penyalur_bantuan: null,
        npwp_lembaga_penyalur_bantuan: null,
        nib_lembaga_penyalur_bantuan: null,
        nama_akun_rekening_lembaga_penyalur_bantuan: null,
        nomor_rekening_lembaga_penyalur_bantuan: null,
        nama_bank_lembaga_penyalur_bantuan: null,
        nama_pic_pt_smi: null,
        alasan_pesetujuan_proposal: null,
        deskripsi_lembaga_penyalur_bantuan: null,
    });

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const handleChange = (key: keyof FormState) => (value: any) => {
        if (key === "proposal_id") {
            setSelectedProposalId(value);
        }

        setFormState((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };

    const handleLembagaPenyalurChange =
        (key: keyof FormLembagaPenyalurBantuan) => (value: any) => {
            setFormLembagaPenyalurBantuan((prevState) => ({
                ...prevState,
                [key]: value,
            }));
        };

    useEffect(() => {
        setProposalList(props.proposals);
    }, []);

    useEffect(() => {
        handleProposalChange(selectedProposalId);
    }, [selectedProposalId]);

    const handleProposalChange = async (proposal_id) => {
        if (!proposal_id) return;

        setLoading(true);

        try {
            const response = await Axios.post(
                `${EndPointRouteTJSL.LembagaPenyalurGetDataProposal}`,
                {
                    proposal_id: proposal_id,
                },
            );

            setSelectedStakeholder(response.data.stakeholder.jenis);
            const jenis_stakeholder = response.data.stakeholder.jenis;
            const proposalLembagaPenyalur =
                response.data.proposalLembagaPenyalur;

            console.log(proposalLembagaPenyalur);
            if (selectedProposalId) {
                const dataStakeholder = JSON.parse(
                    response.data.stakeholder.data,
                );
                // Example: set default stakeholder based on selected proposal
                // You may need to adjust this logic based on your actual proposal data structure
                if (dataStakeholder) {
                    if (jenis_stakeholder === "umum") {
                        setStakeholder({
                            stakeholder_type: "umum",
                            nama_yayasan:
                                dataStakeholder[
                                    "nama_yayasan_lembaga_kelompok_penyalur"
                                ] || "",
                            nama_pic: dataStakeholder["nama_pic"] || "",
                            nomor_kontak_pic:
                                dataStakeholder["nomor_kontak_pic"] || "",
                        });
                    } else if (jenis_stakeholder === "kementerian") {
                        setStakeholder({
                            stakeholder_type: "kementerian",
                            kementerian: dataStakeholder["kementerian"] || "",
                            nama_pic_kementerian:
                                dataStakeholder["nama_pic_kementerian"] || "",
                            nomor_kontak_kementerian:
                                dataStakeholder["nomor_kontak_kementerian"] ||
                                "",
                        });
                    } else if (jenis_stakeholder === "dpr") {
                        setStakeholder({
                            stakeholder_type: "dpr",
                            komisi: dataStakeholder["komisi"] || "",
                            fraksi: dataStakeholder["fraksi"] || "",
                            nama_anggota_pengusul:
                                dataStakeholder["nama_anggota_pengusul"] || "",
                            nama_lembaga_penyalur:
                                dataStakeholder["nama_lembaga_penyalur"][
                                    "value"
                                ] || "",
                            nama_pic: dataStakeholder["nama_pic_dpr"] || "",
                            nomor_kontak_pic:
                                dataStakeholder["nomor_kontak_pic_dpr"] || "",
                        });
                    } else {
                        setStakeholder(null);
                    }
                }
            }

            setFormLembagaPenyalurBantuan({
                ...formLembagaPenyalurBantuan,
                nama_lembaga_penyalur_bantuan:
                    proposalLembagaPenyalur.nama || "",
                npwp_lembaga_penyalur_bantuan:
                    proposalLembagaPenyalur.npwp || "",
                nib_lembaga_penyalur_bantuan: proposalLembagaPenyalur.nib || "",
            });
        } catch (error) {
            // setLembagaOptions([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <MainTJSL
                header="Lembaga Penyalur Bantuan"
                title="Data Lembaga Penyalur Bantuan"
                secondTitle="Tambah Baru Lembaga Penyalur Bantuan"
                hasSecondTitle={false}
            >
                <CardForm formTitle="Tambah Baru Lembaga Penyalur Bantuan">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <div className="form-group mb-0">
                                <label className={`text-primary-tjsl fs-8 `}>
                                    <span>{"Nomor Proposal"}</span>
                                    {
                                        <span style={{ color: "red" }}> *</span>
                                    }{" "}
                                    {/* Indicate required field */}
                                </label>
                                <Select
                                    multi={false}
                                    placeholder="Pilih Nomor Proposal"
                                    values={[]}
                                    onChange={
                                        (selected) =>
                                            handleChange("proposal_id")(
                                                selected[0].id,
                                            )
                                        // () => {}
                                    }
                                    options={proposalList ? proposalList : []}
                                    loading={loading}
                                    clearOnBlur={true}
                                    className="px-2 text-primary-pumk"
                                    style={{
                                        minWidth: "17vw",
                                        backgroundColor: "#FFFFFF",
                                        borderRadius: "8px",
                                        fontSize: "0.9rem",
                                    }}
                                    labelField="nomor_proposal"
                                    valueField="id"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="row justify-content-center">
                        <div
                            className="col-12 py-3 text-center"
                            style={{ overflow: "hidden" }}
                        >
                            <svg
                                width="100.5%"
                                height="1" // Adjust height if needed
                                viewBox="0 0 100 1" // Enhanced viewBox
                                preserveAspectRatio="none" // Ensures the line stretches to fit the container
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <line
                                    y1="0.5"
                                    x2="100"
                                    y2="0.5"
                                    stroke="#C6C6C9"
                                    stroke-dasharray="1 1"
                                />
                            </svg>
                        </div>
                    </div>
                    {/* Stakeholder */}
                    <CardCollapse title="Stakeholder Pengusul">
                        <div className="row">
                            <div className="col-12 mb-3">
                                <SelectForm
                                    label="Stakeholder Pengusul"
                                    placeholderOptions="Pilih Stakeholder Pengusul"
                                    items={Stakeholder}
                                    onChange={setSelectedStakeholder}
                                    required={true}
                                    value={selectedStakeholder}
                                    errorMessage={null}
                                    disabled={true}
                                />
                            </div>
                        </div>

                        {/* Umum */}
                        {selectedStakeholder === "umum" && (
                            <>
                                <div className="row justify-content-center">
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nama_lembaga_penyalur"
                                            label="Nama Pengusul / Lembaga / Kelompok Penyalur"
                                            placeholder="Nama Pengusul"
                                            type="text"
                                            onChange={() => {}}
                                            required={true}
                                            value={
                                                stakeholder?.nama_yayasan || ""
                                            }
                                            errorMessage={null}
                                            readOnly={true}
                                        />
                                    </div>
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nama_pic"
                                            label="Nama PIC"
                                            placeholder="Masukkan Nama PIC"
                                            type="text"
                                            onChange={() => {}}
                                            required={true}
                                            value={stakeholder?.nama_pic || ""}
                                            errorMessage={null}
                                            readOnly={true}
                                        />
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nama_pic"
                                            label="Nomor Kontak PIC"
                                            placeholder="Masukkan nomor kontak PIC"
                                            type="text"
                                            onChange={() => {}}
                                            required={true}
                                            value={
                                                stakeholder?.nomor_kontak_pic ||
                                                ""
                                            }
                                            errorMessage={null}
                                            readOnly={true}
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        {/* DPR */}
                        {selectedStakeholder === "dpr" && (
                            <>
                                <div className="row justify-content-center">
                                    <div className="col-6 mb-3">
                                        <SelectForm
                                            label="Komisi"
                                            placeholderOptions="Masukkan Komisi"
                                            items={KomisiList}
                                            onChange={() => {}}
                                            required={true}
                                            value={stakeholder?.komisi || ""}
                                            errorMessage={null}
                                            disabled={true}
                                        />
                                    </div>
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nama_anggota_pengusul"
                                            label="Nama Anggota Pengusul"
                                            placeholder="Nama Anggota Pengusul"
                                            type="text"
                                            onChange={() => {}}
                                            required={true}
                                            value={
                                                stakeholder?.nama_anggota_pengusul ||
                                                ""
                                            }
                                            errorMessage={null}
                                            readOnly={true}
                                        />
                                    </div>
                                </div>
                                <div className="row justify-content-center">
                                    <div className="col-6 mb-3">
                                        <SelectForm
                                            label="Fraksi"
                                            placeholderOptions="Masukkan fraksi"
                                            items={FraksiList}
                                            onChange={() => {}}
                                            required={true}
                                            value={stakeholder?.fraksi || ""}
                                            errorMessage={null}
                                            disabled={true}
                                        />
                                    </div>
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nama_lembaga_penyalur"
                                            label="Nama Lembaga Penyalur"
                                            placeholder="Masukkan nama lembaga penyalur"
                                            type="text"
                                            onChange={() => {}}
                                            required={true}
                                            value={
                                                stakeholder?.nama_lembaga_penyalur ||
                                                ""
                                            }
                                            errorMessage={null}
                                            readOnly={true}
                                        />
                                    </div>
                                </div>
                                <div className="row justify-content-center">
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nama_pic"
                                            label="Nama PIC"
                                            placeholder="Masukkan nama PIC"
                                            type="text"
                                            onChange={() => {}}
                                            required={true}
                                            value={stakeholder?.nama_pic || ""}
                                            errorMessage={null}
                                            readOnly={true}
                                        />
                                    </div>
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nomor_kontak_pic"
                                            label="Nomor Kontak PIC"
                                            placeholder="Masukkan nomor kontak PIC"
                                            type="text"
                                            onChange={() => {}}
                                            required={true}
                                            value={
                                                stakeholder?.nomor_kontak_pic ||
                                                ""
                                            }
                                            errorMessage={null}
                                            readOnly={true}
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Kementerian */}
                        {selectedStakeholder === "kementerian" && (
                            <>
                                <div className="row justify-content-center">
                                    <div className="col-6 mb-3">
                                        <SelectForm
                                            label="Kementerian"
                                            placeholderOptions="Masukkan kementerian"
                                            items={KementerianList}
                                            onChange={() => {}}
                                            required={true}
                                            value={
                                                stakeholder?.kementerian || ""
                                            }
                                            errorMessage={null}
                                            disabled={true}
                                        />
                                    </div>
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nama_pic_kementerian"
                                            label="Nama PIC Kementerian"
                                            placeholder="Masukkan nama PIC kementerian"
                                            type="text"
                                            onChange={() => {}}
                                            required={true}
                                            value={
                                                stakeholder?.nama_pic_kementerian ||
                                                ""
                                            }
                                            errorMessage={null}
                                            readOnly={true}
                                        />
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-6 mb-3">
                                        <InputForm
                                            name="nomor_kontak_kementerian"
                                            label="Nomor Kontak Kementerian"
                                            placeholder="Masukkan nomor kontak kementerian"
                                            type="text"
                                            onChange={() => {}}
                                            required={true}
                                            value={
                                                stakeholder?.nomor_kontak_kementerian ||
                                                ""
                                            }
                                            errorMessage={null}
                                            readOnly={true}
                                        />
                                    </div>
                                </div>
                            </>
                        )}
                    </CardCollapse>

                    {/* Lembaga Penyalur Bantuan */}
                    <CardCollapse title="Lembaga Penyalur Bantuan">
                        <div className="row">
                            <div className="col-6 mb-3">
                                <InputForm
                                    type="text"
                                    label="Nama Lembaga Penyalur Bantuan"
                                    placeholder={
                                        "Masukan Nama Lembaga Penyalur Bantuan"
                                    }
                                    name="nama_lembaga_penyalur_bantuan"
                                    onChange={handleLembagaPenyalurChange(
                                        "nama_lembaga_penyalur_bantuan",
                                    )}
                                    value={
                                        formLembagaPenyalurBantuan.nama_lembaga_penyalur_bantuan
                                    }
                                    required={true}
                                    errorMessage={
                                        errors.nama_lembaga_penyalur_bantuan
                                    }
                                    maxLength={50}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <InputForm
                                    type="text"
                                    label="Alamat Lembaga Penyalur Bantuan"
                                    placeholder={
                                        "Masukan Alamat Lembaga Penyalur Bantuan"
                                    }
                                    name="alamat_lembaga_penyalur_bantuan"
                                    onChange={handleLembagaPenyalurChange(
                                        "alamat_lembaga_penyalur_bantuan",
                                    )}
                                    value={
                                        formLembagaPenyalurBantuan.alamat_lembaga_penyalur_bantuan
                                    }
                                    required={true}
                                    errorMessage={
                                        errors.alamat_lembaga_penyalur_bantuan
                                    }
                                    maxLength={50}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-6 mb-3">
                                <InputForm
                                    type="text"
                                    label="NPWP Lembaga Penyalur Bantuan"
                                    placeholder={
                                        "Masukan NPWP Lembaga Penyalur Bantuan"
                                    }
                                    name="npwp_lembaga_penyalur_bantuan"
                                    onChange={handleLembagaPenyalurChange(
                                        "npwp_lembaga_penyalur_bantuan",
                                    )}
                                    value={
                                        formLembagaPenyalurBantuan.npwp_lembaga_penyalur_bantuan
                                    }
                                    required={true}
                                    errorMessage={
                                        errors.npwp_lembaga_penyalur_bantuan
                                    }
                                    maxLength={50}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                    readOnly={true}
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <InputForm
                                    type="text"
                                    label="NIB Lembaga Penyalur Bantuan"
                                    placeholder={
                                        "Masukan NIB Lembaga Penyalur Bantuan"
                                    }
                                    name="nib_lembaga_penyalur_bantuan"
                                    onChange={handleLembagaPenyalurChange(
                                        "nib_lembaga_penyalur_bantuan",
                                    )}
                                    value={
                                        formLembagaPenyalurBantuan.nib_lembaga_penyalur_bantuan
                                    }
                                    required={true}
                                    errorMessage={
                                        errors.nib_lembaga_penyalur_bantuan
                                    }
                                    maxLength={50}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                    readOnly={true}
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-6 mb-3">
                                <InputForm
                                    type="text"
                                    label="Nama Akun Rekening Lembaga Penyalur Bantuan"
                                    placeholder={
                                        "Masukan Nama Akun Rekening Lembaga Penyalur Bantuan"
                                    }
                                    name="nama_akun_rekening_lembaga_penyalur_bantuan"
                                    onChange={handleLembagaPenyalurChange(
                                        "nama_akun_rekening_lembaga_penyalur_bantuan",
                                    )}
                                    value={
                                        formLembagaPenyalurBantuan.nama_akun_rekening_lembaga_penyalur_bantuan
                                    }
                                    required={true}
                                    errorMessage={
                                        errors.nama_akun_rekening_lembaga_penyalur_bantuan
                                    }
                                    maxLength={50}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <InputForm
                                    type="text"
                                    label="Nomor Rekening Lembaga Penyalur Bantuan"
                                    placeholder={
                                        "Masukan Nomor Rekening Lembaga Penyalur Bantuan"
                                    }
                                    name="nomor_rekening_lembaga_penyalur_bantuan"
                                    onChange={handleLembagaPenyalurChange(
                                        "nomor_rekening_lembaga_penyalur_bantuan",
                                    )}
                                    value={
                                        formLembagaPenyalurBantuan.nomor_rekening_lembaga_penyalur_bantuan
                                    }
                                    required={true}
                                    errorMessage={
                                        errors.nomor_rekening_lembaga_penyalur_bantuan
                                    }
                                    maxLength={50}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-6 mb-3">
                                <InputForm
                                    type="text"
                                    label="Nama Bank Lembaga Penyalur Bantuan"
                                    placeholder={
                                        "Masukan Nama Bank Lembaga Penyalur Bantuan"
                                    }
                                    name="nama_bank_lembaga_penyalur_bantuan"
                                    onChange={handleLembagaPenyalurChange(
                                        "nama_bank_lembaga_penyalur_bantuan",
                                    )}
                                    value={
                                        formLembagaPenyalurBantuan.nama_bank_lembaga_penyalur_bantuan
                                    }
                                    required={true}
                                    errorMessage={
                                        errors.nama_bank_lembaga_penyalur_bantuan
                                    }
                                    maxLength={50}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                />
                            </div>
                            <div className="col-6 mb-3">
                                <InputForm
                                    type="text"
                                    label="Nama PIC PT SMI"
                                    placeholder={"Masukan Nama PIC PT SMI"}
                                    name="nama_pic_pt_smi"
                                    onChange={handleLembagaPenyalurChange(
                                        "nama_pic_pt_smi",
                                    )}
                                    value={
                                        formLembagaPenyalurBantuan.nama_pic_pt_smi
                                    }
                                    required={true}
                                    errorMessage={errors.nama_pic_pt_smi}
                                    maxLength={50}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                />
                            </div>
                        </div>
                        {/* <div className="row">
                            <div className="col-6 mb-3">
                                <InputForm
                                    type="text"
                                    label="Alasan Persetujuan Proposal"
                                    placeholder={
                                        "Masukan Alasan Persetujuan Proposal"
                                    }
                                    name="alasan_pesetujuan_proposal"
                                    onChange={handleLembagaPenyalurChange(
                                        "alasan_pesetujuan_proposal",
                                    )}
                                    value={
                                        formLembagaPenyalurBantuan.alasan_pesetujuan_proposal
                                    }
                                    required={true}
                                    errorMessage={
                                        errors.alasan_pesetujuan_proposal
                                    }
                                    maxLength={50}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                />
                            </div>
                        </div> */}
                        <div className="row">
                            <div className="col-12">
                                <TextAreaForm
                                    label="Deskripsi Lembaga Penyalur Bantuan"
                                    placeholder="Masukkan Deskripsi Lembaga Penyalur Bantuan"
                                    name="deskripsi_lembaga_penyalur_bantuan"
                                    onChange={handleLembagaPenyalurChange(
                                        "deskripsi_lembaga_penyalur_bantuan",
                                    )}
                                    value={
                                        formLembagaPenyalurBantuan.deskripsi_lembaga_penyalur_bantuan
                                    }
                                    required={true}
                                    errorMessage={
                                        errors.deskripsi_lembaga_penyalur_bantuan
                                    }
                                    maxLength={500}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    addClass="fs-9"
                                />
                            </div>
                        </div>
                    </CardCollapse>

                    <div className="row justify-content-center">
                        <div
                            className="col-12 text-center"
                            style={{ overflow: "hidden" }}
                        >
                            <svg
                                width="100.5%"
                                height="1" // Adjust height if needed
                                viewBox="0 0 100 1" // Enhanced viewBox
                                preserveAspectRatio="none" // Ensures the line stretches to fit the container
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <line
                                    y1="0.5"
                                    x2="100"
                                    y2="0.5"
                                    stroke="#C6C6C9"
                                />
                            </svg>
                        </div>
                    </div>

                    <PenyalurLembagaPenerimaBantuanList
                        cards={cards}
                        setCards={setCards}
                        errors={{}} // or pass your error state if needed
                    />

                    {/* Buttons */}
                    <div className="row">
                        <CancelButton addClass="mr-2 ml-3" />
                        <SubmitButton
                            data={{
                                proposal_id: selectedProposalId,
                                formStakeholder: stakeholder,
                                form: formLembagaPenyalurBantuan,
                                list_penerima_bantuan: cards.map(
                                    (card) => card.form,
                                ),
                            }}
                            setFieldError={setFieldError}
                            requiredFields={[
                                "proposal_id",
                                "nama_lembaga_penyalur_bantuan",
                                "alamat_lembaga_penyalur_bantuan",
                                "npwp_lembaga_penyalur_bantuan",
                                "nib_lembaga_penyalur_bantuan",
                                "nama_akun_rekening_lembaga_penyalur_bantuan",
                                "nomor_rekening_lembaga_penyalur_bantuan",
                                "nama_bank_lembaga_penyalur_bantuan",
                                "nama_pic_pt_smi",
                                // "alasan_pesetujuan_proposal",
                                "deskripsi_lembaga_penyalur_bantuan",
                            ]}
                            url={EndPointRouteTJSL.LembagaPenyalurStore}
                            redirectUrl={RouteTJSL.LembagaPenyalurBantuan}
                        />
                    </div>
                </CardForm>
            </MainTJSL>
        </>
    );
};

export default Create;
