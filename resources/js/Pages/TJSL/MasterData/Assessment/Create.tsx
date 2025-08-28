import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/TJSL/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";
import InputDecimalNumber from "@/Components/TJSL/Components/Forms/InputDecimalNumber";
import SDGsSelect from "@/Components/TJSL/Components/Forms/SDGsSelect";
import InputFormNoMaxNum from "@/Components/TJSL/Components/Forms/InputFormsNoMaxNum";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { usePage } from "@inertiajs/inertia-react";
import Axios from "axios";
import React, { useEffect, useState } from "react";
import Select from "react-dropdown-select";
import InputValidationJumlah from "@/Components/TJSL/Components/Forms/InputValidationJumlah";
import Swal from "sweetalert2";

interface FormState {
    proposal_id: number;
    no_proposal: string;
}

interface Assessment {
    proposal_id?: number;
    tahun: string;
    tahun_penyaluran: string;
    no_proposal: string;
    tema: string;
    nama: string;
    nama_pic: string;
    tanggal_assessment: string;
    nama_file_assessment: string;
    alamat_lembaga_penerima_bantuan: string;
    jumlah_bantuan: string;
    jumlah_bantuan_disetujui: number;
    termin_pencairan: number;
    program_kegiatan: string;
    memo_penyaluran_ke: string;
    dokument: File[] | null;
    sdgs: number[] | null;
}

const Create = () => {
    const { props } = usePage();

    const [loading, setLoading] = useState(false);
    const [proposalList, setProposalList] = useState<any>([]);
    const [selectedProposalId, setSelectedProposalId] = useState<
        string | number
    >(null);

    const [formAssessment, setFormAssessment] = useState<Assessment>({
        proposal_id: 0,
        tahun: "",
        tahun_penyaluran: "",
        no_proposal: "",
        nama: "",
        nama_pic: "",
        alamat_lembaga_penerima_bantuan: "",
        tema: "",
        tanggal_assessment: "",
        nama_file_assessment: "",
        jumlah_bantuan: "",
        jumlah_bantuan_disetujui: null,
        termin_pencairan: null,
        memo_penyaluran_ke: null,
        program_kegiatan: "",
        dokument: null,
        sdgs: null,
    });

    const [hasAnggaran, setHasAnggaran] = useState(true);
    const [checkingAnggaran, setCheckingAnggaran] = useState(false);
    const [hasSisaAnggaran, setHasSisaAnggaran] = useState(true);
    const [anggaranError, setAnggaranError] = useState<string | null>(null);
    const lastCheckedRef = React.useRef<{ sektor: any; amount: number | null }>(
        {
            sektor: null,
            amount: null,
        },
    );

    // NEW: track edit state for debounce
    const [jumlahDisetujuiDirty, setJumlahDisetujuiDirty] = useState(false);

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        proposal_id: null,
        tahun_usulan_proposal: null,
        no_proposal: null,
        nama_lembaga_penerima_bantuan: null,
        tanggal_assessment: null,
        nama_file_assessment: null,
        nama_pic: null,
        tema: null,
        jumlah_bantuan_diajukan: null,
        jumlah_bantuan_disetujui: null,
        alamat_lembaga_penerima_bantuan: null,
        termin_pencairan: null,
        memo_penyaluran_ke: null,
        program_kegiatan: null,
        dokument: null,
        sdgs: null,
        tahun_penyaluran: null,
    });

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const [sektorList, setSektorList] = useState<any[]>([]);
    const [selectedSektor, setSelectedSektor] = useState<any>(null);
    const [tahunPenyaluran, setTahunPenyaluran] = useState<any>([]);
    const [selectedTahunPenyaluran, setSelectedTahunPenyaluran] = useState<any>(
        [],
    );

    // NEW: track if proposal is selected
    const [isProposalSelected, setIsProposalSelected] = useState(false);

    useEffect(() => {
        setProposalList(props.proposals);
        setSektorList(props.sektor_tjsl as any[]);
        setTahunPenyaluran(props.tahun_penyaluran || []);
    }, []);

    // Helper to get tahun from proposal
    const getTahunFromProposal = (proposalId: any) => {
        const proposal = proposalList.find(
            (p) => String(p.id) === String(proposalId),
        );
        if (!proposal) return null;
        // Extract tahun from proposal.no_proposal if needed, otherwise from proposal object
        // If proposal object has tahun, use it
        return proposal.tahun || null;
    };

    // When proposal changes, set tahun penyaluran to proposal's tahun
    useEffect(() => {
        if (selectedProposalId) {
            setIsProposalSelected(true);
            // Find tahun from proposal
            const tahunProposal = getTahunFromProposal(selectedProposalId);

            if (tahunProposal) {
                // Find matching tahunPenyaluran option
                const tahunOption = tahunPenyaluran.find(
                    (t) => String(t.value) === String(tahunProposal),
                );
                setSelectedTahunPenyaluran(tahunOption || null);
                // Check anggaran existence for tahunProposal
                checkAnggaranExist(tahunProposal);
            }
        } else {
            setIsProposalSelected(false);
            setSelectedTahunPenyaluran(null);
        }
        // Always check anggaran existence when proposal changes
    }, [selectedProposalId, proposalList, tahunPenyaluran]);

    const parseNumber = (val: any): number => {
        return Number(String(val).replace(/\./g, "").replace(/,/g, ""));
    };

    const handleAssessmentChange = (key: keyof Assessment) => (value: any) => {
        let updatedValue = value;

        if (key === "jumlah_bantuan" || key === "jumlah_bantuan_disetujui") {
            updatedValue = parseNumber(value);
        }

        setFormAssessment((prevState) => ({
            ...prevState,
            [key]: updatedValue,
        }));
    };

    useEffect(() => {
        const disetujui = parseNumber(
            formAssessment.jumlah_bantuan_disetujui || 0,
        );
        const diajukan = parseNumber(formAssessment.jumlah_bantuan || 0);

        if (disetujui > diajukan) {
            setErrors((prev) => ({
                ...prev,
                jumlah_bantuan_disetujui:
                    "Jumlah bantuan yang disetujui tidak boleh melebihi dari bantuan yang diajukan",
            }));
        } else {
            setErrors((prev) => {
                const { jumlah_bantuan_disetujui, ...rest } = prev;
                return rest;
            });
        }
    }, [
        formAssessment.jumlah_bantuan_disetujui,
        formAssessment.jumlah_bantuan,
    ]);

    useEffect(() => {
        handleProposalChange(selectedProposalId);
    }, [selectedProposalId]);

    const [selectedSDGs, setSelectedSDGs] = useState<any[]>([]);

    const handleProposalChange = async (proposal_id) => {
        if (!proposal_id) return;

        setLoading(true);

        try {
            const response = await Axios.post(
                `${EndPointRouteTJSL.AssessmentGetDataProposal}`,
                { proposal_id: proposal_id, tahun: selectedTahunPenyaluran },
            );

            const data = response.data;

            const proposal = proposalList.find(
                (p) => String(p.id) === String(proposal_id),
            );

            setHasAnggaran(data.has_anggaran || false);

            const sektorId =
                data.tema &&
                sektorList.find((s) => String(s.id) === String(data.tema))
                    ? data.tema
                    : proposal?.sektor_tjsl ||
                      proposal?.sektor_tjsl_id ||
                      proposal?.tema;

            // Selected Year for Tahun Penyaluran
            const selectTahunPenyaluran = tahunPenyaluran.find(
                (t) => t.value === data.tahun,
            );

            setSelectedTahunPenyaluran(selectTahunPenyaluran || null);

            const sektor =
                sektorList.find((s) => String(s.id) === String(data.tema)) ||
                sektorList.find(
                    (s) =>
                        String(s.tema).toLowerCase() ===
                        String(data.tema).toLowerCase(),
                );

            setSelectedSektor(sektor || null);

            setFormAssessment((prev) => ({
                ...prev,
                proposal_id: proposal_id,
                tahun: data.tahun || "",
                no_proposal: data.no_proposal || "",
                nama: data.nama || "",
                nama_pic: data.nama_pic || "",
                alamat_lembaga_penerima_bantuan:
                    data.alamat_lembaga_penerima_bantuan || "",
                tema: sektor ? sektor.id : "",
                program_kegiatan: data.program_kegiatan || "",
                jumlah_bantuan: data.jumlah_bantuan || "",
            }));
        } catch (error) {
            // handle error
        } finally {
            setLoading(false);
        }
    };

    const validateFormAssessment = (values: typeof formAssessment) => {
        const newErrors: { [key: string]: string } = {};

        const disetujui = Number(values.jumlah_bantuan_disetujui || 0);
        const diajukan = Number(values.jumlah_bantuan || 0);

        if (disetujui > diajukan) {
            newErrors.jumlah_bantuan_disetujui =
                "Jumlah bantuan yang disetujui tidak boleh melebihi dari bantuan yang diajukan";
        }

        return newErrors;
    };

    useEffect(() => {
        const currentErrors = validateFormAssessment(formAssessment);
        setErrors((prev) => ({ ...prev, ...currentErrors }));
    }, [
        formAssessment.jumlah_bantuan,
        formAssessment.jumlah_bantuan_disetujui,
    ]);

    useEffect(() => {
        if (!hasAnggaran) {
            Swal.fire({
                title: "<span class='fs-5'><b>Data Assessment Tidak Dapat Dibuat</b></span>",
                text: "Anggaran Bantuan TJSL di tahun ini harus dibuat terlebih dahulu.",
                imageUrl: "/images/alert/alert-tidak-ada-anggaran.svg",
                imageWidth: 250,
                imageHeight: 250,
                imageAlt: "Custom Image",
                showCancelButton: false,
                confirmButtonColor: "#0096F2",
                cancelButtonColor: "#E7242A",
                confirmButtonText: "Tutup",
            });
        }
    }, [hasAnggaran]);

    const checkSisaAnggaran = async (
        sektorId: number | string,
        amount: number | null,
    ) => {
        if (!sektorId || !amount) return;
        // Prevent repeat call if nothing changed
        if (
            lastCheckedRef.current.sektor === sektorId &&
            lastCheckedRef.current.amount === amount
        ) {
            return;
        }
        lastCheckedRef.current = { sektor: sektorId, amount };
        setCheckingAnggaran(true);
        setAnggaranError(null);
        try {
            // Adjust endpoint path if different in your backend
            const resp = await Axios.post(
                EndPointRouteTJSL.AssessmentCheckAnggaran,
                {
                    sektor_tjsl_id: sektorId,
                    jumlah_bantuan_disetujui: amount,
                    proposal_id: formAssessment.proposal_id,
                    tahun: selectedTahunPenyaluran
                        ? selectedTahunPenyaluran.value
                        : selectedTahunPenyaluran,
                },
            );

            const { has_sisa_anggaran, message } = resp.data || {};

            if (has_sisa_anggaran) {
                setHasSisaAnggaran(false);
                setAnggaranError(
                    message || "Sisa anggaran untuk sektor ini tidak tersedia.",
                );
            } else {
                setHasSisaAnggaran(true);
                setAnggaranError(null);
            }
        } catch (e: any) {
            setHasSisaAnggaran(false);
            setAnggaranError(
                e?.response?.data?.message || "Gagal memeriksa sisa anggaran.",
            );
        } finally {
            setCheckingAnggaran(false);
        }
    };

    const checkAnggaranExist = async (tahun: string) => {
        // Check through backend the Anggaran TJSL is exist on current year
        // If not then submit button make it disabled
        try {
            const resp = await Axios.post(
                EndPointRouteTJSL.AssessmentCheckAnggaranExist,
                {
                    tahun: tahun,
                },
            );

            const { has_anggaran, message } = resp.data || {};

            if (!has_anggaran) {
                setHasAnggaran(false);
                setAnggaranError(
                    message || "Anggaran untuk tahun ini tidak tersedia.",
                );
            } else {
                setAnggaranError(null);
                setHasAnggaran(true);
            }
        } catch (e: any) {
            setHasSisaAnggaran(false);
            setAnggaranError(
                e?.response?.data?.message || "Gagal memeriksa anggaran.",
            );
        }
    };

    // Trigger check when sector changes (if amount already filled)
    useEffect(() => {
        if (formAssessment.tema && formAssessment.jumlah_bantuan_disetujui) {
            checkSisaAnggaran(
                formAssessment.tema,
                parseNumber(formAssessment.jumlah_bantuan_disetujui),
            );
        }
    }, [formAssessment.jumlah_bantuan_disetujui]); // auto check on change

    // NEW: debounced budget check
    useEffect(() => {
        if (!jumlahDisetujuiDirty) return;
        if (formAssessment.tema && formAssessment.jumlah_bantuan_disetujui) {
            const t = setTimeout(() => {
                checkSisaAnggaran(
                    formAssessment.tema,
                    parseNumber(formAssessment.jumlah_bantuan_disetujui),
                );
            }, 600);
            return () => clearTimeout(t);
        }
    }, [
        formAssessment.tema,
        formAssessment.jumlah_bantuan_disetujui,
        jumlahDisetujuiDirty,
    ]);

    const handleBlurJumlahDisetujui = () => {
        if (formAssessment.tema && formAssessment.jumlah_bantuan_disetujui) {
            checkSisaAnggaran(
                formAssessment.tema,
                parseNumber(formAssessment.jumlah_bantuan_disetujui),
            );
        }
    };

    // When tahun penyaluran changes, check anggaran existence
    useEffect(() => {
        if (
            selectedTahunPenyaluran && Array.isArray(selectedTahunPenyaluran)
                ? selectedTahunPenyaluran.length > 0
                : selectedTahunPenyaluran !== null
        ) {
            checkAnggaranExist(
                selectedTahunPenyaluran.value || selectedTahunPenyaluran,
            );
        }
    }, [selectedTahunPenyaluran]);

    return (
        <>
            <MainTJSL
                header="Assessment"
                title="Daftar Assessment"
                secondTitle="Tambah Baru Assessment"
                titleLinks={[RouteTJSL.Assessment]}
            >
                <CardForm formTitle="Tambah Baru Assessment">
                    <div className="row justify-content-center">
                        <div className="col-3">
                            <InputFormNoMaxNum
                                type="text"
                                label="Tahun Usulan Proposal"
                                name="tahun_usulan_proposal"
                                value={formAssessment.tahun as string}
                                readOnly
                                errorMessage={errors.tahun_usulan_proposal}
                            />
                        </div>

                        {/* Tahun Penyaluran */}
                        {selectedProposalId == null ? (
                            <div className="col-3">
                                <InputFormNoMaxNum
                                    type="text"
                                    label="Tahun Penyaluran"
                                    name="tahun_penyaluran"
                                    value={""}
                                    readOnly
                                    errorMessage={errors.tahun_penyaluran}
                                />
                            </div>
                        ) : (
                            <>
                                <div className="col-3">
                                    <label
                                        className={`text-primary-tjsl fs-8 `}
                                    >
                                        <span>{"Tahun Penyaluran"}</span>
                                        <span style={{ color: "red" }}> *</span>
                                    </label>
                                    <Select
                                        multi={false}
                                        placeholder="Pilih tahun penyaluran"
                                        values={
                                            selectedTahunPenyaluran
                                                ? [selectedTahunPenyaluran]
                                                : []
                                        }
                                        onChange={(selected) => {
                                            setSelectedTahunPenyaluran(
                                                selected[0] || null,
                                            );
                                            formAssessment.tahun_penyaluran =
                                                selected[0]?.value || "";
                                        }}
                                        options={tahunPenyaluran}
                                        labelField="label"
                                        valueField="value"
                                        searchable={true}
                                        searchBy="label"
                                        style={{
                                            minWidth: "17vw",
                                            backgroundColor: "#FFFFFF",
                                            borderRadius: "8px",
                                            fontSize: "0.9rem",
                                        }}
                                        className={`${
                                            errors.tema
                                                ? "form-control is-invalid"
                                                : ""
                                        }`}
                                    />
                                    {errors.tahun_penyaluran && (
                                        <div
                                            className="fs-10"
                                            style={{
                                                color: "#dc3545",
                                                marginTop: ".25rem",
                                                fontSize: "80%",
                                            }}
                                        >
                                            "Sektor TJSL" dibutuhkan.
                                        </div>
                                    )}
                                </div>
                            </>
                        )}
                        {/* End Tahun Penyaluran */}

                        <div className="col-6">
                            <div className="form-group mb-0">
                                <label className={`text-primary-tjsl fs-8 `}>
                                    <span>{"Nomor Proposal"}</span>
                                    <span style={{ color: "red" }}> *</span>
                                </label>
                                <Select
                                    multi={false}
                                    placeholder="Pilih nomor proposal"
                                    values={
                                        formAssessment.proposal_id
                                            ? [
                                                  proposalList.find(
                                                      (p) =>
                                                          String(p.id) ===
                                                          String(
                                                              formAssessment.proposal_id,
                                                          ),
                                                  ) || {},
                                              ]
                                            : []
                                    }
                                    onChange={(selected) => {
                                        const selectedId =
                                            selected[0]?.id || null;
                                        setSelectedProposalId(selectedId);
                                    }}
                                    options={proposalList ? proposalList : []}
                                    loading={loading}
                                    clearOnBlur={true}
                                    style={{
                                        minWidth: "17vw",
                                        backgroundColor: "#FFFFFF",
                                        borderRadius: "8px",
                                        fontSize: "0.9rem",
                                    }}
                                    labelField="no_proposal"
                                    valueField="id"
                                    searchable={true}
                                    searchBy="no_proposal"
                                    className={`${
                                        errors.no_proposal
                                            ? "form-control is-invalid"
                                            : ""
                                    }`}
                                />
                                {errors.no_proposal && (
                                    <div
                                        className="fs-10"
                                        style={{
                                            width: "100%",
                                            color: "#dc3545",
                                            marginTop: ".25rem",
                                            fontSize: "80%",
                                        }}
                                    >
                                        "Nomor Proposal" dibutuhkan.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputFormNoMaxNum
                                placeholder="Masukkan Nama File Assessment"
                                type="text"
                                label="Nama File Assessment"
                                name="nama_file_assessment"
                                value={
                                    formAssessment.nama_file_assessment || ""
                                }
                                onChange={handleAssessmentChange(
                                    "nama_file_assessment",
                                )}
                                required={true}
                                errorMessage={errors.nama_file_assessment}
                            />
                        </div>
                        <div className="col-6">
                            <InputFormNoMaxNum
                                type="date"
                                label="Tanggal Assessment"
                                placeholder="Pilih tanggal Assessment"
                                name="tanggal_assessment"
                                onChange={handleAssessmentChange(
                                    "tanggal_assessment",
                                )}
                                value={formAssessment.tanggal_assessment}
                                required={true}
                                errorMessage={errors.tanggal_assessment}
                            />
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-12">
                            <InputFormNoMaxNum
                                type="text"
                                label="Alamat Lembaga Penerima Bantuan"
                                name="alamat_lembaga_penerima_bantuan"
                                value={
                                    formAssessment.alamat_lembaga_penerima_bantuan
                                }
                                readOnly
                            />
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputFormNoMaxNum
                                type="text"
                                label="Nama Lembaga Penerima Bantuan"
                                name="nama"
                                value={formAssessment.nama}
                                readOnly
                            />
                        </div>
                        <div className="col-6">
                            <label className={`text-primary-tjsl fs-8 `}>
                                <span>{"Sektor TJSL"}</span>
                                <span style={{ color: "red" }}> *</span>
                            </label>
                            <Select
                                multi={false}
                                placeholder="Pilih sektor TJSL"
                                values={selectedSektor ? [selectedSektor] : []}
                                onChange={(selected) => {
                                    setSelectedSektor(selected[0] || null);
                                    setFormAssessment((prev) => ({
                                        ...prev,
                                        tema: selected[0]?.id || null,
                                    }));
                                    // reset budget state when sector changes
                                    setHasSisaAnggaran(true);
                                    setAnggaranError(null);
                                }}
                                options={sektorList}
                                labelField="tema"
                                valueField="id"
                                searchable={true}
                                searchBy="tema"
                                style={{
                                    minWidth: "17vw",
                                    backgroundColor: "#FFFFFF",
                                    borderRadius: "8px",
                                    fontSize: "0.9rem",
                                }}
                                className={`${
                                    errors.tema ? "form-control is-invalid" : ""
                                }`}
                            />
                            {errors.tema && (
                                <div
                                    className="fs-10"
                                    style={{
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                >
                                    "Sektor TJSL" dibutuhkan.
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputFormNoMaxNum
                                type="text"
                                label="Program Kegiatan"
                                name="program_kegiatan"
                                value={formAssessment.program_kegiatan}
                                readOnly
                            />
                        </div>
                        <div className="col-6">
                            <InputDecimalNumber
                                label="Jumlah Bantuan Diajukan"
                                name="jumlah_bantuan"
                                onChange={handleAssessmentChange(
                                    "jumlah_bantuan",
                                )}
                                readOnly={true}
                                value={formAssessment.jumlah_bantuan}
                                required={true}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                                withBadge={true}
                            />
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputValidationJumlah
                                label="Jumlah Bantuan Disetujui"
                                placeholder="Masukan Jumlah Bantuan Disetujui"
                                name="jumlah_bantuan_disetujui"
                                onChange={(v) => {
                                    setJumlahDisetujuiDirty(true);
                                    handleAssessmentChange(
                                        "jumlah_bantuan_disetujui",
                                    )(v);
                                }}
                                onBlur={handleBlurJumlahDisetujui}
                                value={formAssessment.jumlah_bantuan_disetujui}
                                required={true}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                                withBadge={true}
                                errorMessage={
                                    errors.jumlah_bantuan_disetujui ||
                                    anggaranError
                                }
                            />
                            {checkingAnggaran && (
                                <div className="fs-10 text-muted mt-1">
                                    Memeriksa sisa anggaran...
                                </div>
                            )}
                        </div>
                        <div className="col-6">
                            <label className={`text-primary-tjsl fs-8 `}>
                                <span>{"Termin Pencairan"}</span>
                                <span style={{ color: "red" }}> *</span>
                            </label>
                            <Select
                                multi={false}
                                placeholder="Pilih Termin Pencairan"
                                values={
                                    formAssessment.termin_pencairan
                                        ? [
                                              {
                                                  id: formAssessment.termin_pencairan,
                                                  termin_pencairan:
                                                      formAssessment.termin_pencairan,
                                              },
                                          ]
                                        : []
                                }
                                onChange={(selected) => {
                                    handleAssessmentChange("termin_pencairan")(
                                        selected[0]
                                            ? Number(
                                                  selected[0].termin_pencairan,
                                              )
                                            : null,
                                    );
                                }}
                                valueField="id"
                                labelField="termin_pencairan"
                                options={[
                                    {
                                        id: "1",
                                        termin_pencairan: "1",
                                    },
                                    {
                                        id: "2",
                                        termin_pencairan: "2",
                                    },
                                    {
                                        id: "3",
                                        termin_pencairan: "3",
                                    },
                                    {
                                        id: "4",
                                        termin_pencairan: "4",
                                    },
                                ]}
                                required={true}
                                loading={loading}
                                clearOnBlur={true}
                                searchBy="termin_pencarian"
                                style={{
                                    minWidth: "17vw",
                                    backgroundColor: "#FFFFFF",
                                    borderRadius: "8px",
                                    fontSize: "0.9rem",
                                }}
                                className={`${
                                    errors.termin_pencairan
                                        ? "form-control is-invalid"
                                        : ""
                                }`}
                            />
                            {errors.termin_pencairan && (
                                <div
                                    className="fs-10"
                                    style={{
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                >
                                    "Termin Pencairan" dibutuhkan.
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <label className={`text-primary-tjsl fs-8 `}>
                                <span>{"SDGs"}</span>
                                <span style={{ color: "red" }}> *</span>
                            </label>
                            <SDGsSelect
                                options={
                                    Array.isArray(props.sdgs_tjsl)
                                        ? props.sdgs_tjsl
                                        : []
                                }
                                values={selectedSDGs}
                                onChange={(values) => {
                                    setSelectedSDGs(values);
                                    setFormAssessment((prev) => ({
                                        ...prev,
                                        sdgs: values.map((v) => v.id),
                                    }));
                                }}
                                errorMessage={errors.sdgs}
                            />
                        </div>
                        <div className="col-6">
                            <label className={`text-primary-tjsl fs-8 `}>
                                <span>{"Memo Penyaluran Ke-"}</span>
                                <span style={{ color: "red" }}> *</span>
                            </label>
                            <Select
                                multi={false}
                                placeholder="Pilih Memo Penyaluran"
                                values={
                                    formAssessment.memo_penyaluran_ke
                                        ? [
                                              {
                                                  id: formAssessment.memo_penyaluran_ke,
                                                  memo_penyaluran:
                                                      formAssessment.memo_penyaluran_ke,
                                              },
                                          ]
                                        : []
                                }
                                onChange={(selected) => {
                                    handleAssessmentChange(
                                        "memo_penyaluran_ke",
                                    )(selected[0]?.memo_penyaluran_ke || "");
                                }}
                                valueField="id"
                                labelField="memo_penyaluran_ke"
                                options={[
                                    {
                                        id: "1",
                                        memo_penyaluran_ke: "1",
                                    },
                                    {
                                        id: "2",
                                        memo_penyaluran_ke: "2",
                                    },
                                    {
                                        id: "3",
                                        memo_penyaluran_ke: "3",
                                    },
                                    {
                                        id: "4",
                                        memo_penyaluran_ke: "4",
                                    },
                                    {
                                        id: "5",
                                        memo_penyaluran_ke: "5",
                                    },
                                    {
                                        id: "6",
                                        memo_penyaluran_ke: "6",
                                    },
                                    {
                                        id: "7",
                                        memo_penyaluran_ke: "7",
                                    },
                                    {
                                        id: "8",
                                        memo_penyaluran_ke: "8",
                                    },
                                    {
                                        id: "9",
                                        memo_penyaluran_ke: "9",
                                    },
                                    {
                                        id: "10",
                                        memo_penyaluran_ke: "10",
                                    },
                                ]}
                                required={true}
                                loading={loading}
                                clearOnBlur={true}
                                searchBy="memo_penyaluran_ke"
                                style={{
                                    minWidth: "17vw",
                                    backgroundColor: "#FFFFFF",
                                    borderRadius: "8px",
                                    fontSize: "0.9rem",
                                }}
                                className={`${
                                    errors.memo_penyaluran_ke
                                        ? "form-control is-invalid"
                                        : ""
                                }`}
                            />
                            {errors.memo_penyaluran_ke && (
                                <div
                                    className="fs-10"
                                    style={{
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                >
                                    "Memo Penyaluran Ke-" dibutuhkan.
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="row mt-3">
                        <div className="col-6">
                            <InputFormNoMaxNum
                                type="text"
                                label="Nama PIC PT.SMI"
                                name="nama_pic"
                                value={formAssessment.nama_pic}
                                readOnly
                            />
                        </div>
                        <div className="col-6">
                            <FileInputForms
                                label="Upload File Assessment"
                                placeholder={"Masukkan File Assessment"}
                                onChange={(files) =>
                                    handleAssessmentChange("dokument")(files)
                                }
                                acceptTypes={"both"}
                                required={true}
                                multiple={true}
                                maxSize={10}
                                errorMessage={errors.dokument}
                            />
                        </div>
                    </div>
                    <div className="row justify-content-center mt-4">
                        <div className="col-12">
                            <div className="form-group">
                                <CancelButton />
                                <DraftButton
                                    data={{
                                        form: formAssessment,
                                        status: "draft",
                                    }}
                                    url={EndPointRouteTJSL.AssessmentStore}
                                    addClass="ml-2 text-[#00558D]"
                                    requiredFields={["no_proposal"]}
                                    setFieldError={setFieldError}
                                    disabled={!formAssessment.no_proposal}
                                />
                                <SubmitButton
                                    data={{
                                        form: formAssessment,
                                        status: "selesai",
                                    }}
                                    addClass="ml-2"
                                    redirectUrl={RouteTJSL.Assessment}
                                    requiredFields={[
                                        "no_proposal",
                                        "tanggal_assessment",
                                        "jumlah_bantuan_disetujui",
                                        "tema",
                                        "termin_pencairan",
                                        "memo_penyaluran_ke",
                                        "dokument",
                                        "sdgs",
                                        "nama_file_assessment",
                                        "tahun_penyaluran",
                                    ]}
                                    url={EndPointRouteTJSL.AssessmentStore}
                                    setFieldError={setFieldError}
                                    disabled={
                                        !hasAnggaran ||
                                        !hasSisaAnggaran ||
                                        checkingAnggaran
                                    }
                                    beforeSubmit={() => {
                                        const disetujui = parseNumber(
                                            formAssessment.jumlah_bantuan_disetujui ||
                                                0,
                                        );
                                        const diajukan = parseNumber(
                                            formAssessment.jumlah_bantuan || 0,
                                        );
                                        if (disetujui > diajukan) {
                                            setFieldError(
                                                "jumlah_bantuan_disetujui",
                                                "Jumlah bantuan yang disetujui tidak boleh melebihi dari bantuan yang diajukan",
                                            );
                                            return false;
                                        }
                                        if (!hasSisaAnggaran) {
                                            setFieldError(
                                                "jumlah_bantuan_disetujui",
                                                anggaranError ||
                                                    "Sisa anggaran tidak mencukupi.",
                                            );
                                            return false;
                                        }
                                        return true;
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </CardForm>
            </MainTJSL>
        </>
    );
};

export default Create;
