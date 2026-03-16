import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FileInputFormsMultiple from "@/Components/TJSL/Components/Forms/FileInputFormsMultiple";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import TextAreaForm from "@/Components/TJSL/Components/Forms/TextAreaForm";
import GoogleAddress from "@/Components/TJSL/Components/Google/GoogleAddress";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { usePage } from "@inertiajs/inertia-react";
import Axios from "axios";
import React, { useEffect, useState } from "react";
import Select from "react-dropdown-select";

interface FormState {
    nama_lembaga_penerima_bantuan: string;
    alamat_lembaga_penerima_bantuan: string;
    deskripsi_lembaga_penerima_bantuan: string;
    npwp_lembaga_penerima_bantuan: string;
    nib_lembaga_penerima_bantuan: string;
    nama_pic: string;
    nomor_kontak_pic: string;
    email: string;
    nama_bank: string;
    nama_akun_rekening_lembaga: string;
    nomor_rekening_lembaga: string;
    wilayah: string;
    wilayah_region?: string;
    provinsi: string;
    kota_kabupaten: string;
    dokumen: File[] | null;
    lat?: number | null;
    lng?: number | null;
    postal_code?: string | null;
    cabang_bank?: string;
    username?: string;
    email_akun?: string;
    password?: string;
}

interface LocationItem {
    province: string;
    city: string;
    region: string;
    postal_code?: string;
}

const Create = () => {
    const { props } = usePage();
    const [filteredProvinces, setFilteredProvinces] = useState<string[]>([]);
    const [filteredKotaKab, setFilteredKotaKab] = useState<string[]>([]);
    const [listWilayah, setListWilayah] = useState<
        { wilayah: string; region: string }[]
    >([]);
    const [isGoogleMapAddress, setIsGoogleMapAddress] =
        useState<boolean>(false);

    useEffect(() => {
        if (props.listWilayah)
            setListWilayah(
                props.listWilayah as { wilayah: string; region: string }[],
            );
    }, [props.listWilayah]);

    const [loading, setLoading] = useState(false);
    const [formState, setFormState] = useState<FormState>({
        nama_lembaga_penerima_bantuan: "",
        alamat_lembaga_penerima_bantuan: "",
        deskripsi_lembaga_penerima_bantuan: "",
        npwp_lembaga_penerima_bantuan: "",
        nib_lembaga_penerima_bantuan: "",
        nama_pic: "",
        nomor_kontak_pic: "",
        email: "",
        nama_bank: "",
        nama_akun_rekening_lembaga: "",
        nomor_rekening_lembaga: "",
        wilayah: "",
        provinsi: "",
        kota_kabupaten: "",
        cabang_bank: "",
        dokumen: null,
        username: "",
        email_akun: "",
        password: "",
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_lembaga_penerima_bantuan: null,
        alamat_lembaga_penerima_bantuan: null,
        deskripsi_lembaga_penerima_bantuan: null,
        npwp_lembaga_penerima_bantuan: null,
        nib_lembaga_penerima_bantuan: null,
        nama_pic: null,
        nomor_kontak_pic: null,
        email: null,
        nama_bank: null,
        nama_akun_rekening_lembaga: null,
        nomor_rekening_lembaga: null,
        wilayah: null,
        provinsi: null,
        kota_kabupaten: null,
        cabang_bank: null,
        dokumen: null,
        username: null,
        email_akun: null,
        password: null,
    });

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    useEffect(() => {
        if (formState.postal_code && formState.postal_code.length >= 4) {
            Axios.post(EndPointRouteTJSL.LembagaPenerimaLookupLocation, {
                postal_code: formState.postal_code,
            })
                .then((res) => {
                    setIsGoogleMapAddress(true);
                    const { province, city, wilayah } = res.data;
                    setFormState((prev) => ({
                        ...prev,
                        provinsi: province || prev.provinsi,
                        kota_kabupaten: city || prev.kota_kabupaten,
                        wilayah: wilayah || prev.wilayah,
                    }));
                })
                .catch((err) => {
                    // Optionally handle not found or error
                    // setFieldError("postal_code", "Kode pos tidak ditemukan");
                });
        }
    }, [formState.postal_code]);

    // When wilayah changes, fetch provinces from backend using wilayah_region
    useEffect(() => {
        if (!isGoogleMapAddress && formState.wilayah_region) {
            setFilteredProvinces([]);
            setFilteredKotaKab([]);
            setFormState((prev) => ({
                ...prev,
                provinsi: "",
                kota_kabupaten: "",
            }));
            setLoading(true);
            Axios.get(EndPointRouteTJSL.LembagaPenerimaGetProvinces, {
                params: { region: formState.wilayah_region },
            })
                .then((res) => {
                    setFilteredProvinces(res.data);
                })
                .finally(() => setLoading(false));
        }
    }, [formState.wilayah_region]);

    // When provinsi changes, fetch cities from backend
    useEffect(() => {
        if (
            !isGoogleMapAddress &&
            formState.wilayah_region &&
            formState.provinsi
        ) {
            setFilteredKotaKab([]);
            setFormState((prev) => ({
                ...prev,
                kota_kabupaten: "",
            }));
            setLoading(true);
            Axios.get(EndPointRouteTJSL.LembagaPenerimaGetCities, {
                params: {
                    region: formState.wilayah_region,
                    province: formState.provinsi,
                },
            })
                .then((res) => {
                    setFilteredKotaKab(res.data);
                })
                .finally(() => setLoading(false));
        }
    }, [formState.provinsi, formState.wilayah_region]);

    const handleChange = (key: keyof FormState) => (value: any) => {
        setFormState((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };

    const handleFileChange = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            dokumen: selectedFiles,
        }));
    };

    function extractProvinceAndCity(address: string) {
        // This is a simple example, you may want to use a more robust solution
        const parts = address.split(",");
        const trimmed = parts.map((p) => p.trim());
        // Usually, city is second last, province is last or third last
        let city = "";
        let province = "";
        if (trimmed.length >= 3) {
            city = trimmed[trimmed.length - 3] || "";
            province = trimmed[trimmed.length - 2] || "";
        }
        return { city, province };
    }

    const handleGoogleAddressChange = (value: {
        address: string;
        lat: number | null;
        lng: number | null;
        province?: string;
        city?: string;
        wilayah?: string;
        postalCode?: string;
    }) => {
        setIsGoogleMapAddress(false);
        setFormState((prev) => ({
            ...prev,
            alamat_lembaga_penerima_bantuan: value.address,
            lat: value.lat ?? null,
            lng: value.lng ?? null,
            provinsi: value.province ?? "",
            kota_kabupaten: value.city ?? "",
            wilayah: value.wilayah ?? "",
            postal_code: value.postalCode ?? "",
        }));
    };

    return (
        <>
            <MainTJSL
                header="Lembaga Penerima Bantuan"
                title="Daftar Lembaga Penerima Bantuan"
                secondTitle="Tambah Baru Lembaga Penerima Bantuan"
                hasSecondTitle={true}
                titleLinks={[RouteTJSL.LembagaPenerimaBantuan]}
            >
                <CardForm formTitle="Tambah Baru Lembaga Penerima Bantuan">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <InputForm
                                type="text"
                                label="Nama Lembaga Penerima Bantuan"
                                placeholder={
                                    "Masukan Nama Lembaga Penerima Bantuan"
                                }
                                name="nama_lembaga_penerima_bantuan"
                                onChange={handleChange(
                                    "nama_lembaga_penerima_bantuan",
                                )}
                                value={formState.nama_lembaga_penerima_bantuan}
                                required={true}
                                errorMessage={
                                    errors.nama_lembaga_penerima_bantuan
                                }
                                maxLength={150}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                            />
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-12">
                            <GoogleAddress
                                name="alamat_lembaga_penerima_bantuan"
                                label="Alamat Lembaga Penerima Bantuan"
                                placeholder={
                                    "Masukan Alamat Lembaga Penerima Bantuan"
                                }
                                value={{
                                    address:
                                        formState.alamat_lembaga_penerima_bantuan,
                                    lat: formState.lat ?? null,
                                    lng: formState.lng ?? null,
                                }}
                                onChange={handleGoogleAddressChange}
                                required={true}
                                errorMessage={
                                    errors.alamat_lembaga_penerima_bantuan ??
                                    undefined
                                }
                                maxLength={255}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                            />
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-12">
                            <TextAreaForm
                                label="Deskripsi Lembaga Penerima Bantuan"
                                placeholder="Masukkan Deskripsi Lembaga Penerima Bantuan"
                                name="deskripsi_lembaga_penerima_bantuan"
                                onChange={handleChange(
                                    "deskripsi_lembaga_penerima_bantuan",
                                )}
                                value={
                                    formState.deskripsi_lembaga_penerima_bantuan
                                }
                                required={true}
                                errorMessage={
                                    errors.deskripsi_lembaga_penerima_bantuan
                                }
                                addClassLabel="text-primary-tjsl fs-8"
                                addClass="fs-9"
                            />
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="NPWP Lembaga Penerima Bantuan"
                                placeholder={
                                    "Masukan NPWP Lembaga Penerima Bantuan"
                                }
                                name="npwp_lembaga_penerima_bantuan"
                                onChange={handleChange(
                                    "npwp_lembaga_penerima_bantuan",
                                )}
                                value={formState.npwp_lembaga_penerima_bantuan}
                                required={true}
                                errorMessage={
                                    errors.npwp_lembaga_penerima_bantuan
                                }
                                maxLength={16}
                                minLength={15}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                            />
                        </div>
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="NIB Lembaga Penerima Bantuan"
                                placeholder={
                                    "Masukan NIB Lembaga Penerima Bantuan"
                                }
                                name="nib_lembaga_penerima_bantuan"
                                onChange={handleChange(
                                    "nib_lembaga_penerima_bantuan",
                                )}
                                value={formState.nib_lembaga_penerima_bantuan}
                                required={true}
                                errorMessage={
                                    errors.nib_lembaga_penerima_bantuan
                                }
                                maxLength={13}
                                minLength={12}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                            />
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="Nama PIC"
                                placeholder={"Masukan Nama PIC"}
                                name="nama_pic"
                                onChange={handleChange("nama_pic")}
                                value={formState.nama_pic}
                                required={true}
                                errorMessage={errors.nama_pic}
                                maxLength={150}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                            />
                        </div>
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="Nomor Kontak PIC"
                                placeholder={"Masukan Nomor Kontak PIC"}
                                name="nomor_kontak_pic"
                                onChange={handleChange("nomor_kontak_pic")}
                                value={formState.nomor_kontak_pic}
                                required={true}
                                errorMessage={errors.nomor_kontak_pic}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                                maxLength={13}
                            />
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="Email"
                                placeholder={"Masukan Email"}
                                name="email"
                                onChange={handleChange("email")}
                                value={formState.email}
                                required={true}
                                errorMessage={errors.email}
                                maxLength={150}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                            />
                        </div>
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="Nama Bank"
                                placeholder={"Masukan Nama Bank"}
                                name="nama_bank"
                                onChange={handleChange("nama_bank")}
                                value={formState.nama_bank}
                                required={true}
                                errorMessage={errors.nama_bank}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                                maxLength={150}
                            />
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="Cabang Bank"
                                placeholder={"Masukan Cabang Bank"}
                                name="cabang_bank"
                                onChange={handleChange("cabang_bank")}
                                value={formState.cabang_bank}
                                required={true}
                                errorMessage={errors.cabang_bank}
                                maxLength={255}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                            />
                        </div>
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="Nama Akun Rekening Lembaga"
                                placeholder={
                                    "Masukan Nama Akun Rekening Lembaga"
                                }
                                name="nama_akun_rekening_lembaga"
                                onChange={handleChange(
                                    "nama_akun_rekening_lembaga",
                                )}
                                value={formState.nama_akun_rekening_lembaga}
                                required={true}
                                errorMessage={errors.nama_akun_rekening_lembaga}
                                maxLength={150}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                            />
                        </div>
                    </div>
                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            <InputForm
                                type="text"
                                label="Nomor Rekening Lembaga"
                                placeholder={"Masukan Nomor Rekening Lembaga"}
                                name="nomor_rekening_lembaga"
                                onChange={handleChange(
                                    "nomor_rekening_lembaga",
                                )}
                                value={formState.nomor_rekening_lembaga}
                                required={true}
                                errorMessage={errors.nomor_rekening_lembaga}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                                maxLength={50}
                            />
                        </div>
                        <div className="col-6">
                            {isGoogleMapAddress ? (
                                <InputForm
                                    type="text"
                                    label="Wilayah"
                                    placeholder={"Masukan Wilayah"}
                                    name="wilayah"
                                    onChange={handleChange("wilayah")}
                                    value={formState.wilayah}
                                    required={true}
                                    errorMessage={errors.wilayah}
                                    maxLength={150}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                    readOnly={true}
                                />
                            ) : (
                                <div className="form-group mb-0">
                                    <label className="text-primary-tjsl fs-8">
                                        <span>{"Wilayah"}</span>
                                        <span style={{ color: "red" }}> *</span>
                                    </label>
                                    <Select
                                        multi={false}
                                        placeholder="Pilih Wilayah"
                                        values={
                                            formState.wilayah
                                                ? [
                                                      {
                                                          value: formState.wilayah,
                                                          label:
                                                              listWilayah.find(
                                                                  (w) =>
                                                                      w.region ===
                                                                      formState.wilayah,
                                                              )?.wilayah ||
                                                              formState.wilayah,
                                                      },
                                                  ]
                                                : []
                                        }
                                        onChange={(selected) => {
                                            const wilayahObj = listWilayah.find(
                                                (w) =>
                                                    w.wilayah ===
                                                    selected[0]?.value,
                                            );
                                            setFormState((prev) => ({
                                                ...prev,
                                                wilayah:
                                                    wilayahObj?.wilayah || "",
                                                wilayah_region:
                                                    wilayahObj?.region || "",
                                                provinsi: "",
                                                kota_kabupaten: "",
                                            }));
                                        }}
                                        options={listWilayah.map((w) => ({
                                            value: w.wilayah,
                                            label: w.wilayah,
                                        }))}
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
                                        className={`${
                                            errors.wilayah
                                                ? "form-control is-invalid"
                                                : ""
                                        }`}
                                    />
                                    {errors.wilayah && (
                                        <div className="invalid-feedback d-block fs-10">
                                            {errors.wilayah}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="row justify-content-center mt-3">
                        <div className="col-6">
                            {isGoogleMapAddress ? (
                                <InputForm
                                    type="text"
                                    label="Provinsi"
                                    placeholder={"Masukan Provinsi"}
                                    name="provinsi"
                                    onChange={handleChange("provinsi")}
                                    value={formState.provinsi}
                                    required={true}
                                    errorMessage={errors.provinsi}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                    readOnly={true}
                                    maxLength={150}
                                />
                            ) : (
                                <div className="form-group mb-0">
                                    <label className="text-primary-tjsl fs-8">
                                        <span>{"Provinsi"}</span>
                                        <span style={{ color: "red" }}> *</span>
                                    </label>
                                    <Select
                                        multi={false}
                                        placeholder="Pilih Provinsi"
                                        values={
                                            formState.provinsi
                                                ? [
                                                      {
                                                          value: formState.provinsi,
                                                          label: formState.provinsi,
                                                      },
                                                  ]
                                                : []
                                        }
                                        onChange={(selected) =>
                                            handleChange("provinsi")(
                                                selected[0]?.value || "",
                                            )
                                        }
                                        options={filteredProvinces.map((p) => ({
                                            value: p,
                                            label: p,
                                        }))}
                                        loading={loading}
                                        clearOnBlur={true}
                                        // disabled={!formState.wilayah}
                                        style={{
                                            minWidth: "17vw",
                                            backgroundColor: "#FFFFFF",
                                            borderRadius: "8px",
                                            fontSize: "0.9rem",
                                        }}
                                        labelField="label"
                                        valueField="value"
                                        className={`${
                                            errors.provinsi
                                                ? "form-control is-invalid"
                                                : ""
                                        }`}
                                    />
                                    {errors.provinsi && (
                                        <div className="invalid-feedback d-block fs-10">
                                            {errors.provinsi}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                        <div className="col-6">
                            {isGoogleMapAddress ? (
                                <InputForm
                                    type="text"
                                    label="Kota/Kabupaten"
                                    placeholder="Pilih Kota/Kabupaten"
                                    name="kota_kabupaten"
                                    onChange={handleChange("kota_kabupaten")}
                                    value={formState.kota_kabupaten}
                                    required={true}
                                    errorMessage={errors.kota_kabupaten}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                    readOnly={true}
                                    maxLength={150}
                                />
                            ) : (
                                <div className="form-group mb-0">
                                    <label className="text-primary-tjsl fs-8">
                                        <span>{"Kota/Kabupaten"}</span>
                                        <span style={{ color: "red" }}> *</span>
                                    </label>
                                    <Select
                                        multi={false}
                                        placeholder="Pilih Kota/Kabupaten"
                                        values={
                                            formState.kota_kabupaten
                                                ? [
                                                      {
                                                          value: formState.kota_kabupaten,
                                                          label: formState.kota_kabupaten,
                                                      },
                                                  ]
                                                : []
                                        }
                                        onChange={(selected) =>
                                            handleChange("kota_kabupaten")(
                                                selected[0]?.value || "",
                                            )
                                        }
                                        options={filteredKotaKab.map((k) => ({
                                            value: k,
                                            label: k,
                                        }))}
                                        loading={loading}
                                        clearOnBlur={true}
                                        // disabled={!formState.provinsi}
                                        style={{
                                            minWidth: "17vw",
                                            backgroundColor: "#FFFFFF",
                                            borderRadius: "8px",
                                            fontSize: "0.9rem",
                                        }}
                                        labelField="label"
                                        valueField="value"
                                        className={`${
                                            errors.kota_kabupaten
                                                ? "form-control is-invalid"
                                                : ""
                                        }`}
                                    />
                                    {errors.kota_kabupaten && (
                                        <div className="invalid-feedback d-block fs-10">
                                            {errors.kota_kabupaten}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="row mt-3">
                        <div className="col-6">
                            <FileInputFormsMultiple
                                label="Dokumen Pendukung Lembaga / Yayasan"
                                placeholder={"Masukkan dokumen"}
                                onChange={handleFileChange}
                                acceptTypes={"both"}
                                required={true}
                                errorMessage={errors.dokumen}
                                addClassLabel="text-primary-tjsl fs-8"
                                addClassFile="fs-9"
                                multiple={true}
                                maxSize={100}
                            />
                        </div>
                    </div>
                    
                    <hr className="my-4" />
                    <h5 className="text-primary-tjsl mb-3">Informasi Akun Login</h5>
                    <div className="row justify-content-center">
                        <div className="col-4">
                            <InputForm
                                type="text"
                                label="Username"
                                placeholder={"Masukan Username"}
                                name="username"
                                onChange={handleChange("username")}
                                value={formState.username}
                                required={true}
                                errorMessage={errors.username}
                                maxLength={50}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                            />
                        </div>
                        <div className="col-4">
                            <InputForm
                                type="text"
                                label="Email Akun"
                                placeholder={"Masukan Email Akun"}
                                name="email_akun"
                                onChange={handleChange("email_akun")}
                                value={formState.email_akun}
                                required={true}
                                errorMessage={errors.email_akun}
                                maxLength={150}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                            />
                        </div>
                        <div className="col-4">
                            <InputForm
                                type="password"
                                label="Password"
                                placeholder={"Masukan Password"}
                                name="password"
                                onChange={handleChange("password")}
                                value={formState.password}
                                required={true}
                                errorMessage={errors.password}
                                maxLength={50}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                            />
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="row justify-content-center mt-4">
                        <div className="col-12">
                            <div className="form-group">
                                <CancelButton
                                    addClass="mr-2"
                                    redirect={RouteTJSL.LembagaPenerimaBantuan}
                                />
                                <SubmitButton
                                    data={{
                                        form: formState,
                                        status: "Selesai",
                                    }}
                                    setFieldError={setFieldError}
                                    requiredFields={[
                                        "nama_lembaga_penerima_bantuan",
                                        "alamat_lembaga_penerima_bantuan",
                                        "deskripsi_lembaga_penerima_bantuan",
                                        "npwp_lembaga_penerima_bantuan",
                                        "nib_lembaga_penerima_bantuan",
                                        "nama_pic",
                                        "nomor_kontak_pic",
                                        "email",
                                        "nama_bank",
                                        "cabang_bank",
                                        "nama_akun_rekening_lembaga",
                                        "nomor_rekening_lembaga",
                                        "wilayah",
                                        "provinsi",
                                        "kota_kabupaten",
                                        "dokumen",
                                        "username",
                                        "email_akun",
                                        "password",
                                    ]}
                                    url={EndPointRouteTJSL.LembagaPenerimaStore}
                                    redirectUrl={
                                        RouteTJSL.LembagaPenerimaBantuan
                                    }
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
