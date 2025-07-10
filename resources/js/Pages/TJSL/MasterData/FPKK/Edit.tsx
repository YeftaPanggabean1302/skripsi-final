import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/TJSL/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/FPKK/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";
import InputDecimalNumber from "@/Components/TJSL/Components/Forms/InputDecimalNumber";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { usePage } from "@inertiajs/inertia-react";
import React, { useEffect, useState } from "react";
import Select from "react-dropdown-select";
import TableDetail from "@/Components/TJSL/Components/Table/FPKK/TableDetail";

interface FPKK {
    proposal_id?: number;
    users_pic_id?: number;
    tahun: string;
    nama_lembaga_penerima_bantuan: string;
    no_proposal: string;
    nama_file_assessment: string;
    tanggal_fpkk: string;
    nama_kegiatan: string;
    nama_pic: string;
    dokument: File[] | null;
    nilai_pencairan?: string | number;
    termin_pencairan?: string;
    nama_file_fpkk?: string;
    nomor_fpkk?: string;
}

const Edit = () => {
    const { props } = usePage();

    const [loading, setLoading] = useState(false);
    const [proposalList, setProposalList] = useState<any>([]);
    const [selectedProposalId, setSelectedProposalId] = useState<
        string | number
    >(null);
    const [formFPKK, setFormFPKK] = useState<FPKK>({
        proposal_id: 0,
        users_pic_id: 0,
        nama_lembaga_penerima_bantuan: "",
        tahun: "",
        no_proposal: "",
        nama_file_assessment: "",
        tanggal_fpkk: "",
        nama_kegiatan: "",
        nama_pic: "",
        dokument: null,
        nilai_pencairan: "",
        termin_pencairan: "",
        nama_file_fpkk: "",
        nomor_fpkk: "",
    });
    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        proposal_id: null,
        tahun: null,
        no_proposal: null,
        nama_file_assessment: null,
        tanggal_fpkk: null,
        nama_kegiatan: null,
        nama_pic: null,
        dokument: null,
        nilai_pencairan: null,
        termin_pencairan: null,
        nama_file_fpkk: null,
        nomor_fpkk: null,
    });
    const [terminData, setTerminData] = useState([]);
    const [numberOfTermins, setNumberOfTermins] = useState(3); // Default to 3 rows
    const [tableDetailError, setTableDetailError] = useState<string | null>(
        null,
    );
    const [ProposalEdit, setProposalEdit] = useState(false);

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    // Hydrate initial data from backend
    useEffect(() => {
        setProposalList(props.proposals || []);
        if (props.formFPKK) {
            const formFPKKData = props.formFPKK as FPKK;
            setFormFPKK(formFPKKData);
            setSelectedProposalId(formFPKKData.proposal_id);
        }
        if (props.terminData) {
            setTerminData(props.terminData as any[]);
        }
        // Set number of termins based on termin_pencairan if available
        if (props.formFPKK && (props.formFPKK as FPKK).termin_pencairan) {
            setNumberOfTermins(
                Number((props.formFPKK as FPKK).termin_pencairan),
            );
        }
    }, [props.proposals, props.formFPKK, props.terminData]);

    // Populate form fields when a proposal is selected
    useEffect(() => {
        if (!selectedProposalId) return;
        const selected = proposalList.find(
            (p) => String(p.value) === String(selectedProposalId),
        );
        if (selected) {
            setFormFPKK((prev) => ({
                ...prev,
                proposal_id: selected.value,
                tahun: selected.data_tahun || "",
                no_proposal: selected.label?.split("|")[0]?.trim() || "",
                nama_lembaga_penerima_bantuan: selected.data_nama_lembaga || "",
                nama_file_assessment: selected.data_nama_assessment || "",
                nilai_pencairan: selected.data_nilai_pencairan || "",
                termin_pencairan: selected.data_termin || "",
                nama_pic: selected.data_pic_name || "",
                users_pic_id: selected.data_pic_id || 0,
            }));

            // Only reset terminData if proposal is changed from the original
            if (
                !props.formFPKK ||
                String(selected.value) !==
                    String((props.formFPKK as FPKK).proposal_id)
            ) {
                const terminCount = Number(selected.data_termin) || 0;
                setNumberOfTermins(terminCount);
                setTerminData([]); // Reset terminData so TableDetail re-initializes
            }

            // Reset errors related to proposal selection
            setErrors((prevErrors) => ({
                ...prevErrors,
                proposal_id: null,
                no_proposal: null,
            }));
        }
        // Add props.formFPKK as dependency to compare with selected proposal
    }, [selectedProposalId, proposalList, props.formFPKK]);

    const handleFPKKChange = (key: keyof FPKK) => (value: any) => {
        setFormFPKK((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };

    const handleTerminDataChange = (data) => {
        setTerminData(data);
    };

    // Add a dedicated file change handler
    const handleFileChange = (selectedFiles: File[] | null) => {
        setFormFPKK((prevState) => ({
            ...prevState,
            dokument: selectedFiles,
        }));
    };

    return (
        <>
            <MainTJSL
                header="FPKK"
                title="Daftar FPKK"
                secondTitle={["Lihat Detil FPKK", "Edit FPKK"]}
                titleLinks={[RouteTJSL.Fpkk, `${RouteTJSL.DetailFpkk}/1`]}
            >
                <CardForm formTitle="Edit FPKK">
                    <div className="row justify-content-center">
                        <div className="col-6">
                            <InputForm
                                placeholder="Tahun Penyaluran"
                                type="text"
                                label="Tahun Penyaluran"
                                name="tahun"
                                onChange={handleFPKKChange("tahun")}
                                value={formFPKK.tahun || ""}
                                required={true}
                                errorMessage={errors.tahun}
                                readOnly
                            />
                        </div>
                        <div className="col-6">
                            <div className="form-group mb-0">
                                {ProposalEdit ? (
                                    <>
                                        <label
                                            className={`text-primary-tjsl fs-8 `}
                                        >
                                            <span>{"Nomor Proposal"}</span>
                                            <span style={{ color: "red" }}>
                                                {" "}
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            multi={false}
                                            placeholder="Pilih nomor proposal"
                                            values={
                                                formFPKK.proposal_id
                                                    ? [
                                                          proposalList.find(
                                                              (p) =>
                                                                  String(
                                                                      p.value,
                                                                  ) ===
                                                                  String(
                                                                      formFPKK.proposal_id,
                                                                  ),
                                                          ) || {},
                                                      ]
                                                    : []
                                            }
                                            onChange={(selected) => {
                                                const selectedId =
                                                    selected[0]?.value || null;
                                                setSelectedProposalId(
                                                    selectedId,
                                                );
                                            }}
                                            options={
                                                proposalList ? proposalList : []
                                            }
                                            loading={loading}
                                            clearOnBlur={true}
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
                                            className={`${
                                                errors.no_proposal
                                                    ? "form-control is-invalid"
                                                    : ""
                                            }`}
                                        />
                                        {errors.no_proposal && (
                                            <div
                                                className="fs-10"
                                                style={{
                                                    width: "100%",
                                                    color: "#dc3545",
                                                    marginTop: ".25rem",
                                                    fontSize: "80%",
                                                }}
                                            >
                                                "Nomor Proposal" dibutuhkan.
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <>
                                        <InputForm
                                            placeholder="Nomor Proposal"
                                            type="text"
                                            label="Nomor Proposal"
                                            name="no_proposal"
                                            value={formFPKK.no_proposal || ""}
                                            required={true}
                                            readOnly
                                        />
                                    </>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputForm
                                placeholder="Masukkan nama file FPKK"
                                type="text"
                                label="Nama File Assessment"
                                name="nama_file_assessment"
                                onChange={handleFPKKChange(
                                    "nama_file_assessment",
                                )}
                                value={formFPKK.nama_file_assessment}
                                required={true}
                                errorMessage={errors.nama_file_assessment}
                                readOnly
                            />
                        </div>

                        <div className="col-6">
                            <InputForm
                                placeholder="Masukkan Nama Lembaga Penerima Bantuan"
                                type="text"
                                label="Nama Lembaga Penerima Bantuan"
                                name="nama_lembaga_penerima_bantuan"
                                onChange={handleFPKKChange(
                                    "nama_lembaga_penerima_bantuan",
                                )}
                                value={formFPKK.nama_lembaga_penerima_bantuan}
                                required={true}
                                errorMessage={
                                    errors.nama_lembaga_penerima_bantuan
                                }
                                readOnly
                            />
                        </div>
                    </div>

                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputDecimalNumber
                                placeholder="Masukkan Nilai Pencairan"
                                label="Nilai Pencairan"
                                name="nilai_pencairan"
                                onChange={handleFPKKChange("nilai_pencairan")}
                                value={formFPKK.nilai_pencairan || ""}
                                required={true}
                                errorMessage={errors.nilai_pencairan}
                                readOnly
                                withBadge={true}
                            />
                        </div>
                        <div className="col-6">
                            <InputForm
                                placeholder="Termin Pencairan"
                                type="text"
                                label="Termin Pencairan"
                                name="termin_pencairan"
                                onChange={handleFPKKChange("termin_pencairan")}
                                value={formFPKK.termin_pencairan || ""}
                                required={true}
                                errorMessage={errors.termin_pencairan}
                                readOnly
                            />
                        </div>
                    </div>

                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputForm
                                placeholder="Nama File FPKK"
                                type="text"
                                label="Nama File FPKK"
                                name="nama_file_fpkk"
                                onChange={handleFPKKChange("nama_file_fpkk")}
                                value={formFPKK.nama_file_fpkk || ""}
                                required={true}
                                errorMessage={errors.nama_file_fpkk}
                            />
                        </div>
                        <div className="col-6">
                            <InputForm
                                placeholder="Nomor FPKK"
                                type="text"
                                label="Nomor FPKK"
                                name="nomor_fpkk"
                                onChange={handleFPKKChange("nomor_fpkk")}
                                value={formFPKK.nomor_fpkk || ""}
                                required={true}
                                errorMessage={errors.nomor_fpkk}
                            />
                        </div>
                    </div>

                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputForm
                                placeholder="Tanggal FPKK"
                                type="date"
                                label="Tanggal FPKK"
                                name="tanggal_fpkk"
                                onChange={handleFPKKChange("tanggal_fpkk")}
                                value={formFPKK.tanggal_fpkk || ""}
                                required={true}
                                errorMessage={errors.tanggal_fpkk}
                            />
                        </div>
                        <div className="col-6">
                            <InputForm
                                placeholder="Nama Kegiatan"
                                type="text"
                                label="Nama Kegiatan"
                                name="nama_kegiatan"
                                onChange={handleFPKKChange("nama_kegiatan")}
                                value={formFPKK.nama_kegiatan || ""}
                                required={true}
                                errorMessage={errors.nama_kegiatan}
                            />
                        </div>
                    </div>

                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputForm
                                placeholder="Nama PIC"
                                type="text"
                                label="Nama PIC"
                                name="nama_pic"
                                onChange={handleFPKKChange("nama_pic")}
                                value={formFPKK.nama_pic || ""}
                                required={true}
                                errorMessage={errors.nama_pic}
                                readOnly
                            />
                        </div>
                        <div className="col-6">
                            <FileInputForms
                                label="Upload File FPKK"
                                placeholder={"Masukkan file FPKK"}
                                onChange={handleFileChange}
                                acceptTypes={"pdf"}
                                required={true}
                                errorMessage={errors.dokument}
                                addClassLabel="text-primary-tjsl fs-8"
                                addClassFile="fs-9"
                                value={formFPKK.dokument ?? []} // <-- ensure value is always array
                                multiple={false}
                            />
                        </div>
                    </div>

                    {/* Only show TableDetail if termin_pencairan is not empty */}
                    {formFPKK.termin_pencairan && (
                        <>
                            <div
                                className="col-12 px-1 mb-1 text-center"
                                style={{
                                    overflow: "hidden",
                                    paddingLeft: "1.1em",
                                }}
                            >
                                <svg
                                    width="100%"
                                    height="1"
                                    viewBox="0.5 0 90 1.6"
                                    preserveAspectRatio="none"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <line
                                        y1="0.5"
                                        x2="100"
                                        y2="0.5"
                                        stroke="#C6C6C9"
                                        strokeDasharray="1 1"
                                    />
                                </svg>
                            </div>

                            <div className="row mt-3">
                                <div className="col-12">
                                    <TableDetail
                                        totalTermin={
                                            formFPKK.nilai_pencairan
                                                ? Number(
                                                      formFPKK.nilai_pencairan,
                                                  )
                                                : 0
                                        }
                                        numberOfRows={numberOfTermins}
                                        onDataChange={handleTerminDataChange}
                                        initialData={terminData}
                                    />
                                </div>
                            </div>

                            {/* Show error below TableDetail if exists */}
                            {tableDetailError && (
                                <div
                                    className="fs-10"
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                        textAlign: "left",
                                    }}
                                >
                                    {tableDetailError}
                                </div>
                            )}
                        </>
                    )}

                    <div className="row justify-content-center mt-4">
                        <div className="col-12">
                            <div className="form-group">
                                <CancelButton />
                                <DraftButton
                                    data={{
                                        form: formFPKK,
                                        status: 2, // Assuming 3 is the status for "Draft"
                                    }}
                                    url={EndPointRouteTJSL.fpkkStore}
                                    addClass="ml-2"
                                    requiredFields={["no_proposal"]}
                                    setFieldError={setFieldError}
                                />
                                <SubmitButton
                                    data={{
                                        form: formFPKK,
                                        status: 4, // Assuming 4 is the status for "Diterima"
                                        terminData: terminData, // Pass terminData for validation
                                    }}
                                    addClass="ml-2"
                                    redirectUrl={RouteTJSL.Fpkk}
                                    requiredFields={[
                                        "no_proposal",
                                        "nama_file_fpkk",
                                        "nomor_fpkk",
                                        "tanggal_fpkk",
                                        "nama_kegiatan",
                                        "dokument",
                                    ]}
                                    url={EndPointRouteTJSL.fpkkStore}
                                    setFieldError={setFieldError}
                                    onTableDetailError={setTableDetailError} // New prop for error callback
                                />
                            </div>
                        </div>
                    </div>
                </CardForm>
            </MainTJSL>
        </>
    );
};

export default Edit;
