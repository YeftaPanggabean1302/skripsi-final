import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React, { useEffect, useState } from "react";
import Select from "react-dropdown-select";
import styled from "@emotion/styled";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/Notifikasi/DraftButton";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/Notifikasi/SubmitButton";
import "../../../../../../resources/css/custom-dropdown.css";
import { usePage } from "@inertiajs/inertia-react";
import { set } from "lodash";

// Update the Form interface to include all needed properties
interface Form {
    media?: string;
    modul?: string;
    trigger?: string;
    schedule?: string;
    due?: string | string[];
    subject?: string;
    to?: string;
    cc?: string;
    bcc?: string;
    message?: string;
}

interface PageProps {
    form?: Form;
}

const Edit = () => {
    // Cast usePage() result to include our custom props
    const { props } = usePage();

    const [selectedMedia, setSelectedMedia] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedDueDateWeeklySystem, setSelectedDueDateWeeklySystem] =
        useState([]);
    const [selectedDueDateWeeklyEmail, setSelectedDueDateWeeklyEmail] =
        useState([]);
    const [selectedDueDateMonthlySystem, setSelectedDueDateMonthlySystem] =
        useState([]);
    const [selectedDueDateMonthlyEmail, setSelectedDueDateMonthlyEmail] =
        useState([]);

    const [formState, setFormState] = useState({
        media: [],
        email: [
            {
                modul: "",
                status: "",
                trigger: "",
                schedule: "",
                due_date: "",
                subject: "",
                to: "",
                cc: "",
                bcc: "",
                body_email: "",
            },
        ],
        system: [
            {
                modul: "",
                trigger: "",
                schedule: "",
                due_date: "",
                subject: "",
                body_notifikasi: "",
            },
        ],
    });

    const [errors, setErrors] = useState({
        media: false,
        email: [
            {
                modul: "",
                status: "",
                trigger: "",
                schedule: "",
                due_date: "",
                subject: "",
                to: "",
                cc: "",
                bcc: "",
                body_email: "",
            },
        ],
        system: [
            {
                modul: "",
                status: "",
                trigger: "",
                schedule: "",
                due_date: "",
                subject: "",
                body_notifikasi: "",
            },
        ],
    });

    const [activeTab, setActiveTab] = useState("informasi_email");

    // Add this useEffect to populate form with existing data
    useEffect(() => {
        if (props.form) {
            const form: Form = props.form;

            // Set media
            if (form.media) {
                const mediaValue = {
                    label:
                        form.media.charAt(0).toUpperCase() +
                        form.media.slice(1),
                    value: form.media,
                };
                setSelectedMedia([mediaValue]);

                // Set active tab based on media
                if (form.media === "system") {
                    setActiveTab("informasi_system");
                } else {
                    setActiveTab("informasi_email");
                }

                // Update form state with media
                setFormState((prev) => ({
                    ...prev,
                    media: [mediaValue],
                }));
            }

            // If form has data for email
            if (form.media === "email" || form.to || form.cc || form.bcc) {
                setFormState((prev) => ({
                    ...prev,
                    email: [
                        {
                            modul: form.modul || "",
                            status: "",
                            trigger: form.trigger || "",
                            schedule: form.schedule || "",
                            due_date: Array.isArray(form.due)
                                ? ""
                                : form.due || "",
                            subject: form.subject || "",
                            to: form.to || "",
                            cc: form.cc || "",
                            bcc: form.bcc || "",
                            body_email: form.message || "",
                        },
                    ],
                }));

                // Handle due date for weekly schedule
                if (form.schedule === "weekly" && Array.isArray(form.due)) {
                    const weeklyDueOptions = form.due.map((day) => ({
                        label: day.charAt(0).toUpperCase() + day.slice(1),
                        value: day,
                    }));
                    setSelectedDueDateWeeklyEmail(weeklyDueOptions);
                }

                // Handle due date for monthly schedule
                if (form.schedule === "monthly" && Array.isArray(form.due)) {
                    const monthlyDueOptions = form.due.map((day) => ({
                        label: day,
                        value: day,
                    }));
                    setSelectedDueDateMonthlyEmail(monthlyDueOptions);
                }

                // Handle due date for daily schedule
                if (form.schedule === "d+" || form.schedule === "d-") {
                    setFormState((prev) => ({
                        ...prev,
                        email: [
                            {
                                ...prev.email[0],
                                due_date: form.due[0] || "",
                            },
                        ],
                    }));
                }
            }

            // If form has data for system
            if (form.media === "system") {
                setFormState((prev) => ({
                    ...prev,
                    system: [
                        {
                            modul: form.modul || "",
                            trigger: form.trigger || "",
                            schedule: form.schedule || "",
                            due_date: Array.isArray(form.due)
                                ? ""
                                : form.due || "",
                            subject: form.subject || "",
                            body_notifikasi: form.message || "",
                        },
                    ],
                }));

                // Handle due date for weekly schedule
                if (form.schedule === "weekly" && Array.isArray(form.due)) {
                    const weeklyDueOptions = form.due.map((day) => ({
                        label: day.charAt(0).toUpperCase() + day.slice(1),
                        value: day,
                    }));
                    setSelectedDueDateWeeklySystem(weeklyDueOptions);
                }

                // Handle due date for monthly schedule
                if (form.schedule === "monthly" && Array.isArray(form.due)) {
                    const monthlyDueOptions = form.due.map((day) => ({
                        label: day,
                        value: day,
                    }));
                    setSelectedDueDateMonthlySystem(monthlyDueOptions);
                }

                // Handle due date for daily schedule
                if (form.schedule === "d+" || form.schedule === "d-") {
                    setFormState((prev) => ({
                        ...prev,
                        system: [
                            {
                                ...prev.system[0],
                                due_date: form.due[0] || "",
                            },
                        ],
                    }));
                }
            }
        }
    }, [props.form]);

    const handleTabClick = (tab: string) => {
        setActiveTab(tab);
    };

    const handleChange = (field: string) => (value: any) => {
        setFormState((prevState) => {
            const newState = { ...prevState };
            if (field === "media") {
                const selectedValues = value.map((item: any) => item.value);
                if (selectedValues.includes("system")) {
                    setActiveTab("informasi_system");
                } else if (selectedValues.includes("email")) {
                    setActiveTab("informasi_email");
                }
                newState.media = value;
            } else if (field.startsWith("email.")) {
                const emailField = field.split(".")[1];
                newState.email[0][emailField] = value;
            } else if (field.startsWith("system.")) {
                const systemField = field.split(".")[1];
                newState.system[0][systemField] = value;
            }
            return newState;
        });

        console.log("Form State:", formState);
    };

    const StyledItem = styled.div`
        padding: 10px;
        color: #555;
        border-radius: 3px;
        margin: 3px;
        cursor: pointer;
        > div {
            display: flex;
            align-items: center;
        }

        input {
            margin-right: 10px;
        }

        :hover {
            background: #f2f2f2;
        }
    `;

    const mediaOptions = [
        { label: "System", value: "system" },
        { label: "Email", value: "email" },
    ];

    const moduleOptions = [
        { value: "covenant", label: "Covenant" },
        { value: "assessment", label: "Assessment" },
        { value: "memo_penyaluran", label: "Memo Penyaluran" },
        { value: "verifikasi", label: "Verifikasi" },
        { value: "pks", label: "PKS" },
        { value: "fpkk", label: "FPKK" },
        { value: "spm_pum", label: "SPM/PUM" },
    ];

    // Function to get schedule options based on trigger
    const getScheduleOptions = (trigger: string) => {
        if (trigger === "general") {
            return [
                { label: "Weekly", value: "weekly" },
                { label: "Monthly", value: "monthly" },
            ];
        }

        // Return only d+ and d- for specific triggers
        if (trigger === "sebelum_jatuh_tempo") {
            return [{ label: "D-", value: "d-" }];
        }

        // Return only d+ for specific triggers
        if (trigger === "draft" || trigger === "selesai") {
            return [{ label: "D+", value: "d+" }];
        }

        // For other triggers, return all options
        return [
            { label: "D+", value: "d+" },
            { label: "D-", value: "d-" },
            { label: "Weekly", value: "weekly" },
            { label: "Monthly", value: "monthly" },
        ];
    };

    // Custom due date options for covenant + sebelum_jatuh_tempo
    const covenantSebelumJatuhTempoDueDateOptions = [
        { label: "30", value: "30" },
        { label: "15", value: "15" },
        { label: "7", value: "7" },
    ];

    const dueDateDailyOptions = [
        { label: "1", value: "1" },
        { label: "2", value: "2" },
        { label: "3", value: "3" },
        { label: "4", value: "4" },
        { label: "5", value: "5" },
    ];

    const dueDateWeeklyOptions = [
        { label: "Senin", value: "senin" },
        { label: "Selasa", value: "selasa" },
        { label: "Rabu", value: "rabu" },
        { label: "Kamis", value: "kamis" },
        { label: "Jumat", value: "jumat" },
    ];

    const dueDateMonthlyOptions = [
        { label: "1", value: "1" },
        { label: "2", value: "2" },
        { label: "3", value: "3" },
        { label: "4", value: "4" },
        { label: "5", value: "5" },
        { label: "6", value: "6" },
        { label: "7", value: "7" },
        { label: "8", value: "8" },
        { label: "9", value: "9" },
        { label: "10", value: "10" },
        { label: "11", value: "11" },
        { label: "12", value: "12" },
        { label: "13", value: "13" },
        { label: "14", value: "14" },
        { label: "15", value: "15" },
        { label: "16", value: "16" },
        { label: "17", value: "17" },
        { label: "18", value: "18" },
        { label: "19", value: "19" },
        { label: "20", value: "20" },
        { label: "21", value: "21" },
        { label: "22", value: "22" },
        { label: "23", value: "23" },
        { label: "24", value: "24" },
        { label: "25", value: "25" },
        { label: "26", value: "26" },
        { label: "27", value: "27" },
        { label: "28", value: "28" },
        { label: "29", value: "29" },
        { label: "30", value: "30" },
    ];

    const statusOptions = [
        { label: "General", value: "general" },
        { label: "Status Draft", value: "draft" },
        { label: "Status Selesai", value: "selesai" },
    ];

    const statusOptionsCovenants = [
        { label: "General", value: "general" },
        { label: "Sebelum Jatuh Tempo", value: "sebelum_jatuh_tempo" },
        { label: "Jatuh Tempo", value: "jatuh_tempo" },
        { label: "Sudah Jatuh Tempo", value: "sudah_jatuh_tempo" }, // added
        { label: "Disetujui", value: "disetujui" },
        { label: "Ditolak", value: "ditolak" },
        { label: "Upload Reminder", value: "upload_reminder" },
    ];

    const isExcludedTrigger = (trigger: string) => {
        return (
            trigger === "disetujui" ||
            trigger === "ditolak" ||
            trigger === "upload_reminder" ||
            trigger === "jatuh_tempo" ||
            trigger === "sudah_jatuh_tempo" // treat same as jatuh_tempo
        );
    };

    // Reset email schedule if trigger changes and current schedule is not compatible
    useEffect(() => {
        if (
            formState.email[0].trigger === "general" &&
            (formState.email[0].schedule === "d+" ||
                formState.email[0].schedule === "d-")
        ) {
            setFormState((prev) => ({
                ...prev,
                email: [
                    {
                        ...prev.email[0],
                        schedule: "",
                    },
                ],
            }));
        } else if (
            (formState.email[0].trigger === "sebelum_jatuh_tempo" ||
                formState.email[0].trigger === "jatuh_tempo" ||
                formState.email[0].trigger === "draft" ||
                formState.email[0].trigger === "selesai") &&
            (formState.email[0].schedule === "weekly" ||
                formState.email[0].schedule === "monthly")
        ) {
            setFormState((prev) => ({
                ...prev,
                email: [
                    {
                        ...prev.email[0],
                        schedule: "",
                    },
                ],
            }));
        }
    }, [formState.email[0].trigger]);

    // Reset system schedule if trigger changes and current schedule is not compatible
    useEffect(() => {
        if (
            formState.system[0].trigger === "general" &&
            (formState.system[0].schedule === "d+" ||
                formState.system[0].schedule === "d-")
        ) {
            setFormState((prev) => ({
                ...prev,
                system: [
                    {
                        ...prev.system[0],
                        schedule: "",
                    },
                ],
            }));
        } else if (
            (formState.system[0].trigger === "sebelum_jatuh_tempo" ||
                formState.system[0].trigger === "jatuh_tempo" ||
                formState.system[0].trigger === "draft" ||
                formState.system[0].trigger === "selesai") &&
            (formState.system[0].schedule === "weekly" ||
                formState.system[0].schedule === "monthly")
        ) {
            setFormState((prev) => ({
                ...prev,
                system: [
                    {
                        ...prev.system[0],
                        schedule: "",
                    },
                ],
            }));
        }
    }, [formState.system[0].trigger]);

    useEffect(() => {
        // Clear media error when media is selected
        if (formState.media.length > 0) {
            setErrors((prev) => ({ ...prev, media: false }));
        }
    }, [formState.media]);

    useEffect(() => {
        // Clear email errors when values are filled
        const email = formState.email[0];
        const newErrors = { ...errors };

        if (email.modul) newErrors.email[0].modul = "";
        if (email.trigger) newErrors.email[0].trigger = "";

        // Only validate schedule and due_date if not disetujui/ditolak
        if (!isExcludedTrigger(email.trigger)) {
            if (email.schedule) newErrors.email[0].schedule = "";
            if (email.due_date) newErrors.email[0].due_date = "";
        } else {
            // Clear errors when trigger is disetujui/ditolak
            newErrors.email[0].schedule = "";
            newErrors.email[0].due_date = "";
        }

        if (email.subject) newErrors.email[0].subject = "";
        if (email.body_email && email.body_email !== "<p><br></p>")
            newErrors.email[0].body_email = "";

        setErrors(newErrors);
    }, [formState.email[0]]);

    useEffect(() => {
        // Clear system errors when values are filled
        const system = formState.system[0];
        const newErrors = { ...errors };

        if (system.modul) newErrors.system[0].modul = "";
        if (system.trigger) newErrors.system[0].trigger = "";

        // Only validate schedule and due_date if not disetujui/ditolak
        if (!isExcludedTrigger(system.trigger)) {
            if (system.schedule) newErrors.system[0].schedule = "";
            if (system.due_date) newErrors.system[0].due_date = "";
        } else {
            // Clear errors when trigger is disetujui/ditolak
            newErrors.system[0].schedule = "";
            newErrors.system[0].due_date = "";
        }

        if (system.subject) newErrors.system[0].subject = "";
        if (system.body_notifikasi && system.body_notifikasi !== "<p><br></p>")
            newErrors.system[0].body_notifikasi = "";

        setErrors(newErrors);
    }, [formState.system[0]]);

    // Update these useEffect hooks to fix the due date validation issue
    useEffect(() => {
        if (
            selectedDueDateWeeklyEmail.length > 0 &&
            formState.email[0].schedule === "weekly"
        ) {
            setErrors((prev) => {
                const newErrors = { ...prev };
                newErrors.email[0].due_date = "";
                return newErrors;
            });
        }
    }, [selectedDueDateWeeklyEmail, formState.email[0].schedule]);

    useEffect(() => {
        if (
            selectedDueDateMonthlyEmail.length > 0 &&
            formState.email[0].schedule === "monthly"
        ) {
            setErrors((prev) => {
                const newErrors = { ...prev };
                newErrors.email[0].due_date = "";
                return newErrors;
            });
        }
    }, [selectedDueDateMonthlyEmail, formState.email[0].schedule]);

    useEffect(() => {
        if (
            selectedDueDateWeeklySystem.length > 0 &&
            formState.system[0].schedule === "weekly"
        ) {
            setErrors((prev) => {
                const newErrors = { ...prev };
                newErrors.system[0].due_date = "";
                return newErrors;
            });
        }
    }, [selectedDueDateWeeklySystem, formState.system[0].schedule]);

    useEffect(() => {
        if (
            selectedDueDateMonthlySystem.length > 0 &&
            formState.system[0].schedule === "monthly"
        ) {
            setErrors((prev) => {
                const newErrors = { ...prev };
                newErrors.system[0].due_date = "";
                return newErrors;
            });
        }
    }, [selectedDueDateMonthlySystem, formState.system[0].schedule]);

    function setFieldError(field: string, message: string): void {
        setErrors((prevErrors) => {
            const newErrors = { ...prevErrors };
            if (field.startsWith("email.")) {
                const emailField = field.split(".")[1];
                newErrors.email[0][emailField] = message;
            } else if (field.startsWith("system.")) {
                const systemField = field.split(".")[1];
                newErrors.system[0][systemField] = message;
            } else {
                newErrors[field] = message;
            }
            return newErrors;
        });
    }

    return (
        <MainPUMK
            header="Notifikasi"
            title="Data Notifikasi"
            secondTitle="Edit Baru Notifikasi"
            titleLinks={[RoutePUMK.Notifikasi]}
        >
            <CardForm formTitle="Edit Notifikasi">
                <div className="col-12">
                    <div className="form-group mb-0">
                        <label className="text-primary-pumk fs-8">
                            <span>Media</span>
                            <span style={{ color: "red" }}> *</span>
                        </label>
                        <Select
                            multi
                            placeholder="Pilih Media"
                            values={selectedMedia}
                            onChange={(selected) =>
                                handleChange("media")(selected)
                            }
                            options={mediaOptions}
                            required={true}
                            loading={loading}
                            clearOnBlur={true}
                            color="#E3EDFF"
                            style={{
                                borderRadius: "8px",
                                color: "#000",
                                opacity: "1",
                                backgroundColor: "#fff",
                            }}
                            disabled={true}
                            className={`px-2 fs-8 ${
                                errors.media ? "form-control is-invalid" : ""
                            }`}
                            itemRenderer={({ item, methods }) => (
                                <StyledItem>
                                    {item.disabled ? (
                                        <div aria-disabled>{item.label}</div>
                                    ) : (
                                        <div
                                            onClick={() =>
                                                methods.addItem(item)
                                            }
                                        >
                                            <input
                                                onChange={() =>
                                                    methods.addItem(item)
                                                }
                                                type="checkbox"
                                                checked={methods.isSelected(
                                                    item,
                                                )}
                                            />{" "}
                                            {item.label}
                                        </div>
                                    )}
                                </StyledItem>
                            )}
                        />
                        {errors.media && (
                            <div
                                style={{
                                    width: "100%",
                                    color: "#dc3545",
                                    marginTop: ".25rem",
                                    fontSize: "80%",
                                }}
                                className="fs-10"
                            >
                                "Media" dibutuhkan.
                            </div>
                        )}
                    </div>
                </div>
                {formState.media.length > 0 && (
                    <>
                        <div className="col-12" id="formNotification">
                            <div className="tabbable-line mt-4">
                                <ul className="nav nav-tabs ">
                                    {formState.media.length > 1 ||
                                    formState.media.some(
                                        (m) => m.value === "email",
                                    ) ? (
                                        <li
                                            onClick={() =>
                                                handleTabClick(
                                                    "informasi_email",
                                                )
                                            }
                                            className={
                                                activeTab === "informasi_email"
                                                    ? "active"
                                                    : ""
                                            }
                                        >
                                            <a
                                                className="fs-8"
                                                href="#tab_default_1"
                                                data-toggle="tab"
                                            >
                                                {activeTab ===
                                                "informasi_email" ? (
                                                    <b>Informasi Email</b>
                                                ) : (
                                                    "Informasi Email"
                                                )}
                                            </a>
                                        </li>
                                    ) : null}
                                    {formState.media.length > 1 ||
                                    formState.media.some(
                                        (m) => m.value === "system",
                                    ) ? (
                                        <li
                                            onClick={() =>
                                                handleTabClick(
                                                    "informasi_system",
                                                )
                                            }
                                            className={
                                                activeTab === "informasi_system"
                                                    ? "active"
                                                    : ""
                                            }
                                        >
                                            <a
                                                className="fs-8"
                                                href="#tab_default_2"
                                                data-toggle="tab"
                                            >
                                                {activeTab ===
                                                "informasi_system" ? (
                                                    <b>Informasi System</b>
                                                ) : (
                                                    "Informasi System"
                                                )}
                                            </a>
                                        </li>
                                    ) : null}
                                </ul>
                                <div className="tab-content">
                                    <div
                                        className={`tab-pane ${
                                            activeTab == "informasi_email"
                                                ? "active"
                                                : ""
                                        }`}
                                        id="tab_default_1"
                                    >
                                        <div className="col-6 pl-0">
                                            <SelectForm
                                                label="Modul"
                                                items={moduleOptions}
                                                onChange={handleChange(
                                                    "email.modul",
                                                )}
                                                required={true}
                                                value={formState.email[0].modul}
                                                errorMessage={
                                                    errors.email[0].modul
                                                }
                                            />
                                        </div>

                                        <div className="col-6 pr-0">
                                            <SelectForm
                                                label="Trigger"
                                                items={
                                                    formState.email[0].modul ===
                                                    "covenant"
                                                        ? statusOptionsCovenants
                                                        : statusOptions
                                                }
                                                onChange={handleChange(
                                                    "email.trigger",
                                                )}
                                                required={true}
                                                value={
                                                    formState.email[0].trigger
                                                }
                                                errorMessage={
                                                    errors.email[0].trigger
                                                }
                                            />
                                        </div>

                                        <div className="col-6 pl-0 mt-2">
                                            {!isExcludedTrigger(
                                                formState.email[0].trigger,
                                            ) && (
                                                <SelectForm
                                                    label="Schedule"
                                                    items={getScheduleOptions(
                                                        formState.email[0]
                                                            .trigger,
                                                    )}
                                                    onChange={handleChange(
                                                        "email.schedule",
                                                    )}
                                                    required={
                                                        !isExcludedTrigger(
                                                            formState.email[0]
                                                                .trigger,
                                                        )
                                                    }
                                                    value={
                                                        formState.email[0]
                                                            .schedule
                                                    }
                                                    errorMessage={
                                                        errors.email[0].schedule
                                                    }
                                                    disabled={isExcludedTrigger(
                                                        formState.email[0]
                                                            .trigger,
                                                    )}
                                                />
                                            )}
                                        </div>

                                        <div className="col-6 pr-0 mt-2">
                                            {!isExcludedTrigger(
                                                formState.email[0].trigger,
                                            ) &&
                                                (formState.email[0].schedule ===
                                                    "d+" ||
                                                formState.email[0].schedule ===
                                                    "d-" ||
                                                formState.email[0].schedule ===
                                                    "" ? (
                                                    <SelectForm
                                                        label="Due Date"
                                                        items={
                                                            formState.email[0]
                                                                .modul ===
                                                                "covenant" &&
                                                            formState.email[0]
                                                                .trigger ===
                                                                "sebelum_jatuh_tempo"
                                                                ? covenantSebelumJatuhTempoDueDateOptions
                                                                : dueDateDailyOptions
                                                        }
                                                        onChange={handleChange(
                                                            "email.due_date",
                                                        )}
                                                        required={
                                                            !isExcludedTrigger(
                                                                formState
                                                                    .email[0]
                                                                    .trigger,
                                                            )
                                                        }
                                                        value={
                                                            formState.email[0]
                                                                .due_date
                                                        }
                                                        errorMessage={
                                                            errors.email[0]
                                                                .due_date
                                                        }
                                                        disabled={isExcludedTrigger(
                                                            formState.email[0]
                                                                .trigger,
                                                        )}
                                                    />
                                                ) : null)}

                                            {!isExcludedTrigger(
                                                formState.email[0].trigger,
                                            ) &&
                                                formState.email[0].schedule ===
                                                    "weekly" && (
                                                    <div className="form-group mb-0">
                                                        <label className="text-primary-pumk fs-8">
                                                            <span>
                                                                Due Date
                                                            </span>
                                                            <span
                                                                style={{
                                                                    color: "red",
                                                                }}
                                                            >
                                                                {" "}
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            multi
                                                            placeholder="Due Date"
                                                            values={
                                                                selectedDueDateWeeklyEmail
                                                            }
                                                            onChange={(
                                                                selected,
                                                            ) => {
                                                                setSelectedDueDateWeeklyEmail(
                                                                    selected,
                                                                );
                                                                handleChange(
                                                                    "email.due_date",
                                                                )(selected);
                                                                if (
                                                                    selected.length >
                                                                    0
                                                                ) {
                                                                    setErrors(
                                                                        (
                                                                            prev,
                                                                        ) => {
                                                                            const newErrors =
                                                                                {
                                                                                    ...prev,
                                                                                };
                                                                            newErrors.email[0].due_date =
                                                                                "";
                                                                            return newErrors;
                                                                        },
                                                                    );
                                                                }
                                                            }}
                                                            options={
                                                                dueDateWeeklyOptions
                                                            }
                                                            required={
                                                                !isExcludedTrigger(
                                                                    formState
                                                                        .email[0]
                                                                        .trigger,
                                                                )
                                                            }
                                                            loading={loading}
                                                            clearOnBlur={true}
                                                            color="#E3EDFF"
                                                            style={{
                                                                borderRadius:
                                                                    "8px",
                                                                color: "#000",
                                                                opacity: "1",
                                                                backgroundColor:
                                                                    "#fff",
                                                                width: "100%",
                                                            }}
                                                            className={`px-2 fs-8 ${
                                                                errors.email[0]
                                                                    .due_date
                                                                    ? "form-control is-invalid"
                                                                    : ""
                                                            }`}
                                                        />
                                                        {errors.email[0]
                                                            .due_date && (
                                                            <div
                                                                style={{
                                                                    width: "100%",
                                                                    color: "#dc3545",
                                                                    marginTop:
                                                                        ".25rem",
                                                                    fontSize:
                                                                        "80%",
                                                                }}
                                                                className="fs-10"
                                                            >
                                                                {
                                                                    errors
                                                                        .email[0]
                                                                        .due_date
                                                                }
                                                            </div>
                                                        )}
                                                    </div>
                                                )}

                                            {!isExcludedTrigger(
                                                formState.email[0].trigger,
                                            ) &&
                                                formState.email[0].schedule ===
                                                    "monthly" && (
                                                    <div className="form-group mb-0">
                                                        <label className="text-primary-pumk fs-8">
                                                            <span>
                                                                Due Date
                                                            </span>
                                                            <span
                                                                style={{
                                                                    color: "red",
                                                                }}
                                                            >
                                                                {" "}
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            multi
                                                            placeholder="Due Date"
                                                            values={
                                                                selectedDueDateMonthlyEmail
                                                            }
                                                            onChange={(
                                                                selected,
                                                            ) => {
                                                                setSelectedDueDateMonthlyEmail(
                                                                    selected,
                                                                );
                                                                handleChange(
                                                                    "email.due_date",
                                                                )(selected);
                                                                if (
                                                                    selected.length >
                                                                    0
                                                                ) {
                                                                    setErrors(
                                                                        (
                                                                            prev,
                                                                        ) => {
                                                                            const newErrors =
                                                                                {
                                                                                    ...prev,
                                                                                };
                                                                            newErrors.email[0].due_date =
                                                                                "";
                                                                            return newErrors;
                                                                        },
                                                                    );
                                                                }
                                                            }}
                                                            options={
                                                                dueDateMonthlyOptions
                                                            }
                                                            required={
                                                                !isExcludedTrigger(
                                                                    formState
                                                                        .email[0]
                                                                        .trigger,
                                                                )
                                                            }
                                                            loading={loading}
                                                            clearOnBlur={true}
                                                            color="#E3EDFF"
                                                            style={{
                                                                borderRadius:
                                                                    "8px",
                                                                color: "#000",
                                                                opacity: "1",
                                                                backgroundColor:
                                                                    "#fff",
                                                                width: "100%",
                                                            }}
                                                            className={`px-2 fs-8 ${
                                                                errors.email[0]
                                                                    .due_date
                                                                    ? "form-control is-invalid"
                                                                    : ""
                                                            }`}
                                                        />
                                                        {errors.email[0]
                                                            .due_date && (
                                                            <div
                                                                style={{
                                                                    width: "100%",
                                                                    color: "#dc3545",
                                                                    marginTop:
                                                                        ".25rem",
                                                                    fontSize:
                                                                        "80%",
                                                                }}
                                                                className="fs-10"
                                                            >
                                                                {
                                                                    errors
                                                                        .email[0]
                                                                        .due_date
                                                                }
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                        </div>

                                        <div className="col-12 px-0 mt-2">
                                            <InputForm
                                                type="text"
                                                label="Subject"
                                                placeholder="Masukan Judul / Subject Email"
                                                name="subject"
                                                onChange={handleChange(
                                                    "email.subject",
                                                )}
                                                value={
                                                    formState.email[0].subject
                                                }
                                                errorMessage={
                                                    errors.email[0].subject
                                                }
                                                maxLength={250}
                                                required
                                            />
                                        </div>

                                        <div className="col-12 mt-2 px-0">
                                            <InputForm
                                                type="text"
                                                label="To"
                                                placeholder="Masukan Email Penerima"
                                                name="to"
                                                onChange={handleChange(
                                                    "email.to",
                                                )}
                                                value={formState.email[0].to}
                                                errorMessage={
                                                    errors.email[0].to
                                                }
                                                maxLength={250}
                                                required
                                            />
                                        </div>

                                        <div className="col-12 mt-2 px-0">
                                            <InputForm
                                                type="text"
                                                label="CC"
                                                placeholder="Masukan Email Penerima Cc"
                                                name="cc"
                                                onChange={handleChange(
                                                    "email.cc",
                                                )}
                                                value={formState.email[0].cc}
                                                errorMessage={
                                                    errors.email[0].cc
                                                }
                                                maxLength={250}
                                                required
                                            />
                                        </div>

                                        <div className="col-12 mt-2 px-0">
                                            <InputForm
                                                type="text"
                                                label="BCC"
                                                placeholder="Masukan Email Penerima Bcc"
                                                name="bcc"
                                                onChange={handleChange(
                                                    "email.bcc",
                                                )}
                                                value={formState.email[0].bcc}
                                                errorMessage={
                                                    errors.email[0].bcc
                                                }
                                                maxLength={250}
                                                required
                                            />
                                        </div>

                                        <div className="col-12 mt-2 px-0">
                                            <div className="form-group mb-0">
                                                <label className="text-primary-pumk fs-8">
                                                    <span>Isi Notifikasi</span>
                                                    <span
                                                        style={{ color: "red" }}
                                                    >
                                                        {" "}
                                                        *
                                                    </span>
                                                </label>
                                                <ReactQuill
                                                    theme="snow"
                                                    value={
                                                        formState.email[0]
                                                            .body_email
                                                    }
                                                    onChange={(value) => {
                                                        handleChange(
                                                            "email.body_email",
                                                        )(value);

                                                        // Clear error message if content is not empty
                                                        if (
                                                            value &&
                                                            value !==
                                                                "<p><br></p>"
                                                        ) {
                                                            setErrors(
                                                                (prev) => {
                                                                    const newErrors =
                                                                        {
                                                                            ...prev,
                                                                        };
                                                                    newErrors.email[0].body_email =
                                                                        "";
                                                                    return newErrors;
                                                                },
                                                            );
                                                        }
                                                    }}
                                                    modules={{
                                                        toolbar: [
                                                            [
                                                                {
                                                                    font: [
                                                                        "Poppins",
                                                                        "Arial",
                                                                    ],
                                                                },
                                                            ],
                                                            [{ size: [] }],
                                                            [
                                                                "bold",
                                                                "italic",
                                                                "underline",
                                                                "strike",
                                                                "blockquote",
                                                            ],
                                                            [
                                                                {
                                                                    list: "ordered",
                                                                },
                                                            ],
                                                            ["link", "image"],
                                                            ["clean"],
                                                        ],
                                                    }}
                                                    formats={[
                                                        "header",
                                                        "font",
                                                        "size",
                                                        "bold",
                                                        "italic",
                                                        "underline",
                                                        "strike",
                                                        "blockquote",
                                                        "list",
                                                        "link",
                                                        "image",
                                                    ]}
                                                    style={{
                                                        borderRadius: "8px",
                                                        border: errors.email[0]
                                                            .body_email
                                                            ? "1px solid #dc3545"
                                                            : "1px solid #ced4da",
                                                    }}
                                                />
                                                {errors.email[0].body_email && (
                                                    <div
                                                        style={{
                                                            width: "100%",
                                                            color: "#dc3545",
                                                            marginTop: ".25rem",
                                                            fontSize: "80%",
                                                        }}
                                                        className="fs-10"
                                                    >
                                                        "Isi Body Email"
                                                        dibutuhkan.
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div
                                        className={`tab-pane ${
                                            activeTab == "informasi_system"
                                                ? "active"
                                                : ""
                                        }`}
                                        id="tab_default_2"
                                    >
                                        <div className="col-6 pl-0">
                                            <SelectForm
                                                label="Modul"
                                                items={moduleOptions}
                                                onChange={handleChange(
                                                    "system.modul",
                                                )}
                                                required={true}
                                                value={
                                                    formState.system[0].modul
                                                }
                                                errorMessage={
                                                    errors.system[0].modul
                                                }
                                            />
                                        </div>

                                        <div className="col-6 pr-0">
                                            <SelectForm
                                                label="Trigger"
                                                items={
                                                    formState.system[0]
                                                        .modul === "covenant"
                                                        ? statusOptionsCovenants
                                                        : statusOptions
                                                }
                                                onChange={handleChange(
                                                    "system.trigger",
                                                )}
                                                required={true}
                                                value={
                                                    formState.system[0].trigger
                                                }
                                                errorMessage={
                                                    errors.system[0].trigger
                                                }
                                            />
                                        </div>

                                        <div className="col-6 pl-0 mt-2">
                                            {!isExcludedTrigger(
                                                formState.system[0].trigger,
                                            ) && (
                                                <SelectForm
                                                    label="Schedule"
                                                    items={getScheduleOptions(
                                                        formState.system[0]
                                                            .trigger,
                                                    )}
                                                    onChange={handleChange(
                                                        "system.schedule",
                                                    )}
                                                    required={
                                                        !isExcludedTrigger(
                                                            formState.system[0]
                                                                .trigger,
                                                        )
                                                    }
                                                    value={
                                                        formState.system[0]
                                                            .schedule
                                                    }
                                                    errorMessage={
                                                        errors.system[0]
                                                            .schedule
                                                    }
                                                    disabled={isExcludedTrigger(
                                                        formState.system[0]
                                                            .trigger,
                                                    )}
                                                />
                                            )}
                                        </div>

                                        <div className="col-6 pr-0 mt-2">
                                            {!isExcludedTrigger(
                                                formState.system[0].trigger,
                                            ) &&
                                                (formState.system[0]
                                                    .schedule === "d+" ||
                                                    formState.system[0]
                                                        .schedule === "d-" ||
                                                    formState.system[0]
                                                        .schedule === "") && (
                                                    <SelectForm
                                                        label="Due Date"
                                                        items={
                                                            formState.system[0]
                                                                .modul ===
                                                                "covenant" &&
                                                            formState.system[0]
                                                                .trigger ===
                                                                "sebelum_jatuh_tempo"
                                                                ? covenantSebelumJatuhTempoDueDateOptions
                                                                : dueDateDailyOptions
                                                        }
                                                        onChange={handleChange(
                                                            "system.due_date",
                                                        )}
                                                        required={
                                                            !isExcludedTrigger(
                                                                formState
                                                                    .system[0]
                                                                    .trigger,
                                                            )
                                                        }
                                                        value={
                                                            formState.system[0]
                                                                .due_date
                                                        }
                                                        errorMessage={
                                                            errors.system[0]
                                                                .due_date
                                                        }
                                                    />
                                                )}

                                            {!isExcludedTrigger(
                                                formState.system[0].trigger,
                                            ) &&
                                                formState.system[0].schedule ===
                                                    "weekly" && (
                                                    <div className="form-group mb-0">
                                                        <label className="text-primary-pumk fs-8">
                                                            <span>
                                                                Due Date
                                                            </span>
                                                            <span
                                                                style={{
                                                                    color: "red",
                                                                }}
                                                            >
                                                                {" "}
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            multi
                                                            placeholder="Due Date"
                                                            values={
                                                                selectedDueDateWeeklySystem
                                                            }
                                                            onChange={(
                                                                selected,
                                                            ) => {
                                                                setSelectedDueDateWeeklySystem(
                                                                    selected,
                                                                );
                                                                handleChange(
                                                                    "system.due_date",
                                                                )(selected);
                                                                if (
                                                                    selected.length >
                                                                    0
                                                                ) {
                                                                    setErrors(
                                                                        (
                                                                            prev,
                                                                        ) => {
                                                                            const newErrors =
                                                                                {
                                                                                    ...prev,
                                                                                };
                                                                            newErrors.system[0].due_date =
                                                                                "";
                                                                            return newErrors;
                                                                        },
                                                                    );
                                                                }
                                                            }}
                                                            options={
                                                                dueDateWeeklyOptions
                                                            }
                                                            required={
                                                                !isExcludedTrigger(
                                                                    formState
                                                                        .system[0]
                                                                        .trigger,
                                                                )
                                                            }
                                                            loading={loading}
                                                            clearOnBlur={true}
                                                            color="#E3EDFF"
                                                            style={{
                                                                borderRadius:
                                                                    "8px",
                                                                color: "#000",
                                                                opacity: "1",
                                                                backgroundColor:
                                                                    "#fff",
                                                                width: "100%",
                                                            }}
                                                            className={`px-2 fs-8 ${
                                                                errors.system[0]
                                                                    .due_date
                                                                    ? "form-control is-invalid"
                                                                    : ""
                                                            }`}
                                                        />
                                                        {errors.system[0]
                                                            .due_date && (
                                                            <div
                                                                style={{
                                                                    width: "100%",
                                                                    color: "#dc3545",
                                                                    marginTop:
                                                                        ".25rem",
                                                                    fontSize:
                                                                        "80%",
                                                                }}
                                                                className="fs-10"
                                                            >
                                                                {
                                                                    errors
                                                                        .system[0]
                                                                        .due_date
                                                                }
                                                            </div>
                                                        )}
                                                    </div>
                                                )}

                                            {!isExcludedTrigger(
                                                formState.system[0].trigger,
                                            ) &&
                                                formState.system[0].schedule ===
                                                    "monthly" && (
                                                    <div className="form-group mb-0">
                                                        <label className="text-primary-pumk fs-8">
                                                            <span>
                                                                Due Date
                                                            </span>
                                                            <span
                                                                style={{
                                                                    color: "red",
                                                                }}
                                                            >
                                                                {" "}
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            multi
                                                            placeholder="Due Date"
                                                            values={
                                                                selectedDueDateMonthlySystem
                                                            }
                                                            onChange={(
                                                                selected,
                                                            ) => {
                                                                setSelectedDueDateMonthlySystem(
                                                                    selected,
                                                                );
                                                                handleChange(
                                                                    "system.due_date",
                                                                )(selected);
                                                                if (
                                                                    selected.length >
                                                                    0
                                                                ) {
                                                                    setErrors(
                                                                        (
                                                                            prev,
                                                                        ) => {
                                                                            const newErrors =
                                                                                {
                                                                                    ...prev,
                                                                                };
                                                                            newErrors.system[0].due_date =
                                                                                "";
                                                                            return newErrors;
                                                                        },
                                                                    );
                                                                }
                                                            }}
                                                            options={
                                                                dueDateMonthlyOptions
                                                            }
                                                            required={
                                                                !isExcludedTrigger(
                                                                    formState
                                                                        .system[0]
                                                                        .trigger,
                                                                )
                                                            }
                                                            loading={loading}
                                                            clearOnBlur={true}
                                                            color="#E3EDFF"
                                                            style={{
                                                                borderRadius:
                                                                    "8px",
                                                                color: "#000",
                                                                opacity: "1",
                                                                backgroundColor:
                                                                    "#fff",
                                                                width: "100%",
                                                            }}
                                                            className={`px-2 fs-8 ${
                                                                errors.system[0]
                                                                    .due_date
                                                                    ? "form-control is-invalid"
                                                                    : ""
                                                            }`}
                                                        />
                                                        {errors.system[0]
                                                            .due_date && (
                                                            <div
                                                                style={{
                                                                    width: "100%",
                                                                    color: "#dc3545",
                                                                    marginTop:
                                                                        ".25rem",
                                                                    fontSize:
                                                                        "80%",
                                                                }}
                                                                className="fs-10"
                                                            >
                                                                {
                                                                    errors
                                                                        .system[0]
                                                                        .due_date
                                                                }
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                        </div>

                                        <div className="col-12 px-0 mt-2">
                                            <InputForm
                                                type="text"
                                                label="Subject"
                                                placeholder="Masukan Judul / Subject Email"
                                                name="subject"
                                                onChange={handleChange(
                                                    "system.subject",
                                                )}
                                                value={
                                                    formState.system[0].subject
                                                }
                                                errorMessage={
                                                    errors.system[0].subject
                                                }
                                                maxLength={250}
                                                required
                                            />
                                        </div>

                                        <div className="col-12 mt-2 px-0">
                                            <div className="form-group mb-0">
                                                <label className="text-primary-pumk fs-8">
                                                    <span>Isi Notifikasi</span>
                                                    <span
                                                        style={{ color: "red" }}
                                                    >
                                                        {" "}
                                                        *
                                                    </span>
                                                </label>
                                                <ReactQuill
                                                    theme="snow"
                                                    value={
                                                        formState.system[0]
                                                            .body_notifikasi
                                                    }
                                                    onChange={(value) => {
                                                        handleChange(
                                                            "system.body_notifikasi",
                                                        )(value);

                                                        // Clear error message if content is not empty
                                                        if (
                                                            value &&
                                                            value !==
                                                                "<p><br></p>"
                                                        ) {
                                                            setErrors(
                                                                (prev) => {
                                                                    const newErrors =
                                                                        {
                                                                            ...prev,
                                                                        };
                                                                    newErrors.system[0].body_notifikasi =
                                                                        "";
                                                                    return newErrors;
                                                                },
                                                            );
                                                        }
                                                    }}
                                                    modules={{
                                                        toolbar: [
                                                            [
                                                                {
                                                                    font: [
                                                                        "Poppins",
                                                                        "Arial",
                                                                    ],
                                                                },
                                                            ],
                                                            [{ size: [] }],
                                                            [
                                                                "bold",
                                                                "italic",
                                                                "underline",
                                                                "strike",
                                                                "blockquote",
                                                            ],
                                                            [
                                                                {
                                                                    list: "ordered",
                                                                },
                                                            ],
                                                            ["link", "image"],
                                                            ["clean"],
                                                        ],
                                                    }}
                                                    formats={[
                                                        "header",
                                                        "font",
                                                        "size",
                                                        "bold",
                                                        "italic",
                                                        "underline",
                                                        "strike",
                                                        "blockquote",
                                                        "list",
                                                        "link",
                                                        "image",
                                                    ]}
                                                    style={{
                                                        borderRadius: "8px",
                                                        border: errors.system[0]
                                                            .body_notifikasi
                                                            ? "1px solid #dc3545"
                                                            : "1px solid #ced4da",
                                                    }}
                                                />
                                                {errors.system[0]
                                                    .body_notifikasi && (
                                                    <div
                                                        style={{
                                                            width: "100%",
                                                            color: "#dc3545",
                                                            marginTop: ".25rem",
                                                            fontSize: "80%",
                                                        }}
                                                        className="fs-10"
                                                    >
                                                        "Isi Notifikasi"
                                                        dibutuhkan.
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            id="buttonList"
                            className="col-12 mt-4 justify-content-start px-0"
                        ></div>
                        <div className="col-6 text-left">
                            <div className="form-group">
                                <CancelButton />

                                {props.status == 3 && (
                                    <DraftButton
                                        data={{
                                            form: {
                                                form: formState,
                                                due_date: {
                                                    weekly: {
                                                        system: selectedDueDateWeeklySystem,
                                                        email: selectedDueDateWeeklyEmail,
                                                    },
                                                    monthly: {
                                                        system: selectedDueDateMonthlySystem,
                                                        email: selectedDueDateMonthlyEmail,
                                                    },
                                                },
                                            },
                                            status: 3,
                                            id: props.id,
                                        }}
                                        url={EndPointRoutePumk.NotifikasiEdit}
                                        addClass="ml-2"
                                        requiredFields={[
                                            "media",
                                            formState.media[0].value === "email"
                                                ? "email.modul"
                                                : "system.modul",
                                        ]}
                                    />
                                )}

                                <SubmitButton
                                    data={{
                                        form: {
                                            form: formState,
                                            due_date: {
                                                weekly: {
                                                    system: selectedDueDateWeeklySystem,
                                                    email: selectedDueDateWeeklyEmail,
                                                },
                                                monthly: {
                                                    system: selectedDueDateMonthlySystem,
                                                    email: selectedDueDateMonthlyEmail,
                                                },
                                            },
                                        },
                                        status: 1,
                                        id: props.id,
                                    }}
                                    url={EndPointRoutePumk.NotifikasiEdit}
                                    addClass="ml-2"
                                    redirectUrl={RoutePUMK.Notifikasi}
                                    setFieldError={setFieldError}
                                    requiredFields={[
                                        "media",
                                        "email.modul",
                                        "email.trigger",
                                        ...(isExcludedTrigger(
                                            formState.email[0].trigger,
                                        )
                                            ? []
                                            : [
                                                  "email.schedule",
                                                  "email.due_date",
                                              ]),
                                        "email.subject",
                                        "email.body_email",
                                        "system.modul",
                                        "system.trigger",
                                        ...(isExcludedTrigger(
                                            formState.system[0].trigger,
                                        )
                                            ? []
                                            : [
                                                  "system.schedule",
                                                  "system.due_date",
                                              ]),
                                        "system.subject",
                                        "system.body_notifikasi",
                                    ]}
                                />
                            </div>
                        </div>
                    </>
                )}
            </CardForm>
        </MainPUMK>
    );
};

export default Edit;
