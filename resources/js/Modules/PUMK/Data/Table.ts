export const TableColumnAssessment = [
    { header: "Tahun Penyaluran", accessorKey: "tahun_penyaluran" },
    { header: "Nama Lembaga Penyalur", accessorKey: "nama_lembaga" },
    { header: "Alamat Lembaga Penyalur", accessorKey: "alamat_lembaga" },
    { header: "Tanggal Assessment", accessorKey: "tanggal_assessment" },
    { header: "Jumlah Anggaran (Rp)", accessorKey: "jumlah_anggaran" },
    { header: "Status", accessorKey : "status" },
    { header: "Action", accessorKey: "id" }
];

export const TableColumnMemoProposal = [
    { header: "Tahun Penyaluran", accessorKey: "tahun_penyaluran" },
    { header: "Nama Lembaga Penyalur", accessorKey: "nama_lembaga_penyalur" },
    { header: "Nomor memo", accessorKey: "nomor_memo" },
    { header: "Perihal", accessorKey: "perihal" },
    { header: "Tanggal memo", accessorKey: "tanggal_memo" },
    { header: "Status", accessorKey: "status" },
    { header: "Action", accessorKey: "id" },
];

export const TableColumnPks = [
    { header: "Tahun Penyaluran", accessorKey: "tahun_penyaluran" },
    { header: "Nama Lembaga Penyalur", accessorKey: "nama_lembaga_penyalur" },
    { header: "Nomor PKS", accessorKey: "nomor_pks" },
    { header: "Tanggal PKS", accessorKey: "tanggal_pks" },
    { header: "Status", accessorKey: "status" },
    { header: "Action", accessorKey: "id" },
];


export const TableLembagaPenyalur = [
    {header : "Nama Lembaga Penyalur", accessorKey : "nama_lembaga_penyalur"},
    {header : "Nama PIC", accessorKey : "nama_pic"},
    {header : "Alamat", accessorKey : "alamat_lembaga_penyalur"},
    {header : "Jumlah Penyaluran PUMK (Rp)", accessorKey : "jumlah_penyaluran_pumk"},
    { header: "Action", accessorKey: "id" },
];

export const TableLembagaPenyalurDetail = [
    {header : "Tahun Penyaluran", accessorKey : "tahun_penyaluran"},
    {header : "Jumlah Penyaluran (Rp)", accessorKey : "jumlah_anggaran"},
    {header : "Provinsi Penyaluran", accessorKey : "province"},
    {header : "Wilayah Penyaluran", accessorKey : "city"},
];

export const TableKalkulator = [
    {header : "Nama Lembaga Penyalur", accessorKey : "nama_lembaga_penyalur"},
    // {header : "ROA", accessorKey : "roa"},
    // {header : "ROE", accessorKey : "roe"},
    {header : "Rasio Ekonomi", accessorKey : "rasio_ekonomi"},
    {header : "Status", accessorKey : "status"},
    { header: "Action", accessorKey: "id" },
];

export const TableAuditTrail = [
    {header : "Username", accessorKey : "name"},
    {header : "Modul", accessorKey : "module"},
    {header : "Events", accessorKey : "event"},
    {header : "Urls", accessorKey : "url"},
    { header: "IP Address", accessorKey: "ip_address" },
    { header : "Date", accessorKey : "formated_dates"}
];

export const TableColumnListMitraDetail = [
    { header: "Nama Mitra Binaan", accessorKey: "nama_mitra_binaan" },
    { header: "NIK", accessorKey: "nik" },
    { header: "Alamat", accessorKey: "alamat_mitra_binaan" },
    { header: "No Telepon", accessorKey: "nomor_telepon" },
    { header: "Jenis Usaha", accessorKey: "jenis_usaha" },
    { header: "Sektor Penyalur", accessorKey : "sektor_penyaluran" },
    { header: "Jumlah Pembiayaan (Rp)", accessorKey: "jumlah_pembiayaan" },
];

export const TableListMitraBinaan = [
    { header: "Nama  Binaan", accessorKey: "nama_mitra_binaan" },
    { header: "NIK", accessorKey: "nik" },
    { header: "Alamat Mitra Binaan", accessorKey: "alamat_mitra_binaan" },
    { header: "Nomor Telepon", accessorKey: "nomor_telepon" },
    { header: "Jenis Usaha", accessorKey: "jenis_usaha" },
    { header: "Sektor Penyaluran", accessorKey: "sektor_penyaluran" },
    { header: "Jumlah Pembiayaan", accessorKey: "jumlah_pembiayaan" },
];

export const TableColumnCovenant = [
    { header: "Tahun Penyaluran", accessorKey: "tahun_penyaluran" },
    { header: "Nama Lembaga Penyalur", accessorKey: "nama_lembaga_penyalur" },
    { header: "Nama Covenant", accessorKey: "nama_covenant" },
    { header: "Periode", accessorKey: "periode" },
    { header: "Status", accessorKey : "status" },
    { header: "Action", accessorKey: "id" }
];

export const TableColumnCovenantTL = [
    { header: "Tahun Penyaluran", accessorKey: "tahun_penyaluran" },
    { header: "Nama Lembaga Penyalur", accessorKey: "nama_lembaga_penyalur" },
    { header: "Nama Covenant", accessorKey: "nama_covenant" },
    { header: "Periode", accessorKey: "periode" },
    { header: "Action", accessorKey: "id" }
];


export const TableColumnReminderCovenant = [
    { header: "Nama Dokumen", accessorKey: "nama_dokumen" },
    { header: "Tanggal Jatuh Tempo", accessorKey: "tanggal_jatuh_tempo" },
    { header: "Tanggal Pemenuhan", accessorKey: "tanggal_pemenuhan" },
    { header: "Dokumen", accessorKey: "dokumen" },
    { header: "Status", accessorKey : "request_status" },
    { header: "Alasan", accessorKey: "alasan" },
    { header: "Action", accessorKey: "id" }
];

export const TableColumnReminderCovenantRekap = [
    { header: "Nama Dokumen", accessorKey: "nama_dokumen" },
    { header: "Tanggal Jatuh Tempo", accessorKey: "tanggal_jatuh_tempo" },
    { header: "Tanggal Pemenuhan", accessorKey: "tanggal_pemenuhan" },
    { header: "Dokumen", accessorKey: "dokumen" },
    { header: "Status", accessorKey : "request_status" },
    { header: "Alasan", accessorKey: "alasan" },
];

export const TableNotifikasi = [
    { header: "Subject", accessorKey: "subject" },
    { header: "Modul", accessorKey: "modul_formatted" },
    { header: "Trigger", accessorKey: "trigger" },
    { header: "Media", accessorKey: "media" },
    { header: "Status", accessorKey: "status" },
    { header: "Action", accessorKey: "id" }
];
