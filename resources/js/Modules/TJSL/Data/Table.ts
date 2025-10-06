export const TableMemoPayungColumns = [
    { header: "Tahun Memo Payung", accessorKey: "tahun" },
    { header: "Nomor Memo", accessorKey: "nomor_memo" },
    { header: "Perihal Memo", accessorKey: "perihal_memo" },
    { header: "Tanggal Memo", accessorKey: "tanggal_memo" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];

export const TableMemoPayungViewColumns = [
    { header: "Tahun Memo Payung", accessorKey: "tahun" },
    { header: "Nomor Memo", accessorKey: "nomor_memo" },
    { header: "Perihal Memo", accessorKey: "perihal_memo" },
    { header: "Tanggal Memo", accessorKey: "tanggal_memo" },
    { header: "Detail", accessorKey: "id" }
];

export const TableProposalColumns = [
    { header: "Tahun Usulan Proposal", accessorKey: "tahun" },
    { header: "No.Proposal", accessorKey: "nomor_proposal" },
    { header: "Nama Lembaga Penerima Bantuan", accessorKey: "nama" },
    { header: "Nama PIC PT.SMI", accessorKey: "nama_pic" },
    { header: "Judul Proposal", accessorKey: "judul" },
    { header: "Tanggal Proposal", accessorKey: "tanggal_proposal" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];

export const TableProposalViewColumns = [
    { header: "Tahun Usulan Proposal", accessorKey: "tahun" },
    { header: "No.Proposal", accessorKey: "nomor_proposal" },
    { header: "Nama Lembaga Penerima Bantuan", accessorKey: "nama" },
    { header: "Nama PIC PT.SMI", accessorKey: "nama_pic" },
    { header: "Judul Proposal", accessorKey: "judul" },
    { header: "Tanggal Proposal", accessorKey: "tanggal_proposal" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];

export const TableLembagaPenerimaBantuanColumns = [
    { header: "Nama Lembaga Penerima Bantuan", accessorKey: "nama" },
    { header: "Alamat Lembaga Penerima Bantuan", accessorKey: "alamat" },
    { header: "NPWP", accessorKey: "npwp" },
    { header: "NIB", accessorKey: "nib" },
    { header: "Nama PIC", accessorKey: "nama_pic" },
    { header: "Status", accessorKey: "kriteria" },
    { header: "Detail", accessorKey: "id" }
];

export const TableLembagaPenerimaBantuanViewOnlyColumns = [
    { header: "Lembaga Penerima Bantuan", accessorKey: "lembaga_penerima_bantuan" },
    { header: "Nama PIC Lembaga", accessorKey: "nama_pic" },
    { header: "Jumlah Kegiatan", accessorKey: "jumlah_kegiatan" },
    { header: "Total Bantuan", accessorKey: "total_bantuan" },
    { header: "Status", accessorKey: "kriteria" },
    { header: "Detail", accessorKey: "id" }
];

export const TableLembagaPenerimaBantuanViewOnlyDetailColumns = [
    { header: "Tahun Penyaluran", accessorKey: "tahun_penyaluran" },
    { header: "Nomor Proposal", accessorKey: "nomor_proposal" },
    { header: "Wilayah Penyaluran", accessorKey: "wilayah_penyaluran" },
    { header: "Nominal Bantuan Disetujui", accessorKey: "nominal_bantuan_disetujui" },
    { header: "Sektor Bantuan TJSL", accessorKey: "sektor" },
    { header: "Program Kegiatan", accessorKey: "program_kegiatan" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];

export const TableStakeholderColumns = [
    { header: "Stakeholder", accessorKey: "jenis_stakeholder" },
    { header: "Nama Pengusul", accessorKey: "nama_pengusul" },
    { header: "Nama Narahubung", accessorKey: "nama_narahubung" },
    { header: "Nomor Kontak Narahubung", accessorKey: "nomor_kontak_narahubung" },
    { header: "Email", accessorKey: "email_narahubung" },
    { header: "Detail", accessorKey: "id" }
];

export const TableFSAColumns = [
    { header: "Tahun Usulan Proposal", accessorKey: "tahun" },
    { header: "No.Proposal", accessorKey: "nomor_proposal" },
    { header: "Nama Lembaga Penerima Bantuan", accessorKey: "nama" },
    { header: "Tanggal FSA", accessorKey: "tanggal_fsa" },
    { header: "Jumlah Bantuan Diajukan", accessorKey: "jumlah_bantuan" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];

export const TableFSAColumnsPIC = [
    { header: "Tahun Usulan Proposal", accessorKey: "tahun" },
    { header: "No.Proposal", accessorKey: "nomor_proposal" },
    { header: "Nama Lembaga Penerima Bantuan", accessorKey: "nama" },
    { header: "Tanggal FSA", accessorKey: "tanggal_fsa" },
    { header: "Jumlah Bantuan Diajukan", accessorKey: "jumlah_bantuan" },
    { header: "PIC PT.SMI", accessorKey: "pic_pt_smi" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];

export const TableSurveiColumns = [
    { header: "Tahun Usulan Proposal", accessorKey: "tahun" },
    { header: "No. Proposal", accessorKey: "nomor_proposal" },
    { header: "Nama Lembaga Penerima Bantuan", accessorKey: "nama_lembaga_penerima_bantuan" },
    { header: "Tanggal FSA", accessorKey: "tanggal_fsa" },
    { header: "Tanggal Survei", accessorKey: "tanggal_survei" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" },
];
export const TableSurveiViewColumns = [
    { header: "Tahun Usulan Proposal", accessorKey: "tahun" },
    { header: "No. Proposal", accessorKey: "nomor_proposal" },
    { header: "Nama Lembaga Penerima Bantuan", accessorKey: "nama_lembaga_penerima_bantuan" },
    { header: "Tanggal FSA", accessorKey: "tanggal_fsa" },
    { header: "Tanggal Survei", accessorKey: "tanggal_survei" },
    { header: "PIC PT.SMI", accessorKey: "pic_pt_smi" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" },
];

export const TableAssessmentPicColumns = [
    { header: "Tahun Usulan Proposal", accessorKey: "tahun" },
    { header: "Nomor Proposal", accessorKey: "nomor_proposal" },
    { header: "Tanggal Assessment", accessorKey: "tanggal_assessment" },
    { header: "Nama Lembaga Penerima Bantuan", accessorKey: "nama_lembaga_penerima_bantuan" },
    { header: "Jumlah Bantuan Diajukan", accessorKey: "jumlah_bantuan_diajukan" },
    { header: "Jumlah Bantuan Disetujui", accessorKey: "jumlah_bantuan_disetujui" },
    { header: "PIC PT.SMI", accessorKey: "pic_pt_smi" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" },
];

export const TableAssessmentColumns = [
    { header: "Tahun Usulan Proposal", accessorKey: "tahun" },
    { header: "Nomor Proposal", accessorKey: "nomor_proposal" },
    { header: "Tanggal Assessment", accessorKey: "tanggal_assessment" },
    { header: "Nama Lembaga Penerima Bantuan", accessorKey: "nama_lembaga_penerima_bantuan" },
    { header: "Jumlah Bantuan Diajukan", accessorKey: "jumlah_bantuan_diajukan" },
    { header: "Jumlah Bantuan Disetujui", accessorKey: "jumlah_bantuan_disetujui" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" },
];

export const TablePartaiColumns = [
    { header: "Nama Partai", accessorKey: "nama" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];

export const TableStakeholderType = [
    { header: "Nama Jenis Stakeholder", accessorKey: "nama" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];

export const TableTema = [
    { header: "Tema", accessorKey: "tema" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];

export const TableSdgs = [
    { header: "Gambar", accessorKey: "image_url" },
    { header: "Nama", accessorKey: "nama" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];

export const TableGeneralSettingColumns = [
    { header: "Nama", accessorKey: "name" },
    { header: "Tipe", accessorKey: "type" },
    { header: "Nilai", accessorKey: "value" },
    // { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];
export const TableFilterSektor = [
    { header: "Nomor Proposal", accessorKey: "no_proposal" },
    { header: "Nama Lembaga Penerima Bantuan", accessorKey: "nama_lembaga_penerima_bantuan" },
    { header: "Sektor TJSL", accessorKey: "tema" },
    { header: "Program Kegiatan", accessorKey: "program_kegiatan" },
    { header: "Anggaran Yang Disetujui", accessorKey: "anggaran_yang_disetujui" },
];

export const TableSuratPernyataanPicColumns = [
    { header: "Tahun Penerimaan Bantuan", accessorKey: "tahun_penerimaan_bantuan" },
    { header: "Nomor Proposal", accessorKey: "nomor_proposal" },
    { header: "Nama Lembaga Penerima Bantuan", accessorKey: "nama_lembaga_penerima_bantuan" },
    { header: "Sektor TJSL", accessorKey: "sektor" },
    { header: "Tanggal Surat Pernyataan", accessorKey: "tanggal_surat_pernyataan" },
    { header: "PIC PT.SMI", accessorKey: "pic_pt_smi" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];

export const TableSuratPernyataanColumns = [
    { header: "Tahun Penerimaan Bantuan", accessorKey: "tahun_penerimaan_bantuan" },
    { header: "Nomor Proposal", accessorKey: "nomor_proposal" },
    { header: "Nama Lembaga Penerima Bantuan", accessorKey: "nama_lembaga_penerima_bantuan" },
    { header: "Sektor TJSL", accessorKey: "sektor" },
    { header: "Tanggal Surat Pernyataan", accessorKey: "tanggal_surat_pernyataan" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];

export const TableMemoPenyaluranColumns = [
    { header: "Tahun Penyaluran", accessorKey: "tahun" },
    { header: "Nomor Memo Payung", accessorKey: "nomor_memo" },
    { header: "Nomor Memo Penyaluran", accessorKey: "nomor_penyaluran" },
    { header: "Memo Penyaluran Ke-", accessorKey: "penyaluran_ke" },
    { header: "Tanggal Memo Penyaluran", accessorKey: "tanggal" },
    { header: "Jumlah Anggaran Total", accessorKey: "anggaran_program_tjsl" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];

export const TableMemoPenyaluranViewColumns = [
    { header: "Tahun Penyaluran", accessorKey: "tahun" },
    { header: "Nomor Memo Payung", accessorKey: "nomor_memo" },
    { header: "Nomor Memo Penyaluran", accessorKey: "nomor_penyaluran" },
    { header: "Memo Penyaluran Ke-", accessorKey: "penyaluran_ke" },
    { header: "Tanggal Memo Penyaluran", accessorKey: "tanggal" },
    { header: "Jumlah Anggaran Total", accessorKey: "anggaran_program_tjsl" },
    { header: "Detail", accessorKey: "id" }
];

export const TableFpkksColumns = [
    { header: "Tahun Penyaluran", accessorKey: "tahun" },
    { header: "Nomor Proposal", accessorKey: "no_proposal" },
    { header: "Nama Lembaga Penerima Bantuan", accessorKey: "nama_lembaga_penerima_bantuan" },
    { header: "Nilai Pencairan", accessorKey: "nilai_pencairan" },
    { header: "Nomor FPKK", accessorKey: "nomor_fpkk" },
    { header: "Tanggal FPKK", accessorKey: "tanggal" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];


export const TableFpkksPicColumns = [
    { header: "Tahun Penyaluran", accessorKey: "tahun" },
    { header: "Nomor Proposal", accessorKey: "no_proposal" },
    { header: "Nama Lembaga Penerima Bantuan", accessorKey: "nama_lembaga_penerima_bantuan" },
    { header: "Nilai Pencairan", accessorKey: "nilai_pencairan" },
    { header: "Nomor FPKK", accessorKey: "nomor_fpkk" },
    { header: "Tanggal FPKK", accessorKey: "tanggal" },
    { header: "PIC PT.SMI", accessorKey: "pic_pt_smi" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];

export const TablePksColumns = [
    { header: "Tahun Penerima bantuan", accessorKey: "tahun_penyaluran" },
    { header: "Nomor Proposal", accessorKey: "nomor_proposal" },
    { header: "Nama Lembaga Penerima Bantuan", accessorKey: "nama_lembaga_penerima_bantuan" },
    { header: "Nomor PKS", accessorKey: "nomor_pks" },
    { header: "Tanggal PKS", accessorKey: "tanggal" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];


export const TablePksPicColumns = [
    { header: "Tahun Penerima bantuan", accessorKey: "tahun_penyaluran" },
    { header: "Nomor Proposal", accessorKey: "nomor_proposal" },
    { header: "Nama Lembaga Penerima Bantuan", accessorKey: "nama_lembaga_penerima_bantuan" },
    { header: "Nomor PKS", accessorKey: "nomor_pks" },
    { header: "Tanggal PKS", accessorKey: "tanggal" },
    { header: "PIC PT.SMI", accessorKey: "pic_pt_smi" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];

export const TableSpmPumColumns = [
    { header: "Tahun Penyaluran", accessorKey: "tahun" },
    { header: "Nomor Proposal", accessorKey: "nomor_proposal" },
    { header: "Lembaga Penerima Bantuan", accessorKey: "nama_lembaga_penerima_bantuan" },
    { header: "Sektor TJSL", accessorKey: "sektor_tjsl" },
    { header: "Nilai Pencairan", accessorKey: "nilai_pencairan" },
    { header: "Termin", accessorKey: "termin" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];
export const TableSpmPumPicColumns = [
    { header: "Tahun Penyaluran", accessorKey: "tahun" },
    { header: "Nomor Proposal", accessorKey: "nomor_proposal" },
    { header: "Lembaga Penerima Bantuan", accessorKey: "nama_lembaga_penerima_bantuan" },
    { header: "Sektor TJSL", accessorKey: "sektor_tjsl" },
    { header: "Nilai Pencairan", accessorKey: "nilai_pencairan" },
    { header: "Termin", accessorKey: "termin" },
    { header: "PIC PT SMI", accessorKey: "pic_pt_smi" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];
export const TableBastColumns = [
    { header: "Tahun Penyaluran", accessorKey: "tahun_penyaluran" },
    { header: "Nomor Proposal", accessorKey: "nomor_proposal" },
    { header: "Nama File Assessment", accessorKey: "nama_assessment" },
    { header: "Lembaga Penerima Bantuan", accessorKey: "lembaga_penerima_bantuan" },
    { header: "Tanggal BAST", accessorKey: "tanggal_bast" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];

export const TableUsersColumns = [
    { header: "Nama", accessorKey: "name" },
    { header: "Email", accessorKey: "email" },
    { header: "Peran", accessorKey: "role" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];

export const TableBastPicColumns = [
    { header: "Tahun Penyaluran", accessorKey: "tahun_penyaluran" },
    { header: "Nomor Proposal", accessorKey: "nomor_proposal" },
    { header: "Nama File Assessment", accessorKey: "nama_assessment" },
    { header: "Lembaga Penerima Bantuan", accessorKey: "lembaga_penerima_bantuan" },
    { header: "Tanggal BAST", accessorKey: "tanggal_bast" },
    { header: "PIC PT.SMI", accessorKey: "pic_pt_smi" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];

export const TableRolesColumns = [
    { header: "Nama Peran", accessorKey: "name" },
    { header: "Detail", accessorKey: "id" }
];

export const TableAnggaranColumns = [
    { header: "Tahun Penyaluran", accessorKey: "tahun" },
    { header: "Total Alokasi", accessorKey: "total_alokasi" },
    { header: "Total Komitmen", accessorKey: "total_komitmen" },
    { header: "Total Realisasi", accessorKey: "total_realisasi" },
    { header: "Sisa Anggaran", accessorKey: "total_sisa_anggaran" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];

export const TableViewStakeholderColumns = [
    { header: "Stakeholder", accessorKey: "jenis_stakeholder" },
    { header: "Nama Pengusul", accessorKey: "nama_pengusul" },
    { header: "Nama Narahubung", accessorKey: "nama_narahubung" },
    { header: "Email", accessorKey: "email_narahubung" },
    { header: "Nominal Bantuan Disetujui", accessorKey: "nominal_bantuan_disetujui" },
    { header: "Detail", accessorKey: "id" }
];

export const TableRekapPenyaluranViewColumns = [
    { header: "Tahun Penyaluran", accessorKey: "tahun_penyaluran" },
    { header: "Nomor Proposal", accessorKey: "nomor_proposal" },
    { header: "Lembaga Penerima Bantuan", accessorKey: "nama_lembaga_penerima_bantuan" },
    { header: "Wilayah Penyaluran", accessorKey: "wilayah_penyaluran" },
    { header: "Sektor Bantuan TJSL", accessorKey: "sektor" },
    { header: "Program Kegiatan", accessorKey: "program_kegiatan" },
    { header: "Nominal Bantuan Disetujui", accessorKey: "nominal_bantuan_disetujui" },
    { header: "Status", accessorKey: "status" },

];

export const TabledataDetailWilayah = [
    { header: "Nama Pengusul", accessorKey: "nama_pengusul" },
    { header: "Lembaga Penerima Bantuan", accessorKey: "lembaga_penerima_bantuan" },
    { header: "Program Kegiatan", accessorKey: "program_kegiatan" },
    { header: "Jumlah Anggaran", accessorKey: "jumlah_anggaran" },
];

export const TableColumnCovenant = [
    { header: "Tahun Penyaluran TJSL", accessorKey: "tahun_penyaluran" },
    { header: "Nama Covenant", accessorKey: "nama_covenant" },
    { header: "Lembaga Penerima Bantuan", accessorKey: "nama_lembaga_penerima_bantuan" },
    { header: "Program Kegiatan", accessorKey: "program_kegiatan" },
    { header: "Periode", accessorKey: "periode" },
    { header: "Status", accessorKey: "status" },
    { header: "Detail", accessorKey: "id" }
];

export const TableColumnCovenantViewOnly = [
    { header: "Tahun Penyaluran TJSL", accessorKey: "tahun_penyaluran" },
    { header: "Nomor Proposal", accessorKey: "nomor_proposal" },
    { header: "Nama Covenant", accessorKey: "nama_covenant" },
    { header: "Program Kegiatan", accessorKey: "program_kegiatan" },
    { header: "Periode", accessorKey: "periode" },
    { header: "Detail", accessorKey: "id" }
];

export const TableColumnCovenantView = [
    { header: "Tahun Penyaluran TJSL", accessorKey: "tahun_penyaluran" },
    { header: "Nama Covenant", accessorKey: "nama_covenant" },
    { header: "Lembaga Penerima Bantuan", accessorKey: "nama_lembaga_penerima_bantuan" },
    { header: "Program Kegiatan", accessorKey: "program_kegiatan" },
    { header: "Periode", accessorKey: "periode" },
    { header: "Detail", accessorKey: "id" }
];

export const TableColumnReminderCovenant = [
    { header: "Nama Dokumen", accessorKey: "nama_dokumen" },
    { header: "Tanggal Jatuh Tempo", accessorKey: "tanggal_jatuh_tempo" },
    { header: "Tanggal Pemenuhan", accessorKey: "tanggal_pemenuhan" },
    { header: "Dokumen", accessorKey: "dokumen" },
    { header: "Status", accessorKey: "status" },
    { header: "Alasan", accessorKey: "alasan" },
    { header: "Action", accessorKey: "id" }
];

export const TabledataPetaDetailWilayah = [
    { header: "No Proposal", accessorKey: "no_proposal" },
    { header: "Sektor Bantuan TJSL", accessorKey: "sektor_bantuan" },
    { header: "Program Kegiatan", accessorKey: "program_kegiatan" },
];
