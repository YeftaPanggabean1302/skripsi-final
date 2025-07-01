import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import GoogleAddress from "@/Components/TJSL/Components/Google/GoogleAddress";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";
import Axios from "axios";
import React, { useState, useEffect } from "react";
import InputFormNoMaxNum from "@/Components/TJSL/Components/Forms/InputFormsNoMaxNum";

interface FormState {
    id: number | string;
    proposal_id?: number | string;
    tahun: string;
    no_proposal: string;
    fsa_id?: number | string;
    lokasi_survei: string[];
    tanggal_survei: string;
    kegiatan_survei: string;
    nama: string;
    nama_pic: string;
    tema: string;
    tanggal_fsa: string;
    dokumen_survei: File[] | null;
    longitude: number | null;
    latitude: number | null;
    status: string;
    dokumen_hasil_survey?: File[];
}

interface EditForm {
    details: {
        id: number;
        proposal_id: number;
        tanggal_survei: string;
        lokasi_survei: string[];
        fsa_id?: number | string;
        tahun: string;
        no_proposal: string;
        kegiatan_survei: string;
        nama: string;
        nama_pic: string;
        latitude: number;
        longitude: number;
        tema: string;
        tanggal_fsa: string;
        dokumen_survei: File[] | null;
        status: string;
        dokumen_hasil_survey?: File[] | null;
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
    const [loading, setLoading] = useState<boolean>(false);
    const [errors, setErrors] = useState<{
        [key: string]: string | null;
    }>({
        tahun_usulan: null,
        no_proposal: null,
        nama: null,
        nama_pic: null,
        tema: null,
        tanggal_fsa: null,
        jumlah_bantuan_kegiatan: null,
        tahapan: null,
        program_kegiatan: null,
        dokumen_survei: null,
        lokasi_survei: null,
        latitude: null,
        longitude: null,
        status: null,
        tanggal_survei: null,
        kegiatan_survei: null,
        dokumen_hasil_survey: null,
    });

    // Parse dokument properly
    const dokumentSurveiParsed =
        details.dokumen_survei &&
        typeof details.dokumen_survei === "string" &&
        details.dokumen_survei !== "" &&
        details.dokumen_survei !== "undefined"
            ? JSON.parse(details.dokumen_survei)
            : [];
    const dokumentHasilSurveiParsed =
        details.dokumen_hasil_survey &&
        typeof details.dokumen_hasil_survey === "string" &&
        details.dokumen_hasil_survey !== "" &&
        details.dokumen_hasil_survey !== "undefined"
            ? JSON.parse(details.dokumen_hasil_survey)
            : [];
    const lokasiSurveiParsed = React.useMemo(() => {
        if (!details.lokasi_survei) return [""];
        if (Array.isArray(details.lokasi_survei)) return details.lokasi_survei;
        if (typeof details.lokasi_survei === "string") {
            try {
                const parsed = JSON.parse(details.lokasi_survei);
                return Array.isArray(parsed) ? parsed : [details.lokasi_survei];
            } catch {
                return [details.lokasi_survei];
            }
        }
        return [""];
    }, [details.lokasi_survei]);

    const [formState, setFormState] = useState<FormState>({
        id: details.id || "",
        proposal_id: details.proposal_id || "",
        lokasi_survei:
            lokasiSurveiParsed && lokasiSurveiParsed.length > 0
                ? lokasiSurveiParsed
                : [""],
        fsa_id: details.fsa_id || "",
        kegiatan_survei: details.kegiatan_survei || "",
        tanggal_survei: details.tanggal_survei || "",
        tahun: details.tahun || "",
        no_proposal: details.no_proposal || "",
        nama: details.nama || "",
        nama_pic: details.nama_pic || "",
        tema: details.tema || "",
        tanggal_fsa: details.tanggal_fsa || "",
        latitude: details.latitude || null,
        longitude: details.longitude || null,
        dokumen_survei:
            dokumentSurveiParsed.length > 0 ? dokumentSurveiParsed : null,
        status: details.status || "",
        dokumen_hasil_survey:
            dokumentHasilSurveiParsed.length > 0
                ? dokumentHasilSurveiParsed
                : null,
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

    // Validasi sebelum submit
    const validate = () => {
        let valid = true;
        if (
            !formState.lokasi_survei ||
            formState.lokasi_survei.length === 0 ||
            formState.lokasi_survei.some(
                (lokasi) => !lokasi || lokasi.trim() === "",
            )
        ) {
            setErrors((prev) => ({
                ...prev,
                lokasi_survei: '"Lokasi survei" dibutuhkan',
            }));
            valid = false;
        } else {
            setErrors((prev) => ({ ...prev, lokasi_survei: null }));
        }
        return valid;
    };

    const customValidate = () => {
        if (!formState.lokasi_survei || formState.lokasi_survei.length === 0) {
            setFieldError("lokasi_survei", '"Lokasi Survei" dibutuhkan');
            return false;
        }
        const lokasiErrors = formState.lokasi_survei.map((lokasi) =>
            !lokasi || lokasi.trim() === ""
                ? '"Lokasi Survei" dibutuhkan'
                : null,
        );
        const hasError = lokasiErrors.some((err) => err !== null);
        if (hasError) {
            setFieldError("lokasi_survei", lokasiErrors[0] || "");
            return false;
        }
        return true;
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
                    lokasi_survei: Array.isArray(data.lokasi_survei)
                        ? data.lokasi_survei
                        : typeof data.lokasi_survei === "string" &&
                          data.lokasi_survei
                        ? [data.lokasi_survei]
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

    const [displayFiles, setDisplayFiles] = useState(() => {
        return dokumentSurveiParsed.length > 0 ? dokumentSurveiParsed : null;
    });

    const handleFileChange = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            dokumen_survei: selectedFiles,
        }));
    };
    const handleFileHasilSurveyChange = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            dokumen_hasil_survey: selectedFiles,
            dokumen_survei: selectedFiles,
        }));
    };

    const handleTambahLokasi = () => {
        setFormState((prev) => ({
            ...prev,
            lokasi_survei: [...prev.lokasi_survei, ""],
        }));
        setErrors((prev) => ({ ...prev, lokasi_survei: null }));
    };

    const handleLokasiSurveiChange = (index: number, value: string) => {
        setFormState((prev) => {
            const lokasiBaru = [...prev.lokasi_survei];
            lokasiBaru[index] = value;
            return { ...prev, lokasi_survei: lokasiBaru };
        });
        // Validasi langsung saat perubahan
        if (!value || value.trim() === "") {
            setErrors((prev) => ({
                ...prev,
                lokasi_survei: '"Lokasi survei" dibutuhkan',
            }));
        } else {
            setErrors((prev) => ({ ...prev, lokasi_survei: null }));
        }
    };

    const handleHapusLokasi = (index: number) => {
        setFormState((prev) => {
            const lokasiBaru = prev.lokasi_survei.filter((_, i) => i !== index);
            return { ...prev, lokasi_survei: lokasiBaru };
        });
        setErrors((prev) => ({ ...prev, lokasi_survei: null }));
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
                const newLokasi = [...prev.lokasi_survei];
                newLokasi[index] = value.address;
                return {
                    ...prev,
                    lokasi_survei: newLokasi,
                    latitude: value.lat ?? prev.latitude,
                    longitude: value.lng ?? prev.longitude,
                };
            });
            if (!value.address || value.address.trim() === "") {
                setErrors((prev) => ({
                    ...prev,
                    lokasi_survei: '"Lokasi survei" dibutuhkan',
                }));
            } else {
                setErrors((prev) => ({ ...prev, lokasi_survei: null }));
            }
        };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        let valid = true;
        if (
            !formState.lokasi_survei ||
            formState.lokasi_survei.length === 0 ||
            formState.lokasi_survei.some(
                (lokasi) => !lokasi || lokasi.trim() === "",
            )
        ) {
            setErrors((prev) => ({
                ...prev,
                lokasi_survei: '"Lokasi survei" dibutuhkan',
            }));
            valid = false;
        } else {
            setErrors((prev) => ({ ...prev, lokasi_survei: null }));
        }
        if (!valid) return;
        let dokumenSurveiToSend = formState.dokumen_survei;
        if (
            dokumenSurveiToSend === null ||
            (Array.isArray(dokumenSurveiToSend) &&
                dokumenSurveiToSend.filter((f: any) => {
                    if (!f) return false;
                    if (typeof f === "string") return f.trim() !== "";
                    if (f instanceof File) return true;
                    return true;
                }).length === 0)
        ) {
            dokumenSurveiToSend =
                details.dokumen_survei &&
                typeof details.dokumen_survei === "string"
                    ? JSON.parse(details.dokumen_survei)
                    : details.dokumen_survei || [];
        }
        const dataToSubmit = {
            ...formState,
            dokumen_survei: dokumenSurveiToSend,
        };
    };
    return (
        <MainTJSL
            header="Survei"
            title="Daftar Survei"
            secondTitle={["Lihat Detil Survei", "Edit Survei"]}
            titleLinks={[
                RouteTJSL.Survei,
                `${RouteTJSL.DetailSurvei}/${details.id}`,
            ]}
        >
            <CardForm
                formTitle={
                    formState.status === "Survey"
                        ? "Edit Survei"
                        : "Form Survei"
                }
            >
                <form onSubmit={handleSubmit}>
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
                                name="tanggal_survei"
                                onChange={handleChange("tanggal_survei")}
                                value={formState.tanggal_survei}
                                addClassLabel="text-primary-tjsl fs-8"
                                required={true}
                                className="fs-9"
                                errorMessage={errors.tanggal_survei}
                            />
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-12 position-relative">
                            <div className="d-flex justify-content-between align-items-center mb-1">
                                <label className="text-primary-tjsl fs-8 mb-0">
                                    Lokasi Survei{" "}
                                    <span className="text-danger">*</span>
                                </label>
                                <button
                                    type="button"
                                    className="btn btn-link text-primary-tjsl fs-9 p-0"
                                    onClick={handleTambahLokasi}
                                >
                                    <i className="fa fa-plus-circle mr-1"></i>{" "}
                                    Tambah Lokasi Survei
                                </button>
                            </div>

                            {formState.lokasi_survei.map((lokasi, index) => (
                                <div
                                    key={index}
                                    className="mb-2 position-relative"
                                >
                                    <GoogleAddress
                                        name="lokasi_survei"
                                        placeholder="Masukan Lokasi Survei"
                                        value={{
                                            address: lokasi || "",
                                            lat: formState.latitude ?? null,
                                            lng: formState.longitude ?? null,
                                        }}
                                        onChange={handleGoogleAddressChange(
                                            index,
                                        )}
                                        required={true}
                                        maxLength={255}
                                        addClassLabel="text-primary-tjsl fs-8"
                                        className="fs-9 pe-5"
                                        errorMessage={errors.lokasi_survei}
                                    />
                                    {formState.lokasi_survei.length > 1 && (
                                        <button
                                            type="button"
                                            className="btn p-0 position-absolute"
                                            style={{
                                                right: "10px",
                                                top: "50%",
                                                transform: "translateY(-50%)",
                                                background: "transparent",
                                                border: "none",
                                            }}
                                            onClick={() =>
                                                handleHapusLokasi(index)
                                            }
                                            title="Hapus Lokasi"
                                        >
                                            <svg
                                                width="14"
                                                height="18"
                                                viewBox="0 0 14 18"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    d="M14 1H10.5L9.5 0H4.5L3.5 1H0V3H14M1 16C1 16.5304 1.21071 17.0391 1.58579 17.4142C1.96086 17.7893 2.46957 18 3 18H11C11.5304 18 12.0391 17.7893 12.4142 17.4142C12.7893 17.0391 13 16.5304 13 16V4H1V16Z"
                                                    fill="#E7242A"
                                                />
                                            </svg>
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
                                name="kegiatan_survei"
                                onChange={handleChange("kegiatan_survei")}
                                value={formState.kegiatan_survei}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                                required={true}
                                errorMessage={errors.kegiatan_survei}
                            />
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="PIC PT.SMI"
                                name="nama_pic"
                                value={formState.nama_pic}
                                readOnly={true}
                                errorMessage={null}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                            />
                        </div>
                        <div className="col-6">
                            <FileInputForms
                                label="Dokumen Survei"
                                placeholder={"Masukan dokumen Survei"}
                                value={details.dokumen_survei}
                                onChange={handleFileChange}
                                acceptTypes={"both"}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                                multiple={true}
                                maxSize={10}
                                errorMessage={errors.dokumen_survei}
                            />
                        </div>
                    </div>
                    <div className="row mt-3">
                        {formState.status === "Survey" && (
                            <div className="col-6">
                                <FileInputForms
                                    label="Dokumen Hasil Survei"
                                    placeholder={"Masukan dokumen hasil survei"}
                                    value={details.dokumen_hasil_survey}
                                    onChange={handleFileHasilSurveyChange}
                                    acceptTypes={"pdf"}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                    multiple={true}
                                    maxSize={10}
                                    required={false}
                                    errorMessage={errors.dokumen_hasil_survey}
                                />
                            </div>
                        )}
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
                                        "tanggal_survei",
                                        "kegiatan_survei",
                                        "dokumen_survei",
                                    ]}
                                    url={EndPointRouteTJSL.SurveiUpdate}
                                    setFieldError={setFieldError}
                                />
                            </div>
                        </div>
                    </div>
                </form>
            </CardForm>
        </MainTJSL>
    );
};

export default Edit;
