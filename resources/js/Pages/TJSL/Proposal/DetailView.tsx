import DownloadButton from "@/Components/TJSL/Components/Buttons/DownloadButton";
import ApproveButton from "@/Components/TJSL/Components/Buttons/Proposal/ApproveButton";
import RejectButton from "@/Components/TJSL/Components/Buttons/Proposal/RejectButton";
import RevisionButton from "@/Components/TJSL/Components/Buttons/Proposal/RevisionButton";
import EditButton from "@/Components/TJSL/Components/Buttons/EditButton";
import DeleteButton from "@/Components/TJSL/Components/Buttons/DeleteButton";
import CardNoHeader from "@/Components/TJSL/Components/Cards/CardNoHeader";
import WorkLogHistory from "@/Components/TJSL/Components/LogHistoryAno/WorkLogHistory";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import DetailTJSL from "@/Layouts/Components/DetailTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { usePage } from "@inertiajs/inertia-react";
import React, { useState, useEffect } from "react";
import { Inertia } from "@inertiajs/inertia";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";
import SignatureButton from "@/Components/TJSL/Components/Buttons/Proposal/SignatureButton";

type TDocumentItem = {
    name?: string;
    url?: string;
    link?: string;
    href?: string;
    [key: string]: unknown;
};

interface IProposalDetail {
    id: number;
    status: string;
    status_tandatangan: string;
    stakeholder: string;
    stakeholder_section: Record<string, unknown>;
    stakeholder_nama_yayasan: string;
    stakeholder_nama_pic: string;
    stakeholder_nomor_kontak: string;
    nomor_proposal: string;
    tahun_proposal: string;
    judul_proposal: string;
    tema_proposal: string;
    deskripsi_proposal: string;
    wilayah: string;
    jumlah_penerima_bantuan: string;
    email_pic: string;
    nama_pic_pt_smi: string;
    dokument?: TDocumentItem[];
    tanggal_proposal: string;
    nama_lembaga_penerima_bantuan: string;
    email_lembaga_penerima_bantuan: string;
    users_pic_id: number;
    program_kegiatan: string;
    jumlah_bantuan_diajukan: string | number; // <-- added property
    lembaga_penerima_section?: Record<string, unknown>; // <-- added property
    // Add for mapping
    stakeholder_pengusul?: string | number;
    stakeholder_jenis_id?: string | number;
    dokumen_penolakan?: string; // <-- added property for rejected proposals
}

interface ICurrentUser {
    info: {
        id: number;
        name: string;
    };
}

interface IDetailProps {
    proposal: IProposalDetail;
}

// Helper to convert key to label
const specialUppercaseKeys = ["pic_pt_smi"];

const toLabel = (key: string) => {
    let label = key.replace(/_/g, " ");
    specialUppercaseKeys.forEach((k) => {
        const regex = new RegExp(k.replace(/_/g, " "), "gi");
        label = label.replace(regex, k.replace(/_/g, " ").toUpperCase());
    });
    if (key === "stakeholder") {
        return "Stakeholder Pengusul";
    }
    return label.replace(/\b\w/g, (l) => l.toUpperCase());
};

// Dynamic table generator for section data
const DynamicTableSection: React.FC<{
    section: Record<string, unknown>;
    borderRadius?: number;
}> = ({ section, borderRadius = 20 }) => {
    if (!section) return null;
    const keys = Object.keys(section);

    // Render helper to handle primitives, arrays, and objects (esp. dokumen)
    const isPrimitive = (v: unknown): v is string | number | boolean =>
        ["string", "number", "boolean"].includes(typeof v as string);

    const renderValue = (value: unknown, key?: string): React.ReactNode => {
        if (value === null || value === undefined || value === "") return "-";

        // Special handling for dokumen array: render list of links
        if (key === "dokumen" && Array.isArray(value)) {
            if (value.length === 0) return "-";
            return (
                <ul style={{ margin: 0, paddingLeft: "1.2rem" }}>
                    {value.map((doc: unknown, idx: number) => {
                        if (doc && typeof doc === "object") {
                            const d = doc as TDocumentItem;
                            const name = (d.name as string) ?? `Dokumen ${idx + 1}`;
                            const url = (d.url as string) ?? (d.link as string) ?? (d.href as string) ?? "#";
                            return (
                                <li key={idx} style={{ marginBottom: 4 }}>
                                    {url && url !== "#" ? (
                                        <a
                                            href={url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {name}
                                        </a>
                                    ) : (
                                        <span>{name}</span>
                                    )}
                                </li>
                            );
                        }
                        // Primitive inside array
                        return (
                            <li key={idx} style={{ marginBottom: 4 }}>
                                {String(doc)}
                            </li>
                        );
                    })}
                </ul>
            );
        }

        // Generic arrays
        if (Array.isArray(value)) {
            if (value.length === 0) return "-";
            // Array of primitives
            if (value.every((v) => v === null || isPrimitive(v))) {
                return value
                    .map((v) => (v === null || v === undefined ? "" : String(v)))
                    .filter(Boolean)
                    .join(", ");
            }
            // Fallback: render as list of JSON strings
            return (
                <ul style={{ margin: 0, paddingLeft: "1.2rem" }}>
                    {value.map((v, i) => (
                        <li key={i} style={{ marginBottom: 4 }}>
                            {typeof v === "object" ? JSON.stringify(v) : String(v)}
                        </li>
                    ))}
                </ul>
            );
        }

        // Objects: show stringified for now
        if (typeof value === "object") {
            try {
                return JSON.stringify(value);
            } catch {
                return "-";
            }
        }

        // Primitives
        return String(value);
    };

    return (
        <table
            className="table"
            style={{
                background: "#fff",
                borderCollapse: "separate",
                borderSpacing: 0,
                borderRadius,
                overflow: "hidden",
                boxShadow: "0 0 0 1px #ECECEC",
            }}
        >
            <tbody>
                {keys.map((key, idx) => (
                    <tr key={key}>
                        <th
                            style={{
                                fontWeight: 700,
                                border: "1px solid #ECECEC",
                                borderRight: "none",
                                backgroundColor: "#F8F9FF",
                                borderTopLeftRadius:
                                    idx === 0 ? borderRadius : 0,
                                borderBottomLeftRadius:
                                    idx === keys.length - 1 ? borderRadius : 0,
                                width: "40%",
                            }}
                        >
                            {toLabel(key)}
                        </th>
                        <td
                            style={{
                                border: "1px solid #ECECEC",
                                borderLeft: "none",
                                borderTopRightRadius:
                                    idx === 0 ? borderRadius : 0,
                                borderBottomRightRadius:
                                    idx === keys.length - 1 ? borderRadius : 0,
                            }}
                        >
                            {renderValue(section[key], key)}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

const leftMenu = [
    {
        key: "stakeholder",
        title: "Stakeholder Pengusul",
        desc: "Informasi mengenai data dari stakeholder pengusul",
    },
    {
        key: "lembaga",
        title: "Lembaga Penerima Bantuan",
        desc: "Informasi mengenai data dari lembaga penerima bantuan",
    },
    {
        key: "proposal",
        title: "Proposal",
        desc: "Informasi mengenai data dari proposal",
    },
];

const DetailView = ({ proposal }: IDetailProps) => {
    const { props } = usePage();
    const curUser = props.user as ICurrentUser;
    const [selected, setSelected] = useState("stakeholder");

    useEffect(() => {
        const handler = () => {
            Inertia.visit(window.location.href, { only: ["proposal"] });
        };
        window.addEventListener("proposal:statusChanged", handler);
        return () =>
            window.removeEventListener("proposal:statusChanged", handler);
    }, []);

    // Prepare dynamic sections from backend data
    const stakeholderSection = proposal.stakeholder_section || {};
    const lembagaSection = proposal.lembaga_penerima_section || {};
    // Prepare proposal section data
    const proposalSection = {
        tahun_proposal: proposal.tahun_proposal,
        nomor_proposal: proposal.nomor_proposal,
        judul_proposal: proposal.judul_proposal,
        tema_proposal: proposal.tema_proposal,
        tanggal_proposal: proposal.tanggal_proposal,
        deskripsi_proposal: proposal.deskripsi_proposal,
        wilayah: proposal.wilayah,
        jumlah_penerima_bantuan: proposal.jumlah_penerima_bantuan,
        jumlah_bantuan_diajukan: proposal.jumlah_bantuan_diajukan,
        email_pic: proposal.email_pic,
        nama_pic_pt_smi: proposal.nama_pic_pt_smi,
        program_kegiatan: proposal.program_kegiatan,
        dokumen: proposal.dokument,
    };

    const stakeholderContent = (
        <>
            <div
                className="card-header"
                style={{ background: "transparent", padding: "1.3em" }}
            >
                <h5
                    className="font-weight-bold"
                    style={{ color: "var(--primary-tjsl)" }}
                >
                    Stakeholder Pengusul
                </h5>
                <small className="text-muted">
                    Informasi mengenai data dari stakeholder pengusul
                </small>
            </div>
            <div className="card-body">
                <div className="mt-0">
                    <DynamicTableSection section={stakeholderSection} />
                </div>
            </div>
        </>
    );

    const lembagaContent = (
        <>
            <div
                className="card-header"
                style={{ background: "transparent", padding: "1.3em" }}
            >
                <h5
                    className="font-weight-bold"
                    style={{ color: "var(--primary-tjsl)" }}
                >
                    Lembaga Penerima Bantuan
                </h5>
                <small className="text-muted">
                    Informasi mengenai data dari lembaga penerima bantuan
                </small>
            </div>
            <div className="card-body">
                <div className="mt-0">
                    <DynamicTableSection section={lembagaSection} />
                </div>
            </div>
        </>
    );

    const proposalContent = (
        <>
            <div
                className="card-header"
                style={{ background: "transparent", padding: "1.3em" }}
            >
                <h5
                    className="font-weight-bold"
                    style={{ color: "var(--primary-tjsl)" }}
                >
                    Proposal
                </h5>
                <small className="text-muted">
                    Informasi mengenai data dari proposal
                </small>
            </div>
            <div className="card-body">
                <div className="mt-0">
                    <DynamicTableSection section={proposalSection} />
                </div>
            </div>
        </>
    );

    const contentMap: Record<string, React.ReactNode> = {
        stakeholder: stakeholderContent,
        lembaga: lembagaContent,
        proposal: proposalContent,
    };

    return (
        <MainTJSL
            header="Proposal"
            title="Daftar Proposal"
            secondTitle="Lihat Detail Proposal"
            titleLinks={[`${RouteTJSL.ViewProposal}`]}
        >
            <DetailTJSL>
                <div className="col-10 pl-0">
                    <div className="col-6" style={{ fontSize: "14px" }}>
                        <label>Status Proposal : </label>

                        {PermissionCheck([
                            PermissionTJSL.tjslProposalSignature.toString(),
                        ]) ? (
                            <>
                                {proposal.status_tandatangan == null && (
                                    <button
                                        type="button"
                                        className="badge badge-secondary-tjsl ml-2"
                                        style={{ pointerEvents: "none" }}
                                    >
                                        Menunggu Tanda Tangan
                                    </button>
                                )}

                                {proposal.status_tandatangan != null && (
                                    <button
                                        type="button"
                                        className="badge badge-success-tjsl ml-2"
                                        style={{ pointerEvents: "none" }}
                                    >
                                        {proposal.status_tandatangan}
                                    </button>
                                )}
                            </>
                        ) : (
                            <>
                                {proposal.status === "Diproses" && (
                                    <button
                                        type="button"
                                        className="badge badge-primary-tjsl ml-2"
                                        style={{
                                            pointerEvents: "none",
                                            color: "#0096F2",
                                            border: "1px solid #0096F2",
                                            backgroundColor: "#F8F9FF",
                                        }}
                                    >
                                        Menunggu Persetujuan
                                    </button>
                                )}

                                {proposal.status === "Disetujui" && (
                                    <button
                                        type="button"
                                        className="badge badge-success-tjsl ml-2"
                                        style={{ pointerEvents: "none" }}
                                    >
                                        {proposal.status}
                                    </button>
                                )}

                                {proposal.status === "Ditolak" && (
                                    <button
                                        type="button"
                                        className="badge badge-danger-tjsl ml-2"
                                        style={{ pointerEvents: "none" }}
                                    >
                                        {proposal.status}
                                    </button>
                                )}

                                {proposal.status === "Revisi" && (
                                    <button
                                        type="button"
                                        className="badge badge-warning-tjsl ml-2"
                                        style={{ pointerEvents: "none" }}
                                    >
                                        {proposal.status}
                                    </button>
                                )}
                            </>
                        )}
                    </div>
                    <div className="col-6 d-flex justify-content-end">
                        {PermissionCheck([
                            PermissionTJSL.tjslProposalSignature.toString(),
                        ]) ? (
                            <>
                                <DownloadButton
                                    url={`${EndPointRouteTJSL.ProposalDownload}/${proposal.id}`}
                                    addClass="mr-2"
                                />

                                {proposal.status_tandatangan == null && (
                                    <SignatureButton
                                        email={proposal.email_pic}
                                        phone="#"
                                    />
                                )}
                            </>
                        ) : (
                            <>
                                {(proposal.status === "Diproses" || proposal.status === "Revisi") && (
                                    <>
                                        <ApproveButton
                                            addClass="mr-2"
                                            proposalId={proposal.id}
                                        />
                                        <RevisionButton
                                            addClass="mr-2"
                                            proposalId={proposal.id}
                                        />
                                        <RejectButton
                                            proposalId={proposal.id}
                                        />
                                    </>
                                )}

                                {curUser.info.id == proposal.users_pic_id &&
                                    (proposal.status === "Draft" ||
                                        proposal.status === "Revisi") && (
                                        <>
                                            {PermissionCheck([
                                                PermissionTJSL.tjslProposalEdit.toString(),
                                            ]) && (
                                                    <EditButton
                                                        label={" Proposal"}
                                                        addClass="mr-2"
                                                        url={`${RouteTJSL.EditProposal}/${proposal.id}`}
                                                    />
                                                )}
                                            {PermissionCheck([
                                                PermissionTJSL.tjslProposalDelete.toString(),
                                            ]) && (
                                                    <DeleteButton
                                                        addClass="mr-2"
                                                        apiUrl={`${EndPointRouteTJSL.ProposalDelete}/${proposal.id}`}
                                                        redirectUrl={`${RouteTJSL.Proposal}`}
                                                    />
                                                )}
                                        </>
                                    )}

                                {proposal.status == "Disetujui" && (
                                    <DownloadButton
                                        url={`${EndPointRouteTJSL.ProposalDownload}/${proposal.id}`}
                                    />
                                )}
                            </>
                        )}
                    </div>
                    <div className="col-12 mt-3">
                        <CardNoHeader addClass="mt-3">
                            <div className="col-12 mb-2 pl-3">
                                <label
                                    style={{
                                        color: "var(--primary-tjsl)",
                                        fontSize: "x-large",
                                    }}
                                >
                                    <b>Detil Proposal</b>
                                </label>
                            </div>
                            <div className="col-3 mt-3">
                                <div
                                    style={{
                                        borderRadius: "16px",
                                        boxShadow:
                                            "0 4px 24px 0 rgba(43,92,138,0.10)",
                                        background: "#fff",
                                    }}
                                >
                                    <div>
                                        {leftMenu.map((item, idx) => {
                                            // Determine shadow style based on selected and position
                                            let boxShadow = undefined;
                                            if (selected === item.key) {
                                                if (idx === 0) {
                                                    boxShadow =
                                                        "rgb(102 113 123 / 51%) 0px 4px 24px 0px";
                                                } else if (
                                                    idx ===
                                                    leftMenu.length - 1
                                                ) {
                                                    boxShadow =
                                                        "rgb(93 100 106 / 24%) 0px -8px 16px -4px ";
                                                } else {
                                                    boxShadow =
                                                        "rgb(102 113 123 / 51%) 0px 4px 24px 0px, rgb(93 100 106 / 24%) 0px -8px 16px -4px";
                                                }
                                            }
                                            return (
                                                <div
                                                    key={item.key}
                                                    className={`mb-0 p-3 ${selected === item.key
                                                        ? "bg-white border"
                                                        : ""
                                                        }`}
                                                    style={{
                                                        cursor: "pointer",
                                                        boxShadow: boxShadow,
                                                        border:
                                                            selected ===
                                                                item.key
                                                                ? undefined
                                                                : "1px solid #E5E6E8",
                                                        transform:
                                                            selected ===
                                                                item.key
                                                                ? "scale(1.04)"
                                                                : "scale(1)",
                                                        zIndex:
                                                            selected ===
                                                                item.key
                                                                ? 2
                                                                : 1,
                                                        transition:
                                                            "all 0.18s cubic-bezier(.4,2,.6,1)",
                                                        borderTopLeftRadius:
                                                            idx === 0 ? 8 : 0,
                                                        borderTopRightRadius:
                                                            idx === 0 ? 8 : 0,
                                                        borderBottomRightRadius:
                                                            idx ===
                                                                leftMenu.length - 1
                                                                ? 8
                                                                : 0,
                                                        borderBottomLeftRadius:
                                                            idx ===
                                                                leftMenu.length - 1
                                                                ? 8
                                                                : 0,
                                                        position: "relative",
                                                        overflow: "hidden",
                                                    }}
                                                    onClick={() =>
                                                        setSelected(item.key)
                                                    }
                                                >
                                                    {selected === item.key && (
                                                        <div
                                                            style={{
                                                                position:
                                                                    "absolute",
                                                                left: 0,
                                                                top: 0,
                                                                bottom: 0,
                                                                width: 6,
                                                                background:
                                                                    "#2b5c8a",
                                                                borderTopLeftRadius:
                                                                    idx === 0
                                                                        ? 8
                                                                        : 0,
                                                                borderBottomLeftRadius:
                                                                    idx ===
                                                                        leftMenu.length -
                                                                        1
                                                                        ? 8
                                                                        : 0,
                                                                borderTopRightRadius: 8,
                                                                borderBottomRightRadius: 8,
                                                            }}
                                                        />
                                                    )}
                                                    <div
                                                        className={`font-weight-bold fs-8 `}
                                                        style={{
                                                            color:
                                                                selected ===
                                                                    item.key
                                                                    ? "var(--primary-tjsl)"
                                                                    : "#AAABAE",
                                                            position:
                                                                "relative",
                                                            zIndex: 1,
                                                        }}
                                                    >
                                                        {item.title}
                                                    </div>
                                                    <div
                                                        className="pt-1 text-muted"
                                                        style={{
                                                            position:
                                                                "relative",
                                                            zIndex: 1,
                                                            color: "#C6C6C9",
                                                            fontSize: "10px",
                                                        }}
                                                    >
                                                        {item.desc}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                            <div className="col-9 mt-3">
                                <div
                                    className="card border-0"
                                    style={{
                                        borderRadius: "16px",
                                        minHeight: "600px",
                                        boxShadow: "0px 0px 10px 0px #00000040",
                                    }}
                                >
                                    {contentMap[selected]}
                                </div>
                            </div>
                        </CardNoHeader>
                    </div>
                </div>
                <div className="col-2 px-0">
                    <WorkLogHistory
                        header={"Proposal"}
                        message={"log history"}
                        apiEndpoint={`${EndPointRouteTJSL.ProposalHistoryLog}/${proposal.id}`}
                    />
                </div>
            </DetailTJSL>
        </MainTJSL>
    );
};

export default DetailView;
