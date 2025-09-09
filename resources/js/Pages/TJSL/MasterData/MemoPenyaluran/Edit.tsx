import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";
import InputFormNoMaxNum from "@/Components/TJSL/Components/Forms/InputFormsNoMaxNum";
import TextAreaForm from "@/Components/TJSL/Components/Forms/TextAreaForm";
import InputDecimalNumber from "@/Components/TJSL/Components/Forms/InputDecimalNumber";
import Select from "react-dropdown-select";
import MainTJSL from "@/Layouts/MainTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import React, { useState } from "react";
import TableMemoPenyaluran from "@/Components/TJSL/Components/Table/TableMemoPenyaluran";
import { TableFilterSektor } from "@/Modules/TJSL/Data/Table";
import axios from "axios";

interface FormState {
    id: number | string;
    memo_payung_id: string;
    memo_penyaluran_ke: string;
    nomor_memo_penyaluran: string;
    tanggal_memo_penyaluran: string;
    perihal_memo_penyaluran: string;
    file_memo_penyaluran: File[] | string[];
    tahun: string;
    nomor_memo: string;
    status: string;
    jumlah_anggaran_total: string;
}

interface EditFormProps {
    details: any;
    memoPayungList: Array<{ id: string; tahun: string; nomor_memo: string }>;
    assessmentPenyaluranKe: string[];
    jumlahAnggaranPerTermin: Array<{
        penyaluran_ke: string;
        jumlah_anggaran_total: string;
    }>;
}

const Edit = ({
    details,
    assessmentPenyaluranKe = [],
    jumlahAnggaranPerTermin = [],
    usedPenyaluranKe = [], // tambahkan ini
}: EditFormProps & { usedPenyaluranKe?: string[] }) => {
    const dokumentParsed =
        details.file_memo_penyaluran &&
        typeof details.file_memo_penyaluran === "string" &&
        details.file_memo_penyaluran !== "" &&
        details.file_memo_penyaluran !== "undefined"
            ? JSON.parse(details.file_memo_penyaluran)
            : [];
    const [formState, setFormState] = useState<FormState>({
        id: details.id || "",
        memo_payung_id: details.memo_payung_id || "",
        memo_penyaluran_ke: details.penyaluran_ke || "",
        nomor_memo_penyaluran: details.nomor_memo_penyaluran || "",
        tanggal_memo_penyaluran: details.tanggal_memo_penyaluran || "",
        perihal_memo_penyaluran: details.perihal_memo_penyaluran || "",
        file_memo_penyaluran: dokumentParsed.length > 0 ? dokumentParsed : [],
        tahun: details.tahun || "",
        nomor_memo: details.nomor_memo || "",
        status: details.status || "",
        jumlah_anggaran_total: details.jumlah_anggaran_total || "",
    });
    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        file_memo_penyaluran: null,
        memo_penyaluran_ke: null,
        nomor_memo_penyaluran: null,
        tanggal_memo_penyaluran: null,
        perihal_memo_penyaluran: null,
        jumlah_anggaran_total: null,
    });
    const [loading, setLoading] = useState<boolean>(false);

    const handleChange = (key: keyof FormState) => (value: any) => {
        setFormState((prev) => ({ ...prev, [key]: value }));
    };

    const handleMemoPayungChange = (selected: any[]) => {
        const tahun = selected[0]?.tahun || "";
        setFormState((prev) => ({
            ...prev,
            tahun: tahun,
            memo_payung_id: selected[0]?.id || "",
            nomor_memo: selected[0]?.nomor_memo || "",
        }));
    };

    const [tableApiEndpoint, setTableApiEndpoint] = useState<string>("");
    const [sektorOption, setSektorOption] = React.useState<
        { value: string; label: string }[]
    >([]);

    React.useEffect(() => {
        if (formState.memo_penyaluran_ke) {
            setTableApiEndpoint(
                `${RouteTJSL.DetailMemoPenyaluranSektor}?penyaluran_ke=${formState.memo_penyaluran_ke}&tahun=${formState.tahun}`,
            );
            axios
                .get(
                    `${EndPointRouteTJSL.MemoPenyaluranGetSektorName}?penyaluran_ke=${formState.memo_penyaluran_ke}&tahun=${formState.tahun}`,
                )
                .then((res) => {
                    const sektorOptions = (res.data || []).map((item: any) => ({
                        value: item.tema,
                        label: item.tema,
                    }));
                    setSektorOption(sektorOptions);
                })
                .catch(() => setSektorOption([]));
        } else {
            setTableApiEndpoint("");
            setSektorOption([]);
        }
    }, [formState.memo_penyaluran_ke]);

    const handlePenyaluranKeChange = (selected: any[]) => {
        const value = selected?.[0]?.value || "";
        const found = jumlahAnggaranPerTermin.find(
            (item) => String(item.penyaluran_ke) === String(value),
        );
        setFormState((prev) => ({
            ...prev,
            memo_penyaluran_ke: value,
            jumlah_anggaran_total: found ? found.jumlah_anggaran_total : "",
        }));
    };

    const handleFileChange = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            file_memo_penyaluran: selectedFiles,
        }));
    };

    const setFieldError = (field: string, message: string) => {
        setErrors((prev) => ({ ...prev, [field]: message }));
    };

    React.useEffect(() => {
        if (formState.memo_penyaluran_ke) {
            const found = jumlahAnggaranPerTermin.find(
                (item) =>
                    String(item.penyaluran_ke) ===
                    String(formState.memo_penyaluran_ke),
            );
            if (
                found &&
                found.jumlah_anggaran_total !== formState.jumlah_anggaran_total
            ) {
                setFormState((prev) => ({
                    ...prev,
                    jumlah_anggaran_total: found.jumlah_anggaran_total || "",
                }));
            }
        }
    }, [formState.memo_penyaluran_ke, jumlahAnggaranPerTermin]);

    // Pastikan string
    const usedPenyaluranKeStr = Array.isArray(usedPenyaluranKe)
        ? usedPenyaluranKe.map((v) => String(v))
        : [];

    return (
        <MainTJSL
            header="Memo Penyaluran"
            title="Daftar Memo Penyaluran"
            secondTitle={[
                "Lihat Detil Memo Penyaluran",
                "Detil Memo Penyaluran",
            ]}
            titleLinks={[
                RouteTJSL.MemoPenyaluran,
                `${RouteTJSL.DetailMemoPenyaluran}/${details.id}`,
            ]}
        >
            <CardForm formTitle="Edit Memo Penyaluran">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputFormNoMaxNum
                            placeholder="Tahun Penyaluran"
                            type="text"
                            label="Tahun Penyaluran"
                            name="tahun"
                            value={formState.tahun}
                            readOnly={true}
                        />
                    </div>
                    <div className="col-6">
                        <InputFormNoMaxNum
                            placeholder="Nomor Memo Payung"
                            type="text"
                            label="Nomor Memo Payung"
                            name="nomor_memo"
                            value={formState.nomor_memo}
                            readOnly={true}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        {details.status === "Draft" ? (
                            <>
                                <div className="form-group mb-0">
                                    <label className={`text-primary-tjsl fs-8`}>
                                        Memo Penyaluran Ke-
                                        <span style={{ color: "red" }}> *</span>
                                    </label>
                                    <Select
                                        multi={false}
                                        placeholder="Pilih memo penyaluran ke-"
                                        values={
                                            formState.memo_penyaluran_ke
                                                ? [
                                                      {
                                                          value: formState.memo_penyaluran_ke,
                                                          label: formState.memo_penyaluran_ke,
                                                      },
                                                  ]
                                                : []
                                        }
                                        onChange={handlePenyaluranKeChange}
                                        options={assessmentPenyaluranKe
                                            .filter(
                                                (ke) =>
                                                    !usedPenyaluranKeStr.includes(
                                                        String(ke),
                                                    ) ||
                                                    String(ke) ===
                                                        String(
                                                            formState.memo_penyaluran_ke,
                                                        ),
                                            )
                                            .map((ke) => ({
                                                value: ke,
                                                label: ke,
                                            }))}
                                        loading={loading}
                                        clearOnBlur={true}
                                        className="px-2 text-primary-tjsl"
                                        style={{
                                            minWidth: "17vw",
                                            backgroundColor: "#FFFFFF",
                                            borderRadius: "8px",
                                            fontSize: "0.9rem",
                                        }}
                                        labelField="label"
                                        valueField="value"
                                        searchable={true}
                                        searchBy="label"
                                    />
                                    {errors.memo_penyaluran_ke && (
                                        <div
                                            className="fs-10"
                                            style={{
                                                width: "100%",
                                                color: "#dc3545",
                                                marginTop: ".25rem",
                                                fontSize: "80%",
                                            }}
                                        >
                                            "Memo Penyaluran Ke-" dibutuhkan.
                                        </div>
                                    )}
                                </div>
                            </>
                        ) : (
                            <>
                                <InputFormNoMaxNum
                                    placeholder="Memo Penyaluran Ke-*"
                                    type="text"
                                    label="Memo Penyaluran Ke-*"
                                    name="memo_penyaluran_ke"
                                    value={formState.memo_penyaluran_ke}
                                    readOnly={true}
                                />
                            </>
                        )}
                    </div>
                    <div className="col-6">
                        <InputFormNoMaxNum
                            placeholder="Masukkan nomor memo penyaluran"
                            type="text"
                            label="Nomor Memo Penyaluran"
                            onChange={handleChange("nomor_memo_penyaluran")}
                            name="nomor_penyaluran"
                            value={formState.nomor_memo_penyaluran}
                            required={true}
                            errorMessage={errors.nomor_memo_penyaluran}
                            readOnly={false}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-12">
                        <TextAreaForm
                            label="Perihal Memo Penyaluran"
                            placeholder="Masukkan perihal memo penyaluran"
                            value={formState.perihal_memo_penyaluran}
                            required={true}
                            name="perihal_memo_penyaluran"
                            errorMessage={errors.perihal_memo_penyaluran}
                            onChange={handleChange("perihal_memo_penyaluran")}
                            rows={5}
                            readOnly={false}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputFormNoMaxNum
                            type="date"
                            label="Tanggal Memo Penyaluran"
                            placeholder="Pilih tanggal memo penyaluran"
                            name="tanggal_memo_penyaluran"
                            onChange={handleChange("tanggal_memo_penyaluran")}
                            value={formState.tanggal_memo_penyaluran}
                            required={true}
                            errorMessage={errors.tanggal_memo_penyaluran}
                        />
                    </div>
                    <div className="col-6">
                        <InputDecimalNumber
                            label="Jumlah Anggaran Total"
                            placeholder="Masukan Jumlah Bantuan Diajukan"
                            name="jumlah_anggaran_total"
                            readOnly={true}
                            value={formState.jumlah_anggaran_total}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            withBadge={true}
                        />
                    </div>
                </div>
                <div className="row mt-3">
                    <div className="col-6">
                        <FileInputForms
                            label="Upload File Memo Penyaluran"
                            placeholder={"Masukkan File Memo Penyaluran"}
                            value={details.file_memo_penyaluran}
                            onChange={handleFileChange}
                            acceptTypes={"pdf"}
                            required={true}
                            multiple={true}
                            maxSize={25}
                            errorMessage={errors.file_memo_penyaluran}
                        />
                    </div>
                </div>
                <div
                    className="col-12 px-0 text-center"
                    style={{ overflow: "hidden" }}
                >
                    <svg
                        width="100%"
                        height="1"
                        viewBox="0 0 100 1"
                        preserveAspectRatio="none"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <line
                            y1="0.5"
                            x2="100"
                            y2="0.5"
                            stroke="#C6C6C9"
                            stroke-dasharray="1 1"
                        />
                    </svg>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-12">
                        {formState.memo_penyaluran_ke ? (
                            <TableMemoPenyaluran
                                key={tableApiEndpoint}
                                columns={TableFilterSektor}
                                toCurrencyColumn={["anggaran_yang_disetujui"]}
                                yearFormatColumn={["no_proposal"]}
                                isPagination={true}
                                linkDetail={`${RouteTJSL.DetailMemoPenyaluranSektor}`}
                                apiEndpoint={tableApiEndpoint}
                                showSektorFilter={true}
                                sektorOption={sektorOption}
                            />
                        ) : null}
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton />
                            <SubmitButton
                                data={{
                                    id: formState.id,
                                    form: (() => {
                                        const { nomor_memo, ...rest } =
                                            formState;
                                        return rest;
                                    })(),
                                    status: "Selesai",
                                }}
                                addClass="ml-2"
                                redirectUrl={`${RouteTJSL.DetailMemoPenyaluran}/${details.id}`}
                                requiredFields={[
                                    "memo_penyaluran_ke",
                                    "nomor_memo_penyaluran",
                                    "tanggal_memo_penyaluran",
                                    "perihal_memo_penyaluran",
                                    "file_memo_penyaluran",
                                ]}
                                url={EndPointRouteTJSL.MemoPenyaluranUpdate}
                                setFieldError={setFieldError}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Edit;
