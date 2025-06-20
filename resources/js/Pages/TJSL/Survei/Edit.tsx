import { DraftButton } from "@/Components/TJSL/Components/Buttons/DraftButtons";
import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import SelectForm from "@/Components/TJSL/Components/Forms/SelectForms";
import TextAreaForm from "@/Components/TJSL/Components/Forms/TextAreaForm";
import GoogleAddress from "@/Components/TJSL/Components/Google/GoogleAddress";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import { YearList } from "@/Enums/YearList";
import MainTJSL from "@/Layouts/MainTJSL";
import Axios from "axios";
import React, { useState, useEffect } from "react";
import CardNoHeader from "@/Components/TJSL/Components/Cards/CardNoHeader";
import TableDetailAnggaranMemoPayung from "@/Components/TJSL/Components/Table/TableDetailAnggaranMemoPayung";
import InputDecimalNumber from "@/Components/TJSL/Components/Forms/InputDecimalNumber";
import Select from "react-dropdown-select";
import InputFormNoMaxNum from "@/Components/TJSL/Components/Forms/InputFormsNoMaxNum";

interface FormState {
    id: number | string;
    proposal_id?: number | string;
    tahun: string;
    no_proposal: string;
    fsa_id?: number | string;
    lokasi_alamat: string[];
    tanggal_survey: string;
    kegiatan_survey: string;
    nama: string;
    nama_pic: string;
    tema: string;
    tanggal_fsa: string;
    dokument: File[] | null;
    longitude: number | null;
    latitude: number | null;
    status: string;
}

interface EditForm {
    details: {
        id: number;
        proposal_id: number;
        tanggal_survey: string;
        lokasi_alamat: string[];
        fsa_id?: number | string;
        tahun: string;
        no_proposal: string;
        kegiatan_survey: string;
        nama: string;
        nama_pic: string;
        latitude: number;
        longitude: number;
        tema: string;
        tanggal_fsa: string;
        dokument: File[];
        status: string;
    };
}

const Edit = ({
    details,
    proposals = [],
}: EditForm & { proposals?: any[] }) => {
    const [isGoogleMapAddress, setIsGoogleMapAddress] =
        useState<boolean>(false);
    const [proposalList, setProposalList] = useState<any>([]);
    const [selectedProposalId, setSelectedProposalId] = useState<
        string | number | null
    >(null);
    const [selectedNamaLembaga, setSelectedNamaLembaga] = useState([]);
    const [lembagaOptions, setLembagaOptions] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        tahun_usulan: null,
        no_proposal: null,
        nama: null,
        nama_pic: null,
        tema: null,
        tanggal_fsa: null,
        jumlah_bantuan_kegiatan: null,
        tahapan: null,
        program_kegiatan: null,
        dokument: null,
        lokasi_alamat: null,
        latitude: null,
        longitude: null,
        status: null,
        tanggal_survey: null,
        kegiatan_survey: null,
    });

    // Parse dokument properly
    const dokumentFsaParsed = React.useMemo(() => {
        if (!details.dokument) return [];
        if (Array.isArray(details.dokument)) return details.dokument;
        if (
            typeof details.dokument === "string" &&
            details.dokument !== "" &&
            details.dokument !== "undefined"
        ) {
            try {
                return JSON.parse(details.dokument);
            } catch (e) {
                console.error("Error parsing dokument:", e);
                return [];
            }
        }
        return [];
    }, [details.dokument]);

    const [formState, setFormState] = useState<FormState>({
        id: details.id || "",
        proposal_id: details.proposal_id || "",
        lokasi_alamat: Array.isArray(details.lokasi_alamat)
            ? details.lokasi_alamat
            : typeof details.lokasi_alamat === "string" && details.lokasi_alamat
            ? [details.lokasi_alamat]
            : [""],
        fsa_id: details.fsa_id || "",
        kegiatan_survey: details.kegiatan_survey || "",
        tanggal_survey: details.tanggal_survey || "",
        tahun: details.tahun || "",
        no_proposal: details.no_proposal || "",
        nama: details.nama || "",
        nama_pic: details.nama_pic || "",
        tema: details.tema || "",
        tanggal_fsa: details.tanggal_fsa || "",
        latitude: details.latitude || null,
        longitude: details.longitude || null,
        dokument: dokumentFsaParsed.length > 0 ? dokumentFsaParsed : null,
        status: details.status || "",
    });

    useEffect(() => {
        if (proposals && proposals.length > 0) {
            setProposalList(
                proposals.map((p) => ({
                    id: p.proposal_id ?? p.id,
                    no_proposal: p.no_proposal,
                })),
            );
        }
    }, [proposals]);

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const handleProposalChange = async (selected: any[]) => {
        const selectedId = selected[0]?.id || null;
        setSelectedProposalId(selectedId);
        setFormState((prev) => ({
            ...prev,
            proposal_id: selectedId,
        }));

        if (selectedId) {
            try {
                const response = await Axios.post(
                    `${EndPointRouteTJSL.SurveiGetDataProposal}`,
                    { proposal_id: selectedId },
                );
                const data = response.data;
                setFormState((prev) => ({
                    ...prev,
                    tahun: data.tahun || "",
                    no_proposal: data.no_proposal || "",
                    nama: data.nama || "",
                    nama_pic: data.nama_pic || "",
                    tema: data.tema || "",
                    lokasi_alamat: Array.isArray(data.lokasi_alamat)
                        ? data.lokasi_alamat
                        : typeof data.lokasi_alamat === "string" &&
                          data.lokasi_alamat
                        ? [data.lokasi_alamat]
                        : [""],
                }));
            } catch (err) {
                console.error("Error fetching proposal data:", err);
            }
        }
    };

    const handleChange = (key: keyof FormState) => (value: any) => {
        setFormState((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };

    const handleFileChange = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            dokument: selectedFiles,
        }));
    };

    const handleTambahLokasi = () => {
        setFormState((prev) => ({
            ...prev,
            lokasi_alamat: [...prev.lokasi_alamat, ""],
        }));
    };

    const handleLokasiSurveiChange = (index: number, value: string) => {
        setFormState((prev) => {
            const lokasiBaru = [...prev.lokasi_alamat];
            lokasiBaru[index] = value;
            return { ...prev, lokasi_alamat: lokasiBaru };
        });
    };

    const handleHapusLokasi = (index: number) => {
        setFormState((prev) => {
            const lokasiBaru = prev.lokasi_alamat.filter((_, i) => i !== index);
            return { ...prev, lokasi_alamat: lokasiBaru };
        });
    };

    const handleGoogleAddressChange =
        (index: number) =>
        (value: {
            address: string;
            lat: number | null;
            lng: number | null;
            province?: string;
            city?: string;
            wilayah?: string;
            postalCode?: string;
        }) => {
            setFormState((prev) => {
                const newLokasi = [...prev.lokasi_alamat];
                newLokasi[index] = value.address;
                return {
                    ...prev,
                    lokasi_alamat: newLokasi,
                    latitude: value.lat ?? prev.latitude,
                    longitude: value.lng ?? prev.longitude,
                };
            });
        };

    return (
        <MainTJSL
            header="Survei"
            title="Daftar Survei"
            secondTitle={["Lihat Detil Survei", "Detil Survei"]}
            titleLinks={[
                RouteTJSL.Survei,
                `${RouteTJSL.DetailSurvei}/${details.id}`,
            ]}
        >
            <CardForm formTitle="Form Survei">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Tahun Usulan Proposal"
                            placeholder={"Masukan Tahun Proposal"}
                            value={formState.tahun}
                            name="tahun"
                            maxLength={4}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nomor Proposal"
                            placeholder={"Masukan No Proposal"}
                            value={formState.no_proposal}
                            name="no_proposal"
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
                            required={true}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama Lembaga Penyalur Bantuan"
                            name="nama"
                            value={formState.nama}
                            readOnly={true}
                            errorMessage={null}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="date"
                            label="Tanggal Survei"
                            placeholder="Pilih tanggal Survei"
                            name="tanggal_survey"
                            onChange={handleChange("tanggal_survey")}
                            value={formState.tanggal_survey}
                            addClassLabel="text-primary-tjsl fs-8"
                            required={true}
                            className="fs-9"
                        />
                        {errors.tanggal_survey && (
                            <div
                                className="fs-10"
                                style={{
                                    width: "100%",
                                    color: "#dc3545",
                                    marginTop: ".25rem",
                                    fontSize: "80%",
                                }}
                            >
                                "Tanggal Survei" dibutuhkan.
                            </div>
                        )}
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-12 position-relative">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                            <label className="text-primary-tjsl fs-8 mb-0">
                                Lokasi Survey{" "}
                                <span className="text-danger">*</span>
                            </label>
                            <button
                                type="button"
                                className="btn btn-link text-primary-tjsl fs-9 p-0"
                                onClick={handleTambahLokasi}
                            >
                                <i className="fa fa-plus-circle mr-1"></i>{" "}
                                Tambah Lokasi Survey
                            </button>
                        </div>

                        {formState.lokasi_alamat.map((lokasi, index) => (
                            <div key={index} className="position-relative mb-2">
                                <GoogleAddress
                                    name={`lokasi_alamat_${index}`}
                                    placeholder={"Masukan Lokasi Survei"}
                                    value={{
                                        address: lokasi || "",
                                        lat: formState.latitude ?? null,
                                        lng: formState.longitude ?? null,
                                    }}
                                    onChange={handleGoogleAddressChange(index)}
                                    required={true}
                                    maxLength={255}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                />
                                {errors.lokasi_alamat && (
                                    <div
                                        className="fs-10"
                                        style={{
                                            width: "100%",
                                            color: "#dc3545",
                                            marginTop: ".25rem",
                                            fontSize: "80%",
                                        }}
                                    >
                                        "Lokasi Survei" dibutuhkan.
                                    </div>
                                )}
                                {/* Tombol hapus lokasi jika lebih dari satu */}
                                {formState.lokasi_alamat.length > 1 && (
                                    <button
                                        type="button"
                                        className="btn btn-sm btn-outline-danger mt-1"
                                        onClick={() => handleHapusLokasi(index)}
                                    >
                                        <i className="fa fa-trash"></i> Hapus
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="col-12">
                        <InputFormNoMaxNum
                            type="text"
                            label="Kegiatan Survei"
                            placeholder="Masukkan Kegiatan Survei"
                            name="kegiatan_survey"
                            onChange={handleChange("kegiatan_survey")}
                            value={formState.kegiatan_survey}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            required={true}
                        />
                        {errors.kegiatan_survey && (
                            <div
                                className="fs-10"
                                style={{
                                    width: "100%",
                                    color: "#dc3545",
                                    marginTop: ".25rem",
                                    fontSize: "80%",
                                }}
                            >
                                "Kegiatan Survei" dibutuhkan.
                            </div>
                        )}
                    </div>
                </div>
                <div className="row mt-3">
                    <div className="col-6">
                        <FileInputForms
                            label="Dokumen Survei"
                            placeholder={"Masukan dokumen Survei"}
                            value={formState.dokument}
                            onChange={handleFileChange}
                            acceptTypes={"both"}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            multiple={true}
                            maxSize={100}
                            required={true}
                        />
                        {errors.dokument && (
                            <div
                                className="fs-10"
                                style={{
                                    width: "100%",
                                    color: "#dc3545",
                                    marginTop: ".25rem",
                                    fontSize: "80%",
                                }}
                            >
                                "Dokumen Survei" dibutuhkan.
                            </div>
                        )}
                    </div>
                </div>

                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton />
                            <SubmitButton
                                data={{
                                    form: formState,
                                    status: "Survey",
                                    id: details.id,
                                }}
                                addClass="ml-2"
                                redirectUrl={RouteTJSL.Survei}
                                requiredFields={[
                                    "no_proposal",
                                    "tanggal_survey",
                                    "lokasi_alamat",
                                    "kegiatan_survey",
                                    "dokument",
                                ]}
                                url={EndPointRouteTJSL.SurveiUpdate}
                                setFieldError={setFieldError}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Edit;
