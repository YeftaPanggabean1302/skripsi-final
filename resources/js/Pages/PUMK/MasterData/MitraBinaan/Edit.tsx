import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/TableAno/MitraBinaan/DraftButton";
import { SubmitButton } from "@/Components/PUMK/Components/TableAno/MitraBinaan/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import { YearList } from "@/Enums/YearList";
import Table from "@/Components/PUMK/Components/TableAno/MitraBinaan/Table";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React, { useEffect, useState } from "react";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import Select from "react-dropdown-select";
import Axios from "axios";
import { usePage } from "@inertiajs/inertia-react";

interface FormState {
    id: string | number;
    nama_lembaga: string;
    tahun_penyaluran: string;
    wilayah_penyaluran: string;
    jumlah_anggaran_pumk: string;
}

interface FormEditState {
    id: string;
    id_lembaga_penyalur_details: string;
    nama_lembaga: string;
    tahun_penyaluran: string;
    wilayah_penyaluran: string;
    jumlah_anggaran_pumk: string;
    status: string;
}

const Edit = () => {
    const { props } = usePage();

    const [formState, setFormState] = useState<FormState>({
        id: "",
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
    });

    const forms = props.forms as FormEditState;
    const tables = props.table;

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
                jumlah_anggaran_pumk: "",
                nama_lembaga: "",
                wilayah_penyaluran: "",
                lembaga_penyaluran_details_id: "",
                tahun_penyaluran: value,
            }));
        } else if (key === "nama_lembaga" && value.length > 0) {
            const selected = value[0];
            setSelectedNamaLembaga(value);
            setFormState((prevState) => ({
                ...prevState,
                jumlah_anggaran_pumk: selected.anggaran,
                nama_lembaga: selected.label,
                lembaga_penyaluran_details_id: selected.value,
                wilayah_penyaluran: selected.wilayah_penyaluran,
            }));

            setFieldError("nama_lembaga", null);
            setFieldError("jumlah_anggaran_pumk", null);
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

            if (tahun == forms.tahun_penyaluran) {
                setSelectedNamaLembaga([
                    {
                        value: forms.id_lembaga_penyalur_details,
                        label: forms.nama_lembaga,
                        anggaran: forms.jumlah_anggaran_pumk,
                        wilayah_penyaluran: forms.wilayah_penyaluran,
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

    // Populated the data
    useEffect(() => {
        setFormState((prevState) => ({
            ...prevState,
            id: forms.id,
            tahun_penyaluran: forms.tahun_penyaluran,
            nama_lembaga: forms.nama_lembaga,
            wilayah_penyaluran: forms.wilayah_penyaluran,
            jumlah_anggaran_pumk: forms.jumlah_anggaran_pumk,
            lembaga_penyaluran_details_id: forms.id_lembaga_penyalur_details,
        }));
    }, [forms]);

    return (
        <MainPUMK
            header="Mitra Binaan"
            title="Data Mitra Binaan"
            secondTitle={["Lihat Detil Mitra Binaan", "Edit Mitra Binaan"]}
            titleLinks={[
                `${RoutePUMK.MitraBinaan}`,
                `${RoutePUMK.DetailMitraBinaan}/${formState.id}`,
            ]}
        >
            <CardForm formTitle="Edit Mitra Binaan">
                <div className="row justify-content-center">
                    <div className="col-6">
                        {forms.status == "selesai" ? (
                            <InputForm
                                name="tahun_penyaluran"
                                label="Tahun Penyaluran"
                                readOnly
                                value={formState.tahun_penyaluran}
                            />
                        ) : (
                            <SelectForm
                                label="Tahun Penyaluran"
                                items={YearList}
                                onChange={handleChange("tahun_penyaluran")}
                                required={true}
                                value={formState.tahun_penyaluran}
                                errorMessage={errors.tahun_penyaluran}
                            />
                        )}
                    </div>
                    <div className="col-6">
                        <div className="form-group mb-0">
                            <label className="text-primary-pumk fs-8">
                                <span>Nama Lembaga Penyalur</span>
                                <span style={{ color: "red" }}> *</span>
                            </label>
                            {forms.status == "selesai" ? (
                                <InputForm
                                    name="nama_lembaga"
                                    readOnly
                                    value={formState.nama_lembaga}
                                />
                            ) : (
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
                            )}
                            {errors.nama_lembaga && (
                                <div
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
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
                            label="Jumlah Anggaran PUMK (Rp)"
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
                <Table onDataChange={handleTableData} data={tables} />
                <div className="row mt-4 justify-content-start">
                    <div className="col-6 text-left">
                        <div className="form-group">
                            <CancelButton />

                            {forms.status == "draft" && (
                                <DraftButton
                                    data={{
                                        form: formState,
                                        detail: tableDetail,
                                        id: forms.id,
                                        status: "draft",
                                    }}
                                    url={EndPointRoutePumk.MitraBinaanEdit}
                                    addClass="ml-2"
                                    requiredFields={[
                                        "nama_lembaga",
                                        "tahun_penyaluran",
                                    ]}
                                />
                            )}

                            <SubmitButton
                                data={{
                                    form: formState,
                                    id: forms.id,
                                    detail: tableDetail,
                                    status: "selesai",
                                }}
                                url={EndPointRoutePumk.MitraBinaanEdit}
                                addClass="ml-2"
                                redirectUrl={RoutePUMK.MitraBinaan}
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "nama_lembaga",
                                    "tahun_penyaluran",
                                    "jumlah_anggaran_pumk",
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
