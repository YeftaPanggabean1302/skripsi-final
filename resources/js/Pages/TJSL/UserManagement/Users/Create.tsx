import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import SelectForm from "@/Components/TJSL/Components/Forms/SelectForms";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import React, { useState } from "react";
import { usePage } from "@inertiajs/inertia-react";

const Create = () => {
    // Get roleList, statusList, beneficiaryList from Inertia props
    const { roleList = [], statusList = [], beneficiaryList = [] } = usePage().props as any;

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
        beneficiary_id: "",
        password: "",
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
            secondTitle={["Tambah Baru Pengguna"]}
            titleLinks={[RouteTJSL.Users]}
        >
            <CardForm formTitle="Tambah Baru Pengguna">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            label="Email"
                            name="email"
                            placeholder="Masukkan email"
                            type="text"
                            onChange={handleChange("email")}
                            required={true}
                            value={form.email}
                            errorMessage={errors["email"] || ""}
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
                    <div className="col-12">
                        <InputForm
                            label="Password"
                            name="password"
                            placeholder="Masukkan password"
                            type="password"
                            onChange={handleChange("password")}
                            required={true}
                            value={form.password}
                            errorMessage={errors["password"] || ""}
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

                {/* Conditional: Beneficiary field for LPB role */}
                {(() => {
                    const selectedRole = roleList.find((r: any) => String(r.value) === String(form.peran));
                    const isLPB = selectedRole?.label?.toLowerCase().includes("lembaga penerima");
                    if (!isLPB) return null;
                    return (
                        <div className="row justify-content-center mt-4">
                            <div className="col-12">
                                <SelectForm
                                    label="Lembaga Penerima Bantuan"
                                    placeholderOptions="Pilih lembaga penerima bantuan"
                                    onChange={(value) =>
                                        handleSelectChange("beneficiary_id", value)
                                    }
                                    required={true}
                                    value={form.beneficiary_id}
                                    items={beneficiaryList}
                                    errorMessage={errors["beneficiary_id"] || ""}
                                />
                            </div>
                        </div>
                    );
                })()}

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
                                    "password",
                                ]}
                                url={EndPointRouteTJSL.UserMasterStore}
                                setFieldError={setFieldError}
                                disabled={false}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Create;
