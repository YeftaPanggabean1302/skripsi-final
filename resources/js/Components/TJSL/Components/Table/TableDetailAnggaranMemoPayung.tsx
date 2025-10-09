import React, { useEffect, useState } from "react";
import Table from "./Main/Table";
import { Link } from "@inertiajs/inertia-react";
import InputDecimalNumberBadgeNoBorder from "../Forms/InputDecimalNumberBadgeNoBorder";
import angkaTerbilang from "@develoka/angka-terbilang-js";
import { toCapitalCase } from "@/Utils/string";

interface TableProps {
    formState;
    setFormState?;
    errors?: any;
    addClassTable?: string;
    addStyle?: any;
    isDetail?: boolean;
}

const TableDetailAnggaranMemoPayung = ({
    formState,
    setFormState = {},
    errors = {},
    addClassTable = "",
    addStyle = {},
    isDetail = false,
}: TableProps) => {
    const [totalAnggaran, setTotalAnggaran] = useState<string | number>(null);
    const [totalTerbilang, setTotalTerbilang] = useState<string>("");
    const handleInputChange = (key, value) => {
        // Update the form state with the new value
        setFormState((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };

    useEffect(() => {
        // Calculate the total anggaran when the component mounts
        const anggaranProgramTjsl = formState.anggaran_program_tjsl || 0;
        const anggaranProgramBantuanPumk =
            formState.anggaran_program_bantuan_pumk || 0;
        const anggaranProgramBantuanSmiBerbagi =
            formState.anggaran_program_bantuan_smi_berbagi || 0;
        const total =
            parseFloat(String(anggaranProgramTjsl).replace(/\./g, "")) +
            parseFloat(String(anggaranProgramBantuanPumk).replace(/\./g, "")) +
            parseFloat(
                String(anggaranProgramBantuanSmiBerbagi).replace(/\./g, ""),
            );

        setTotalAnggaran(total);
        // const terbilang = require("angka-terbilang").default;
        setTotalTerbilang(total ? angkaTerbilang(total) : "");
    }, []);

    useEffect(() => {
        // Calculate the total anggaran when the component mounts
        const anggaranProgramTjsl = formState.anggaran_program_tjsl || 0;
        const anggaranProgramBantuanPumk =
            formState.anggaran_program_bantuan_pumk || 0;
        const anggaranProgramBantuanSmiBerbagi =
            formState.anggaran_program_bantuan_smi_berbagi || 0;
        const total =
            parseFloat(String(anggaranProgramTjsl).replace(/\./g, "")) +
            parseFloat(String(anggaranProgramBantuanPumk).replace(/\./g, "")) +
            parseFloat(
                String(anggaranProgramBantuanSmiBerbagi).replace(/\./g, ""),
            );

        setTotalAnggaran(total);
        // const terbilang = require("angka-terbilang").default;
        setTotalTerbilang(total ? angkaTerbilang(total) : "");
    }, [
        formState.anggaran_program_tjsl,
        formState.anggaran_program_bantuan_pumk,
        formState.anggaran_program_bantuan_smi_berbagi,
    ]);

    const toTitleCase = (str) => {
        return str
            .toLowerCase()
            .split(" ")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");
    };

    return (
        <>
            {/* Table */}
            <div className="table-container mb-0">
                <table
                    className={`table mb-0 ${addClassTable}`}
                    style={addStyle}
                >
                    <thead
                        className="fs-9 text-center align-middle border-left-0 border-right-0"
                        style={{ backgroundColor: "#F9FBFE" }}
                    >
                        <tr>
                            <th scope="col">Keterangan</th>
                            <th scope="col">Jumlah Biaya</th>
                        </tr>
                    </thead>
                    <tbody className="fs-9">
                        <tr>
                            <td className="align-middle text-primary-tjsl">
                                Anggaran Program Bantuan TJSL
                            </td>
                            <td>
                                <InputDecimalNumberBadgeNoBorder
                                    name={"anggaran_program_tjsl"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    className={"text-right"}
                                    placeholder="masukkan nominal"
                                    value={
                                        formState.anggaran_program_tjsl || null
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "anggaran_program_tjsl",
                                            value,
                                        )
                                    }
                                    readOnly={isDetail}
                                    errorMessage={errors.anggaran_program_tjsl}
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className="align-middle text-primary-tjsl">
                                Anggaran Program Bantuan PUMK
                            </td>
                            <td>
                                <InputDecimalNumberBadgeNoBorder
                                    name={"anggaran_program_bantuan_pumk"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    className={"text-right"}
                                    placeholder="masukkan nominal"
                                    value={
                                        formState.anggaran_program_bantuan_pumk ||
                                        null
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "anggaran_program_bantuan_pumk",
                                            value,
                                        )
                                    }
                                    readOnly={isDetail}
                                    errorMessage={
                                        errors.anggaran_program_bantuan_pumk
                                    }
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className="align-middle text-primary-tjsl">
                                Anggaran Program Bantuan SMI Berbagi
                            </td>
                            <td>
                                <InputDecimalNumberBadgeNoBorder
                                    name={
                                        "anggaran_program_bantuan_smi_berbagi"
                                    }
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    className={"text-right"}
                                    placeholder="masukkan nominal"
                                    value={
                                        formState.anggaran_program_bantuan_smi_berbagi ||
                                        null
                                    }
                                    onChange={(value) =>
                                        handleInputChange(
                                            "anggaran_program_bantuan_smi_berbagi",
                                            value,
                                        )
                                    }
                                    readOnly={isDetail}
                                    errorMessage={
                                        errors.anggaran_program_bantuan_smi_berbagi
                                    }
                                />
                            </td>
                        </tr>
                        <tr className="fw-bold">
                            <td className="align-middle">
                                <b className="text-primary-tjsl">
                                    Total Anggaran Memo Payung
                                </b>
                            </td>
                            <td>
                                <InputDecimalNumberBadgeNoBorder
                                    readOnly={true}
                                    name={"total_anggaran"}
                                    badge={"Rp"}
                                    badgePosition={"front"}
                                    className={"text-right fw-bold"}
                                    placeholder="masukkan nominal"
                                    value={
                                        totalAnggaran || (isDetail ? 0 : null)
                                    }
                                    addClassBadge="fw-bold"
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className="align-middle">
                                <b className="text-primary-tjsl">Terbilang</b>
                            </td>
                            <td className="text-right align-middle fw-bold text-danger">
                                <span>
                                    {toTitleCase(totalTerbilang) ||
                                        (isDetail ? "Nol" : null)}
                                </span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default TableDetailAnggaranMemoPayung;
