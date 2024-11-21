import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";

interface ModalTableProps {
    title: string;
    isOpen: boolean;
    onClose: () => void;
    data: {
      id: number;
      nama_mitra_binaan: string;
      nik: string;
      alamat: string;
      telepone: string;
      jenis_usaha: string;
      sektor_penyaluran: string;
    }[];
  }

  
const ModalTable: React.FC<ModalTableProps> = ({ title, isOpen, onClose, data }) => {
  return (
    <div className={`modal fade ${isOpen ? "show d-block" : ""}`} tabIndex={-1}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={onClose}
            ></button>
          </div>
          <div className="modal-body">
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
                  </tr>
                </thead>
                <tbody>
                  {data.map((row) => (
                    <tr key={row.id}>
                      <td>{row.nama_mitra_binaan}</td>
                      <td>{row.nik}</td>
                      <td>{row.alamat}</td>
                      <td>{row.telepone}</td>
                      <td>{row.jenis_usaha}</td>
                      <td>{row.sektor_penyaluran}</td>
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
