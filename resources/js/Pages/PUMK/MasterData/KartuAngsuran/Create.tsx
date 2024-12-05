import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/LembagaPenyalur/DraftButton";
// import { SubmitButton } from "@/Components/PUMK/Components/TableAno/KartuAngsuran/SubmitButtonJadwal";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/KartuAngsuran/SubmitButton";
// import { SubmitButton } from "@/Components/PUMK/Components/TableAno/MitraBinaan/SubmitButton";
// import { SubmitButton } from "@/Components/PUMK/Components/Buttons/LembagaPenyalur/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import TextAreaForm from "@/Components/PUMK/Components/Forms/TextAreaForm";
import { YearList } from "@/Enums/YearList";
import Table from "@/Components/PUMK/Components/TableAno/TableDetailAngsuran";
import TableJadwal from "@/Components/PUMK/Components/TableAno/TableJadwalAngsuran";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React, { useCallback, useEffect, useState } from "react";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import Select from "react-dropdown-select";
import Axios from "axios";
import { GracePeriode } from "@/Enums/GracePeriode";
import { PeriodePembayaran } from "@/Enums/PeriodePembayaran";
import GenerateButton from "@/Components/PUMK/Components/ButtonsAno/GenerateButton";

interface FormState {
    nama_lembaga: string;
    tahun_penyaluran: string;
    wilayah_penyaluran: string;
    jangka_waktu: string;
    suku_bunga: string;
    periode_pembayaran: string;
    grace_periode: string;
    jumlah_anggaran_pumk: string;
    total_bayar_ke_SMI: string;
}

const Create = () => {
    const [formState, setFormState] = useState<FormState>({
        nama_lembaga: "",
        tahun_penyaluran: "",
        wilayah_penyaluran: "",
        jangka_waktu: "",
        suku_bunga: "",
        periode_pembayaran: "",
        grace_periode: "",
        jumlah_anggaran_pumk: "",
        total_bayar_ke_SMI: "",
    });
    const [tableDetail, settableDetail] = useState([]);
    const [tableDetailJadwal, settableDetailJadwal] = useState([]);
    const [selectedNamaLembaga, setSelectedNamaLembaga] = useState([]);
    const [lembagaOptions, setLembagaOptions] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_lembaga: null,
        // tahun_penyaluran: null,
        // wilayah_penyaluran: null,
        // jumlah_anggaran_pumk: null,
        // nomor_rekening_lembaga: null,
        // nama_akun_rekening: null,
        // nama_bank: null,
        // npwp: null,
        // nib: null,
        // perihal: null,
    });

    useEffect(() => {
        if (formState.tahun_penyaluran) {
            fetchLembagaOptions(formState.tahun_penyaluran);
        }
    }, [formState.tahun_penyaluran]);
    
    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    // const handleChange = (key: keyof FormState) => (value: string | number) => {
    //     setFormState((prevState) => ({
    //         ...prevState,
    //         [key]: value,
    //     }));
    // };

    const handleTableData = useCallback((data: any[]) => {
        settableDetail(data);
    }, []);
    // const handleTableData = (data: any[]) => {
    //     settableDetail(data);
    // };

    const handleTableDataJadwal = (data: any[]) => {
        settableDetailJadwal(data);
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
            setSelectedNamaLembaga([]);
        } catch (error) {
            setLembagaOptions([]);
        } finally {
            setLoading(false);
        }
    };

    // Function to generate rows based on jangkaWaktu and periodePembayaran
    const handleGenerate = () => {
        const numRows = parseInt(formState.jangka_waktu); // Total rows to generate
        const newRows = [];
    
        for (let i = 1; i < numRows; i++) {
            const startPeriod = i * parseInt(formState.periode_pembayaran) + 1; // Start of the period
            const endPeriod = Math.min(
                i * parseInt(formState.periode_pembayaran),
                parseInt(formState.jangka_waktu),
            ); // End of the period
    
            newRows.push({
                id: tableDetail.length + i, // Unique row ID
                periode: `Bulan ${startPeriod} - ${endPeriod}`, // Example description
                keterangan: `Periode ${i}`, // Additional info
            });
        }
    
        if (newRows.length > 0) {
            const updatedData = [...tableDetail, ...newRows];
            settableDetail(updatedData); // Update the data passed to the table
        }
    };

    const [activeTab, setActiveTab] = useState("detail"); // State to manage the active tab
    // const [tableDetail, setTableDetail] = useState([]); // Example state for table data

    // const handleTableData = (data) => {
    //     setTableDetail(data); // Update tableDetail when data changes
    // };

    const handleLanjutClick = () => {
        if (tableDetail.length > 0) {
            setActiveTab("jadwal"); // Switch to the "Tabel Jadwal Angsuran" tab
        } else {
            alert("Please fill in Tabel Detail Angsuran before proceeding.");
        }
    };

    return (
        <MainPUMK
            title="Tambah Kartu Angsuran"
            secondTitle="Tambah Baru Kartu Angsuran"
        >
            <CardForm formTitle="Tambah Kartu Angsuran">
                <div className="row justify-content-center">
                    <div className="col-6">
                    {/* <div className="form-group">
                            <label>
                                <strong>Nama Lembaga Penyalur</strong>
                                <span style={{ color: "red" }}> *</span>
                            </label>
                            <Select
                                multi={false}
                                placeholder="Pilih nama lembaga penyalur"
                                values={selectedNamaLembaga}
                                onChange={(selected) =>
                                    handleChange("nama_lembaga")(selected)
                                }
                                options={lembagaOptions}
                                required={true}
                                loading={loading}
                                clearOnBlur={true}
                            />
                            {errors.nama_lembaga && (
                                <div
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                >
                                    "Nama Lembaga" is required.
                                </div>
                            )}
                        </div> */}
                        {/* <InputForm
                            type="text"
                            label="Tahun Penyaluran"
                            placeholder="Masukan tahun penyaluran"
                            name="tahun_penyaluran"
                            onChange={handleChange("tahun_penyaluran")}
                            value={formState.tahun_penyaluran}
                            errorMessage={errors.tahun_penyaluran}
                            required
                        /> */}
                        <SelectForm
                            label="Tahun Penyaluran"
                            items={YearList}
                            onChange={handleChange("tahun_penyaluran")}
                            required={true}
                            value={formState.tahun_penyaluran}
                            errorMessage={errors.tahun_penyaluran}
                        />
                    </div>
                    <div className="col-6">
                        {/* <SelectForm
                            label="Tahun Penyaluran"
                            items={YearList}
                            onChange={handleChange("tahun_penyaluran")}
                            required={true}
                            value={formState.tahun_penyaluran}
                            errorMessage={errors.tahun_penyaluran}
                        /> */}
                        <div className="form-group">
                            <label>
                                <strong>Nama Lembaga Penyalur</strong>
                                <span style={{ color: "red" }}> *</span>
                            </label>
                            <Select
                                multi={false}
                                placeholder="Pilih nama lembaga penyalur"
                                values={selectedNamaLembaga}
                                onChange={(selected) =>
                                    handleChange("nama_lembaga")(selected)
                                }
                                options={lembagaOptions}
                                required={true}
                                loading={loading}
                                clearOnBlur={true}
                            />
                            {errors.nama_lembaga && (
                                <div
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                >
                                    "Nama Lembaga" is required.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Suku Bunga (%)"
                            placeholder="Masukkan suku bunga"
                            name="suku_bunga"
                            onChange={handleChange("suku_bunga")}
                            value={formState.suku_bunga}
                            // readOnly={true}
                            errorMessage={errors.suku_bunga}
                            required
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Jumlah Anggaran PUMK"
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
                <div className="row justify-content-center">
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
                        />
                    </div>
                </div>
                <div className="row">
                    <div className="col-6">
                        <SelectForm
                            label="Grace Periode Penyaluran"
                            items={GracePeriode}
                            onChange={handleChange("grace_periode")}
                            required={true}
                            value={formState.grace_periode}
                            errorMessage={errors.grace_periode}
                        />
                    </div>
                    <div className="col-6">
                    <InputForm
                            type="text"
                            label="Nilai Pembayaran ke SMI"
                            placeholder="Masukkan Nilai Pembayaran ke SMI"
                            name="total_bayar_ke_SMI"
                            onChange={handleChange("total_bayar_ke_SMI")}
                            value={formState.total_bayar_ke_SMI}
                            errorMessage={errors.total_bayar_ke_SMI}
                            required
                        />
                    </div>
                </div>
                {/*     <div className="col-3">
                        <InputForm
                            type="text"
                            label="NPWP"
                            placeholder="Masukan NPWP"
                            name="npwp"
                            onChange={handleChange("npwp")}
                            value={formState.npwp}
                            errorMessage={errors.npwp}
                            required
                        />
                    </div> 
                    <div className="col-3">
                        <InputForm
                            type="text"
                            label="NIB"
                            placeholder="Masukan NIB"
                            name="nib"
                            onChange={handleChange("nib")}
                            value={formState.nib}
                            errorMessage={errors.nib}
                            required
                        />
                    </div>
                </div> 
                <div className="row">
                    <div className="col-12">
                        <TextAreaForm
                            label="Perihal"
                            placeholder="Masukkan Perihal"
                            name="perihal"
                            onChange={handleChange("perihal")}
                            value={formState.perihal}
                        />
                    </div>
                </div>*/}
                {/* <hr /> */}
                <div className="row">
                    <div className="col-12 text-right">
                        <GenerateButton onClick={handleGenerate} />
                    </div>
                </div>
                <div className="mt-4">
                    <ul className="nav nav-tabs" id="myTab" role="tablist">
                        <li className="nav-item">
                            <a 
                            // className="nav-link active show font-weight-bold" 
                            className={`nav-link ${activeTab === "detail" ? "active show" : ""} font-weight-bold`}
                            id="detail-tab" 
                            data-toggle="tab" href="#detail" role="tab" 
                            aria-controls="detail" aria-selected={activeTab === "detail"}
                            onClick={() => setActiveTab("detail")} >
                                Tabel Detail Angsuran
                            </a>
                        </li>
                        <li className="nav-item ">
                            <a 
                            className={`nav-link ${activeTab === "jadwal" ? "active show" : ""} font-weight-bold`}
                            id="jadwal-tab" 
                            data-toggle="tab" href="#jadwal" 
                            role="tab" aria-controls="jadwal" 
                            aria-selected="false" >
                                Tabel Jadwal Angsuran
                            </a>
                        </li>
                    </ul>
                    <div className="tab-content pl-3 p-1" id="myTabContent">
                        <div className={`tab-pane fade ${activeTab === "detail" ? "active show" : ""}`} id="detail" role="tabpanel" aria-labelledby="detail-tab">
                            <Table onDataChange={handleTableData}  data={tableDetail} header={formState.suku_bunga}/>
                        </div>
                        <div className={`tab-pane fade ${activeTab === "jadwal" ? "active show" : ""}`}  id="jadwal" role="tabpanel" aria-labelledby="jadwal-tab">
                            <TableJadwal onDataChange={handleTableDataJadwal} header={formState.suku_bunga}/>
                        </div>
                    </div>
                </div>
                
                <div className="row mt-4 justify-content-end">
                    <div className="col-6 text-right">
                        <div className="form-group">
                            <CancelButton />
                            <DraftButton 
                               data={{
                                form: formState,
                                detail: tableDetail,
                                detailJadwal: tableDetailJadwal,
                                status: "draft",
                                }}
                               url={EndPointRoutePumk.KartuAngsuranCreate}
                               addClass="ml-2" 
                               requiredFields={[
                                "nama_lembaga",
                                "tahun_penyaluran",
                                ]}
                            />
                            {activeTab === "detail" ? 
                                <button
                                    className="btn btn-primary mx-2 my-3"
                                    onClick={handleLanjutClick}
                                    disabled={tableDetail.length === 0}
                                >
                                    Lanjut
                                </button>
                            :
                                <SubmitButton
                                    data={{
                                        form: formState,
                                        detail: tableDetail,
                                        detailJadwal: tableDetailJadwal,
                                        status: "selesai",
                                    }}
                                    url={EndPointRoutePumk.KartuAngsuranCreate}
                                    addClass="ml-2"
                                    redirectUrl={RoutePUMK.KartuAngsuran}
                                    setFieldError={setFieldError}
                                    mode={"create"}
                                    requiredFields={[
                                        "nama_lembaga",
                                        "tahun_penyaluran",
                                        "periode_pembayaran",
                                        "jumlah_anggaran_pumk",
                                        "grace_periode",
                                        "suku_bunga",
                                        "jangka_waktu",
                                    ]}
                                />
                            }
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainPUMK>
    );
};

export default Create;
