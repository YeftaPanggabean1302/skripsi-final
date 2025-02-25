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
    nama_lembaga_penyalur: string;
    tahun_penyaluran: string;
    wilayah_penyaluran: string;
    jumlah_anggaran_pumk: string;
}

const Create = () => {
    const [formState, setFormState] = useState<FormState>({
        nama_lembaga_penyalur: "",
        tahun_penyaluran: "",
        wilayah_penyaluran: "",
        jumlah_anggaran_pumk: "",
    });
    const [tableDetail, settableDetail] = useState([]);
    const [selectedNamaLembaga, setSelectedNamaLembaga] = useState([]);
    const [lembagaOptions, setLembagaOptions] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_lembaga_penyalur: null,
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

    const handleTableData = (data: any[]) => {
        settableDetail(data);
    };

    const handleChange = (key: keyof FormState) => (value: any) => {
        if (key === "tahun_penyaluran") {
            setFormState((prevState) => ({
                ...prevState,
                alamat_lembaga_penyalur: "",
                jumlah_anggaran_pumk: "",
                nama_lembaga_penyalur: "",
                lembaga_penyaluran_details_id: "",
                wilayah_penyaluran: "",
                tahun_penyaluran: value,
            }));
        } else if (key === "nama_lembaga_penyalur" && value.length > 0) {
            const selected = value[0];
            setSelectedNamaLembaga(value);
            setFormState((prevState) => ({
                ...prevState,
                alamat_lembaga_penyalur: selected.address,
                jumlah_anggaran_pumk: selected.anggaran,
                nama_lembaga_penyalur: selected.label,
                lembaga_penyaluran_details_id: selected.value,
                wilayah_penyaluran: selected.wilayah_penyaluran,
            }));

            setFieldError("nama_lembaga_penyalur", null);
            setFieldError("jumlah_anggaran_pumk", null);
            setFieldError("alamat_lembaga_penyalur", null);
            setFieldError("wilayah_penyaluran", null);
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
            );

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
            header="Mitra Binaan"
            title="Data Mitra Binaan"
            secondTitle="Tambah Baru Mitra Binaan"
            titleLinks={[RoutePUMK.MitraBinaan]}
        >
            <CardForm formTitle="Tambah Mitra Binaan">
                <div className="row justify-content-center">
                    <div className="col-6">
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
                        <div className="form-group mb-0">
                            <label className="text-primary-pumk fs-8">
                                <span>Nama Lembaga Penyalur</span>
                                <span style={{ color: "red" }}> *</span>
                            </label>
                            <Select
                                multi={false}
                                placeholder="Pilih nama lembaga penyalur"
                                values={selectedNamaLembaga}
                                onChange={(selected) =>
                                    handleChange("nama_lembaga_penyalur")(
                                        selected,
                                    )
                                }
                                options={lembagaOptions}
                                required={true}
                                loading={loading}
                                clearOnBlur={true}
                                style={{ borderRadius: "8px" }}
                                className={`fs-9 ${
                                    errors.nama_lembaga_penyalur
                                        ? "form-control is-invalid"
                                        : ""
                                }`}
                            />
                            {errors.nama_lembaga_penyalur && (
                                <div
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                    className="fs-10"
                                >
                                    "Nama Lembaga Penyalur" dibutuhkan.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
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
                <hr />
                <Table onDataChange={handleTableData} />
                <div className="row mt-4 justify-content-start">
                    <div className="col-6 text-left">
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
                                    "nama_lembaga_penyalur",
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
                                redirectUrl={RoutePUMK.MitraBinaan}
                                setFieldError={setFieldError}
                                mode={"create"}
                                requiredFields={[
                                    "nama_lembaga_penyalur",
                                    "tahun_penyaluran",
                                    "jumlah_anggaran_pumk",
                                    "wilayah_penyaluran",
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
