import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/LembagaPenyalur/DraftButton";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/LembagaPenyalur/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import TextAreaForm from "@/Components/PUMK/Components/Forms/TextAreaForm";
// import Table from "@/Components/PUMK/Components/Table/LembagaPenyalur/Table";
import Table from "@/Components/PUMK/Components/TableAno/MitraBinaan/Table";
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
}

interface FormsDetails {
    id: number;
    nama_lembaga_penyalur: string;
    tahun_penyaluran: string;
    wilayah_penyaluran: string;
    jumlah_anggaran_pumk: string;
    suku_bunga: string;
    jangka_waktu: string;
    periode_pembayaran: string;
    grace_periode: string;
    // nib: string;
    // npwp: string;
}

const Edit = () => {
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
        nib: '',
    });
    const [tableDetail, settableDetail] = useState([]);
    const [selectedNamaLembaga, setSelectedNamaLembaga] = useState([]);
    const [lembagaOptions, setLembagaOptions] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_lembaga: null,
        tahun_penyaluran: null,
        wilayah_penyaluran: null,
        jumlah_anggaran_pumk: null,        
    });

    const handleChange = (key: keyof FormState) => (value: string | number) => {
        setFormState((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };

    const handleTableData = (data: any[]) => {
        settableDetail(data);
    };

    const forms = usePage().props.forms as FormsDetails;
    const table = usePage().props.table;

    useEffect(() => {
        setFormState((prevState) => ({
            ...prevState,
            nama_lembaga: forms.nama_lembaga_penyalur || "",
            tahun_penyaluran: forms.tahun_penyaluran || "",
            wilayah_penyaluran: forms.wilayah_penyaluran || "",
            jumlah_anggaran_pumk: forms.jumlah_anggaran_pumk || "",

        }));
    }, [forms]);


    // Fetch lembaga options based on tahun_penyaluran
    const fetchLembagaOptions = async (tahun: string) => {
        if (!tahun) return;

        setLoading(true);
        try {
            const response = await Axios.get(
                `${EndPointRoutePumk.LembagaPenyalurDetails}?tahun=${tahun}`
            );
            const options = response.data || [];
            setLembagaOptions(options);

            // Auto-select the matching lembaga if options exist
            const matchingLembaga = options.find(
                (option) => option.nama_lembaga === formState.nama_lembaga
            );
            // setSelectedNamaLembaga
            // setSelectedNamaLembaga((prevState) => ({
            //     ...prevState,
            //     nama_lembaga: matchingLembaga ? matchingLembaga.nama_lembaga : options[0]?.nama_lembaga || '',
            // }));
            setFormState((prevState) => ({
                ...prevState,
                nama_lembaga: matchingLembaga ? matchingLembaga.nama_lembaga : options[0]?.nama_lembaga || '',
            }));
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

    // Handle tahun_penyaluran change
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

    // return (
    //     <MainPUMK
    //         title="Edit Mitra Binaan"
    //         secondTitle="Edit Baru Mitra Binaan"
    //     >
    //         <CardForm formTitle="Edit Mitra Binaan">
    //             <div className="row justify-content-center">
    //                 <div className="col-6">
    //                     {/* <InputForm
    //                         type="text"
    //                         label="Tahun Penyaluran"
    //                         placeholder="Masukan tahun penyaluran"
    //                         name="tahun_penyaluran"
    //                         onChange={handleChange("tahun_penyaluran")}
    //                         value={formState.tahun_penyaluran}
    //                         errorMessage={errors.tahun_penyaluran}
    //                         required
    //                     /> */}
    //                     <SelectForm
    //                         label="Tahun Penyaluran"
    //                         items={YearList}
    //                         onChange={handleChange("tahun_penyaluran")}
    //                         required={true}
    //                         value={formState.tahun_penyaluran}
    //                         errorMessage={errors.tahun_penyaluran}
    //                     />
    //                 </div>
    //                 <div className="col-6">
    //                 <div className="form-group">
    //                         <label>
    //                             <strong>Nama Lembaga</strong>
    //                             <span style={{ color: "red" }}> *</span>
    //                         </label>
    //                         <Select
    //                             multi={false}
    //                             placeholder="Pilih nama lembaga penyalur"
    //                             values={selectedNamaLembaga}
    //                             onChange={(selected:any) =>
    //                                 // (e) => handleChange("nama_lembaga")(e.target.value)
    //                                 handleChange("nama_lembaga")(selected)
    //                             }
    //                             options={lembagaOptions}
    //                             required={true}
    //                             loading={loading}
    //                             clearOnBlur={true}
    //                         />
    //                         {errors.nama_lembaga && (
    //                             <div
    //                                 style={{
    //                                     width: "100%",
    //                                     color: "#dc3545",
    //                                     marginTop: ".25rem",
    //                                     fontSize: "80%",
    //                                 }}
    //                             >
    //                                 "Nama Lembaga" is required.
    //                             </div>
    //                         )}
    //                     </div>
    //                 </div>
    //             </div>
    //             <div className="row justify-content-center">
    //                 <div className="col-6">
    //                     <InputForm
    //                         type="text"
    //                         label="Wilayah Penyaluran"
    //                         placeholder=""
    //                         name="wilayah_penyaluran"
    //                         onChange={handleChange("wilayah_penyaluran")}
    //                         value={formState.wilayah_penyaluran}
    //                         readOnly={true}
    //                         errorMessage={errors.wilayah_penyaluran}
    //                         required
    //                     />
    //                 </div>
    //                 <div className="col-6">
    //                     <InputForm
    //                         type="text"
    //                         label="Jumlah Anggaran PUMK"
    //                         placeholder=""
    //                         name="jumlah_anggaran_pumk"
    //                         onChange={handleChange("jumlah_anggaran_pumk")}
    //                         value={formState.jumlah_anggaran_pumk}
    //                         readOnly={true}
    //                         errorMessage={errors.jumlah_anggaran_pumk}
    //                         required
    //                     />
    //                 </div>
    //             </div>
    //             {/* <div className="row justify-content-center">
    //                 <div className="col-6">
    //                     <InputForm
    //                         type="text"
    //                         label="Nomor Rekening Lembaga"
    //                         placeholder="Masukan Nomor Rekening Lembaga"
    //                         name="nama_lembaga"
    //                         onChange={handleChange("nama_lembaga")}
    //                         value={formState.nama_lembaga}
    //                         errorMessage={errors.nama_lembaga}
    //                         required
    //                     />
    //                 </div>
    //                 <div className="col-6">
    //                     <InputForm
    //                         type="text"
    //                         label="Nama akun rekening"
    //                         placeholder="Masukan nama akun rekening"
    //                         name="nama_akun_rekening"
    //                         onChange={handleChange("nama_akun_rekening")}
    //                         value={formState.nama_akun_rekening}
    //                         errorMessage={errors.nama_akun_rekening}
    //                         required
    //                     />
    //                 </div>
    //             </div> */}
    //             {/* <div className="row">
    //                 <div className="col-6">
    //                     <InputForm
    //                         type="text"
    //                         label="Nama Bank"
    //                         placeholder="Masukan nama bank"
    //                         name="nama_bank"
    //                         onChange={handleChange("nama_bank")}
    //                         value={formState.nama_bank}
    //                         errorMessage={errors.nama_bank}
    //                         required
    //                     />
    //                 </div>
    //                 <div className="col-3">
    //                     <InputForm
    //                         type="text"
    //                         label="NPWP"
    //                         placeholder="Masukan NPWP"
    //                         name="npwp"
    //                         onChange={handleChange("npwp")}
    //                         value={formState.npwp}
    //                         errorMessage={errors.npwp}
    //                         required
    //                     />
    //                 </div> 
    //                 <div className="col-3">
    //                     <InputForm
    //                         type="text"
    //                         label="NIB"
    //                         placeholder="Masukan NIB"
    //                         name="nib"
    //                         onChange={handleChange("nib")}
    //                         value={formState.nib}
    //                         errorMessage={errors.nib}
    //                         required
    //                     />
    //                 </div>
    //             </div> 
    //             <div className="row">
    //                 <div className="col-12">
    //                     <TextAreaForm
    //                         label="Perihal"
    //                         placeholder="Masukkan Perihal"
    //                         name="perihal"
    //                         onChange={handleChange("perihal")}
    //                         value={formState.perihal}
    //                     />
    //                 </div>
    //             </div>*/}
    //             <hr />
    //             <Table onDataChange={handleTableData} data={table}/>
    //             <div className="row mt-4 justify-content-end">
    //                 <div className="col-3 text-right">
    //                     <div className="form-group">
    //                         <CancelButton />
    //                         <SubmitButton
    //                             data={{
    //                                 form: formState,
    //                                 detail: tableDetail,
    //                                 status: "selesai",
    //                             }}
    //                             url={EndPointRoutePumk.MitraBinaanCreate}
    //                             addClass="ml-2"
    //                             redirectUrl={RoutePUMK.LembagaPenyalur}
    //                             setFieldError={setFieldError}
    //                             mode={"create"}
    //                             requiredFields={[
    //                                 "nama_lembaga",
    //                                 "tahun_penyaluran",
    //                                 // "wilayah_penyaluran",
    //                                 "jumlah_anggaran_pumk",
    //                                 // "nomor_rekening_lembaga",
    //                                 // "nama_akun_rekening",
    //                                 // "nama_bank",
    //                                 // "npwp",
    //                                 // "nib",
    //                             ]}
    //                         />
    //                     </div>
    //                 </div>
    //             </div>
    //         </CardForm>
    //     </MainPUMK>
    // );
    return (
        <MainPUMK
            title="Tambah Mitra Binaan"
            secondTitle="Tambah Baru Mitra Binaan"
        >
            <CardForm formTitle="Tambah Mitra Binaan">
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
                            // readOnly={true}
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
                            className="nav-link active show font-weight-bold" id="home-tab" 
                            data-toggle="tab" href="#home" role="tab" 
                            aria-controls="home" aria-selected="true" >
                                Tabel Detail Angsuran
                            </a>
                        </li>
                        <li className="nav-item ">
                            <a 
                            className="nav-link font-weight-bold" id="profile-tab" 
                            data-toggle="tab" href="#profile" 
                            role="tab" aria-controls="profile" 
                            aria-selected="false" >
                                Tabel Jadwal Angsuran
                            </a>
                        </li>
                    </ul>
                    <div className="tab-content pl-3 p-1" id="myTabContent">
                        <div className="tab-pane fade active show" id="home" role="tabpanel" aria-labelledby="home-tab">
                            <Table onDataChange={handleTableData}  data={tableDetail} />
                        </div>
                        <div className="tab-pane fade" id="profile" role="tabpanel" aria-labelledby="profile-tab">
                            <TableJadwal onDataChange={handleTableDataJadwal} />
                        </div>
                    </div>
                </div>
                
                <div className="row mt-4 justify-content-end">
                    <div className="col-3 text-right">
                        <div className="form-group">
                            <CancelButton />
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
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainPUMK>
    );
};

export default Edit;
