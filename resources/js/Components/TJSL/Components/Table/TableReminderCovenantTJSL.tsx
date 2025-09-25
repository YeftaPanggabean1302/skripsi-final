import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import FileInputForms from "../Forms/FileInputForms";
import InputForm from "../Forms/InputForms"; // added
import TextAreaForm from "../Forms/TextAreaForm"; // NEW: use for reject reason
import Swal from "sweetalert2";
import { EndPointRouteTJSL } from "@/Enums/TJSL/RouteTJSL";
// NEW: use axios for all HTTP requests
import axios from "axios";

interface TableProps {
    apiEndpoint: string;
    addClassTable?: string;
    covenantId: number;
    approveSection?: boolean;
    showsActionMenu?: boolean; // NEW: to control action menu visibility
}

const TableReminderCovenantTJSL = ({
    apiEndpoint,
    addClassTable = "",
    covenantId = 0,
    approveSection = false,
    showsActionMenu = true,
}: TableProps) => {
    const [rows, setRows] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [openMenuId, setOpenMenuId] = useState<number | null>(null);
    const uploadForRow = useRef<number | null>(null);
    const anchorRef = useRef<HTMLElement | null>(null);
    const [menuPos, setMenuPos] = useState<{ top: number; left: number }>({
        top: 0,
        left: 0,
    });
    const menuRef = useRef<HTMLDivElement | null>(null);

    // NEW: minimal modal state for "Upload"
    const [uploadModalOpen, setUploadModalOpen] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [tanggalPemenuhan, setTanggalPemenuhan] = useState<string>("");
    const [uploading, setUploading] = useState(false);

    // NEW: Reject modal state
    const [rejectModalOpen, setRejectModalOpen] = useState(false);
    const [alasan, setAlasan] = useState<string>("");
    const [rejecting, setRejecting] = useState(false);
    const [rejectError, setRejectError] = useState<string | null>(null);
    const rejectForRow = useRef<number | null>(null);

    // Helper to format today as dd-mm-yyyy
    const formatToday = () => {
        const d = new Date();
        const dd = String(d.getDate()).padStart(2, "0");
        const mm = String(d.getMonth() + 1).padStart(2, "0");
        const yyyy = d.getFullYear();
        return `${dd}-${mm}-${yyyy}`;
    };

    useEffect(() => {
        fetchRows();
        // close popup on outside click
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (
                !target.closest(".tjsl-action-menu") &&
                !target.closest(".tjsl-action-btn")
            ) {
                setOpenMenuId(null);
            }
        };
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [apiEndpoint]);

    // compute menu position and open menu (attached to body via portal)
    const onActionButtonClick = (e: React.MouseEvent, rowId: number) => {
        e.stopPropagation();
        const btn = e.currentTarget as HTMLElement;
        anchorRef.current = btn;
        const rect = btn.getBoundingClientRect();
        const scrollY = window.scrollY || window.pageYOffset;
        const scrollX = window.scrollX || window.pageXOffset;
        // default prefer to show to the right of button
        let left = rect.right + 8 + scrollX;
        const top = rect.top + 28 + scrollY;
        // adjust if overflow right edge (assume menu width ~ 200)
        const menuWidth = 220;
        if (left + menuWidth > window.innerWidth + scrollX) {
            left = rect.left - menuWidth - 8 + scrollX;
        }
        setMenuPos({ top, left });
        setOpenMenuId(openMenuId === rowId ? null : rowId);
    };

    // recompute menu position based on anchor and menu size (flip above if needed)
    const repositionMenu = () => {
        const btn = anchorRef.current;
        const menu = menuRef.current;
        if (!btn || !menu) return;
        const btnRect = btn.getBoundingClientRect();
        const menuRect = menu.getBoundingClientRect();
        const scrollY = window.scrollY || window.pageYOffset;
        const scrollX = window.scrollX || window.pageXOffset;

        // prefer below the button
        let top = btnRect.bottom + 8 + scrollY;
        // if it would overflow bottom, try place above
        if (btnRect.bottom + menuRect.height > window.innerHeight) {
            const aboveTop = btnRect.top - menuRect.height - 8 + scrollY;
            if (aboveTop >= 8) {
                top = aboveTop;
            } else {
                // clamp to viewport with small margin
                top = Math.max(
                    8 + scrollY,
                    window.innerHeight - menuRect.height - 8 + scrollY,
                );
            }
        }

        // horizontal adjust (ensure menu stays within viewport)
        let left = menuPos.left; // use previously calculated left as base
        const menuWidth = menuRect.width;
        if (left + menuWidth > window.innerWidth + scrollX) {
            left = Math.max(
                8 + scrollX,
                window.innerWidth - menuWidth - 8 + scrollX,
            );
        }
        if (left < 8 + scrollX) left = 8 + scrollX;

        setMenuPos({ top, left });
    };

    // when menu mounts or openMenuId changes, measure and adjust
    useLayoutEffect(() => {
        if (openMenuId === null) return;
        // next tick to ensure portal DOM is attached
        requestAnimationFrame(() => {
            repositionMenu();
        });
    }, [openMenuId]);

    // keep menu positioned on resize/scroll while open
    useEffect(() => {
        if (openMenuId === null) return;
        const handler = () => repositionMenu();
        window.addEventListener("resize", handler);
        window.addEventListener("scroll", handler, { passive: true });
        return () => {
            window.removeEventListener("resize", handler);
            window.removeEventListener("scroll", handler);
        };
    }, [openMenuId]);

    const fetchRows = async () => {
        setLoading(true);
        try {
            const res = await axios.get(apiEndpoint, { withCredentials: true });
            const json = res.data;
            setRows(Array.isArray(json.data) ? json.data : []);
        } catch (err) {
            console.error("Failed fetch reminders", err);
            setRows([]);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (d: string | null) => {
        if (!d || d === "-" || d === null) return "-";
        return d;
    };

    // add helper to match badge classes from Table.tsx
    const capitalizeFirstLetter = (s: any) => {
        if (!s || typeof s !== "string") return "";
        return s.charAt(0).toUpperCase() + s.slice(1);
    };

    const badgeClassForStatus = (status: string) => {
        const s = (status || "").toLowerCase();

        if (["belum jatuh tempo"].some((k) => s.includes(k)))
            return "badge badge-secondary-tjsl";

        if (["terpenuhi"].some((k) => s.includes(k)))
            return "badge badge-success-tjsl";

        if (["menunggu persetujuan"].some((k) => s.includes(k)))
            return "badge badge-warning-tjsl";

        if (["ditolak", "jatuh tempo"].some((k) => s.includes(k)))
            return "badge badge-danger-tjsl";

        return "badge badge-secondary-tjsl";
    };

    // NEW: helper to extract filename from a URL/path or plain filename
    const extractFileName = (val: string) => {
        if (!val) return "dokumen";
        try {
            const u = new URL(val, window.location.origin);
            const last = u.pathname.split("/").pop() || "";
            return decodeURIComponent(last || "dokumen");
        } catch {
            const sanitized = val.split("?")[0].split("#")[0];
            const last = sanitized.split("/").pop() || sanitized;
            return decodeURIComponent(last || "dokumen");
        }
    };

    const onClickUpload = (rowId: number) => {
        // CHANGED: open modal instead of clicking hidden input
        uploadForRow.current = rowId;
        setSelectedFile(null);
        setTanggalPemenuhan(formatToday());
        setUploadModalOpen(true);
        setOpenMenuId(null);
    };

    // NEW: submit handler for modal
    const submitUpload = async () => {
        if (!selectedFile || !uploadForRow.current) return;
        setUploading(true);

        const uploadUrl = `${EndPointRouteTJSL.CovenantUploadReminderFile}/${covenantId}/${uploadForRow.current}`;
        const fd = new FormData();
        fd.append("file", selectedFile);
        fd.append("tanggal_pemenuhan", tanggalPemenuhan);
        try {
            await axios.post(uploadUrl, fd, { withCredentials: true });
            await fetchRows();
            setUploadModalOpen(false);
            uploadForRow.current = null;
        } catch (err) {
            console.error("Upload error", err);
        } finally {
            setUploading(false);
        }
    };

    const onDeleteRow = async (rowId: number) => {
        setOpenMenuId(null);

        const { isConfirmed } = await Swal.fire({
            title: "Apakah Anda Yakin Untuk Menghapus Data Ini?",
            imageUrl: "/images/alert/alert-cancel.svg",
            imageWidth: 200,
            imageHeight: 200,
            imageAlt: "Custom Image",
            showCancelButton: true,
            confirmButtonColor: "#0096F2",
            cancelButtonColor: "#E7242A",
            confirmButtonText: "Ya, Hapus!",
            cancelButtonText: "Cancel",
            reverseButtons: true,
            customClass: {
                confirmButton: "border-radius-tjsl fs-8",
                cancelButton: "border-radius-tjsl fs-8",
                title: "fw-bolder fs-5",
            },
        });
        if (!isConfirmed) return;

        const deleteUrl = `${EndPointRouteTJSL.CovenantDeleteReminder}/${covenantId}/${rowId}`;

        try {
            // SHOW loading, DO NOT await
            Swal.fire({
                title: "Memproses...",
                allowOutsideClick: false,
                allowEscapeKey: false,
                didOpen: () => Swal.showLoading(),
            });

            await axios.post(deleteUrl, { withCredentials: true });
            Swal.close();

            await fetchRows();
            await Swal.fire({
                icon: "success",
                title: "Berhasil",
                text: "Data berhasil dihapus.",
                timer: 1400,
                showConfirmButton: false,
            });
        } catch (err) {
            Swal.close();
            await Swal.fire({
                icon: "error",
                title: "Gagal",
                text: "Gagal menghapus data.",
            });
            console.error("Delete error", err);
        }
    };

    // new: approve handler
    const onApprove = async (rowId: number) => {
        setOpenMenuId(null);

        const approveUrl = `${EndPointRouteTJSL.CovenantApproveReminder}/${covenantId}/${rowId}`;

        const { isConfirmed } = await Swal.fire({
            title: "Apakah Anda Yakin Untuk Setujui Dokumen Ini?",
            imageUrl: "/images/alert/alert-cancel.svg",
            imageWidth: 200,
            imageHeight: 200,
            imageAlt: "Custom Image",
            showCancelButton: true,
            confirmButtonColor: "#0096F2",
            cancelButtonColor: "#E7242A",
            confirmButtonText: "Ya, Setuju!",
            cancelButtonText: "Cancel",
            reverseButtons: true,
            customClass: {
                confirmButton: "border-radius-tjsl fs-8",
                cancelButton: "border-radius-tjsl fs-8",
                title: "fw-bolder fs-5",
            },
        });

        if (!isConfirmed) return;

        try {
            // SHOW loading, DO NOT await
            Swal.fire({
                title: "Memproses...",
                allowOutsideClick: false,
                allowEscapeKey: false,
                didOpen: () => Swal.showLoading(),
            });

            let success = false;
            try {
                await axios.post(approveUrl, null, { withCredentials: true });
                success = true;
            } catch {
                success = false;
            }

            Swal.close();

            if (success) {
                await fetchRows();
                await Swal.fire({
                    icon: "success",
                    title: "Berhasil",
                    text: "Dokumen disetujui.",
                    timer: 1400,
                    showConfirmButton: false,
                });
            } else {
                await Swal.fire({
                    icon: "error",
                    title: "Gagal",
                    text: "Gagal menyetujui dokumen.",
                });
            }
        } catch (err) {
            Swal.close();
            await Swal.fire({
                icon: "error",
                title: "Terjadi kesalahan",
                text: "Silakan coba lagi.",
            });
            console.error("Approve error", err);
        }
    };

    // REPLACED: onReject now opens modal instead of confirm/instant call
    const onReject = (rowId: number) => {
        rejectForRow.current = rowId;
        setAlasan("");
        setRejectError(null);
        setRejectModalOpen(true);
        setOpenMenuId(null);
    };

    // NEW: submit handler for reject modal
    const submitReject = async () => {
        if (!rejectForRow.current) return;
        const reason = (alasan || "").trim();
        if (!reason) {
            setRejectError("Alasan harus diisi terlebih dahulu");
            return;
        }

        setRejecting(true);
        try {
            try {
                await axios.post(
                    `${EndPointRouteTJSL.CovenantRejectReminder}/${covenantId}/${rejectForRow.current}`,
                    { alasan: reason },
                    { withCredentials: true },
                );
            } catch {
                Swal.fire({
                    icon: "error",
                    title: "Terjadi kesalahan",
                    text: "Silakan coba lagi.",
                });
            }

            await fetchRows();
            setRejectModalOpen(false);
            rejectForRow.current = null;
            setAlasan("");
        } catch (err) {
            console.error("Reject error", err);
        } finally {
            setRejecting(false);
        }
    };

    // default small icons (used only when no prop provided)
    const DefaultApproveIcon = (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M22 10.9991L19.56 8.21906L19.9 4.53906L16.29 3.71906L14.4 0.539062L11 1.99906L7.6 0.539062L5.71 3.71906L2.1 4.52906L2.44 8.20906L0 10.9991L2.44 13.7791L2.1 17.4691L5.71 18.2891L7.6 21.4691L11 19.9991L14.4 21.4591L16.29 18.2791L19.9 17.4591L19.56 13.7791L22 10.9991ZM9 15.9991L5 11.9991L6.41 10.5891L9 13.1691L15.59 6.57906L17 7.99906L9 15.9991Z"
                fill="black"
            />
        </svg>
    );
    const DefaultRejectIcon = (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M7.9996 10.1216L13.3026 15.4246C13.584 15.706 13.9657 15.8641 14.3636 15.8641C14.7616 15.8641 15.1432 15.706 15.4246 15.4246C15.706 15.1432 15.8641 14.7616 15.8641 14.3636C15.8641 13.9657 15.706 13.584 15.4246 13.3026L10.1196 7.99962L15.4236 2.69662C15.5629 2.55729 15.6733 2.39189 15.7487 2.20987C15.824 2.02785 15.8628 1.83277 15.8627 1.63577C15.8627 1.43877 15.8238 1.24371 15.7484 1.06172C15.673 0.879735 15.5624 0.714389 15.4231 0.575122C15.2838 0.435855 15.1184 0.325396 14.9364 0.25005C14.7543 0.174704 14.5592 0.135948 14.3623 0.135995C14.1653 0.136041 13.9702 0.174889 13.7882 0.25032C13.6062 0.325752 13.4409 0.43629 13.3016 0.575622L7.9996 5.87862L2.6966 0.575622C2.5583 0.432293 2.39284 0.317943 2.20987 0.239244C2.0269 0.160546 1.83009 0.119074 1.63092 0.11725C1.43176 0.115426 1.23422 0.153286 1.04984 0.22862C0.865462 0.303955 0.697932 0.415255 0.557027 0.556027C0.416123 0.696799 0.304664 0.864224 0.229156 1.04853C0.153648 1.23284 0.115602 1.43034 0.117238 1.62951C0.118874 1.82868 0.16016 2.02553 0.238686 2.20857C0.317212 2.39161 0.431406 2.55718 0.574604 2.69562L5.8796 7.99962L0.575604 13.3036C0.432406 13.4421 0.318212 13.6076 0.239686 13.7907C0.16116 13.9737 0.119874 14.1706 0.118238 14.3697C0.116602 14.5689 0.154648 14.7664 0.230156 14.9507C0.305664 15.135 0.417122 15.3024 0.558027 15.4432C0.698932 15.584 0.866462 15.6953 1.05084 15.7706C1.23522 15.846 1.43276 15.8838 1.63192 15.882C1.83109 15.8802 2.0279 15.8387 2.21087 15.76C2.39384 15.6813 2.5593 15.5669 2.6976 15.4236L7.9996 10.1216Z"
                fill="black"
            />
        </svg>
    );
    const DefaultDeleteIcon = (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M14 1H10.5L9.5 0H4.5L3.5 1H0V3H14M1 16C1 16.5304 1.21071 17.0391 1.58579 17.4142C1.96086 17.7893 2.46957 18 3 18H11C11.5304 18 12.0391 17.7893 12.4142 17.4142C12.7893 17.0391 13 16.5304 13 16V4H1V16Z"
                fill="black"
            />
        </svg>
    );

    // NEW: header color matching design
    const headerBg = "#F3F4F6";
    const stickyHeaderStyle: React.CSSProperties = {
        position: "sticky",
        top: 0,
        // FIX: lowered zIndex so SweetAlert (overlay ~1060) stays on top.
        // Previously 1199 caused header to appear above Swal dialogs.
        zIndex: 1,
        background: headerBg,
        borderBottom: "1px solid #E5E7EB",
    };

    return (
        <div
            className={`table-container ${addClassTable}`}
            style={{
                minHeight: "420px",
                maxHeight: "420px",
                overflowY: "auto",
                flex: 1,
                position: "relative", // ensure local stacking context
            }}
        >
            <table
                className={`table ${addClassTable}`}
                style={{
                    borderCollapse: "separate", // avoid z-index issues with sticky
                    borderSpacing: 0,
                }}
            >
                {/* CHANGED: only color on thead; stickiness is on th */}
                <thead
                    className="fs-9"
                    style={{
                        background: headerBg,
                        position: "relative",
                        // FIX: reduce to 0 (was 1100) so Swal overlay covers it.
                        zIndex: 0,
                    }}
                >
                    <tr>
                        <th
                            className="text-center align-middle"
                            style={stickyHeaderStyle}
                        >
                            Nama Dokumen
                        </th>
                        <th
                            className="text-center align-middle"
                            style={stickyHeaderStyle}
                        >
                            Tanggal Jatuh Tempo
                        </th>
                        <th
                            className="text-center align-middle"
                            style={stickyHeaderStyle}
                        >
                            Tanggal Pemenuhan
                        </th>
                        <th
                            className="text-center align-middle"
                            style={stickyHeaderStyle}
                        >
                            Status
                        </th>
                        <th
                            className="text-center align-middle"
                            style={stickyHeaderStyle}
                        >
                            Alasan
                        </th>
                        <th
                            className="text-center align-middle"
                            style={stickyHeaderStyle}
                        >
                            Dokumen
                        </th>
                        {showsActionMenu && (
                            <th
                                className="text-center align-middle"
                                style={{ width: 80, ...stickyHeaderStyle }}
                            >
                                Aksi
                            </th>
                        )}
                    </tr>
                </thead>
                <tbody style={{ fontSize: "0.8rem" }}>
                    {loading && (
                        <tr style={{ height: 300 }}>
                            <td
                                colSpan={7}
                                className="text-center align-middle"
                            >
                                <div className="d-flex justify-content-center align-items-center h-100">
                                    <i className="fa fa-spinner fa-pulse fa-3x fa-fw"></i>
                                </div>
                            </td>
                        </tr>
                    )}

                    {!loading && rows.length === 0 && (
                        <tr>
                            <td
                                colSpan={7}
                                className="text-center align-middle"
                                style={{
                                    height: "300px",
                                    verticalAlign: "middle",
                                    borderStyle: "none",
                                    fontSize: "1.1rem",
                                    fontWeight: "600",
                                    padding: 0,
                                }}
                            >
                                <div
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        height: "100%",
                                        width: "100%",
                                    }}
                                >
                                    Data Tidak Ditemukan
                                </div>
                            </td>
                        </tr>
                    )}

                    {!loading &&
                        rows.map((r: any) => (
                            <tr key={r.id}>
                                <td className="align-middle">
                                    {r.nama_dokumen || "-"}
                                </td>
                                <td className="text-center align-middle">
                                    {formatDate(r.tanggal_jatuh_tempo)}
                                </td>
                                <td className="text-center align-middle">
                                    {formatDate(r.tanggal_pemenuhan)}
                                </td>
                                <td className="text-center align-middle">
                                    <span
                                        className={badgeClassForStatus(
                                            r.status,
                                        )}
                                    >
                                        {capitalizeFirstLetter(r.status) || "-"}
                                    </span>
                                </td>
                                <td className="align-middle break-word">
                                    {r.alasan || "-"}
                                </td>
                                <td
                                    className="align-middle text-center"
                                    style={{ maxWidth: 260 }}
                                >
                                    {r.dokumen && r.dokumen !== "-" ? (
                                        <a
                                            href={`/storage/tjsl/covenants/reminder/${extractFileName(
                                                r.dokumen,
                                            )}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            title={extractFileName(r.dokumen)}
                                            style={{
                                                display: "inline-block",
                                                maxWidth: "100%",
                                                whiteSpace: "nowrap",
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                                color: "#0d6efd",
                                            }}
                                        >
                                            {extractFileName(r.dokumen)}
                                        </a>
                                    ) : (
                                        "-"
                                    )}
                                </td>
                                {showsActionMenu && (
                                    <td
                                        className="align-middle"
                                        style={{ position: "relative" }}
                                    >
                                        {r.status === "Menunggu Persetujuan" &&
                                            approveSection && (
                                                <button
                                                    type="button"
                                                    className="tjsl-action-btn"
                                                    onClick={(e) =>
                                                        onActionButtonClick(
                                                            e,
                                                            r.id,
                                                        )
                                                    }
                                                    style={{
                                                        border: "none",
                                                        background:
                                                            "transparent",
                                                        cursor: "pointer",
                                                        padding: 6,
                                                    }}
                                                    aria-haspopup
                                                >
                                                    <svg
                                                        width="18"
                                                        height="18"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                    >
                                                        <circle
                                                            cx="5"
                                                            cy="12"
                                                            r="1.8"
                                                            fill="#374151"
                                                        />
                                                        <circle
                                                            cx="12"
                                                            cy="12"
                                                            r="1.8"
                                                            fill="#374151"
                                                        />
                                                        <circle
                                                            cx="19"
                                                            cy="12"
                                                            r="1.8"
                                                            fill="#374151"
                                                        />
                                                    </svg>
                                                </button>
                                            )}

                                        {[
                                            "Belum Jatuh Tempo",
                                            "Jatuh Tempo",
                                            "Ditolak",
                                        ].includes(r.status) && (
                                            <button
                                                type="button"
                                                className="tjsl-action-btn"
                                                onClick={(e) =>
                                                    onActionButtonClick(e, r.id)
                                                }
                                                style={{
                                                    border: "none",
                                                    background: "transparent",
                                                    cursor: "pointer",
                                                    padding: 6,
                                                }}
                                                aria-haspopup
                                            >
                                                <svg
                                                    width="18"
                                                    height="18"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                >
                                                    <circle
                                                        cx="5"
                                                        cy="12"
                                                        r="1.8"
                                                        fill="#374151"
                                                    />
                                                    <circle
                                                        cx="12"
                                                        cy="12"
                                                        r="1.8"
                                                        fill="#374151"
                                                    />
                                                    <circle
                                                        cx="19"
                                                        cy="12"
                                                        r="1.8"
                                                        fill="#374151"
                                                    />
                                                </svg>
                                            </button>
                                        )}
                                    </td>
                                )}
                            </tr>
                        ))}
                </tbody>
            </table>

            {/* Portal popup (renders outside the card so it can overflow) */}
            {openMenuId !== null &&
                (() => {
                    const r = rows.find((x) => x.id === openMenuId);

                    if (!r) return null;
                    return createPortal(
                        <div
                            ref={menuRef}
                            className="dropdown-menu rounded-lg show tjsl-action-menu"
                            style={{
                                position: "absolute",
                                top: menuPos.top,
                                left: menuPos.left,
                                minWidth: 180,
                                maxHeight: "calc(100vh - 64px)", // keep it inside viewport
                                overflowY: "auto",
                                background: "#fff",
                                boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
                                borderRadius: 10,
                                padding: "8px 0",
                                zIndex: 1200,
                            }}
                            onClick={(e) => e.stopPropagation()}
                            x-placement="right-start"
                        >
                            {!approveSection && (
                                <button
                                    onClick={() => onClickUpload(r.id)}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        width: "100%",
                                        background: "transparent",
                                        border: "none",
                                        padding: "10px 14px",
                                        cursor: "pointer",
                                        textAlign: "left",
                                    }}
                                >
                                    <svg
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M5 12.9987H9C9.55 12.9987 10 12.5487 10 11.9987V6.99869H11.59C12.48 6.99869 12.93 5.91869 12.3 5.28869L7.71 0.698694C7.61749 0.60599 7.5076 0.532443 7.38662 0.482261C7.26565 0.43208 7.13597 0.40625 7.005 0.40625C6.87403 0.40625 6.74435 0.43208 6.62338 0.482261C6.5024 0.532443 6.39251 0.60599 6.3 0.698694L1.71 5.28869C1.08 5.91869 1.52 6.99869 2.41 6.99869H4V11.9987C4 12.5487 4.45 12.9987 5 12.9987ZM1 14.9987H13C13.55 14.9987 14 15.4487 14 15.9987C14 16.5487 13.55 16.9987 13 16.9987H1C0.45 16.9987 0 16.5487 0 15.9987C0 15.4487 0.45 14.9987 1 14.9987Z"
                                            fill="black"
                                        />
                                    </svg>
                                    Upload File
                                </button>
                            )}

                            <hr style={{ margin: 0, borderColor: "#f3f4f6" }} />

                            {approveSection && r.dokumen != "-" && (
                                <>
                                    <button
                                        onClick={() => onApprove(r.id)}
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            width: "100%",
                                            background: "transparent",
                                            border: "none",
                                            padding: "10px 14px",
                                            cursor: "pointer",
                                            textAlign: "left",
                                        }}
                                    >
                                        {DefaultApproveIcon}
                                        Setuju
                                    </button>

                                    <button
                                        onClick={() => onReject(r.id)}
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            width: "100%",
                                            background: "transparent",
                                            border: "none",
                                            padding: "10px 14px",
                                            cursor: "pointer",
                                            textAlign: "left",
                                        }}
                                    >
                                        {DefaultRejectIcon}
                                        Tolak
                                    </button>
                                </>
                            )}

                            <hr style={{ margin: 0, borderColor: "#f3f4f6" }} />

                            {r.dokumen == "-" && !approveSection && (
                                <button
                                    onClick={() => onDeleteRow(r.id)}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        width: "100%",
                                        background: "transparent",
                                        border: "none",
                                        padding: "10px 14px",
                                        cursor: "pointer",
                                        textAlign: "left",
                                    }}
                                >
                                    {DefaultDeleteIcon}
                                    Hapus data
                                </button>
                            )}
                        </div>,
                        document.body,
                    );
                })()}

            {/* NEW: Upload modal */}
            {uploadModalOpen &&
                (() => {
                    const current = rows.find(
                        (x) => x.id === uploadForRow.current,
                    );
                    return createPortal(
                        <div
                            onClick={() => {
                                if (!uploading) setUploadModalOpen(false);
                            }}
                            style={{
                                position: "fixed",
                                top: 0,
                                left: 0,
                                width: "100vw",
                                height: "100vh",
                                background: "rgba(0,0,0,0.3)", // match ApproveButton
                                zIndex: 9999, // match ApproveButton
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <div
                                onClick={(e) => e.stopPropagation()}
                                style={{
                                    background: "#fff",
                                    borderRadius: "16px",
                                    width: "650px",
                                    maxWidth: "90vw",
                                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                                    padding: 0,
                                }}
                            >
                                <div
                                    style={{
                                        borderBottom: "1px solid #eee",
                                        padding: "24px 24px 0 24px",
                                    }}
                                >
                                    <div
                                        style={{
                                            fontWeight: 700,
                                            fontSize: "20px",
                                            color: "#175D9C",
                                        }}
                                    >
                                        {`Upload ${
                                            current?.nama_dokumen || "Dokumen"
                                        }`}
                                    </div>
                                </div>

                                <div style={{ padding: "24px" }}>
                                    <div style={{ marginBottom: 18 }}>
                                        <InputForm
                                            name="tanggal_pemenuhan"
                                            label="Tanggal Pemenuhan"
                                            type="text"
                                            value={tanggalPemenuhan}
                                            readOnly
                                            required
                                            className="bg-light"
                                        />
                                    </div>

                                    {/* Replace native file input with FileInputForms */}
                                    <FileInputForms
                                        label="Upload File Covenant"
                                        required
                                        multiple={false}
                                        acceptTypes="pdf"
                                        readOnly={uploading}
                                        onChange={(files) =>
                                            setSelectedFile(
                                                files && files.length > 0
                                                    ? files[0]
                                                    : null,
                                            )
                                        }
                                        placeholder="Belum ada file dipilih"
                                    />
                                </div>

                                <div
                                    style={{
                                        borderTop: "1px solid #eee",
                                        padding: "16px 24px",
                                        display: "flex",
                                        justifyContent: "flex-end",
                                        borderBottomLeftRadius: "16px",
                                        borderBottomRightRadius: "16px",
                                        background: "#fff",
                                    }}
                                >
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (!uploading)
                                                setUploadModalOpen(false);
                                        }}
                                        disabled={uploading}
                                        style={{
                                            background: "#F44336",
                                            color: "#fff",
                                            border: "none",
                                            borderRadius: "8px",
                                            padding: "10px 28px",
                                            fontWeight: 600,
                                            fontSize: "16px",
                                            marginRight: "12px",
                                            cursor: uploading
                                                ? "not-allowed"
                                                : "pointer",
                                            opacity: uploading ? 0.7 : 1,
                                        }}
                                    >
                                        Batal
                                    </button>
                                    <button
                                        type="button"
                                        onClick={submitUpload}
                                        disabled={!selectedFile || uploading}
                                        style={{
                                            background: "#175D9C",
                                            color: "#fff",
                                            border: "none",
                                            borderRadius: "8px",
                                            padding: "10px 28px",
                                            fontWeight: 600,
                                            fontSize: "16px",
                                            cursor:
                                                !selectedFile || uploading
                                                    ? "not-allowed"
                                                    : "pointer",
                                            opacity:
                                                !selectedFile || uploading
                                                    ? 0.7
                                                    : 1,
                                            display: "inline-flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            minWidth: 110,
                                            gap: 8,
                                        }}
                                    >
                                        {uploading ? (
                                            <>
                                                <i className="fa fa-spinner fa-pulse" />
                                                Upload
                                            </>
                                        ) : (
                                            "Upload"
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>,
                        document.body,
                    );
                })()}

            {/* NEW: Reject modal (Tolak) */}
            {rejectModalOpen &&
                createPortal(
                    <div
                        onClick={() => {
                            if (!rejecting) setRejectModalOpen(false);
                        }}
                        style={{
                            position: "fixed",
                            top: 0,
                            left: 0,
                            width: "100vw",
                            height: "100vh",
                            background: "rgba(0,0,0,0.3)",
                            zIndex: 9999,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <div
                            onClick={(e) => e.stopPropagation()}
                            style={{
                                background: "#fff",
                                borderRadius: "16px",
                                width: "650px",
                                maxWidth: "90vw",
                                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                                padding: 0,
                            }}
                        >
                            <div
                                style={{
                                    borderBottom: "1px solid #eee",
                                    padding: "24px 24px 0 24px",
                                }}
                            >
                                <div
                                    style={{
                                        fontWeight: 700,
                                        fontSize: "20px",
                                        color: "#175D9C",
                                    }}
                                >
                                    Beri alasan penolakan dokumen
                                </div>
                            </div>

                            <div style={{ padding: "24px" }}>
                                <TextAreaForm
                                    label="Alasan"
                                    name="alasan_penolakan"
                                    placeholder="Masukan alasan penolakan"
                                    required
                                    rows={5}
                                    value={alasan}
                                    errorMessage={rejectError || undefined}
                                    onChange={(val) => {
                                        setAlasan(val);
                                        if (rejectError) setRejectError(null);
                                    }}
                                />
                            </div>

                            <div
                                style={{
                                    borderTop: "1px solid #eee",
                                    padding: "16px 24px",
                                    display: "flex",
                                    justifyContent: "flex-end",
                                    borderBottomLeftRadius: "16px",
                                    borderBottomRightRadius: "16px",
                                    background: "#fff",
                                    gap: 12,
                                }}
                            >
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (!rejecting)
                                            setRejectModalOpen(false);
                                    }}
                                    disabled={rejecting}
                                    style={{
                                        background: "#F44336",
                                        color: "#fff",
                                        border: "none",
                                        borderRadius: "8px",
                                        padding: "10px 28px",
                                        fontWeight: 600,
                                        fontSize: "16px",
                                        cursor: rejecting
                                            ? "not-allowed"
                                            : "pointer",
                                        opacity: rejecting ? 0.7 : 1,
                                    }}
                                >
                                    Batal
                                </button>
                                <button
                                    type="button"
                                    onClick={submitReject}
                                    disabled={rejecting || !alasan.trim()}
                                    style={{
                                        background: "#175D9C",
                                        color: "#fff",
                                        border: "none",
                                        borderRadius: "8px",
                                        padding: "10px 28px",
                                        fontWeight: 600,
                                        fontSize: "16px",
                                        cursor:
                                            rejecting || !alasan.trim()
                                                ? "not-allowed"
                                                : "pointer",
                                        opacity:
                                            rejecting || !alasan.trim()
                                                ? 0.7
                                                : 1,
                                        display: "inline-flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        minWidth: 110,
                                        gap: 8,
                                    }}
                                >
                                    {rejecting ? (
                                        <>
                                            <i className="fa fa-spinner fa-pulse" />
                                            Kirim
                                        </>
                                    ) : (
                                        "Kirim"
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>,
                    document.body,
                )}
        </div>
    );
};

export default TableReminderCovenantTJSL;
