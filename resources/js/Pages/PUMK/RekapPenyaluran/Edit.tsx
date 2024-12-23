import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/LembagaPenyalur/DraftButton";
// import { SubmitButton } from "@/Components/PUMK/Components/Buttons/LembagaPenyalur/SubmitButton";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/KartuAngsuran/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import SelectForm from "@/Components/PUMK/Components/FormsAno/SelectForms";
// import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import TextAreaForm from "@/Components/PUMK/Components/Forms/TextAreaForm";
// import Table from "@/Components/PUMK/Components/Table/LembagaPenyalur/Table";
import Table from "@/Components/PUMK/Components/TableAno/TableDetailAngsuran";
import TableJadwal from "@/Components/PUMK/Components/TableAno/TableJadwalAngsuran";
import { GracePeriode } from "@/Enums/GracePeriode";
import { PeriodePembayaran } from "@/Enums/PeriodePembayaran";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { YearList } from "@/Enums/YearList";
import MainPUMK from "@/Layouts/MainPUMK";
import { usePage } from "@inertiajs/inertia-react";
import Axios from "axios";
import React, { useEffect, useState } from "react";
import Select from "react-dropdown-select";

interface FormState {
    id: number;
    nama_lembaga: string;
    tahun_penyaluran: string;
    wilayah_penyaluran: string;
    jumlah_anggaran_pumk: string;
    suku_bunga: string;
    jangka_waktu: string;
    grace_periode: string;
    periode_pembayaran: string;
    total_bayar_ke_SMI:string;
}

interface FormsData {
    id_kartu_angsuran: number;
    id_lembaga_penyalur_details: string;
    suku_bunga: string;
    jangka_waktu_pembayaran: string;
    angsuran: string;
    status: string;
    grace_periode: string;
}

interface FormsDetails {
   id_kartu_angsuran_details: string,
   id_kartu_angsuran: string,
   angsuran_ke: string,
   suku_bunga: string,
   bulan: string,
   pokok: string,
   nilai_angsuran_per_bulan: string,
   jasa_admin_porsi_BUMN: string,
   jasa_admin_porsi_BAV_PMVD: string,
   total_bayar_ke_SMI: string,
   sisa_pokok: string,
}
interface FormsJadwal {
   id_kartu_angsuran_details: string,
   id_kartu_angsuran: string,
   angsuran_ke: string,
   suku_bunga: string,
   bulan: string,
   pokok: string,
   nilai_angsuran_per_bulan: string,
   jasa_admin_porsi_BUMN: string,
   jasa_admin_porsi_BAV_PMVD: string,
   total_bayar_ke_SMI: string,
   sisa_pokok: string,
   jatuh_tempo: string,
   upload_bukti_bayar: string[]
   status: string,
   tanggal_bayar: string
}

const Edit = ({ data }: any) => {
    const props = usePage().props;
    const detailAngsuran = props.details as any[];
    const jadwalAngsuran = props.jadwal as any[];
    const [activeTab, setActiveTab] = useState("detail"); 
    // console.log(data);
    const [formState, setFormState] = useState<FormState>({
        id: null,
        nama_lembaga: '',
        tahun_penyaluran: '',
        wilayah_penyaluran: '',
        jumlah_anggaran_pumk: '',
        suku_bunga:'',
        jangka_waktu:'',
        // suku_bunga: '',
        // jangka_waktu: '',
        periode_pembayaran: '',
        grace_periode: '',    
        total_bayar_ke_SMI:''    
    });
    const [tableDetail, setTableDetail] = useState<FormsDetails[]>([]);
    const [tableJadwal, setTableJadwal] = useState<FormsJadwal[]>([]);
    // const [tableDetail, settableDetail] = useState([]);
    const [selectedNamaLembaga, setSelectedNamaLembaga] = useState([]);
    const [lembagaOptions, setLembagaOptions] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_lembaga: null,
        tahun_penyaluran: null,
        wilayah_penyaluran: null,
        jumlah_anggaran_pumk: null,        
    });

    // const handleChange = (key: keyof FormState) => (value: any) => {
    //     if (key === "tahun_penyaluran") {
    //         setFormState((prevState) => ({
    //             ...prevState,
    //             alamat_lembaga_penyalur: "",
    //             jumlah_anggaran_pumk: "",
    //             nama_lembaga: "",
    //             lembaga_penyaluran_details_id: "",
    //             tahun_penyaluran: value,
    //         }));
    //     } else if (key === "nama_lembaga" && value.length > 0) {
    //         const selected = value[0];
    //         setSelectedNamaLembaga(value);
    //         setFormState((prevState) => ({
    //             ...prevState,
    //             alamat_lembaga_penyalur: selected.address,
    //             jumlah_anggaran_pumk: selected.anggaran,
    //             nama_lembaga: selected.label,
    //             lembaga_penyaluran_details_id: selected.value,
    //         }));

    //         setFieldError("nama_lembaga", null);
    //         setFieldError("jumlah_anggaran_pumk", null);
    //         setFieldError("alamat_lembaga_penyalur", null);
    //     } else {
    //         setFormState((prevState) => ({
    //             ...prevState,
    //             [key]: value,
    //         }));
    //     }
    // };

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
        } else if (key === "nama_lembaga") {
            if (value && value.length > 0) {
                // console.log(value);
                const selected = value[0];
                setSelectedNamaLembaga(value);
                setFormState((prevState) => ({
                    ...prevState,
                    alamat_lembaga_penyalur: selected.address || "",
                    jumlah_anggaran_pumk: selected.anggaran || "",
                    nama_lembaga: selected.label || "",
                    lembaga_penyaluran_details_id: selected.value || "",
                }));
    
                setFieldError("nama_lembaga", null);
                setFieldError("jumlah_anggaran_pumk", null);
                setFieldError("alamat_lembaga_penyalur", null);
            } else {
                setSelectedNamaLembaga([]);
                setFormState((prevState) => ({
                    ...prevState,
                    alamat_lembaga_penyalur: "",
                    jumlah_anggaran_pumk: "",
                    nama_lembaga: "",
                    lembaga_penyaluran_details_id: "",
                }));
            }
        } else {
            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
            }));
        }
    };

    const handleTableData = (data: any[]) => {
        setTableDetail(data);
    };
    const handleTableDataJadwal = (data: any[]) => {
        setTableJadwal(data);
    };

    const forms = usePage().props.forms as FormsDetails;
    const table = usePage().props.table;

    useEffect(() => {
        if (formState.tahun_penyaluran) {
            fetchLembagaOptions(formState.tahun_penyaluran);
        }
    }, [formState.tahun_penyaluran]);

    useEffect(() => {
        setFormState((prevState) => ({
            ...prevState,
            id: data.id_lembaga_penyalur_details || "",
            nama_lembaga: data.nama_lembaga || "",
            tahun_penyaluran: data.tahun_penyaluran || "",
            wilayah_penyaluran: data.wilayah_penyaluran || "",
            jumlah_anggaran_pumk: data.jumlah_anggaran_pumk || "",
            suku_bunga: data.suku_bunga || "",
            jangka_waktu: data.jangka_waktu_pembayaran || "",
            grace_periode: data.grace_periode || "",
            periode_pembayaran: data.angsuran || "",
            total_bayar_ke_SMI: data.total_bayar_ke_SMI || "",
        }));

        if (detailAngsuran) {
            setTableDetail(detailAngsuran);
        }

        if (jadwalAngsuran) {
            setTableJadwal(jadwalAngsuran);
        }
    }, [data]);

    useEffect(() => {
        if (detailAngsuran) {
            setTableDetail((prev) => {
                // Update only if there's a difference
                if (JSON.stringify(prev) !== JSON.stringify(detailAngsuran)) {
                    return detailAngsuran;
                }
                return prev;
            });
        }
    }, [detailAngsuran]);
    // Effect to update table details
    // useEffect(() => {
    //     if (detailAngsuran) {
    //         setTableDetail(detailAngsuran);
    //     }

    // }, [data]);

    // Effect to update jadwal table
    // useEffect(() => {
    //     if (jadwalAngsuran) {
    //         setTableJadwal(jadwalAngsuran);
    //     }
    // }, [data]);


    // Fetch lembaga options based on tahun_penyaluran
    const fetchLembagaOptions = async (tahun: string) => {
        if (!tahun) return;

        setLoading(true);
        setSelectedNamaLembaga([]);
        try {
            const response = await Axios.get(
                `${EndPointRoutePumk.LembagaPenyalurDetails}?tahun=${tahun}`
            );
            // const options = response.data || [];
            // setLembagaOptions(options);
            setLembagaOptions(response.data || []);

            // Auto-select the matching lembaga if options exist
            // const matchingLembaga = options.find(
            //     (option) => option.nama_lembaga === formState.nama_lembaga
            // );
            if (data.tahun_penyaluran === tahun) {
                setSelectedNamaLembaga([
                    {
                        value: data.lembaga_penyaluran_details_pumk_id,
                        label: data.nama_lembaga,
                        address: data.alamat_lembaga,
                        anggaran: data.jumlah_anggaran,
                    },
                    
                ]);
                setFormState((prevState) => ({
                    ...prevState,
                    // alamat_lembaga_penyalur: "",
                    jumlah_anggaran_pumk: data.jumlah_anggaran_pumk,
                    // nama_lembaga: "",
                    // lembaga_penyaluran_details_id: "",
                }));
            } else {
                setFormState((prevState) => ({
                    ...prevState,
                    alamat_lembaga_penyalur: "",
                    jumlah_anggaran_pumk: "",
                    nama_lembaga: "",
                    lembaga_penyaluran_details_id: "",
                }));
            }

            // setSelectedNamaLembaga
            // setSelectedNamaLembaga((prevState) => ({
            //     ...prevState,
            //     nama_lembaga: matchingLembaga ? matchingLembaga.nama_lembaga : options[0]?.nama_lembaga || '',
            // }));
            // setFormState((prevState) => ({
            //     ...prevState,
            //     nama_lembaga: matchingLembaga ? matchingLembaga.nama_lembaga : options[0]?.nama_lembaga || '',
            // }));
        } catch (error) {
            setLembagaOptions([]);
            setFormState((prevState) => ({
                ...prevState,
                nama_lembaga: "",
            }));
        } finally {
            setLoading(false);
        }
    };

    // const fetchLembagaOptions = async (tahun: string | number) => {
    //     if (!tahun) return;

    //     setLoading(true);
    //     try {
    //         const response = await Axios.get(
    //             `${EndPointRoutePumk.ListLembagaPenyalurDetails}?tahun=${tahun}`,
    //         );
    //         console.log(response);
    //         setLembagaOptions(response.data || []);
    //         setSelectedNamaLembaga([]);
    //     } catch (error) {
    //         setLembagaOptions([]);
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    // Handle tahun_penyaluran change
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
    
    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    console.log(tableDetail);
    console.log(tableJadwal);
    return (
        <MainPUMK
            title="Edit Kartu Angsuran"
            secondTitle="Edit Kartu Angsuran"
        >
            <CardForm formTitle="Edit Kartu Angsuran">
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
                            disabled={true}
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
                                disabled={true}
                                placeholder="Pilih nama lembaga penyalur"
                                values={selectedNamaLembaga}
                                onChange={
                                    (selected) =>
                                    handleChange("nama_lembaga")
                                    (selected)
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
                            placeholder="Massukan nilai pembayaran ke SMI"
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
                        {/* <GenerateButton onClick={handleGenerate} /> */}
                    </div>
                </div>
                <div className="mt-4">
                    <ul className="nav nav-tabs" id="myTab" role="tablist">
                        <li className="nav-item">
                            <a 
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
                            aria-selected="false"  >
                                Tabel Jadwal Angsuran
                            </a>
                        </li>
                    </ul>
                    <div className="tab-content pl-3 p-1" id="myTabContent">
                        <div className={`tab-pane fade ${activeTab === "detail" ? "active show" : ""}`} id="detail" role="tabpanel" aria-labelledby="detail-tab">
                            <Table onDataChange={handleTableData}  data={tableDetail} header={formState.suku_bunga} />
                        </div>
                        <div className={`tab-pane fade ${activeTab === "jadwal" ? "active show" : ""}`}  id="jadwal" role="tabpanel" aria-labelledby="jadwal-tab">
                            <TableJadwal onDataChange={handleTableDataJadwal} data={tableJadwal} header={formState.suku_bunga} />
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
                                detailJadwal: tableJadwal,
                                status: "draft",
                                }}
                               url={EndPointRoutePumk.KartuAngsuranEdit}
                               addClass="ml-2" 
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
                                        detailJadwal: tableJadwal,
                                        status: "selesai",
                                    }}
                                    url={EndPointRoutePumk.KartuAngsuranEdit}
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

export default Edit;
