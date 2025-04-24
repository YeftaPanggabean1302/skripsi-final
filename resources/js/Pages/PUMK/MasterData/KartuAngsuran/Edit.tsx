import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/KartuAngsuran/DraftButton";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/KartuAngsuran/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import { YearList } from "@/Enums/YearList";
import Table from "@/Components/PUMK/Components/TableAno/TableDetailAngsuran";
import TableJadwal from "@/Components/PUMK/Components/TableAno/TableJadwalAngsuran";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React, { useEffect, useState } from "react";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import Axios from "axios";
import { GracePeriode } from "@/Enums/GracePeriode";
import { PeriodePembayaran } from "@/Enums/PeriodePembayaran";
import InputDecimalNumber from "@/Components/PUMK/Components/Forms/InputDecimalNumber";
import { usePage } from "@inertiajs/inertia-react";
import { round } from "lodash";
import GenerateButton from "@/Components/PUMK/Components/ButtonsAno/GenerateButton";
import Swal from "sweetalert2";

interface FormsData {
    id: string;
    id_lembaga_penyaluran_details_pumk: string;
    tahun: string;
    nama_lembaga: string;
    jangka_waktu: string;
    suku_bunga: string;
    persentase_jasa_admin_porsi_BUMN: number;
    persentase_jasa_admin_porsi_BAV_PMVD: number;
    tanggal_mulai_angsuran: string;
    periode_pembayaran: string;
    grace_periode: string;
    jumlah_anggaran_pumk: string;
    total_bayar_ke_SMI: string;
    status: string;
}

interface FormState {
    id: string | number;
    nama_lembaga: string;
    tahun_penyaluran: string;
    jangka_waktu: string;
    suku_bunga: string;
    suku_bunga_per_bulan: string;
    persentase_jasa_admin_porsi_BUMN: number;
    persentase_jasa_admin_porsi_BAV_PMVD: number;
    tanggal_mulai_angsuran: string;
    periode_pembayaran: string;
    grace_periode: string;
    jumlah_anggaran_pumk: string;
    nilai_pembayaran_ke_SMI: string;
    isEditable?: boolean;
}

const Edit = () => {
    const { props } = usePage();

    const [formState, setFormState] = useState<FormState>({
        id: "",
        nama_lembaga: "",
        tahun_penyaluran: "",
        jangka_waktu: "",
        suku_bunga: "",
        suku_bunga_per_bulan: "",
        persentase_jasa_admin_porsi_BUMN: null,
        persentase_jasa_admin_porsi_BAV_PMVD: null,
        tanggal_mulai_angsuran: "",
        periode_pembayaran: "",
        grace_periode: "",
        jumlah_anggaran_pumk: "",
        nilai_pembayaran_ke_SMI: "",
        isEditable: props.isEditable as boolean,
    });
    const [tableDetail, settableDetail] = useState<any[]>(
        props.details as any[],
    );
    const [tableDetailJadwal, settableDetailJadwal] = useState<any[]>(
        props.jadwal as any[],
    );
    const [selectedNamaLembaga, setSelectedNamaLembaga] = useState([]);
    const [lembagaOptions, setLembagaOptions] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [bungaPerBulan, setBungaPerBulan] = useState<number | null>(null);
    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_lembaga: null,
        tahun_penyaluran: null,
        jangka_waktu: null,
        suku_bunga: null,
        suku_bunga_per_bulan: null,
        persentase_jasa_admin_porsi_BUMN: null,
        persentase_jasa_admin_porsi_BAV_PMVD: null,
        tanggal_mulai_angsuran: null,
        periode_pembayaran: null,
        grace_periode: null,
        jumlah_anggaran_pumk: null,
        nilai_pembayaran_ke_SMI: null,
    });
    const [activeTab, setActiveTab] = useState("detail");
    const [generate, setGenerate] = useState(true);

    const forms = props.data as FormsData;
    const isEditable = props.isEditable as boolean;

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const handleChange = (key: keyof FormState) => (value: any) => {
        if (key === "tahun_penyaluran") {
            setFormState((prevState) => ({
                ...prevState,
                alamat_lembaga_penyalur: "",
                jumlah_anggaran_pumk: "",
                nama_lembaga: "",
                lembaga_penyaluran_details_id: "",
                tahun_penyaluran: value,
            }));
        } else if (key === "nama_lembaga" && value.length > 0) {
            const selected = value[0];
            setSelectedNamaLembaga(value);
            setFormState((prevState) => ({
                ...prevState,
                alamat_lembaga_penyalur: selected.address,
                jumlah_anggaran_pumk: selected.anggaran,
                nama_lembaga: selected.label,
                lembaga_penyaluran_details_id: selected.value,
            }));

            setFieldError("nama_lembaga", null);
            setFieldError("jumlah_anggaran_pumk", null);
            setFieldError("alamat_lembaga_penyalur", null);
        } else if (key === "suku_bunga") {
            setBungaPerBulan(round(parseFloat(value) / 12, 2));
            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
                suku_bunga_per_bulan: round(
                    parseFloat(value) / 12,
                    2,
                ).toString(),
            }));
        } else {
            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
            }));
        }
    };

    const fetchLembagaOptions = async (tahun: string | number) => {
        if (!tahun) return;

        setLoading(true);
        try {
            const response = await Axios.get(
                `${EndPointRoutePumk.ListLembagaPenyalurDetails}?tahun=${tahun}`,
            );

            setLembagaOptions(response.data || []);

            if (tahun == forms.tahun) {
                setSelectedNamaLembaga([
                    {
                        value: forms.id_lembaga_penyaluran_details_pumk,
                        label: forms.nama_lembaga,
                        anggaran: forms.jumlah_anggaran_pumk,
                    },
                ]);
            } else {
                setSelectedNamaLembaga([]);
            }
        } catch (error) {
            setLembagaOptions([]);
        } finally {
            setLoading(false);
        }
    };

    const handleLanjutClick = () => {
        if (tableDetail.length > 0) {
            setActiveTab("jadwal"); // Switch to the "Tabel Jadwal Angsuran" tab
        } else {
            alert("Please fill in Tabel Detail Angsuran before proceeding.");
        }
    };

    useEffect(() => {
        if (formState.tahun_penyaluran) {
            fetchLembagaOptions(formState.tahun_penyaluran);
        }
    }, [formState.tahun_penyaluran]);

    useEffect(() => {
        setFormState((prevState) => ({
            ...prevState,
            id: forms.id || "",
            tahun_penyaluran: forms.tahun || "",
            nama_lembaga: forms.nama_lembaga || "",
            jangka_waktu: forms.jangka_waktu || "",
            suku_bunga: forms.suku_bunga || "",
            suku_bunga_per_bulan: forms.suku_bunga
                ? round(parseFloat(forms.suku_bunga) / 12, 2).toString()
                : "",
            persentase_jasa_admin_porsi_BUMN:
                forms.persentase_jasa_admin_porsi_BUMN,
            persentase_jasa_admin_porsi_BAV_PMVD:
                forms.persentase_jasa_admin_porsi_BAV_PMVD,
            tanggal_mulai_angsuran: forms.tanggal_mulai_angsuran,
            periode_pembayaran: forms.periode_pembayaran || "",
            grace_periode: forms.grace_periode || "",
            jumlah_anggaran_pumk: forms.jumlah_anggaran_pumk || "",
            nilai_pembayaran_ke_SMI: forms.total_bayar_ke_SMI || "",
        }));
    }, [forms]);

    // Function to generate rows based on jangkaWaktu and periodePembayaran
    const handleGenerate = async () => {
        const numRows = parseInt(formState.jangka_waktu ?? "0");

        if (numRows == 0 || isNaN(numRows)) {
            Swal.fire({
                title: "Field yang dibutuhkan!",
                imageUrl: "/images/alert/alert-delete.svg",
                imageWidth: 195,
                imageHeight: 195,
                text: 'Field "Jangka Waktu" dibutuhkan',
                confirmButtonColor: "#0096F2",
                showConfirmButton: true, // Remove the confirmation button
                allowOutsideClick: false, // Disable closing by clicking outside
                allowEscapeKey: false, // Disable closing with the ESC key
                confirmButtonText: "Kembali",
                customClass: {
                    confirmButton: "border-radius-pumk fs-8",
                    title: "fw-bolder fs-5",
                },
            });
            return;
        }

        try {
            const response = await Axios.post(
                EndPointRoutePumk.GenerateTableDetailAngsuran,
                {
                    jumlah_anggaran: formState.jumlah_anggaran_pumk,
                    suku_bunga: formState.suku_bunga,
                    jangka_waktu: formState.jangka_waktu,
                    periode_pembayaran:
                        formState.periode_pembayaran == "0"
                            ? formState.jangka_waktu
                            : formState.periode_pembayaran,
                    tanggal_mulai_angsuran: formState.tanggal_mulai_angsuran,
                    grace_period: formState.grace_periode,
                    persentase_jasa_admin_porsi_BUMN:
                        formState.persentase_jasa_admin_porsi_BUMN,
                    persentase_jasa_admin_porsi_BAV_PMVD:
                        formState.persentase_jasa_admin_porsi_BAV_PMVD,
                },
            );

            settableDetail(response.data.detail_kartu_angsuran);
            settableDetailJadwal(response.data.jadwal_kartu_angsuran);
            setFormState((prevState) => ({
                ...prevState,
                nilai_pembayaran_ke_SMI: response.data.nilai_pembayaran_smi,
            }));
            setGenerate(false);
        } catch (error) {
            // console.error("Error fetching data", error);
        } finally {
            setLoading(false);
        }
    };

    const handleJatuhTempoChange = (index: number, newJatuhTempo: string) => {
        settableDetailJadwal((prev: any[]) => {
            const updated = [...prev];
            if (updated[index]) {
                updated[index] = {
                    ...updated[index],
                    jatuh_tempo: newJatuhTempo,
                };
            }
            return updated;
        });
    };

    return (
        <MainPUMK
            header="Kartu Angsuran"
            title="Data Kartu Angsuran"
            secondTitle={["Lihat Detil Kartu Angsuran", "Edit Kartu Angsuran"]}
            titleLinks={[
                `${RoutePUMK.KartuAngsuran}`,
                `${RoutePUMK.DetailKartuAngsuran}/${formState.id}`,
            ]}
        >
            <CardForm formTitle="Edit Kartu Angsuran">
                <div className="row justify-content-center">
                    <div className="col-6">
                        {forms.status == "draft" ? (
                            <SelectForm
                                label="Tahun Penyaluran"
                                items={YearList}
                                onChange={handleChange("tahun_penyaluran")}
                                required={true}
                                value={formState.tahun_penyaluran}
                                errorMessage={errors.tahun_penyaluran}
                                disabled={true}
                            />
                        ) : (
                            <InputForm
                                label="Tahun Penyaluran"
                                name="tahun_penyaluran"
                                readOnly
                                required
                                value={formState.tahun_penyaluran}
                            />
                        )}
                    </div>
                    <div className="col-6">
                        <div className="form-group mb-0">
                            <label className="text-primary-pumk fs-8">
                                <span>Nama Lembaga Penyalur</span>
                                <span style={{ color: "red" }}> *</span>
                            </label>
                            <InputForm
                                name="nama_lembaga"
                                readOnly
                                value={formState.nama_lembaga}
                            />
                            {errors.nama_lembaga && (
                                <div
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                    className={`fs-10 ${
                                        errors.nama_lembaga
                                            ? "form-control is-invalid"
                                            : ""
                                    }`}
                                >
                                    "Nama Lembaga" dibutuhkan.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Suku Bunga (%)"
                            placeholder="Masukkan suku bunga"
                            name="suku_bunga"
                            onChange={handleChange("suku_bunga")}
                            value={formState.suku_bunga}
                            readOnly={!isEditable}
                            errorMessage={errors.suku_bunga}
                            minLength={1}
                            required
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Jumlah Anggaran PUMK (Rp)"
                            placeholder=" Masukkan jumlah anggaran PUMK"
                            name="jumlah_anggaran_pumk"
                            onChange={handleChange("jumlah_anggaran_pumk")}
                            value={formState.jumlah_anggaran_pumk}
                            readOnly={true}
                            errorMessage={errors.jumlah_anggaran_pumk}
                            required
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Suku Bunga Efektif / Bulan (%)"
                            placeholder="Masukkan suku bunga efektif per bulan"
                            name="suku_bunga_per_bulan"
                            onChange={handleChange("suku_bunga_per_bulan")}
                            value={formState.suku_bunga_per_bulan}
                            readOnly={true}
                            errorMessage={errors.suku_bunga_per_bulan}
                            minLength={1}
                            required
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="date"
                            label="Tanggal Mulai Angsuran"
                            placeholder="Masukan tanggal mulai angsuran"
                            name="tanggal_mulai_angsuran"
                            onChange={handleChange("tanggal_mulai_angsuran")}
                            value={formState.tanggal_mulai_angsuran}
                            required={true}
                            errorMessage={errors.tanggal_mulai_angsuran}
                            addClassLabel="text-primary-pumk fs-8"
                            className="fs-9"
                            readOnly={!isEditable}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Persentase Jasa Admin PT SMI (%)"
                            placeholder="Masukkan persentase jada admin PT SMI"
                            name="persentase_jasa_admin_porsi_BUMN"
                            onChange={handleChange(
                                "persentase_jasa_admin_porsi_BUMN",
                            )}
                            value={formState.persentase_jasa_admin_porsi_BUMN}
                            errorMessage={
                                errors.persentase_jasa_admin_porsi_BUMN
                            }
                            minLength={1}
                            readOnly={!isEditable}
                            required
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Persentase Jasa Admin Penyalur (%)"
                            placeholder=" Masukkan persentase jasa admin penyalur"
                            name="persentase_jasa_admin_porsi_BAV_PMVD"
                            onChange={handleChange(
                                "persentase_jasa_admin_porsi_BAV_PMVD",
                            )}
                            value={
                                formState.persentase_jasa_admin_porsi_BAV_PMVD
                            }
                            errorMessage={
                                errors.persentase_jasa_admin_porsi_BAV_PMVD
                            }
                            minLength={1}
                            readOnly={!isEditable}
                            required
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Jangka Waktu (Bulan)"
                            placeholder="Masukan Nomor Rekening Lembaga"
                            name="jangka_waktu"
                            onChange={handleChange("jangka_waktu")}
                            value={formState.jangka_waktu}
                            errorMessage={errors.jangka_waktu}
                            required
                            minLength={1}
                            readOnly={!isEditable}
                        />
                    </div>
                    <div className="col-6">
                        <SelectForm
                            label="Periode Pembayaran Angsuran (Bulan)"
                            items={PeriodePembayaran}
                            onChange={handleChange("periode_pembayaran")}
                            required={true}
                            value={formState.periode_pembayaran}
                            errorMessage={errors.periode_pembayaran}
                            disabled={!isEditable}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <SelectForm
                            label="Grace Periode Penyaluran"
                            items={GracePeriode}
                            onChange={handleChange("grace_periode")}
                            required={true}
                            value={formState.grace_periode}
                            errorMessage={errors.grace_periode}
                            disabled={!isEditable}
                        />
                    </div>
                    <div className="col-6">
                        <InputDecimalNumber
                            type="text"
                            label="Nilai Pembayaran ke SMI (Rp)"
                            placeholder="Masukkan Nilai Pembayaran ke SMI"
                            name="nilai_pembayaran_ke_SMI"
                            onChange={handleChange("nilai_pembayaran_ke_SMI")}
                            value={formState.nilai_pembayaran_ke_SMI}
                            errorMessage={errors.nilai_pembayaran_ke_SMI}
                            required
                            readOnly={true}
                        />
                        <span className="fs-10">
                            <b>
                                <i>(*Note : Pembulatan sesuai ketentuan)</i>
                            </b>
                        </span>
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-12 text-right">
                        {isEditable && (
                            <GenerateButton
                                btn_type="btn-primary-pumk"
                                onClick={handleGenerate}
                            />
                        )}
                    </div>
                </div>
                <div className="mt-4 tabbable-line">
                    <ul className="nav nav-tabs" id="myTab" role="tablist">
                        <li
                            className={`nav-item ${
                                activeTab === "detail"
                                    ? "active show text-primary-pumk"
                                    : ""
                            }`}
                        >
                            <a
                                className={`fs-8`}
                                id="detail-tab"
                                data-toggle="tab"
                                href="#detail"
                                role="tab"
                                aria-controls="detail"
                                aria-selected={activeTab === "detail"}
                                onClick={() => setActiveTab("detail")}
                            >
                                Tabel Detail Angsuran
                            </a>
                        </li>
                        <li
                            className={`nav-item ${
                                activeTab === "jadwal"
                                    ? "active show text-primary-pumk"
                                    : ""
                            }`}
                        >
                            <a
                                className={`fs-8`}
                                id="jadwal-tab"
                                data-toggle="tab"
                                href="#jadwal"
                                role="tab"
                                aria-controls="jadwal"
                                aria-selected="false"
                                onClick={() => setActiveTab("jadwal")}
                            >
                                Tabel Jadwal Angsuran
                            </a>
                        </li>
                    </ul>
                    <div className="tab-content" id="myTabContent">
                        <div
                            className={`tab-pane fade ${
                                activeTab === "detail" ? "active show" : ""
                            }`}
                            id="detail"
                            role="tabpanel"
                            aria-labelledby="detail-tab"
                        >
                            <Table
                                onDataChange={() => {}}
                                data={tableDetail}
                                header={formState.suku_bunga}
                                generate={generate}
                            />
                        </div>
                        <div
                            className={`tab-pane fade ${
                                activeTab === "jadwal" ? "active show" : ""
                            }`}
                            id="jadwal"
                            role="tabpanel"
                            aria-labelledby="jadwal-tab"
                        >
                            <TableJadwal
                                onDataChange={() => settableDetailJadwal}
                                header={formState.suku_bunga}
                                data={tableDetailJadwal}
                                status={forms.status}
                                generate={generate}
                                onJatuhTempoChange={handleJatuhTempoChange} // <-- add this prop
                            />
                        </div>
                    </div>
                </div>

                <div className="row mt-4 justify-content-start">
                    <div className="col-6 text-left">
                        <div className="form-group">
                            <CancelButton
                                redirect={`${RoutePUMK.DetailKartuAngsuran}/${formState.id}`}
                            />
                            {forms.status == "draft" && (
                                <DraftButton
                                    data={{
                                        form: formState,
                                        detail: tableDetail,
                                        detailJadwal: tableDetailJadwal,
                                        status: "draft",
                                        id: forms.id,
                                    }}
                                    url={EndPointRoutePumk.KartuAngsuranEdit}
                                    addClass="ml-2"
                                    requiredFields={[
                                        "nama_lembaga",
                                        "tahun_penyaluran",
                                        "jangka_waktu",
                                    ]}
                                />
                            )}

                            {activeTab === "detail" ? (
                                <button
                                    className="btn btn-primary-pumk mx-2 fs-8"
                                    onClick={handleLanjutClick}
                                    disabled={tableDetail.length === 0}
                                    style={{
                                        borderRadius: "8px",
                                        minWidth: "120px",
                                        minHeight: "40px",
                                    }}
                                >
                                    Lanjut
                                </button>
                            ) : (
                                <SubmitButton
                                    data={{
                                        form: formState,
                                        detail: tableDetail,
                                        detailJadwal: tableDetailJadwal,
                                        status: "selesai",
                                        id: forms.id,
                                    }}
                                    url={EndPointRoutePumk.KartuAngsuranEdit}
                                    addClass="ml-2"
                                    redirectUrl={RoutePUMK.KartuAngsuran}
                                    setFieldError={setFieldError}
                                    mode={"Edit"}
                                    requiredFields={[
                                        "nama_lembaga",
                                        "tahun_penyaluran",
                                        "periode_pembayaran",
                                        "jumlah_anggaran_pumk",
                                        "grace_periode",
                                        "suku_bunga",
                                        "suku_bunga_per_bulan",
                                        "persentase_jasa_admin_porsi_BUMN",
                                        "persentase_jasa_admin_porsi_BAV_PMVD",
                                        "tanggal_mulai_angsuran",
                                        "jangka_waktu",
                                        "nilai_pembayaran_ke_SMI",
                                    ]}
                                    disabled={false}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainPUMK>
    );
};

export default Edit;
