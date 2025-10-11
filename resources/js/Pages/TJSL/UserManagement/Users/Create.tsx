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
        email: "",
        username: "",
        nama: "",
        divisi: "",
        nomor_telepon: "",
        nomor_whatsapp: "",
        peran: "",
        status: "",
        posisi: "",
    });

    // Error state (for demonstration, can be extended)
    const [errors, setErrors] = useState({});

    // Email existence state
    const [mailNotExist, setMailNotExist] = useState(true);
    const [syncAttempted, setSyncAttempted] = useState(false);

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
            secondTitle={["Tambah Baru Pengguna"]}
            titleLinks={[RouteTJSL.Users]}
        >
            <CardForm formTitle="Tambah Baru Pengguna">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <SearchEmail
                            name="email"
                            label="Email"
                            placeholder="Masukkan email"
                            type="text"
                            onChange={(val) => {
                                handleChange("email")(val);
                                setSyncAttempted(false);
                                setMailNotExist(true);
                            }}
                            required={true}
                            value={form.email}
                            errorMessage={errors["email"] || ""}
                            syncApiUrl={EndPointRouteTJSL.UserMasterSyncMaxFlow}
                            onSyncSuccess={(data) => {
                                setSyncAttempted(true);
                                // Only update if data exists
                                if (data) {
                                    setForm((prev) => ({
                                        ...prev,
                                        nama: data.name ?? "",
                                        nomor_telepon: data.nomor_telepon ?? "",
                                        nomor_whatsapp:
                                            data.nomor_telepon ?? "",
                                        divisi: data.divisi ?? "",
                                        username: data.username ?? "",
                                        posisi: data.position ?? "",
                                    }));
                                    setMailNotExist(false);
                                } else {
                                    setMailNotExist(true);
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
                            name="nama"
                            placeholder="Masukkan nama"
                            type="text"
                            onChange={handleChange("nama")}
                            required={true}
                            value={form.nama}
                            errorMessage={errors["nama"] || ""}
                        />
                    </div>
                    <div className="col-3">
                        <InputForm
                            label="Posisi"
                            name="posisi"
                            placeholder="Masukkan posisi"
                            type="text"
                            onChange={handleChange("posisi")}
                            value={form.posisi}
                            errorMessage={errors["posisi"] || ""}
                            readOnly={true}
                        />
                    </div>
                    <div className="col-3">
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
                            label="Peran"
                            placeholderOptions="Pilih peran"
                            onChange={(value) =>
                                handleSelectChange("peran", value)
                            }
                            required={true}
                            value={form.peran}
                            items={roleList}
                            errorMessage={errors["peran"] || ""}
                        />
                    </div>

                    <div className="col-6">
                        <SelectForm
                            label="Status"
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
                                    "email",
                                    "username",
                                    "nama",
                                    "peran",
                                    "status",
                                ]}
                                url={EndPointRouteTJSL.UserMasterStore}
                                setFieldError={setFieldError}
                                disabled={syncAttempted ? mailNotExist : true}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Create;
