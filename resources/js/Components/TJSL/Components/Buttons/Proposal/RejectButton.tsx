import React, { useState } from "react";
import axios from "axios";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import SelectForm from "@/Components/TJSL/Components/Forms/SelectForms";
import TextAreaForm from "../../Forms/TextAreaForm";
import { EndPointRouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import Swal from "sweetalert2";

interface RejectButtonProps {
    addClass?: string;
    proposalId?: number;
}

const RejectButton = ({ addClass, proposalId }: RejectButtonProps) => {
    const [showModal, setShowModal] = useState(false);
    const [alasan] = useState("Tidak Sesuai Kriteria");
    const [nomorPenolakan, setNomorPenolakan] = useState("");
    const [status, setStatus] = useState("");
    const [keterangan, setKeterangan] = useState("");
    const [extraReason, setExtraReason] = useState("");
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<{
        nomorPenolakan?: string;
        status?: string;
        keterangan?: string;
        extraReason?: string;
    }>({});

    const handleClick = () => setShowModal(true);

    const handleClose = () => {
        setShowModal(false);
        setNomorPenolakan("");
        setStatus("");
        setKeterangan("");
        setErrors({});
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const newErrors: typeof errors = {};
        if (!nomorPenolakan)
            newErrors.nomorPenolakan = '"Nomor penolakan" dibutuhkan';
        if (!status)
            newErrors.status = '"Status lembaga penerima bantuan" dibutuhkan';
        if (!keterangan)
            newErrors.keterangan = '"Keterangan penolakan" dibutuhkan';
        if (status === "2" && !extraReason)
            newErrors.extraReason = '"Alasan dicek lebih lanjut" dibutuhkan';
        if (status === "3" && !extraReason)
            newErrors.extraReason = '"Alasan blacklist" dibutuhkan';

        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0) return;

        setLoading(true);
        try {
            if (!proposalId) throw new Error("Proposal ID tidak ditemukan");

            await axios.post(
                `${EndPointRouteTJSL.ProposalChangeStatus}/${proposalId}/${status}`,
                {
                    status_proposal: 6,
                    alasan,
                    nomorPenolakan,
                    extraReason,
                    keterangan_penolakan: keterangan,
                },
                {
                    headers: { "Content-Type": "application/json" },
                },
            );
            setShowModal(false);
            setNomorPenolakan("");
            setStatus("");
            setKeterangan("");
            setErrors({});
            // Show Swal and refresh page
            Swal.fire({
                title: "Berhasil!",
                text: "Status proposal berhasil diperbarui.",
                icon: "success",
                showConfirmButton: false,
                allowEscapeKey: false,
                allowOutsideClick: false,
                timer: 2000,
                timerProgressBar: true,
            }).then(() => {
                window.dispatchEvent(new CustomEvent("proposal:statusChanged"));
            });
        } catch (err) {
            // handle error
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <button
                type="button"
                className={`btn btn-danger ${addClass}`}
                onClick={handleClick}
                style={{
                    borderRadius: "8px",
                    fontSize: "14px",
                    background: "#E7242A",
                }}
            >
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ marginRight: "10px" }}
                >
                    <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M7.99713 9.41376L11.5325 12.9491C11.7201 13.1367 11.9745 13.2421 12.2398 13.2421C12.5051 13.2421 12.7595 13.1367 12.9471 12.9491C13.1347 12.7615 13.2401 12.5071 13.2401 12.2418C13.2401 11.9765 13.1347 11.722 12.9471 11.5344L9.41046 7.9991L12.9465 4.46376C13.0393 4.37088 13.1129 4.26061 13.1632 4.13926C13.2134 4.01791 13.2392 3.88786 13.2392 3.75653C13.2392 3.62519 13.2133 3.49515 13.163 3.37383C13.1127 3.25251 13.039 3.14227 12.9461 3.04943C12.8532 2.95659 12.743 2.88295 12.6216 2.83272C12.5003 2.78249 12.3702 2.75665 12.2389 2.75668C12.1076 2.75671 11.9775 2.78261 11.8562 2.8329C11.7349 2.88318 11.6246 2.95688 11.5318 3.04976L7.99713 6.5851L4.4618 3.04976C4.3696 2.95421 4.25929 2.87798 4.13731 2.82551C4.01533 2.77305 3.88412 2.7454 3.75135 2.74418C3.61857 2.74297 3.48688 2.76821 3.36396 2.81843C3.24104 2.86865 3.12935 2.94285 3.03541 3.0367C2.94148 3.13055 2.86717 3.24217 2.81683 3.36504C2.76649 3.48791 2.74113 3.61958 2.74222 3.75236C2.74331 3.88513 2.77084 4.01637 2.82319 4.1384C2.87554 4.26042 2.95167 4.3708 3.04713 4.4631L6.5838 7.9991L3.0478 11.5351C2.95233 11.6274 2.8762 11.7378 2.82385 11.8598C2.7715 11.9818 2.74398 12.1131 2.74289 12.2458C2.7418 12.3786 2.76716 12.5103 2.8175 12.6332C2.86784 12.756 2.94214 12.8676 3.03608 12.9615C3.13002 13.0553 3.2417 13.1295 3.36462 13.1798C3.48754 13.23 3.61923 13.2552 3.75201 13.254C3.88479 13.2528 4.016 13.2251 4.13798 13.1727C4.25995 13.1202 4.37026 13.044 4.46247 12.9484L7.99713 9.41376Z"
                        fill="white"
                    />
                </svg>
                Ditolak
            </button>
            {showModal && (
                <div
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
                        style={{
                            background: "#fff",
                            borderRadius: "16px",
                            width: "650px",
                            maxWidth: "90vw",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                            padding: "0",
                        }}
                    >
                        <form onSubmit={handleSubmit}>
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
                                    Beri Alasan Penolakan Proposal
                                </div>
                            </div>
                            <div style={{ padding: "24px" }}>
                                {/* Alasan Penolakan Proposal */}
                                <div style={{ marginBottom: "18px" }}>
                                    <InputForm
                                        name="alasan"
                                        label="Alasan Penolakan Proposal"
                                        value={alasan}
                                        readOnly
                                        required
                                        errorMessage={undefined}
                                        className=""
                                        addClassLabel=""
                                    />
                                </div>
                                {/* Keterangan Penolakan */}
                                <div>
                                    <TextAreaForm
                                        addClass="mb-2"
                                        name="alasanPenolakan"
                                        label="Alasan Penolakan Lebih Lanjut"
                                        placeholder="Masukan Alasan Penolakan"
                                        value={keterangan}
                                        onChange={(val) => {
                                            setKeterangan(val as string);
                                            setErrors((prev) => ({
                                                ...prev,
                                                keterangan: undefined,
                                            }));
                                        }}
                                        required
                                        errorMessage={errors.keterangan}
                                    />
                                </div>

                                {/* Nomor Penolakan */}
                                <div style={{ marginBottom: "18px" }}>
                                    <InputForm
                                        name="nomorPenolakan"
                                        label="Nomor Penolakan"
                                        value={nomorPenolakan}
                                        onChange={(val) =>
                                            setNomorPenolakan(String(val))
                                        }
                                        required
                                        errorMessage={errors.nomorPenolakan}
                                        className=""
                                        addClassLabel=""
                                        placeholder="Masukan nomor penolakan"
                                    />
                                </div>
                                {/* Status Lembaga Penerima Bantuan */}
                                <div style={{ marginBottom: "18px" }}>
                                    <SelectForm
                                        label="Status Lembaga Penerima Bantuan"
                                        value={status}
                                        onChange={(val) => {
                                            setStatus(val as string);
                                            setErrors((prev) => ({
                                                ...prev,
                                                status: undefined,
                                            }));
                                        }}
                                        required
                                        items={[
                                            {
                                                value: "1",
                                                label: "Dapat Dipercaya",
                                            },
                                            {
                                                value: "2",
                                                label: "Dicek Lebih Lanjut",
                                            },
                                            {
                                                value: "3",
                                                label: "Blacklist",
                                            },
                                        ]}
                                        errorMessage={errors.status}
                                        placeholderOptions="Pilih status lembaga penerima bantuan"
                                    />
                                </div>

                                {(status === "2" || status === "3") && (
                                    <div style={{ marginTop: "18px" }}>
                                        <TextAreaForm
                                            name="extraReason"
                                            label="Alasan Dicek Lebih Lanjut / Blacklist"
                                            placeholder="Masukkan alasan dicek lebih lanjut"
                                            value={extraReason}
                                            onChange={(val) => {
                                                setExtraReason(val as string);
                                                setErrors((prev) => ({
                                                    ...prev,
                                                    extraReason: undefined,
                                                }));
                                            }}
                                            required
                                            errorMessage={errors.extraReason}
                                        />
                                    </div>
                                )}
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
                                    onClick={handleClose}
                                    disabled={loading}
                                    style={{
                                        background: "#F44336",
                                        color: "#fff",
                                        border: "none",
                                        borderRadius: "8px",
                                        padding: "10px 28px",
                                        fontWeight: 600,
                                        fontSize: "16px",
                                        marginRight: "12px",
                                        cursor: loading
                                            ? "not-allowed"
                                            : "pointer",
                                        opacity: loading ? 0.7 : 1,
                                    }}
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    style={{
                                        background: "#175D9C",
                                        color: "#fff",
                                        border: "none",
                                        borderRadius: "8px",
                                        padding: "10px 28px",
                                        fontWeight: 600,
                                        fontSize: "16px",
                                        cursor: loading
                                            ? "not-allowed"
                                            : "pointer",
                                        opacity: loading ? 0.7 : 1,
                                    }}
                                >
                                    {loading ? "Mengirim..." : "Kirim"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default RejectButton;
