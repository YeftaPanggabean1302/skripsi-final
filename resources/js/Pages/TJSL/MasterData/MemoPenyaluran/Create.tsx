import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/TJSL/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";
import InputDecimalNumber from "@/Components/TJSL/Components/Forms/InputDecimalNumber";
import InputFormNoMaxNum from "@/Components/TJSL/Components/Forms/InputFormsNoMaxNum";
import TextAreaForm from "@/Components/TJSL/Components/Forms/TextAreaForm";
import TableMemoPenyaluran from "@/Components/TJSL/Components/Table/TableMemoPenyaluran";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableFilterSektor } from "@/Modules/TJSL/Data/Table";
import { usePage } from "@inertiajs/inertia-react";
import Axios from "axios";
import React, { useEffect, useState } from "react";
import Select from "react-dropdown-select";

interface FormState {
    memo_payung_id: number;
    nomor_memo: string;
}

interface MemoPenyaluran {
    memo_payung_id?: number;
    tahun: string;
    nomor_memo: string;
    penyaluran_ke: number;
    nomor_memo_penyaluran: string;
    perihal_memo_penyaluran: string;
    tanggal_memo_penyaluran: string;
    jumlah_anggaran_total: string;
    file_memo_penyaluran: File[] | null;
}

const Create = () => {
    const { props } = usePage();

    const [loading, setLoading] = useState(false);
    const [formState, setFormState] = useState<FormState>({
        memo_payung_id: 0,
        nomor_memo: "",
    });
    const [memoPayungList, setMemoPayungList] = useState<any>([]);
    const [assessmentPenyaluranKe, setAssessmentPenyaluranKe] = useState<
        { memo_penyaluran_ke: number; tahun: string }[]
    >(
        Array.isArray(props.assessmentPenyaluranKe)
            ? props.assessmentPenyaluranKe
            : [],
    );
    const [tableApiEndpoint, setTableApiEndpoint] = useState<string>("");
    const [sektorOption, setSektorOption] = useState<any[]>([]);

    const [formMemoPenyaluran, setFormMemoPenyaluran] =
        useState<MemoPenyaluran>({
            memo_payung_id: 0,
            tahun: "",
            nomor_memo: "",
            penyaluran_ke: null,
            nomor_memo_penyaluran: "",
            perihal_memo_penyaluran: "",
            tanggal_memo_penyaluran: "",
            jumlah_anggaran_total: "",
            file_memo_penyaluran: null,
        });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        memo_payung_id: null,
        tahun: null,
        nomor_memo: null,
        penyaluran_ke: null,
        nomor_memo_penyaluran: null,
        perihal_memo_penyaluran: null,
        tema: null,
        tanggal_memo_penyaluran: null,
        jumlah_anggaran_total: null,
        file_memo_penyaluran: null,
    });

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const handleMemoPenyaluranChange =
        (key: keyof MemoPenyaluran) => (value: any) => {
            setFormMemoPenyaluran((prevState) => ({
                ...prevState,
                [key]: value,
            }));
        };

    // Get current year
    const currentYear = new Date().getFullYear();
    const jumlahAnggaranPerTermin = Array.isArray(props.jumlahAnggaranPerTermin)
        ? props.jumlahAnggaranPerTermin
        : [];

    const usedPenyaluranKe = Array.isArray(props.usedPenyaluranKe)
        ? props.usedPenyaluranKe.map((v) => String(v))
        : [];

    const handlePenyaluranKeChange = async (selected) => {
        const value = selected?.[0]?.value || null;
        handleMemoPenyaluranChange("penyaluran_ke")(value);

        // keep immediate UX: set jumlah from precomputed prop if available
        if (value) {
            const found = jumlahAnggaranPerTermin.find(
                (item) => String(item.penyaluran_ke) === String(value),
            );
            handleMemoPenyaluranChange("jumlah_anggaran_total")(
                found ? found.jumlah_anggaran_total : "",
            );
        } else {
            handleMemoPenyaluranChange("jumlah_anggaran_total")("");
        }
    };

    useEffect(() => {
        setMemoPayungList(props.memoPayungs);

        // Find MemoPayung for current year
        const memoPayungCurrentYear = Array.isArray(props.memoPayungs)
            ? props.memoPayungs.find(
                  (item) => String(item.tahun) === String(currentYear),
              )
            : null;

        if (memoPayungCurrentYear) {
            setFormMemoPenyaluran((prev) => ({
                ...prev,
                tahun: String(currentYear),
                memo_payung_id: memoPayungCurrentYear.id,
                nomor_memo: memoPayungCurrentYear.nomor_memo,
            }));
        } else {
            setFormMemoPenyaluran((prev) => ({
                ...prev,
                tahun: String(currentYear),
                memo_payung_id: 0,
                nomor_memo: "",
            }));
        }
    }, [props.memoPayungs]);

    // helper: fetch all items from possibly paginated endpoint
    const fetchAllItemsFromEndpoint = async (baseUrl: string) => {
        try {
            const first = await Axios.get(baseUrl);
            // handle Laravel-style paginated response: first.data.data may be object with .data array
            const payload = first?.data?.data ?? first?.data;
            if (Array.isArray(payload)) {
                return payload;
            }
            if (payload && Array.isArray(payload.data)) {
                let items = payload.data.slice();
                const lastPage = payload.last_page || payload.lastPage || 1;
                if (lastPage > 1) {
                    const sep = baseUrl.includes("?") ? "&" : "?";
                    const requests = [];
                    for (let p = 2; p <= lastPage; p++) {
                        requests.push(Axios.get(`${baseUrl}${sep}page=${p}`));
                    }
                    const rest = await Promise.all(requests);
                    rest.forEach((r) => {
                        const pd = r?.data?.data ?? r?.data;
                        if (Array.isArray(pd)) items = items.concat(pd);
                        else if (pd && Array.isArray(pd.data))
                            items = items.concat(pd.data);
                    });
                }
                return items;
            }
            // fallback: if response root is array or single object
            if (Array.isArray(first?.data)) return first.data;
            return [];
        } catch {
            return [];
        }
    };

    // Single request to the table endpoint to compute total and derive sektor options.
    useEffect(() => {
        const penyaluranKe = formMemoPenyaluran.penyaluran_ke;
        const tahun = formMemoPenyaluran.tahun;

        if (penyaluranKe) {
            const url = `${RouteTJSL.DetailMemoPenyaluranSektor}?penyaluran_ke=${penyaluranKe}&tahun=${tahun}`;
            setTableApiEndpoint(url);
            setLoading(true);

            (async () => {
                try {
                    const allItems = await fetchAllItemsFromEndpoint(url);

                    // derive unique sektor options from returned items (fallback empty)
                    const temas = Array.isArray(allItems)
                        ? Array.from(
                              new Set(
                                  allItems.map((it) => it.tema).filter(Boolean),
                              ),
                          )
                        : [];
                    const sektorOptions = temas.map((t) => ({
                        value: t,
                        label: t,
                    }));
                    setSektorOption(sektorOptions);

                    // compute total anggaran_yang_disetujui from all items
                    const total = Array.isArray(allItems)
                        ? allItems.reduce((sum, item) => {
                              const val = parseFloat(
                                  item.anggaran_yang_disetujui || 0,
                              );
                              return sum + (isNaN(val) ? 0 : val);
                          }, 0)
                        : 0;

                    // Only overwrite jumlah_anggaran_total when API returns a meaningful (>0) total.
                    if (total > 0) {
                        setFormMemoPenyaluran((prev) => ({
                            ...prev,
                            jumlah_anggaran_total: String(total),
                        }));
                    } else {
                        // preserve immediate value or fallback to jumlahAnggaranPerTermin if available
                        setFormMemoPenyaluran((prev) => {
                            if (prev.jumlah_anggaran_total) return prev;
                            const found = jumlahAnggaranPerTermin.find(
                                (item) =>
                                    String(item.penyaluran_ke) ===
                                    String(penyaluranKe),
                            );
                            if (found && found.jumlah_anggaran_total) {
                                return {
                                    ...prev,
                                    jumlah_anggaran_total:
                                        found.jumlah_anggaran_total,
                                };
                            }
                            return prev;
                        });
                    }
                } catch {
                    // on error preserve UX (don't overwrite existing jumlah)
                    setFormMemoPenyaluran((prev) => {
                        if (prev.jumlah_anggaran_total) return prev;
                        const found = jumlahAnggaranPerTermin.find(
                            (item) =>
                                String(item.penyaluran_ke) ===
                                String(penyaluranKe),
                        );
                        if (found && found.jumlah_anggaran_total) {
                            return {
                                ...prev,
                                jumlah_anggaran_total:
                                    found.jumlah_anggaran_total,
                            };
                        }
                        return prev;
                    });
                } finally {
                    setLoading(false);
                }
            })();
        } else {
            setTableApiEndpoint("");
            setSektorOption([]);
            setFormMemoPenyaluran((prev) => ({
                ...prev,
                jumlah_anggaran_total: "0",
            }));
        }
    }, [
        formMemoPenyaluran.penyaluran_ke,
        formMemoPenyaluran.tahun,
        jumlahAnggaranPerTermin,
    ]);

    return (
        <>
            <MainTJSL
                header="Memo Penyaluran"
                title="Daftar Memo Penyaluran"
                secondTitle="Tambah Baru Memo Penyaluran"
                titleLinks={[RouteTJSL.MemoPenyaluran]}
            >
                <CardForm formTitle="Tambah Baru Memo Penyaluran">
                    <div className="row justify-content-center">
                        {/* Tahun Penyaluran is set automatically, so remove dropdown */}
                        <div className="col-6">
                            <InputFormNoMaxNum
                                type="text"
                                label="Tahun Penyaluran"
                                name="tahun"
                                value={formMemoPenyaluran.tahun}
                                readOnly={true}
                            />
                        </div>
                        <div className="col-6">
                            <InputFormNoMaxNum
                                type="text"
                                label="Nomor Memo Payung"
                                name="nomor_memo"
                                value={formMemoPenyaluran.nomor_memo}
                                readOnly={true}
                            />
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <div className="form-group mb-0">
                                <label className={`text-primary-tjsl fs-8 `}>
                                    Memo Penyaluran Ke-
                                    <span style={{ color: "red" }}> *</span>
                                </label>
                                <Select
                                    multi={false}
                                    placeholder="Pilih memo penyaluran ke-"
                                    values={
                                        formMemoPenyaluran.penyaluran_ke
                                            ? [
                                                  {
                                                      value: formMemoPenyaluran.penyaluran_ke,
                                                      label: formMemoPenyaluran.penyaluran_ke,
                                                  },
                                              ]
                                            : []
                                    }
                                    onChange={handlePenyaluranKeChange}
                                    options={assessmentPenyaluranKe
                                        .filter(
                                            (ke) =>
                                                String(ke.tahun) ===
                                                    String(
                                                        formMemoPenyaluran.tahun,
                                                    ) &&
                                                !usedPenyaluranKe.includes(
                                                    String(
                                                        ke.memo_penyaluran_ke,
                                                    ),
                                                ),
                                        )
                                        .map((ke) => ({
                                            value: ke.memo_penyaluran_ke,
                                            label: ke.memo_penyaluran_ke,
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
                                {errors.penyaluran_ke && (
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
                        </div>
                        <div className="col-6">
                            <InputFormNoMaxNum
                                placeholder="Masukkan nomor memo penyaluran"
                                type="text"
                                label="Nomor Memo Penyaluran"
                                onChange={(value) =>
                                    handleMemoPenyaluranChange(
                                        "nomor_memo_penyaluran",
                                    )(value)
                                }
                                name="nomor_memo_penyaluran"
                                value={formMemoPenyaluran.nomor_memo_penyaluran}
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
                                value={
                                    formMemoPenyaluran.perihal_memo_penyaluran
                                }
                                required={true}
                                name="perihal"
                                errorMessage={errors.perihal_memo_penyaluran}
                                onChange={(value) =>
                                    handleMemoPenyaluranChange(
                                        "perihal_memo_penyaluran",
                                    )(value)
                                }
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
                                onChange={(value) =>
                                    handleMemoPenyaluranChange(
                                        "tanggal_memo_penyaluran",
                                    )(value)
                                }
                                value={
                                    formMemoPenyaluran.tanggal_memo_penyaluran
                                }
                                required={true}
                                errorMessage={errors.tanggal_memo_penyaluran}
                            />
                        </div>
                        <div className="col-6">
                            <InputDecimalNumber
                                label="Jumlah Anggaran Total"
                                placeholder="Masukan Jumlah Bantuan Diajukan"
                                name="jumlah_anggaran_total"
                                onChange={(value) =>
                                    handleMemoPenyaluranChange(
                                        "jumlah_anggaran_total",
                                    )(value)
                                }
                                readOnly={true}
                                value={formMemoPenyaluran.jumlah_anggaran_total}
                                errorMessage={errors.jumlah_anggaran_total}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                                withBadge={true}
                            />
                            {errors.jumlah_anggaran_total && (
                                <div
                                    className="fs-10"
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                >
                                    "Jumlah Anggaran Total" dibutuhkan.
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="row mt-3">
                        <div className="col-6">
                            <FileInputForms
                                label="Upload File Memo Penyaluran"
                                placeholder={"Masukkan File Memo Penyaluran"}
                                onChange={(files) =>
                                    handleMemoPenyaluranChange(
                                        "file_memo_penyaluran",
                                    )(files)
                                }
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
                            {formMemoPenyaluran.penyaluran_ke ? (
                                <TableMemoPenyaluran
                                    key={tableApiEndpoint}
                                    columns={TableFilterSektor}
                                    showSearch={true}
                                    toCurrencyColumn={[
                                        "anggaran_yang_disetujui",
                                    ]}
                                    yearFormatColumn={["no_proposal"]}
                                    isPagination={true}
                                    disableButtonAdd={false}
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
                                <DraftButton
                                    data={{
                                        form: (() => {
                                            const { nomor_memo, ...rest } =
                                                formMemoPenyaluran;
                                            return rest;
                                        })(),
                                        status: "Draft",
                                    }}
                                    url={EndPointRouteTJSL.MemoPenyaluranStore}
                                    addClass="ml-2 text-[#00558D]"
                                    requiredFields={["tahun"]}
                                    setFieldError={setFieldError}
                                    disabled={!formMemoPenyaluran.tahun}
                                />
                                <SubmitButton
                                    data={{
                                        form: (() => {
                                            const { nomor_memo, ...rest } =
                                                formMemoPenyaluran;
                                            return rest;
                                        })(),
                                        status: "Selesai",
                                    }}
                                    addClass="ml-2"
                                    requiredFields={[
                                        "tahun",
                                        "penyaluran_ke",
                                        "nomor_memo_penyaluran",
                                        "perihal_memo_penyaluran",
                                        "tanggal_memo_penyaluran",
                                        "file_memo_penyaluran",
                                    ]}
                                    url={EndPointRouteTJSL.MemoPenyaluranStore}
                                    redirectUrl={RouteTJSL.MemoPenyaluran}
                                    setFieldError={setFieldError}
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
