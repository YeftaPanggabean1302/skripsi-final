import React, { useEffect, useState } from "react";

interface ModalProps {
    children: React.ReactNode;
    title: string;
    addClass?: string;
    addClassTitle?: string;
    addStyle?: {};
    isOpen: boolean;
    onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({
    children,
    title,
    addClass = "",
    addClassTitle = "",
    addStyle = {},
    isOpen,
    onClose,
}) => {
    return (
        <div>
            {isOpen && (
                <div
                    className={`modal fade show d-block`}
                    tabIndex={-1}
                    role="dialog"
                >
                    <div
                        className={`modal-dialog modal-dialog-centered modal-dialog-scrollable ${addClass}`}
                        style={addStyle}
                        id="ExportModal"
                        role="document"
                    >
                        <div
                            className="modal-content"
                            style={{ borderRadius: "16px" }}
                        >
                            <div className="modal-header">
                                <div
                                    className={`modal-title fw-bold ${addClassTitle}`}
                                >
                                    {title}
                                </div>
                                <button
                                    type="button"
                                    className="close"
                                    data-dismiss="modal"
                                    aria-label="Close"
                                    onClick={onClose}
                                >
                                    <span aria-hidden="true">&times;</span>
                                </button>
                            </div>
                            <div className="modal-body">{children}</div>
                        </div>
                    </div>
                </div>
            )}
            {isOpen && (
                <div
                    className="modal-backdrop fade show"
                    onClick={onClose}
                ></div>
            )}
        </div>
    );
};

export default Modal;
