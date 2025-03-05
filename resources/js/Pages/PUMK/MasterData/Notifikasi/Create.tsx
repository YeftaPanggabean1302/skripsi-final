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

const Create = () => {
    const [selectedMedia, setSelectedMedia] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedSubMenu, setSelectedSubMenu] = useState([]);
    const [selectedStatus, setSelectedStatus] = useState([]);
    const [formState, setFormState] = useState({
        media: [],
        email: [
            {
                modul: "",
                trigger: "",
                subject: "",
                cc: "",
                bcc: "",
                body_email: "",
            },
        ],
        system: [
            {
                modul: "",
                sub_menu: [],
                status: [],
                trigger: "",
                due_date: "",
                body_notifikasi: "",
            },
        ],
    });

    const [errors, setErrors] = useState({
        media: false,
        email: [
            {
                modul: "",
                trigger: "",
                subject: "",
                cc: "",
                bcc: "",
                body_email: "",
            },
        ],
        system: [
            {
                modul: "",
                trigger: "",
                due_date: "",
                body_notifikasi: "",
            },
        ],
    });

    const [activeTab, setActiveTab] = useState("informasi_email");

    const handleTabClick = (tab: string) => {
        setActiveTab(tab);
    };

    const handleChange = (field: string) => (selected: any) => {
        setFormState((prevState) => {
            if (field === "media") {
                const selectedValues = selected.map((item: any) => item.value);
                if (selectedValues.includes("system")) {
                    setActiveTab("informasi_system");
                } else if (selectedValues.includes("email")) {
                    setActiveTab("informasi_email");
                }
                return {
                    ...prevState,
                    media: selected,
                };
            } else if (field === "email") {
                return {
                    ...prevState,
                    email: [
                        {
                            ...prevState.email[0],
                            ...selected,
                        },
                    ],
                };
            } else if (field === "system") {
                return {
                    ...prevState,
                    system: [
                        {
                            ...prevState.system[0],
                            ...selected,
                        },
                    ],
                };
            }
            return prevState;
        });
    };

    const mediaOptions = [
        { label: "System", value: "system" },
        { label: "Email", value: "email" },
    ];

    const subMenuOptions = [
        { label: "Assessment", value: "assessment" },
        { label: "Memo Penyaluran", value: "pengajuan" },
        { label: "PKS", value: "pks" },
        { label: "Verifikasi", value: "verifikasi" },
        { label: "FPKK", value: "fpkk" },
        { label: "SPM/PUM", value: "spm_pum" },
    ];

    const statusOptions = [
        { label: "Draft", value: "draft" },
        { label: "Selesai", value: "selesai" },
    ];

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

    const moduleEmail = [
        { value: "covenant", label: "Covenant" },
        { value: "dokument_penyalur", label: "Dokument Penyalur" },
    ];

    const trigger = [
        { value: "0 0 12 ** ?", label: "Every day at 19:00 WIB" },
        { value: "0 15 10 ? **", label: "Every day at 17:15 WIB" },
        { value: "0 15 10 ** ?", label: "Every day at 17:15 WIB" },
        { value: "0 15 10 ** ? *", label: "Every day at 17:15 WIB" },
        { value: "0 15 10 ** ? 2005", label: "Every day at 17:15 WIB in 2005" },
        { value: "0 * 14 ** ?", label: "Every minute at 21:00 WIB" },
        { value: "0 0/5 14 ** ?", label: "Every 5 minutes at 21:00 WIB" },
        {
            value: "0 0/5 14,18 ** ?",
            label: "Every 5 minutes at 21:00 and 23:00 WIB",
        },
        {
            value: "0 10,44 14 ? 3 WED",
            label: "At 21:10 and 21:44 WIB every Wednesday in March",
        },
        { value: "0 15 10 ? MON-FRI", label: "At 17:15 WIB every weekday" },
    ];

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
            secondTitle="Tambah Baru Notifikasi"
            titleLinks={[RoutePUMK.Notifikasi]}
        >
            <CardForm formTitle="Tambah Notifikasi">
                <div className="col-12">
                    <div className="form-group mb-0">
                        <label className="text-primary-pumk fs-8">
                            <span>Media</span>
                            <span style={{ color: "red" }}> *</span>
                        </label>
                        <Select
                            multi
                            placeholder="Media"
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
                                        <div className="col-12 px-0">
                                            <SelectForm
                                                label="Modul"
                                                items={moduleEmail}
                                                onChange={handleChange("email")}
                                                required={true}
                                                value={formState.email[0].modul}
                                                errorMessage={
                                                    errors.email[0].modul
                                                }
                                            />
                                        </div>

                                        <div className="col-12 mt-2 px-0">
                                            <SelectForm
                                                label="Trigger"
                                                items={trigger}
                                                onChange={handleChange("email")}
                                                required={true}
                                                value={
                                                    formState.email[0].trigger
                                                }
                                                errorMessage={
                                                    errors.email[0].trigger
                                                }
                                            />
                                        </div>

                                        <div className="col-12 mt-2 px-0">
                                            <InputForm
                                                type="text"
                                                label="Subject"
                                                placeholder="Masukan Judul / Subject Email"
                                                name="subject"
                                                onChange={handleChange("email")}
                                                value={
                                                    formState.email[0].subject
                                                }
                                                errorMessage={
                                                    errors.email[0].subject
                                                }
                                                required
                                            />
                                        </div>

                                        <div className="col-12 mt-2 px-0">
                                            <InputForm
                                                type="text"
                                                label="CC"
                                                placeholder="Masukan Email Penerima Cc"
                                                name="cc"
                                                onChange={handleChange("email")}
                                                value={formState.email[0].cc}
                                                errorMessage={
                                                    errors.email[0].cc
                                                }
                                                required
                                            />
                                        </div>

                                        <div className="col-12 mt-2 px-0">
                                            <InputForm
                                                type="text"
                                                label="BCC"
                                                placeholder="Masukan Email Penerima Bcc"
                                                name="bcc"
                                                onChange={handleChange("email")}
                                                value={formState.email[0].bcc}
                                                errorMessage={
                                                    errors.email[0].bcc
                                                }
                                                required
                                            />
                                        </div>

                                        <div className="col-12 mt-2 px-0">
                                            <div className="form-group mb-0">
                                                <label className="text-primary-pumk fs-8">
                                                    <span>Body Email</span>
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
                                                    onChange={handleChange(
                                                        "email",
                                                    )}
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
                                                        border: "1px solid #ced4da",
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
                                                        "Isi Notifikasi"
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
                                        <div className="col-12 px-0">
                                            <SelectForm
                                                label="Modul"
                                                items={moduleEmail}
                                                onChange={handleChange(
                                                    "trigger",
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

                                        <div className="col-6 mt-2 pl-0">
                                            <div className="form-group mb-0">
                                                <label className="text-primary-pumk fs-8">
                                                    <span>Sub Menu</span>
                                                    <span
                                                        style={{ color: "red" }}
                                                    >
                                                        {" "}
                                                        *
                                                    </span>
                                                </label>
                                                <Select
                                                    multi
                                                    placeholder="Pilih Sub Menu"
                                                    values={selectedSubMenu}
                                                    onChange={(selected) =>
                                                        handleChange(
                                                            "sub_menu",
                                                        )(selected)
                                                    }
                                                    options={subMenuOptions}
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
                                                    className={`px-2 fs-8 ${
                                                        errors.media
                                                            ? "form-control is-invalid"
                                                            : ""
                                                    }`}
                                                    itemRenderer={({
                                                        item,
                                                        methods,
                                                    }) => (
                                                        <StyledItem>
                                                            {item.disabled ? (
                                                                <div
                                                                    aria-disabled
                                                                >
                                                                    {item.label}
                                                                </div>
                                                            ) : (
                                                                <div
                                                                    onClick={() =>
                                                                        methods.addItem(
                                                                            item,
                                                                        )
                                                                    }
                                                                >
                                                                    <input
                                                                        onChange={() =>
                                                                            methods.addItem(
                                                                                item,
                                                                            )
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
                                                        "Sub Menu" dibutuhkan.
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="col-6 mt-2 pr-0">
                                            <div className="form-group mb-0">
                                                <label className="text-primary-pumk fs-8">
                                                    <span>Status</span>
                                                    <span
                                                        style={{ color: "red" }}
                                                    >
                                                        {" "}
                                                        *
                                                    </span>
                                                </label>
                                                <Select
                                                    multi
                                                    placeholder="Pilih Sub Menu"
                                                    values={selectedStatus}
                                                    onChange={(selected) =>
                                                        handleChange("status")(
                                                            selected,
                                                        )
                                                    }
                                                    options={statusOptions}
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
                                                    className={`px-2 fs-8 ${
                                                        errors.media
                                                            ? "form-control is-invalid"
                                                            : ""
                                                    }`}
                                                    itemRenderer={({
                                                        item,
                                                        methods,
                                                    }) => (
                                                        <StyledItem>
                                                            {item.disabled ? (
                                                                <div
                                                                    aria-disabled
                                                                >
                                                                    {item.label}
                                                                </div>
                                                            ) : (
                                                                <div
                                                                    onClick={() =>
                                                                        methods.addItem(
                                                                            item,
                                                                        )
                                                                    }
                                                                >
                                                                    <input
                                                                        onChange={() =>
                                                                            methods.addItem(
                                                                                item,
                                                                            )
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
                                                        "Sub Menu" dibutuhkan.
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="col-6 mt-2 pl-0">
                                            <SelectForm
                                                label="Trigger"
                                                items={trigger}
                                                onChange={handleChange(
                                                    "trigger",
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

                                        <div className="col-6 mt-2 pr-0">
                                            <SelectForm
                                                label="Due Date"
                                                items={trigger}
                                                onChange={handleChange(
                                                    "due_date",
                                                )}
                                                required={true}
                                                value={
                                                    formState.system[0].due_date
                                                }
                                                errorMessage={
                                                    errors.system[0].due_date
                                                }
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
                                                    onChange={handleChange(
                                                        "email",
                                                    )}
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
                                                        border: "1px solid #ced4da",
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
                        >
                            <div className="col-6 text-left">
                                <div className="form-group">
                                    <CancelButton />
                                    <DraftButton
                                        data={{
                                            form: formState,
                                            status: "draft",
                                        }}
                                        url={EndPointRoutePumk.NotifikasiCreate}
                                        addClass="ml-2"
                                    />
                                    <SubmitButton
                                        data={{
                                            form: formState,
                                            status: "selesai",
                                        }}
                                        url={EndPointRoutePumk.NotifikasiCreate}
                                        addClass="ml-2"
                                        redirectUrl={RoutePUMK.MitraBinaan}
                                        setFieldError={setFieldError}
                                    />
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </CardForm>
        </MainPUMK>
    );
};

export default Create;
