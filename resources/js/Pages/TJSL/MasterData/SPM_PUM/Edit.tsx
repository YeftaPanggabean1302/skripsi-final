import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SPM_PUM/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import InputDecimalNumber from "@/Components/TJSL/Components/Forms/InputDecimalNumber";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { usePage } from "@inertiajs/inertia-react";
import React, { useEffect, useState } from "react";
import Select from "react-dropdown-select";
import TableDetail from "@/Components/TJSL/Components/Table/SPM_PUM/TableDetail";

interface SPM_PUM {
    id?: number;
    proposal_id?: number;
    users_pic_id?: number;
    tahun: string;
    nama_lembaga_penerima_bantuan: string;
    no_proposal: string;
    nama_file_assessment: string;
    nama_pic: string;
    dokument: File[] | null;
    nilai_pencairan?: string | number;
    termin_pencairan?: string;
    program_kegiatan: string;
    sektor_tjsl?: string;
}

const Edit = () => {
    const { props } = usePage();

    const [loading, setLoading] = useState(false);
    const [proposalList, setProposalList] = useState<any>([]);
    const [selectedProposalId, setSelectedProposalId] = useState<
        string | number
    >(null);
    const [formSPM_PUM, setFormSPM_PUM] = useState<SPM_PUM>({
        id: 0,
        proposal_id: 0,
        users_pic_id: 0,
        nama_lembaga_penerima_bantuan: "",
        tahun: "",
        no_proposal: "",
        nama_file_assessment: "",
        program_kegiatan: "",
        nama_pic: "",
        dokument: null,
        nilai_pencairan: "",
        termin_pencairan: "",
        sektor_tjsl: "",
    });
    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        id: null,
        proposal_id: null,
        tahun: null,
        no_proposal: null,
        nama_file_assessment: null,
        nama_pic: null,
        dokument: null,
        nilai_pencairan: null,
        termin_pencairan: null,
        program_kegiatan: null,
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
        if (props.formSPM_PUM) {
            const formSPM_PUMData = props.formSPM_PUM as SPM_PUM;
            setFormSPM_PUM(formSPM_PUMData);
            setSelectedProposalId(formSPM_PUMData.proposal_id);
        }
        if (props.terminData) {
            setTerminData(props.terminData as any[]);
        }
        // Set number of termins based on termin_pencairan if available
        if (
            props.formSPM_PUM &&
            (props.formSPM_PUM as SPM_PUM).termin_pencairan
        ) {
            setNumberOfTermins(
                Number((props.formSPM_PUM as SPM_PUM).termin_pencairan),
            );
        }
    }, [props.proposals, props.formSPM_PUM, props.terminData]);

    // Populate form fields when a proposal is selected
    useEffect(() => {
        if (!selectedProposalId) return;
        const selected = proposalList.find(
            (p) => String(p.value) === String(selectedProposalId),
        );
        if (selected) {
            setFormSPM_PUM((prev) => ({
                ...prev,
                proposal_id: selected.value,
                tahun: selected.data_tahun || "",
                no_proposal: selected.label?.split("|")[0]?.trim() || "",
                nama_lembaga_penerima_bantuan: selected.data_nama_lembaga || "",
                nama_file_assessment: selected.data_nama_assessment || "",
                nilai_pencairan: selected.data_nilai_pencairan || "",
                termin_pencairan: selected.data_termin || "",
                // nama_pic: selected.data_pic_name || "",
                // users_pic_id: selected.data_pic_id || 0,
            }));

            // Only reset terminData if proposal is changed from the original
            if (
                !props.formSPM_PUM ||
                String(selected.value) !==
                    String((props.formSPM_PUM as SPM_PUM).proposal_id)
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
        // Add props.formSPM_PUM as dependency to compare with selected proposal
    }, [selectedProposalId, proposalList, props.formSPM_PUM]);

    const handleSpmPumChange = (key: keyof SPM_PUM) => (value: any) => {
        setFormSPM_PUM((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };

    const handleTerminDataChange = (data) => {
        // Ensure already_upload flag is always present (derived from existing kwitansi if missing)
        setTerminData(data);
        // const enriched = (data || []).map((row) => ({
        //     ...row,
        //     already_upload:
        //         row.already_upload ??
        //         !!(
        //             row.kwitansi &&
        //             ((typeof row.kwitansi === "string" &&
        //                 row.kwitansi.trim() !== "") ||
        //                 row.kwitansi instanceof File ||
        //                 (row.kwitansi &&
        //                     typeof row.kwitansi === "object" &&
        //                     row.kwitansi.name))
        //         ),
        // }));
        // setTerminData(enriched);
    };

    // Add a dedicated file change handler
    const handleFileChange = (selectedFiles: File[] | null) => {
        setFormSPM_PUM((prevState) => ({
            ...prevState,
            dokument: selectedFiles,
        }));
    };

    const statusCheck = terminData.filter(
        (t) =>
            t.kwitansi instanceof File ||
            (typeof t.kwitansi === "string" && t.kwitansi.trim() !== "") ||
            (t.kwitansi && typeof t.kwitansi === "object" && t.kwitansi.name),
    ).length;

    const status = statusCheck === numberOfTermins ? 4 : 3;

    return (
        <>
            <MainTJSL
                header="SPM/PUM"
                title="Daftar SPM/PUM"
                secondTitle={["Lihat Detil SPM/PUM", "Edit SPM/PUM"]}
                titleLinks={[
                    RouteTJSL.SPM_PUM,
                    `${RouteTJSL.DetailSPM_PUM}/${formSPM_PUM.id}`,
                ]}
            >
                <CardForm formTitle="Edit SPM/PUM">
                    <div className="row justify-content-center">
                        <div className="col-6">
                            <InputForm
                                placeholder="Tahun Penyaluran"
                                type="text"
                                label="Tahun Penyaluran"
                                name="tahun"
                                onChange={handleSpmPumChange("tahun")}
                                value={formSPM_PUM.tahun || ""}
                                required={true}
                                errorMessage={errors.tahun}
                                readOnly
                            />
                        </div>
                        <div className="col-6">
                            <InputForm
                                placeholder="Nomor Proposal"
                                type="text"
                                label="Nomor Proposal"
                                name="no_proposal"
                                value={formSPM_PUM.no_proposal || ""}
                                required={true}
                                readOnly
                            />
                        </div>
                    </div>

                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="Nama File Assessment"
                                name="nama_file_assessment"
                                onChange={handleSpmPumChange(
                                    "nama_file_assessment",
                                )}
                                value={formSPM_PUM.nama_file_assessment}
                                required={true}
                                errorMessage={errors.nama_file_assessment}
                                readOnly
                            />
                        </div>

                        <div className="col-6">
                            <InputDecimalNumber
                                placeholder="Masukkan Nilai Pencairan"
                                label="Nilai Pencairan"
                                name="nilai_pencairan"
                                onChange={handleSpmPumChange("nilai_pencairan")}
                                value={formSPM_PUM.nilai_pencairan || ""}
                                required={true}
                                errorMessage={errors.nilai_pencairan}
                                readOnly
                                withBadge={true}
                            />
                        </div>
                    </div>

                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="Program Kegiatan"
                                name="program_kegiatan"
                                onChange={handleSpmPumChange(
                                    "program_kegiatan",
                                )}
                                value={formSPM_PUM.program_kegiatan || ""}
                                required={true}
                                errorMessage={errors.program_kegiatan}
                                readOnly
                            />
                        </div>
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="Sektor TJSL"
                                name="sektor_tjsl"
                                onChange={handleSpmPumChange("sektor_tjsl")}
                                value={formSPM_PUM.sektor_tjsl || ""}
                                required={true}
                                errorMessage={errors.sektor_tjsl}
                                readOnly
                            />
                        </div>
                    </div>

                    <div className="row mt-3">
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="Nama PIC PT SMI"
                                name="nama_pic"
                                onChange={handleSpmPumChange("nama_pic")}
                                value={formSPM_PUM.nama_pic || ""}
                                required={true}
                                errorMessage={errors.nama_pic}
                                readOnly
                            />
                        </div>
                    </div>

                    {/* Only show TableDetail if termin_pencairan is not empty */}
                    {formSPM_PUM.termin_pencairan && (
                        <>
                            <div className="row mt-3">
                                <div className="col-12">
                                    <TableDetail
                                        totalTermin={
                                            formSPM_PUM.nilai_pencairan
                                                ? Number(
                                                      formSPM_PUM.nilai_pencairan,
                                                  )
                                                : 0
                                        }
                                        numberOfRows={numberOfTermins}
                                        onDataChange={handleTerminDataChange}
                                        initialData={terminData}
                                        errorMessage={tableDetailError} // <-- pass error to TableDetail
                                    />
                                </div>
                            </div>
                        </>
                    )}

                    <div className="row justify-content-center mt-4">
                        <div className="col-12">
                            <div className="form-group">
                                <CancelButton />
                                <SubmitButton
                                    data={{
                                        form: formSPM_PUM,
                                        status: status,
                                        terminData: terminData, // Pass terminData for validation
                                    }}
                                    addClass="ml-2"
                                    redirectUrl={RouteTJSL.SPM_PUM}
                                    requiredFields={["no_proposal"]}
                                    url={EndPointRouteTJSL.SPM_PUMUpdate}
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
