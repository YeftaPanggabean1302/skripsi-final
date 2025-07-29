import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import SelectForm from "@/Components/TJSL/Components/Forms/SelectForms";
import SearchEmail from "@/Components/TJSL/Components/MaxFlow/SearchEmail";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import React, { useState } from "react";
import { usePage } from "@inertiajs/inertia-react";

const Create = () => {
    // Get roleList and statusList from Inertia props
    const { roleList = [], statusList = [] } = usePage().props as any;

    // Form state
    const [form, setForm] = useState({
        email_pic_pt_smi: "",
        username: "",
        name: "",
        divisi: "",
        nomor_telepon: "",
        nomor_whatsapp: "",
        role: "",
        status: "",
    });

    // Error state (for demonstration, can be extended)
    const [errors, setErrors] = useState({});

    // Generic change handler
    const handleChange = (key: string) => (value: any) => {
        setForm((prev) => ({ ...prev, [key]: value }));
    };

    // SelectForm change handler
    const handleSelectChange = (name: string, value: string) => {
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    return (
        <MainTJSL
            header="Pengguna"
            title="Daftar Pengguna"
            secondTitle={["Tambah Pengguna"]}
            titleLinks={[RouteTJSL.Users]}
        >
            <CardForm formTitle="Tambah Pengguna">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <SearchEmail
                            name="email_pic_pt_smi"
                            label="Email PIC PT SMI"
                            placeholder="Masukkan email PIC PT SMI"
                            type="text"
                            onChange={handleChange("email_pic_pt_smi")}
                            required={true}
                            value={form.email_pic_pt_smi}
                            errorMessage={errors["email_pic_pt_smi"] || ""}
                            syncApiUrl={EndPointRouteTJSL.UserMasterSyncMaxFlow}
                            onSyncSuccess={(data) => {
                                // Only update if data exists
                                if (data) {
                                    setForm((prev) => ({
                                        ...prev,
                                        name: data.name ?? "",
                                        nomor_telepon: data.nomor_telepon ?? "",
                                        divisi: data.divisi ?? "",
                                        username: data.username ?? "",
                                    }));
                                }
                            }}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            label="Username"
                            name="username"
                            placeholder="Masukkan username"
                            type="text"
                            onChange={handleChange("username")}
                            required={true}
                            value={form.username}
                            errorMessage={errors["username"] || ""}
                        />
                    </div>
                </div>

                <div className="row justify-content-center mt-4">
                    <div className="col-6">
                        <InputForm
                            label="Nama"
                            name="name"
                            placeholder="Masukkan nama"
                            type="text"
                            onChange={handleChange("name")}
                            required={true}
                            value={form.name}
                            errorMessage={errors["name"] || ""}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            label="Divisi"
                            name="divisi"
                            placeholder="Masukkan divisi"
                            type="text"
                            onChange={handleChange("divisi")}
                            value={form.divisi}
                            errorMessage={errors["divisi"] || ""}
                        />
                    </div>
                </div>

                <div className="row justify-content-center mt-4">
                    <div className="col-6">
                        <InputForm
                            label="Nomor Telepon"
                            name="nomor_telepon"
                            placeholder="Masukkan nomor telepon"
                            type="text"
                            onChange={handleChange("nomor_telepon")}
                            value={form.nomor_telepon}
                            errorMessage={errors["nomor_telepon"] || ""}
                        />
                    </div>

                    <div className="col-6">
                        <InputForm
                            label="Nomor WhatsApp"
                            name="nomor_whatsapp"
                            placeholder="Masukkan nomor WhatsApp"
                            type="text"
                            onChange={handleChange("nomor_whatsapp")}
                            value={form.nomor_whatsapp}
                            errorMessage={errors["nomor_whatsapp"] || ""}
                        />
                    </div>
                </div>

                <div className="row justify-content-center mt-4">
                    <div className="col-6">
                        <SelectForm
                            label="Role"
                            placeholderOptions="Pilih role"
                            onChange={(value) =>
                                handleSelectChange("role", value)
                            }
                            required={true}
                            value={form.role}
                            items={roleList}
                            errorMessage={errors["role"] || ""}
                        />
                    </div>

                    <div className="col-6">
                        <SelectForm
                            label="Aktif"
                            placeholderOptions="Pilih status"
                            onChange={(value) =>
                                handleSelectChange("status", value)
                            }
                            required={true}
                            value={form.status}
                            items={statusList}
                            errorMessage={errors["status"] || ""}
                        />
                    </div>
                </div>

                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton />
                            <SubmitButton
                                data={{
                                    form: form,
                                }}
                                addClass="ml-2"
                                redirectUrl={RouteTJSL.Users}
                                requiredFields={[
                                    "email_pic_pt_smi",
                                    "username",
                                    "name",
                                    "role",
                                    "status",
                                ]}
                                url={EndPointRouteTJSL.UserMasterStore}
                                setFieldError={setFieldError}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Create;
