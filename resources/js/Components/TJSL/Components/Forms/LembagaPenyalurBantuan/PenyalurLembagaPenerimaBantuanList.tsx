import React, { useState } from "react";
import CardCollapse from "../../Cards/CardCollapse";
import InputForm from "../InputForms";
import InputDecimalNumberBadge from "../InputDecimalNumberBadge";
import TextAreaForm from "../TextAreaForm";
import InputDecimalNumber from "../InputDecimalNumber";

interface FormLembagaPenerimaBantuan {
    nama_penerima_bantuan: string;
    bulan_penerima_bantuan: string;
    pic_penerima_bantuan: string;
    nomor_telepon_penerima_bantuan: string;
    jumlah_anggaran_bantuan: string;
    alamat_penerima_bantuan: string;
    provinsi_penerima_bantuan: string;
    kabupaten_penerima_bantuan: string;
    wilayah_penerima_bantuan: string;
    deskripsi_penerima_bantuan: string;
}

interface CardWithForm {
    id: number;
    form: FormLembagaPenerimaBantuan;
}

const emptyForm = {
    nama_penerima_bantuan: "",
    bulan_penerima_bantuan: "",
    pic_penerima_bantuan: "",
    nomor_telepon_penerima_bantuan: "",
    jumlah_anggaran_bantuan: "",
    alamat_penerima_bantuan: "",
    provinsi_penerima_bantuan: "",
    kabupaten_penerima_bantuan: "",
    wilayah_penerima_bantuan: "",
    deskripsi_penerima_bantuan: "",
};

interface PenyalurLembagaPenerimaBantuanListProps {
    cards: CardWithForm[];
    setCards: React.Dispatch<React.SetStateAction<CardWithForm[]>>;
    errors: Record<string, string>;
}

const PenyalurLembagaPenerimaBantuanList: React.FC<
    PenyalurLembagaPenerimaBantuanListProps
> = ({ cards, setCards, errors }) => {
    // const [cards, setCards] = useState<CardWithForm[]>([
    //     { id: Date.now(), form: { ...emptyForm } },
    // ]);
    // const [errors, setErrors] = useState<Record<string, string>>({});

    const handleFormChange = (
        id: number,
        field: keyof FormLembagaPenerimaBantuan,
        value: string | number,
    ) => {
        setCards((prev) =>
            prev.map((card) =>
                card.id === id
                    ? { ...card, form: { ...card.form, [field]: value } }
                    : card,
            ),
        );
    };

    const handleAddCard = () => {
        setCards((prev) => [
            ...prev,
            { id: Date.now() + Math.random(), form: { ...emptyForm } },
        ]);
    };

    const handleDeleteCard = (id: number) => {
        setCards((prev) => prev.filter((card) => card.id !== id));
    };

    return (
        <>
            <div className="row justify-content-end">
                <div className="col-3 text-right">
                    <button
                        type="button"
                        className="btn btn-outline-primary-tjsl fs-9"
                        style={{
                            margin: "0.3em",
                            borderRadius: "8px",
                            fontSize: "14px",
                            padding: "0.56em",
                        }}
                        onClick={handleAddCard}
                    >
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M9 0.875C7.39303 0.875 5.82214 1.35152 4.486 2.24431C3.14985 3.1371 2.10844 4.40605 1.49348 5.8907C0.87852 7.37535 0.717618 9.00901 1.03112 10.5851C1.34463 12.1612 2.11846 13.6089 3.25476 14.7452C4.39106 15.8815 5.8388 16.6554 7.4149 16.9689C8.99099 17.2824 10.6247 17.1215 12.1093 16.5065C13.594 15.8916 14.8629 14.8502 15.7557 13.514C16.6485 12.1779 17.125 10.607 17.125 9C17.1227 6.84581 16.266 4.78051 14.7427 3.25727C13.2195 1.73403 11.1542 0.877275 9 0.875ZM9 15.875C7.64026 15.875 6.31105 15.4718 5.18046 14.7164C4.04987 13.9609 3.16868 12.8872 2.64833 11.6309C2.12798 10.3747 1.99183 8.99237 2.2571 7.65875C2.52238 6.32513 3.17716 5.10013 4.13864 4.13864C5.10013 3.17716 6.32514 2.52237 7.65876 2.2571C8.99238 1.99183 10.3747 2.12798 11.631 2.64833C12.8872 3.16868 13.9609 4.04987 14.7164 5.18045C15.4718 6.31104 15.875 7.64025 15.875 9C15.8729 10.8227 15.1479 12.5702 13.8591 13.8591C12.5702 15.1479 10.8227 15.8729 9 15.875ZM12.75 9C12.75 9.16576 12.6842 9.32473 12.5669 9.44194C12.4497 9.55915 12.2908 9.625 12.125 9.625H9.625V12.125C9.625 12.2908 9.55916 12.4497 9.44195 12.5669C9.32474 12.6842 9.16576 12.75 9 12.75C8.83424 12.75 8.67527 12.6842 8.55806 12.5669C8.44085 12.4497 8.375 12.2908 8.375 12.125V9.625H5.875C5.70924 9.625 5.55027 9.55915 5.43306 9.44194C5.31585 9.32473 5.25 9.16576 5.25 9C5.25 8.83424 5.31585 8.67527 5.43306 8.55806C5.55027 8.44085 5.70924 8.375 5.875 8.375H8.375V5.875C8.375 5.70924 8.44085 5.55027 8.55806 5.43306C8.67527 5.31585 8.83424 5.25 9 5.25C9.16576 5.25 9.32474 5.31585 9.44195 5.43306C9.55916 5.55027 9.625 5.70924 9.625 5.875V8.375H12.125C12.2908 8.375 12.4497 8.44085 12.5669 8.55806C12.6842 8.67527 12.75 8.83424 12.75 9Z"
                                fill="#016A4B"
                            />
                        </svg>{" "}
                        Tambah Data Penerima Bantuan
                    </button>
                </div>
            </div>
            <div className="row justify-content-center">
                <div className="col-12">
                    {cards.map((card, idx) => (
                        <CardCollapse
                            key={card.id}
                            title={
                                card.form.nama_penerima_bantuan
                                    ? card.form.nama_penerima_bantuan
                                    : `Lembaga Penerima Bantuan #${idx + 1}`
                            }
                        >
                            <div className="row">
                                <div className="col-12 mb-3">
                                    <InputForm
                                        type="text"
                                        label="Nama Penerima Bantuan"
                                        placeholder="Masukan Nama Penerima Bantuan"
                                        name="nama_penerima_bantuan"
                                        onChange={(value) =>
                                            handleFormChange(
                                                card.id,
                                                "nama_penerima_bantuan",
                                                String(value),
                                            )
                                        }
                                        value={card.form.nama_penerima_bantuan}
                                        required={true}
                                        errorMessage={
                                            errors.nama_penerima_bantuan
                                        }
                                        maxLength={50}
                                        addClassLabel="text-primary-tjsl fs-8"
                                        className="fs-9"
                                    />
                                </div>
                            </div>
                            <div className="row justify-content-center">
                                <div className="col-6 mb-3">
                                    <InputForm
                                        type="month"
                                        label="Bulan Penerima Bantuan"
                                        placeholder="Pilih Bulan Penerima Bantuan"
                                        name="bulan_penerima_bantuan"
                                        onChange={(value) =>
                                            handleFormChange(
                                                card.id,
                                                "bulan_penerima_bantuan",
                                                value,
                                            )
                                        }
                                        value={card.form.bulan_penerima_bantuan}
                                        required={true}
                                        errorMessage={
                                            errors.bulan_penerima_bantuan
                                        }
                                        addClassLabel="text-primary-tjsl fs-8"
                                        className="fs-9"
                                    />
                                </div>
                                <div className="col-6 mb-3">
                                    <InputForm
                                        type="text"
                                        label="PIC Penerima Bantuan"
                                        placeholder="Masukan PIC Penerima Bantuan"
                                        name="pic_penerima_bantuan"
                                        onChange={(value) =>
                                            handleFormChange(
                                                card.id,
                                                "pic_penerima_bantuan",
                                                value,
                                            )
                                        }
                                        value={card.form.pic_penerima_bantuan}
                                        required={true}
                                        errorMessage={
                                            errors.pic_penerima_bantuan
                                        }
                                        maxLength={50}
                                        addClassLabel="text-primary-tjsl fs-8"
                                        className="fs-9"
                                    />
                                </div>
                            </div>
                            <div className="row justify-content-center">
                                <div className="col-6 mb-3">
                                    <InputForm
                                        type="text"
                                        label="Nomor Telepon Penerima Bantuan"
                                        placeholder="Pilih Nomor Telepon Penerima Bantuan"
                                        name="nomor_telepon_penerima_bantuan"
                                        onChange={(value) =>
                                            handleFormChange(
                                                card.id,
                                                "nomor_telepon_penerima_bantuan",
                                                value,
                                            )
                                        }
                                        value={
                                            card.form
                                                .nomor_telepon_penerima_bantuan
                                        }
                                        required={true}
                                        errorMessage={
                                            errors.nomor_telepon_penerima_bantuan
                                        }
                                        addClassLabel="text-primary-tjsl fs-8"
                                        className="fs-9"
                                    />
                                </div>
                                <div className="col-6 mb-3">
                                    <InputDecimalNumber
                                        label="Jumlah Anggaran Bantuan"
                                        placeholder="Masukan Jumlah Anggaran Bantuan"
                                        name="jumlah_anggaran_bantuan"
                                        onChange={(value) =>
                                            handleFormChange(
                                                card.id,
                                                "jumlah_anggaran_bantuan",
                                                value,
                                            )
                                        }
                                        value={
                                            card.form.jumlah_anggaran_bantuan
                                        }
                                        required={true}
                                        errorMessage={
                                            errors.jumlah_anggaran_bantuan
                                        }
                                        addClassLabel="text-primary-pumk fs-8"
                                        className="fs-9"
                                        withBadge={true}
                                    />
                                </div>
                            </div>
                            <div className="row justify-content-center">
                                <div className="col-6 mb-3">
                                    <InputForm
                                        type="text"
                                        label="Alamat Penerima Bantuan"
                                        placeholder="Pilih Alamat Penerima Bantuan"
                                        name="alamat_penerima_bantuan"
                                        onChange={(value) =>
                                            handleFormChange(
                                                card.id,
                                                "alamat_penerima_bantuan",
                                                value,
                                            )
                                        }
                                        value={
                                            card.form.alamat_penerima_bantuan
                                        }
                                        required={true}
                                        errorMessage={
                                            errors.alamat_penerima_bantuan
                                        }
                                        addClassLabel="text-primary-tjsl fs-8"
                                        className="fs-9"
                                    />
                                </div>
                                <div className="col-6 mb-3">
                                    <InputForm
                                        type="text"
                                        label="Provinsi Penerima Bantuan"
                                        placeholder="Masukan Provinsi Penerima Bantuan"
                                        name="provinsi_penerima_bantuan"
                                        onChange={(value) =>
                                            handleFormChange(
                                                card.id,
                                                "provinsi_penerima_bantuan",
                                                value,
                                            )
                                        }
                                        value={
                                            card.form.provinsi_penerima_bantuan
                                        }
                                        required={true}
                                        errorMessage={
                                            errors.provinsi_penerima_bantuan
                                        }
                                        maxLength={50}
                                        addClassLabel="text-primary-tjsl fs-8"
                                        className="fs-9"
                                    />
                                </div>
                            </div>
                            <div className="row justify-content-center">
                                <div className="col-6 mb-3">
                                    <InputForm
                                        type="text"
                                        label="Kota/Kabupaten Penerima Bantuan"
                                        placeholder="Pilih Kota/Kabupaten Penerima Bantuan"
                                        name="kabupaten_penerima_bantuan"
                                        onChange={(value) =>
                                            handleFormChange(
                                                card.id,
                                                "kabupaten_penerima_bantuan",
                                                value,
                                            )
                                        }
                                        value={
                                            card.form.kabupaten_penerima_bantuan
                                        }
                                        required={true}
                                        errorMessage={
                                            errors.kabupaten_penerima_bantuan
                                        }
                                        addClassLabel="text-primary-tjsl fs-8"
                                        className="fs-9"
                                    />
                                </div>
                                <div className="col-6 mb-3">
                                    <InputForm
                                        type="text"
                                        label="Wilayah Penerima Bantuan"
                                        placeholder="Masukan Wilayah Penerima Bantuan"
                                        name="wilayah_penerima_bantuan"
                                        onChange={(value) =>
                                            handleFormChange(
                                                card.id,
                                                "wilayah_penerima_bantuan",
                                                String(value),
                                            )
                                        }
                                        value={
                                            card.form.wilayah_penerima_bantuan
                                        }
                                        required={true}
                                        errorMessage={
                                            errors.wilayah_penerima_bantuan
                                        }
                                        maxLength={50}
                                        addClassLabel="text-primary-tjsl fs-8"
                                        className="fs-9"
                                    />
                                </div>
                            </div>
                            <div className="row justify-content-center">
                                <div className="col-12 mb-3">
                                    <TextAreaForm
                                        label="Deskripsi Penerima Bantuan"
                                        placeholder="Masukkan Deskripsi Penerima Bantuan"
                                        name="deskripsi_penerima_bantuan"
                                        onChange={(value) =>
                                            handleFormChange(
                                                card.id,
                                                "deskripsi_penerima_bantuan",
                                                String(value),
                                            )
                                        }
                                        value={
                                            card.form.deskripsi_penerima_bantuan
                                        }
                                        required={true}
                                        errorMessage={
                                            errors.deskripsi_penerima_bantuan
                                        }
                                        maxLength={500}
                                        addClassLabel="text-primary-tjsl fs-8"
                                        addClass="fs-9"
                                    />
                                </div>
                            </div>
                            <div style={{ position: "relative" }}>
                                <button
                                    type="button"
                                    onClick={() => handleDeleteCard(card.id)}
                                    style={{
                                        position: "absolute",
                                        top: 0,
                                        right: 0,
                                        background: "none",
                                        border: "none",
                                        color: "#dc3545",
                                        cursor: "pointer",
                                        zIndex: 2,
                                    }}
                                    aria-label="Hapus Card"
                                >
                                    {/* Trash SVG */}
                                    <svg
                                        width="20"
                                        height="20"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="#dc3545"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <polyline points="3 6 5 6 21 6" />
                                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
                                        <line x1="10" y1="11" x2="10" y2="17" />
                                        <line x1="14" y1="11" x2="14" y2="17" />
                                    </svg>
                                </button>
                            </div>
                        </CardCollapse>
                    ))}
                </div>
            </div>
        </>
    );
};

export default PenyalurLembagaPenerimaBantuanList;
