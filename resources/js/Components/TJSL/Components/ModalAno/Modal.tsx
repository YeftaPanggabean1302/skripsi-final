import { toCurrency } from "@/Utils/utils";
import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";

interface ModalTableProps {
    title: string;
    isOpen: boolean;
    // toCurrencyColumn,
    onClose: () => void;
    data: {
        id: number;
        nama_mitra_binaan: string;
        nik: string;
        alamat_mitra_binaan: string;
        nomor_telepon: string;
        jenis_usaha: string;
        sektor_penyaluran: string;
        jumlah_pembiayaan: string;
    }[];
}

const ModalTable: React.FC<ModalTableProps> = ({
    title,
    isOpen,
    onClose,
    data,
}) => {
    return (
        <div
            className={`modal fade ${isOpen ? "show d-block" : ""}`}
            tabIndex={-1}
            role="dialog"
        >
            <div className="modal-dialog modal-lg modal-dialog-scrollable">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">{title}</h5>
                    </div>
                    <div
                        className="modal-body"
                        style={{ maxHeight: "400px", overflowY: "auto" }}
                    >
                        <div className="table-responsive">
                            <table className="table table-bordered">
                                <thead className="table-light">
                                    <tr>
                                        <th>Nama Mitra Binaan</th>
                                        <th>NIK</th>
                                        <th>Alamat</th>
                                        <th>No Telepon</th>
                                        <th>Jenis Usaha</th>
                                        <th>Sektor Penyalur</th>
                                        <th>Jumlah Pembiayaan</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data?.map((row) => (
                                        <tr key={row.id}>
                                            <td>{row.nama_mitra_binaan}</td>
                                            <td>{row.nik}</td>
                                            <td>{row.alamat_mitra_binaan}</td>
                                            <td>{row.nomor_telepon}</td>
                                            <td>{row.jenis_usaha}</td>
                                            <td>{row.sektor_penyaluran}</td>
                                            <td>
                                                {toCurrency(
                                                    row.jumlah_pembiayaan,
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={onClose}
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModalTable;
