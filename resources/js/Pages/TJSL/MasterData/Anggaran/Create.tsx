import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/TJSL/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/Anggaran/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { usePage } from "@inertiajs/inertia-react";
import React, { useEffect, useState } from "react";
import TableAlokasi from "../../../../Components/TJSL/Components/Table/Anggaran/TableAlokasi";

const Create = () => {
    const { props } = usePage() as any;

    // Set initial tahun to current year
    const currentYear = new Date().getFullYear();
    const [formAnggaran, setFormAnggaran] = useState<any>({
        tahun: currentYear,
    });
    const [errors, setErrors] = useState<any>({});
    const [alokasiData, setAlokasiData] = useState<Record<string, number>>({});
    const [alokasiError, setAlokasiError] = useState<string | null>(null);
    const [invalidSectors, setInvalidSectors] = useState<string[]>([]); // <--- add

    // derive sektor labels once per render
    const sektorLabels: string[] = Array.isArray(props.sektorList)
        ? props.sektorList.map((s: any) => s.label)
        : [];

    // <-- add: expected total from Memo Payung (server prop)
    const expectedTotal: number = Number(props.anggaranProgramTjsl) || 0;

    // <-- add: formatter
    const formatID = (val: number) =>
        new Intl.NumberFormat("id-ID").format(Number(val || 0));

    // helper to recompute invalid sectors and message
    const recomputeInvalid = (data: Record<string, number>) => {
        const missing = sektorLabels.filter(
            (s) => !data[s] || Number(data[s]) <= 0,
        );
        setInvalidSectors(missing);
        setAlokasiError(
            missing.length
                ? "Data diatas harus diisi semua terlebih dahulu"
                : null,
        );
    };

    // <-- add: recompute error on mismatch totals or missing sektor
    const recomputeAllokasiError = (data: Record<string, number>) => {
        const missing = sektorLabels.filter(
            (s) => !data[s] || Number(data[s]) <= 0,
        );
        setInvalidSectors(missing);

        const sum = Object.values(data).reduce(
            (acc, v) => acc + Number(v || 0),
            0,
        );

        if (missing.length) {
            setAlokasiError("Data diatas harus diisi semua terlebih dahulu");
        } else if (sum !== expectedTotal) {
            setAlokasiError(
                `Total tidak sesuai dengan nominal di Memo Payung yaitu : Rp ${formatID(
                    expectedTotal,
                )}.`,
            );
        } else {
            setAlokasiError(null);
        }
    };

    function handleChange(field: string) {
        return (value: string | number) => {
            setFormAnggaran((prev: any) => ({
                ...prev,
                [field]: value,
            }));
        };
    }

    function setFieldError(field: string, message: string): void {
        setErrors((prevErrors: any) => ({
            ...prevErrors,
            [field]: message,
        }));
    }

    // determine if table is still empty
    // const isAlokasiEmpty = Object.keys(alokasiData).length === 0;
    const isAlokasiEmpty = !sektorLabels.some(
        (label) => Number(alokasiData[label]) > 0,
    );

    return (
        <>
            <MainTJSL
                header="Anggaran Bantuan TJSL"
                title="Daftar Anggaran Bantuan TJSL Per Tahun"
                secondTitle="Tambah Baru Anggaran Bantuan TJSL"
                titleLinks={[RouteTJSL.Anggaran, RouteTJSL.CreateAnggaran]}
            >
                <CardForm formTitle="Tambah Baru Daftar Anggaran Bantuan TJSL">
                    <div className="row ">
                        <div className="col-6">
                            <InputForm
                                placeholder="Tahun Penyaluran Bantuan TJSL"
                                type="text"
                                label="Tahun Penyaluran"
                                name="tahun"
                                onChange={handleChange("tahun")}
                                value={formAnggaran.tahun || ""}
                                required={true}
                                errorMessage={errors.tahun}
                                readOnly
                            />
                        </div>
                    </div>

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

                    <div className="row px-2 mt-2 ">
                        <div className="col-12">
                            <TableAlokasi
                                value={alokasiData}
                                onChange={(data) => {
                                    setAlokasiData(data);
                                    // keep warnings/row highlight updated while typing
                                    // recomputeAllokasiError(data); // <--- add
                                }}
                                errorMessage={alokasiError}
                                sektorList={sektorLabels}
                                invalidSectors={invalidSectors} // <--- add
                            />
                        </div>
                    </div>

                    <div className="row justify-content-center mt-4">
                        <div className="col-12">
                            <div className="form-group">
                                <CancelButton />
                                <DraftButton
                                    url={EndPointRouteTJSL.AnggaranStore}
                                    data={{
                                        form: formAnggaran,
                                        status: 2, // <--- add status field
                                        alokasi: Array.isArray(props.sektorList)
                                            ? props.sektorList.map(
                                                  (s: any) => ({
                                                      label: s.label,
                                                      id: s.id,
                                                      alokasi: Number(
                                                          alokasiData[
                                                              s.label
                                                          ] || 0,
                                                      ),
                                                  }),
                                              )
                                            : [],
                                    }}
                                    addClass="ml-2"
                                    requiredFields={["tahun"]}
                                    setFieldError={setFieldError}
                                    disabled={isAlokasiEmpty} // disable when table empty
                                />
                                <SubmitButton
                                    data={{
                                        form: formAnggaran,
                                        status: 4, // <--- add status field
                                        alokasi: Array.isArray(props.sektorList)
                                            ? props.sektorList.map(
                                                  (s: any) => ({
                                                      label: s.label,
                                                      id: s.id,
                                                      alokasi: Number(
                                                          alokasiData[
                                                              s.label
                                                          ] || 0,
                                                      ),
                                                  }),
                                              )
                                            : [],
                                    }}
                                    addClass="ml-2"
                                    redirectUrl={RouteTJSL.Anggaran}
                                    requiredFields={["tahun"]}
                                    url={EndPointRouteTJSL.AnggaranStore}
                                    setFieldError={setFieldError}
                                    beforeSubmit={async () => {
                                        // <--- add: validate before submit
                                        const data = alokasiData;
                                        const missing = sektorLabels.filter(
                                            (s) =>
                                                !data[s] ||
                                                Number(data[s]) <= 0,
                                        );
                                        const sum = Object.values(data).reduce(
                                            (acc, v) => acc + Number(v || 0),
                                            0,
                                        );

                                        if (missing.length) {
                                            setInvalidSectors(missing);
                                            setAlokasiError(
                                                "Data diatas harus diisi semua terlebih dahulu",
                                            );
                                            return false;
                                        }

                                        if (sum !== expectedTotal) {
                                            setAlokasiError(
                                                `Total tidak sesuai dengan nominal di Memo Payung yaitu : Rp ${formatID(
                                                    expectedTotal,
                                                )}.`,
                                            );
                                            return false;
                                        }

                                        setAlokasiError(null);
                                        return true;
                                    }}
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
