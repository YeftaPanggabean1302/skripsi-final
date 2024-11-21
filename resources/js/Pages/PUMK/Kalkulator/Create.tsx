import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import MainPUMK from "@/Layouts/MainPUMK";
import React, { useState } from "react";
import Select from "react-dropdown-select";
import FormKalkulator from "@/Components/PUMK/Components/Forms/Kalkulator/FormKalkulator";

interface FormState {
    nama_file_assessment: string;
    tanggal_assessment: string;
    tahun_penyaluran: string;
    nama_lembaga: string;
    alamat_lembaga_penyalur: string;
    sektor_bantuan: string;
    jumlah_anggaran_pumk: string | number;
    jumlah_mitra_binaan: string;
    upload_file: File[] | null;
    lembaga_penyaluran_details_id: string;
}

const Create = () => {
    const [selectedNamaLembaga, setSelectedNamaLembaga] = useState([]);
    const [lembagaOptions, setLembagaOptions] = useState<any[]>([]);
    const [loadingNamaLembaga, setLoadingNamaLembaga] =
        useState<boolean>(false);

    const handleChange = (key: keyof FormState) => (value: any) => {
        return;
    };

    return (
        <MainPUMK
            title="Kalkulator Ekonomi"
            secondTitle="Tambah Baru Kalkulator Ekonomi"
        >
            <CardForm formTitle="Tambah Baru Kalkulator Ekonomi">
                <div className="row">
                    <div className="col-5 pl-3">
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
                                loading={loadingNamaLembaga}
                                clearOnBlur={true}
                            />
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-12">
                        <FormKalkulator />
                    </div>
                </div>
            </CardForm>
        </MainPUMK>
    );
};

export default Create;
