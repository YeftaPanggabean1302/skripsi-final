export const TableColumnVerifikasi = [
    { header: "Nama File Verifikasi", accessorKey: "nama_file_verifikasi" },
    { header: "Tahun Penyaluran", accessorKey: "tahun_penyaluran" },
    { header: "Nama Lembaga Penyalur", accessorKey: "nama_lembaga" },
    { header: "Tanggal Verifikasi ", accessorKey: "tanggal_verifikasi" },
    { header: "Status ", accessorKey: "status" },
    { header: "Action", accessorKey: "id" }
];

export const TableColumnFPKK = [
    { header: "Nama File FPKK", accessorKey: "nama_file_fpkk" },
    { header: "Nama Lembaga Penyalur", accessorKey: "nama_lembaga_penyalur" },
    { header: "Tahun Penyaluran", accessorKey: "tahun_penyaluran" },
    { header: "Nomor FPKK", accessorKey: "nomor_fpkk" },
    { header: "Tanggal FPKK ", accessorKey: "tanggal_fpkk" },
    { header: "Status ", accessorKey: "status" },
    { header: "Action", accessorKey: "id" }
];
export const TableColumnSPM_PUM = [
    { header: "Tahun Penyaluran", accessorKey: "tahun_penyaluran" },
    { header: "Nama Lembaga", accessorKey: "nama_lembaga" },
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
    { header: "Sektor Penyaluran ", accessorKey: "sektor_penyaluran" },
    { header: "Jumlah Pembiayaan ", accessorKey: "jumlah_pembiayaan" },
    // { header: "Action", accessorKey: "id" }
];
export const TableColumnKartuAngsuran = [

    { header: "Nama Lembaga Penyalur", accessorKey: "nama_lembaga_penyalur" },
    { header: "Tahun Penyaluran", accessorKey: "tahun_penyaluran" },
    { header: "Jumlah Pinjaman", accessorKey: "jumlah_anggaran_pumk" },
    { header: "Jangka Waktu (Bulan)", accessorKey: "jangka_waktu_pembayaran" },
    { header: "Periode Pembayaran Angsuran (Bulan) ", accessorKey: "angsuran" },
    { header: "Status ", accessorKey: "status" },
    { header: "Action", accessorKey: "id" }
];

export const TableColumnDetailAngsuran = [
    { header: "Angsuran Bulan ke-", accessorKey: "angsuran_ke" },
    { header: "Bulan", accessorKey: "bulan" },
    { header: "Pokok (Rp)", accessorKey: "pokok" },
    { header: "Bunga x% (Rp)", accessorKey: "bunga" },
    // { header: "Status ", accessorKey: "status" },
    { header: "Angsuran ", accessorKey: "nilai_angsuran_per_bulan" },
    { header: "Jasa Admin Porsi BUMN 5% ", accessorKey: "jasa_admin_porsi_BUMN" },
    { header: "Jasa Admin Porsi BAV-PMVD 95% ", accessorKey: "jasa_admin_porsi_BAV_PMVD" },
    { header: "Nilai Pembayaran ke SMI ", accessorKey: "total_bayar_ke_SMI" },
    { header: "Sisa Pokok ", accessorKey: "sisa_pokok" },
    // { header: "Action", accessorKey: "id" }
];

export const TableColumnJadwalAngsuran = [
    { header: "Angsuran Bulan ke-", accessorKey: "angsuran_ke" },
    { header: "Bulan", accessorKey: "bulan" },
    { header: "Pokok (Rp)", accessorKey: "pokok" },
    { header: "Bunga (Rp)", accessorKey: "bunga" },
    { header: "Angsuran (Bulan) ", accessorKey: "nilai_angsuran_per_bulan" },
    { header: "Jasa Admin Porsi BUMN 5% (Rp) ", accessorKey: "jasa_admin_porsi_BUMN" },
    { header: "Jasa Admin Porsi BAV-PMVD 95% (Rp) ", accessorKey: "jasa_admin_porsi_BAV_PMVD" },
    { header: "Nilai Pembayaran ke SMI ", accessorKey: "total_bayar_ke_SMI" },
    { header: "Sisa Pokok ", accessorKey: "sisa_pokok" },
    { header: "Jatuh Tempo ", accessorKey: "format_jatuh_tempo" },
    { header: "Status ", accessorKey: "status" },
    { header: "Action", accessorKey: "id" }
];

export const TableColumnJadwalAngsuranViewOnly = [
    { header: "Angsuran Bulan ke-", accessorKey: "angsuran_ke" },
    { header: "Bulan", accessorKey: "bulan" },
    { header: "Pokok (Rp)", accessorKey: "pokok" },
    { header: "Bunga x% (Rp)", accessorKey: "bunga" },
    { header: "Angsuran (Bulan) ", accessorKey: "nilai_angsuran_per_bulan" },
    { header: "Jasa Admin Porsi BUMN 5% (Rp) ", accessorKey: "jasa_admin_porsi_BUMN" },
    { header: "Jasa Admin Porsi BAV-PMVD 95% (Rp) ", accessorKey: "jasa_admin_porsi_BAV_PMVD" },
    { header: "Nilai Pembayaran ke SMI ", accessorKey: "total_bayar_ke_SMI" },
    { header: "Sisa Pokok ", accessorKey: "sisa_pokok" },
    { header: "Jatuh Tempo ", accessorKey: "format_jatuh_tempo" },
    { header: "Status ", accessorKey: "status" },
];

export const TableColumnRekap = [
    // { header: "No", accessorKey: "no" },
    { header: "Nama Lembaga Penyalur", accessorKey: "nama_lembaga_penyalur" },
    { header: "Tahun Penyaluran", accessorKey: "tahun_penyaluran" },
    { header: "Jumlah Pinjaman", accessorKey: "jumlah_anggaran_pumk" },
    { header: "Jangka Waktu Pembiayaan (bulan) ", accessorKey: "jangka_waktu_pembayaran" },
    { header: "Status Terkini ", accessorKey: "status_terkini" },
    // { header: "Status ", accessorKey: "status" },
    { header: "Action", accessorKey: "id" }
];
