import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/TJSL/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/Anggaran/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { usePage } from "@inertiajs/inertia-react";
import React, { useEffect, useState } from "react";
import { TableEditAlokasi } from "@/Components/TJSL/Components/Table/Anggaran/TableEditAlokasi";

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
    const [invalidSectors, setInvalidSectors] = useState<string[]>([]);
    const [unallocatedPool, setUnallocatedPool] = useState<number>(0); // new

    // derive sektor labels once per render
    const sektorLabels: string[] = Array.isArray(props.sektorList)
        ? props.sektorList.map((s: any) => s.label)
        : [];

    // build details from existing anggaran (include any new sektor as blank)
    const anggaranDetails: any[] = Array.isArray(
        props.anggaran?.anggaran_details,
    )
        ? props.anggaran.anggaran_details
        : [];

    const mergedDetails = sektorLabels.map((label) => {
        const found = anggaranDetails.find(
            (d: any) => d?.tema?.tema === label || d?.tema?.label === label,
        );
        return {
            label,
            alokasi: found ? Number(found.alokasi || 0) : 0,
            sisa: found ? Number(found.sisa_anggaran_alokasi || 0) : 0,
        };
    });

    // map sektor -> spent (fixed baseline usage)
    const spentPerSektor = React.useMemo(() => {
        const m: Record<string, number> = {};
        mergedDetails.forEach((d) => {
            const spent = (d.alokasi || 0) - (d.sisa || 0);
            m[d.label] = spent < 0 ? 0 : spent;
        });
        return m;
    }, [mergedDetails]);

    // prefill alokasiData on mount / when anggaran changes
    useEffect(() => {
        if (mergedDetails.length) {
            const map: Record<string, number> = {};
            mergedDetails.forEach((d) => (map[d.label] = d.alokasi));
            setAlokasiData(map);
        }
    }, [props.anggaran]);

    // validate whenever alokasi changes
    useEffect(() => {
        recomputeAllokasiError(alokasiData);
    }, [alokasiData]);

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

    return (
        <>
            <MainTJSL
                header="Anggaran Bantuan TJSL"
                title="Daftar Anggaran Bantuan TJSL Per Tahun"
                secondTitle={[
                    "Lihat Detail Anggaran Bantuan TJSL",
                    "Edit Anggaran Bantuan TJSL",
                ]}
                titleLinks={[
                    RouteTJSL.Anggaran,
                    `${RouteTJSL.DetailAnggaran}/${props.anggaran?.id}`,
                ]}
            >
                <CardForm formTitle="Edit Anggaran Bantuan TJSL">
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
                            <TableEditAlokasi
                                sektorList={sektorLabels}
                                details={mergedDetails}
                                value={alokasiData}
                                onChange={setAlokasiData}
                                invalidSectors={invalidSectors}
                                errorMessage={alokasiError || undefined}
                                onPoolChange={setUnallocatedPool} // new
                            />
                        </div>
                    </div>

                    <div className="row justify-content-center mt-4">
                        <div className="col-12">
                            <div className="form-group">
                                <CancelButton />
                                <SubmitButton
                                    data={{
                                        form: formAnggaran,
                                        status: 4,
                                        id: props.anggaran?.id,
                                        alokasi: Array.isArray(props.sektorList)
                                            ? props.sektorList.map((s: any) => {
                                                  const label = s.label;
                                                  const alokasiNow = Number(
                                                      alokasiData[label] || 0,
                                                  );
                                                  const spent =
                                                      spentPerSektor[label] ||
                                                      0;
                                                  const sisa =
                                                      alokasiNow - spent < 0
                                                          ? 0
                                                          : alokasiNow - spent;
                                                  return {
                                                      label,
                                                      id: s.id,
                                                      alokasi: alokasiNow,
                                                      sisa, // <-- send remaining nominal
                                                  };
                                              })
                                            : [],
                                    }}
                                    addClass="ml-2"
                                    redirectUrl={RouteTJSL.Anggaran}
                                    requiredFields={["tahun"]}
                                    url={EndPointRouteTJSL.AnggaranUpdate}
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
                                        if (unallocatedPool !== 0) {
                                            setAlokasiError(
                                                "Anggaran Tak Bertuan harus 0 sebelum submit",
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
