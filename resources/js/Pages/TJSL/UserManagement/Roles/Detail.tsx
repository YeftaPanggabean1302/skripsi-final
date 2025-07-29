import DeleteButton from "@/Components/TJSL/Components/Buttons/DeleteButton";
import EditButton from "@/Components/TJSL/Components/Buttons/EditButton";
import CardNoHeader from "@/Components/TJSL/Components/Cards/CardNoHeader";
import VerticalTableTJSL from "@/Components/TJSL/Components/Table/VerticalTableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import DetailTJSL from "@/Layouts/Components/DetailTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import React from "react";
import { usePage } from "@inertiajs/inertia-react";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";

const Detail = () => {
    const { details } = usePage().props as any;

    return (
        <MainTJSL
            header="Peran"
            title="Daftar Peran"
            secondTitle="Lihat Detil Peran"
            titleLinks={[`${RouteTJSL.Roles}`, "Detail Peran"]}
        >
            <DetailTJSL>
                <div className="col-12 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}></div>
                    <div className="col-6 d-flex justify-content-end">
                        {PermissionCheck([
                            PermissionTJSL.detailRole.toString(),
                        ]) && (
                            <EditButton
                                label="Peran"
                                addClass="ml-2"
                                url={`${RouteTJSL.EditRole}/${details.id}`}
                            />
                        )}

                        {PermissionCheck([
                            PermissionTJSL.hapusRole.toString(),
                        ]) &&
                            details.isUsed === false && (
                                <DeleteButton
                                    apiUrl={`${EndPointRouteTJSL.RoleMasterDelete}/${details.id}`}
                                    addClass="ml-2"
                                    redirectUrl={`${RouteTJSL.Roles}`}
                                />
                            )}
                    </div>
                    <div className="col-12 mt-3">
                        <CardNoHeader>
                            <div className="col-12 mb-4 pl-0">
                                <label
                                    style={{
                                        color: "var(--primary-tjsl)",
                                        fontSize: "x-large",
                                    }}
                                >
                                    <b style={{ color: "var(--blue-navtabs)" }}>
                                        Detail Peran
                                    </b>
                                </label>
                            </div>
                            {/* Table for Role Name and Permissions */}
                            <div className="col-12 pl-0">
                                <table
                                    className="table"
                                    style={{ background: "transparent" }}
                                >
                                    <tbody>
                                        <tr>
                                            <th
                                                style={{
                                                    width: "20vw",
                                                    backgroundColor: "#F0F0F4",
                                                    border: "1px solid #B9B9B9",
                                                }}
                                                className="fs-9"
                                            >
                                                Nama
                                            </th>
                                            <td
                                                style={{
                                                    border: "1px solid #B9B9B9",
                                                }}
                                                className="fs-9"
                                            >
                                                {details.role}
                                            </td>
                                        </tr>
                                        <tr>
                                            <th
                                                style={{
                                                    width: "20vw",
                                                    backgroundColor: "#F0F0F4",
                                                    border: "1px solid #B9B9B9",
                                                }}
                                                className="fs-9"
                                            >
                                                Akses
                                            </th>
                                            <td
                                                style={{
                                                    border: "1px solid #B9B9B9",
                                                }}
                                                className="fs-9"
                                            >
                                                <div className="row">
                                                    {(() => {
                                                        const permissions =
                                                            details.permissions ||
                                                            [];
                                                        const mid = Math.ceil(
                                                            permissions.length /
                                                                2,
                                                        );
                                                        const left =
                                                            permissions.slice(
                                                                0,
                                                                mid,
                                                            );
                                                        const right =
                                                            permissions.slice(
                                                                mid,
                                                            );
                                                        return (
                                                            <>
                                                                <div className="col-6">
                                                                    <ul
                                                                        style={{
                                                                            paddingLeft:
                                                                                "1.2em",
                                                                            marginBottom: 0,
                                                                        }}
                                                                    >
                                                                        {left.map(
                                                                            (
                                                                                perm,
                                                                                idx,
                                                                            ) => (
                                                                                <li
                                                                                    key={
                                                                                        idx
                                                                                    }
                                                                                >
                                                                                    {
                                                                                        perm
                                                                                    }
                                                                                </li>
                                                                            ),
                                                                        )}
                                                                    </ul>
                                                                </div>
                                                                <div className="col-6">
                                                                    <ul
                                                                        style={{
                                                                            paddingLeft:
                                                                                "1.2em",
                                                                            marginBottom: 0,
                                                                        }}
                                                                    >
                                                                        {right.map(
                                                                            (
                                                                                perm,
                                                                                idx,
                                                                            ) => (
                                                                                <li
                                                                                    key={
                                                                                        idx
                                                                                    }
                                                                                >
                                                                                    {
                                                                                        perm
                                                                                    }
                                                                                </li>
                                                                            ),
                                                                        )}
                                                                    </ul>
                                                                </div>
                                                            </>
                                                        );
                                                    })()}
                                                </div>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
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
                        </CardNoHeader>
                    </div>
                </div>
            </DetailTJSL>
        </MainTJSL>
    );
};

export default Detail;
