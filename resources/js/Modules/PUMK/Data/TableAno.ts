export const TableColumnVerifikasi = [
    { header: "Tahun Penyaluran", accessorKey: "tahun_penyaluran" },
    { header: "Nama Lembaga Penyalur", accessorKey: "nama_lembaga" },
    { header: "Tanggal Verifikasi ", accessorKey: "tanggal_verifikasi" },
    { header: "Status ", accessorKey: "status" },
    { header: "Action", accessorKey: "id" }
];

export const TableColumnFPKK = [
    { header: "Tahun Penyaluran", accessorKey: "tahun_penyaluran" },
    { header: "Nama Lembaga Penyalur", accessorKey: "nama_lembaga_penyalur" },
    { header: "Nomor FPKK", accessorKey: "nomor_fpkk" },
    { header: "Tanggal FPKK ", accessorKey: "tanggal_fpkk" },
    { header: "Status ", accessorKey: "status" },
    { header: "Action", accessorKey: "id" }
];
export const TableColumnSPM_PUM = [
    { header: "Tahun Penyaluran", accessorKey: "tahun_penyaluran" },
    { header: "Nama Lembaga Penyalur", accessorKey: "nama_lembaga" },
    { header: "Status ", accessorKey: "status" },
    { header: "Action", accessorKey: "id" }
];
export const TableColumnBAST = [
    { header: "Nama File", accessorKey: "nama_file_bast" },
    { header: "Tahun Penyaluran", accessorKey: "tahun_penyaluran" },
    { header: "Tanggal BAST ", accessorKey: "tanggal_bast" },
    { header: "Status ", accessorKey: "status" },
    { header: "Action", accessorKey: "id" }
];
export const TableColumnMitraBinaan = [
    { header: "Tahun Penyaluran", accessorKey: "tahun_penyaluran" },
    { header: "Nama Lembaga Penyalur", accessorKey: "nama_lembaga_penyalur" },
    { header: "Jumlah Mitra Binaan", accessorKey: "jumlah_mitra_binaan" },
    { header: "Wilayah ", accessorKey: "wilayah" },
    { header: "List Mitra Binaan ", accessorKey: "list_mitra_binaan" },
    { header: "Status ", accessorKey: "status" },
    { header: "Action", accessorKey: "id" }
];
export const TableColumnMitraBinaanDetail = [
    { header: "Nama Mitra Binaan", accessorKey: "nama_mitra_binaan" },
    { header: "NIK", accessorKey: "nik" },
    { header: "Alamat", accessorKey: "alamat_mitra_binaan" },
    { header: "No Telepon ", accessorKey: "nomor_telepon" },
    { header: "Jenis Usaha ", accessorKey: "jenis_usaha" },
    { header: "Sektor Penyaluran", accessorKey: "sektor_penyaluran" },
    { header: "Jumlah Pembiayaan (Rp)", accessorKey: "jumlah_pembiayaan" },
    // { header: "Action", accessorKey: "id" }
];
export const TableColumnKartuAngsuran = [
    { header: "Tahun Penyaluran", accessorKey: "tahun_penyaluran" },
    { header: "Nama Lembaga Penyalur", accessorKey: "nama_lembaga_penyalur" },
    { header: "Jumlah Pinjaman (Rp)", accessorKey: "jumlah_anggaran_pumk" },
    { header: "Jangka Waktu (Bulan)", accessorKey: "jangka_waktu_pembayaran" },
    { header: "Pembayaran Angsuran", accessorKey: "pembayaran_angsuran" },
    { header: "Status ", accessorKey: "status" },
    { header: "Action", accessorKey: "id" }
];

export const TableColumnDetailAngsuran = [
    { header: "Angsuran", accessorKey: "angsuran_ke" },
    { header: "Bulan", accessorKey: "bulan" },
    { header: "Pokok", accessorKey: "pokok" },
    { header: "Bunga", accessorKey: "bunga" },
    // { header: "Status ", accessorKey: "status" },
    { header: "Nilai Angsuran ", accessorKey: "nilai_angsuran_per_bulan" },
    { header: "Jasa Admin PT. SMI ", accessorKey: "jasa_admin_porsi_BUMN" },
    { header: "Jasa Admin Penyalur ", accessorKey: "jasa_admin_porsi_BAV_PMVD" },
    { header: "Nilai Pembayaran ", accessorKey: "total_bayar_ke_SMI" },
    { header: "Sisa Pokok ", accessorKey: "sisa_pokok" },
    // { header: "Action", accessorKey: "id" }
];

export const TableColumnJadwalAngsuran = [
    { header: "Angsuran", accessorKey: "angsuran_ke" },
    { header: "Bulan", accessorKey: "bulan" },
    { header: "Pokok", accessorKey: "pokok" },
    { header: "Bunga", accessorKey: "bunga" },
    { header: "Nilai Angsuran", accessorKey: "nilai_angsuran_per_bulan" },
    { header: "Jasa Admin PT. SMI", accessorKey: "jasa_admin_porsi_BUMN" },
    { header: "Jasa Admin Penyalur", accessorKey: "jasa_admin_porsi_BAV_PMVD" },
    { header: "Nilai Pembayaran", accessorKey: "total_bayar_ke_SMI" },
    { header: "Sisa Pokok ", accessorKey: "sisa_pokok" },
    { header: "Jatuh Tempo ", accessorKey: "format_jatuh_tempo" },
    { header: "Status ", accessorKey: "status" },
    { header: "Action", accessorKey: "id" }
];

export const TableColumnJadwalAngsuranViewOnly = [
    { header: "Angsuran", accessorKey: "angsuran_ke" },
    { header: "Bulan", accessorKey: "bulan" },
    { header: "Pokok", accessorKey: "pokok" },
    { header: "Bunga", accessorKey: "bunga" },
    { header: "Nilai Angsuran", accessorKey: "nilai_angsuran_per_bulan" },
    { header: "Jasa Admin PT. SMI", accessorKey: "jasa_admin_porsi_BUMN" },
    { header: "Jasa Admin Penyalur", accessorKey: "jasa_admin_porsi_BAV_PMVD" },
    { header: "Nilai Pembayaran", accessorKey: "total_bayar_ke_SMI" },
    { header: "Sisa Pokok ", accessorKey: "sisa_pokok" },
    { header: "Jatuh Tempo ", accessorKey: "format_jatuh_tempo" },
    { header: "Status ", accessorKey: "status" },
];

export const TableColumnRekap = [
    // { header: "No", accessorKey: "no" },
    { header: "Nama Lembaga Penyalur", accessorKey: "nama_lembaga_penyalur" },
    { header: "Tahun Penyaluran", accessorKey: "tahun_penyaluran" },
    { header: "Jumlah Pinjaman (Rp)", accessorKey: "jumlah_anggaran_pumk" },
    { header: "Jangka Waktu Pembiayaan (bulan) ", accessorKey: "jangka_waktu_pembayaran" },
    { header: "Status Terkini ", accessorKey: "status_terkini" },
    // { header: "Status ", accessorKey: "status" },
    { header: "Action", accessorKey: "id" }
];
