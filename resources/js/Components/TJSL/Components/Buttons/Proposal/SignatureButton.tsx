import React, { useState, useRef, useEffect } from "react";

interface SignatureButtonProps {
    email: string;
    phone: string;
}

const OTP_LENGTH = 5;
const MAX_CHANCES = 2;

const SignatureButton: React.FC<SignatureButtonProps> = ({ email, phone }) => {
    const [showModal, setShowModal] = useState(false);
    const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
    const [chances, setChances] = useState(MAX_CHANCES);
    const [error, setError] = useState("");
    const [timer, setTimer] = useState(59);
    const [loading, setLoading] = useState(false);
    const [buttonDisabled, setButtonDisabled] = useState(false);
    const [buttonText, setButtonText] = useState("Validasi Kode");
    const [buttonColor, setButtonColor] = useState("bg-[#005B94]");
    const [autoCloseTimeout, setAutoCloseTimeout] =
        useState<NodeJS.Timeout | null>(null);

    const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

    useEffect(() => {
        if (!showModal) return;
        if (timer === 0) return;
        const interval = setInterval(() => setTimer((t) => t - 1), 1000);
        return () => clearInterval(interval);
    }, [timer, showModal]);

    useEffect(() => {
        if (chances === 0 && showModal) {
            const timeout = setTimeout(() => {
                handleClose();
            }, 5000);
            setAutoCloseTimeout(timeout);
            return () => clearTimeout(timeout);
        }
        // eslint-disable-next-line
    }, [chances, showModal]);

    useEffect(() => {
        return () => {
            if (autoCloseTimeout) clearTimeout(autoCloseTimeout);
        };
    }, [autoCloseTimeout]);

    const handleOtpChange = (idx: number, value: string) => {
        if (!/^\d*$/.test(value)) return;
        const newOtp = [...otp];
        newOtp[idx] = value.slice(-1);
        setOtp(newOtp);
        if (value && idx < OTP_LENGTH - 1) {
            inputRefs.current[idx + 1]?.focus();
        }
    };

    const handleOtpKeyDown = (
        idx: number,
        e: React.KeyboardEvent<HTMLInputElement>,
    ) => {
        if (e.key === "Backspace" && !otp[idx] && idx > 0) {
            inputRefs.current[idx - 1]?.focus();
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate OTP validation (always fail for demo)
        setTimeout(() => {
            if (otp.join("") !== "12345") {
                if (chances - 1 === 0) {
                    setButtonDisabled(true);
                    setButtonText("Kesempatan Sudah Habis");
                    setButtonColor("bg-red-600");
                    setError("Kesempatan sudah habis.");
                } else {
                    setError(
                        `Silahkan masukan kode OTP yang benar (tersisa ${
                            chances - 1
                        } kesempatan)`,
                    );
                }
                setChances((c) => c - 1);
            } else {
                handleClose();
            }
            setLoading(false);
        }, 800);
    };

    const handleOpenModal = () => {
        setShowModal(true);
        setOtp(Array(OTP_LENGTH).fill(""));
        setChances(MAX_CHANCES);
        setError("");
        setTimer(59);
        setButtonDisabled(false);
        setButtonText("Validasi Kode");
        setButtonColor("bg-[#005B94]");
    };

    const handleClose = () => {
        setShowModal(false);
        setOtp(Array(OTP_LENGTH).fill(""));
        setChances(MAX_CHANCES);
        setError("");
        setTimer(59);
        setButtonDisabled(false);
        setButtonText("Validasi Kode");
        setButtonColor("bg-[#005B94]");
    };

    return (
        <>
            <button
                className={`rounded-lg px-6 py-2 btn ${buttonColor} ${
                    buttonDisabled ? "cursor-not-allowed" : ""
                }`}
                onClick={handleOpenModal}
                disabled={buttonDisabled}
                type="button"
                style={{
                    borderRadius: "8px",
                    fontSize: "14px",
                    background: "#00A1A5",
                    color: "white",
                }}
            >
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ marginRight: "8px", verticalAlign: "middle" }}
                >
                    <path
                        d="M6.50184 13.8988C7.68851 13.4321 7.42851 12.1454 6.82851 11.3321C6.23518 10.4988 5.41518 9.92542 4.58851 9.37209C3.99856 9.00048 3.4719 8.53684 3.02851 7.99875C2.84184 7.77875 2.46184 7.37209 2.84851 7.29209C3.24184 7.21209 3.92184 7.59875 4.26851 7.74542C4.87518 7.99875 5.47518 8.29209 6.03518 8.63875L6.70851 7.50542C5.66851 6.81875 4.33518 6.21209 3.09518 6.03209C2.38851 5.92542 1.64184 6.07209 1.40184 6.83875C1.18851 7.49875 1.52851 8.16542 1.91518 8.68542C2.82851 9.90542 4.24851 10.4921 5.30851 11.5454C5.53518 11.7654 5.80851 12.0254 5.94184 12.3321C6.08184 12.6254 6.04851 12.6454 5.73518 12.6454C4.90851 12.6454 3.87518 11.9988 3.20184 11.5721L2.52851 12.7054C3.54851 13.3321 5.25518 14.3121 6.50184 13.8988ZM13.8952 3.49875C14.0418 3.35209 14.0418 3.11209 13.8952 2.97209L13.0285 2.10542C12.9588 2.03781 12.8656 2 12.7685 2C12.6714 2 12.5782 2.03781 12.5085 2.10542L11.8285 2.78542L13.2152 4.17209M7.33518 7.27875V8.66542H8.72184L12.8218 4.56542L11.4352 3.17875L7.33518 7.27875Z"
                        fill="white"
                    />
                </svg>
                Tanda Tangan Proposal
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
                            width: "420px",
                            maxWidth: "90vw",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                            padding: "0",
                            position: "relative",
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
                                        textAlign: "center",
                                    }}
                                >
                                    Verifikasi email dan nomor telepon
                                </div>
                                <div
                                    style={{
                                        textAlign: "center",
                                        color: "#666",
                                        fontSize: "13px",
                                        marginTop: "8px",
                                    }}
                                >
                                    Silahkan masukan kode 5-digit yang dikirim
                                    via email & nomor telepon ke <br />
                                    <span style={{ fontWeight: 600 }}>
                                        {email}
                                    </span>
                                    <br />
                                    <span style={{ fontWeight: 600 }}>
                                        {phone}
                                    </span>
                                </div>
                            </div>
                            <div style={{ padding: "24px" }}>
                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "center",
                                        gap: "16px",
                                        margin: "24px 0",
                                    }}
                                >
                                    {otp.map((digit, idx) => (
                                        <input
                                            key={idx}
                                            ref={(el) =>
                                                (inputRefs.current[idx] = el)
                                            }
                                            type="text"
                                            maxLength={1}
                                            style={{
                                                width: "48px",
                                                height: "48px",
                                                border: "2px solid #E5E6E8",
                                                borderRadius: "8px",
                                                fontSize: "24px",
                                                textAlign: "center",
                                                outline: "none",
                                            }}
                                            value={digit}
                                            onChange={(e) =>
                                                handleOtpChange(
                                                    idx,
                                                    e.target.value,
                                                )
                                            }
                                            onKeyDown={(e) =>
                                                handleOtpKeyDown(idx, e)
                                            }
                                            disabled={chances === 0}
                                        />
                                    ))}
                                </div>
                                {error && (
                                    <div
                                        style={{
                                            background: "#F5F8FF",
                                            borderRadius: "8px",
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "8px",
                                            padding: "8px 16px",
                                            marginBottom: "12px",
                                        }}
                                    >
                                        <span
                                            style={{
                                                color: "#F44336",
                                                fontWeight: 700,
                                                fontSize: "18px",
                                            }}
                                        >
                                            !
                                        </span>
                                        <span
                                            style={{
                                                color: "#F44336",
                                                fontSize: "13px",
                                            }}
                                        >
                                            {error}
                                        </span>
                                    </div>
                                )}
                                <div
                                    style={{
                                        textAlign: "center",
                                        color: "#888",
                                        fontSize: "13px",
                                        marginBottom: "12px",
                                    }}
                                >
                                    Tidak menerima kode?
                                    <br />
                                    Kirim ulang kode tersedia dalam 00:
                                    {timer.toString().padStart(2, "0")}
                                </div>
                                <button
                                    type="submit"
                                    className={`w-full rounded-lg py-3 font-semibold text-white ${buttonColor} ${
                                        buttonDisabled
                                            ? "cursor-not-allowed"
                                            : ""
                                    }`}
                                    disabled={chances === 0 || loading}
                                    style={{
                                        width: "100%",
                                        border: "none",
                                        borderRadius: "8px",
                                        background:
                                            buttonColor === "bg-[#005B94]"
                                                ? "#005B94"
                                                : "#E53935",
                                        fontWeight: 600,
                                        fontSize: "16px",
                                        opacity: loading ? 0.7 : 1,
                                        cursor: loading
                                            ? "not-allowed"
                                            : "pointer",
                                    }}
                                >
                                    {loading ? "Memvalidasi..." : buttonText}
                                </button>
                            </div>
                            <div
                                style={{
                                    textAlign: "center",
                                    marginTop: "12px",
                                    fontSize: "11px",
                                    color: "#888",
                                    paddingBottom: "12px",
                                }}
                            >
                                Digital Signature <br /> powered by{" "}
                                <span
                                    style={{
                                        color: "#F44336",
                                        fontWeight: 700,
                                    }}
                                >
                                    privy
                                </span>
                            </div>
                        </form>
                        <button
                            type="button"
                            onClick={handleClose}
                            disabled={loading}
                            style={{
                                position: "absolute",
                                top: 12,
                                right: 12,
                                background: "transparent",
                                border: "none",
                                fontSize: "20px",
                                color: "#888",
                                cursor: loading ? "not-allowed" : "pointer",
                            }}
                            aria-label="Tutup"
                        >
                            ×
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default SignatureButton;
