import React, { useState } from "react";
import axios from "axios";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import SelectForm from "@/Components/TJSL/Components/Forms/SelectForms";
import TextAreaForm from "../../Forms/TextAreaForm";
import { EndPointRouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import Swal from "sweetalert2";

interface RevisionButtonProps {
    addClass?: string;
    proposalId?: number;
}

const RevisionButton = ({ addClass, proposalId }: RevisionButtonProps) => {
    const [showModal, setShowModal] = useState(false);
    const [alasan, setAlasan] = useState("");
    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<{
        status?: string;
        alasan?: string;
    }>({});

    const handleClick = () => setShowModal(true);

    const handleClose = () => {
        setShowModal(false);
        setAlasan("");
        setStatus("");
        setErrors({});
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const newErrors: typeof errors = {};
        if (!alasan)
            newErrors.alasan = '"Alasan revisi" dibutuhkan';
        if (!status)
            newErrors.status = '"Status lembaga penerima bantuan" dibutuhkan';

        setErrors(newErrors);
        if (Object.keys(newErrors).length > 0) return;

        setLoading(true);
        try {
            if (!proposalId) throw new Error("Proposal ID tidak ditemukan");

            await axios.post(
                `${EndPointRouteTJSL.ProposalChangeStatus}/${proposalId}/${status}`,
                {
                    status_proposal: 18, // 18 is Revisi
                    extraReason: alasan,
                },
                {
                    headers: { "Content-Type": "application/json" },
                },
            );
            setShowModal(false);
            setAlasan("");
            setStatus("");
            setErrors({});
            // Show Swal and refresh page
            Swal.fire({
                title: "Berhasil!",
                text: "Status proposal berhasil diperbarui ke Revisi.",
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
                className={`btn btn-warning ${addClass}`}
                onClick={handleClick}
                style={{
                    borderRadius: "8px",
                    fontSize: "14px",
                    color: "#fff",
                    background: "#F4B400",
                }}
            >
                <i className="fas fa-edit mr-2"></i>
                Minta Revisi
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
                                        color: "#F4B400",
                                    }}
                                >
                                    Minta Revisi Proposal
                                </div>
                            </div>
                            <div style={{ padding: "24px" }}>
                                {/* Alasan Revisi */}
                                <div>
                                    <TextAreaForm
                                        addClass="mb-2"
                                        name="alasanRevisi"
                                        label="Alasan Revisi"
                                        placeholder="Masukan Alasan Revisi"
                                        value={alasan}
                                        onChange={(val) => {
                                            setAlasan(val as string);
                                            setErrors((prev) => ({
                                                ...prev,
                                                alasan: undefined,
                                            }));
                                        }}
                                        required
                                        errorMessage={errors.alasan}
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
                                        background: "#F4B400",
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

export default RevisionButton;
