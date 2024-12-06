import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/TableAno/MitraBinaan/DraftButton";
// import { DraftButton } from "@/Components/PUMK/Components/Buttons/LembagaPenyalur/DraftButton";
import { SubmitButton } from "@/Components/PUMK/Components/TableAno/MitraBinaan/SubmitButton";
// import { SubmitButton } from "@/Components/PUMK/Components/Buttons/LembagaPenyalur/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import TextAreaForm from "@/Components/PUMK/Components/Forms/TextAreaForm";
import { YearList } from "@/Enums/YearList";
import Table from "@/Components/PUMK/Components/TableAno/MitraBinaan/Table";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React, { useEffect, useState } from "react";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import Select from "react-dropdown-select";
import Axios from "axios";

interface FormState {
    nama_lembaga: string;
    tahun_penyaluran: string;
    wilayah_penyaluran: string;
    jumlah_anggaran_pumk: string;
}

const Create = () => {
    const [formState, setFormState] = useState<FormState>({
        nama_lembaga: "",
        tahun_penyaluran: "",
        wilayah_penyaluran: "",
        jumlah_anggaran_pumk: "",
    });
    const [tableDetail, settableDetail] = useState([]);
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

    const handleTableData = (data: any[]) => {
        settableDetail(data);
    };

    const handleChange = (key: keyof FormState) => (value: any) => {
        if (key === "tahun_penyaluran") {
            setFormState((prevState) => ({
                ...prevState,
                alamat_lembaga_penyalur: "",
                jumlah_anggaran_pumk: "",
                nama_lembaga: "",
                lembaga_penyaluran_details_id: "",
                wilayah_penyaluran: "",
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
                wilayah_penyaluran: selected.wilayah_penyaluran,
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
                `${EndPointRoutePumk.ListLembagaPenyalurDetailsMitra}?tahun=${tahun}`,
                // `${EndPointRoutePumk.LembagaPenyalurDetails}?tahun=${tahun}`,
            );
            console.log(response);
            setLembagaOptions(response.data || []);
            setSelectedNamaLembaga([]);
        } catch (error) {
            setLembagaOptions([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <MainPUMK
            title="Tambah Mitra Binaan"
            secondTitle="Tambah Baru Mitra Binaan"
        >
            <CardForm formTitle="Tambah Mitra Binaan">
                <div className="row justify-content-center">
                    <div className="col-6">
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
                    <div className="form-group">
                            <label>
                                <strong>Nama Lembaga</strong>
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
                            label="Wilayah Penyaluran"
                            placeholder=""
                            name="wilayah_penyaluran"
                            onChange={handleChange("wilayah_penyaluran")}
                            value={formState.wilayah_penyaluran}
                            readOnly={true}
                            errorMessage={errors.wilayah_penyaluran}
                            required
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Jumlah Anggaran PUMK"
                            placeholder=""
                            name="jumlah_anggaran_pumk"
                            onChange={handleChange("jumlah_anggaran_pumk")}
                            value={formState.jumlah_anggaran_pumk}
                            readOnly={true}
                            errorMessage={errors.jumlah_anggaran_pumk}
                            required
                        />
                    </div>
                </div>
                {/* <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nomor Rekening Lembaga"
                            placeholder="Masukan Nomor Rekening Lembaga"
                            name="nomor_rekening_lembaga"
                            onChange={handleChange("nomor_rekening_lembaga")}
                            value={formState.nomor_rekening_lembaga}
                            errorMessage={errors.nomor_rekening_lembaga}
                            required
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama akun rekening"
                            placeholder="Masukan nama akun rekening"
                            name="nama_akun_rekening"
                            onChange={handleChange("nama_akun_rekening")}
                            value={formState.nama_akun_rekening}
                            errorMessage={errors.nama_akun_rekening}
                            required
                        />
                    </div>
                </div> */}
                {/* <div className="row">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama Bank"
                            placeholder="Masukan nama bank"
                            name="nama_bank"
                            onChange={handleChange("nama_bank")}
                            value={formState.nama_bank}
                            errorMessage={errors.nama_bank}
                            required
                        />
                    </div>
                    <div className="col-3">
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
                <hr />
                <Table onDataChange={handleTableData} />
                <div className="row mt-4 justify-content-end">
                    <div className="col-6 text-right">
                        <div className="form-group">
                            <CancelButton />
                            <DraftButton 
                               data={{
                                form: formState,
                                detail: tableDetail,
                                status: "draft",
                            }}
                               url={EndPointRoutePumk.MitraBinaanCreate}
                               addClass="ml-2" 
                               requiredFields={[
                                "nama_lembaga",
                                "tahun_penyaluran",
                                ]}
                            />
                            <SubmitButton
                                data={{
                                    form: formState,
                                    detail: tableDetail,
                                    status: "selesai",
                                }}
                                url={EndPointRoutePumk.MitraBinaanCreate}
                                addClass="ml-2"
                                redirectUrl={RoutePUMK.LembagaPenyalur}
                                setFieldError={setFieldError}
                                mode={"create"}
                                requiredFields={[
                                    "nama_lembaga",
                                    "tahun_penyaluran",
                                    // "wilayah_penyaluran",
                                    "jumlah_anggaran_pumk",
                                    // "nomor_rekening_lembaga",
                                    // "nama_akun_rekening",
                                    // "nama_bank",
                                    // "npwp",
                                    // "nib",
                                ]}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainPUMK>
    );
};

export default Create;
