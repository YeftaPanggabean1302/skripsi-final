/* eslint-disable @typescript-eslint/naming-convention */
// This file should always be the same with app/Domain/IAM/Constants/PermissionConstant.php
export enum Permission {
    // DASHBOARD
    dashboardJumlahProposal = 'dashboard-jumlah-proposal',
    dashboardJumlahRealisasiProgram = 'dashboard-jumlah-realisasi-program',
    dashboardPresentaseRealisasiAnggaran = 'dashboard-presentase-realisasi-anggaran',
    dashboardRekapProgresProgram = 'dashboard-rekap-progres-program',
    dashboardAnggaran = 'dashboard-anggaran',
    dashboardProgramBerdasarkanStakeholder = 'dashboard-program-berdasarkan-stakeholder',
    dashboardAnggaranPerWilayah = 'dashboard-anggaran-per-wilayah',
    dashboardSebaranWilayahBantuan = 'dashboard-sebaran-wilayah-bantuan',

    // MASTER DATA - SEKTOR
    daftarSektor = "daftar-sektor",
    tambahSektor = "tambah-sektor",
    detailSektor = "detail-sektor",
    editSektor = "edit-sektor",
    hapusSektor = "hapus-sektor",

    // MASTER DATA - TEMPLATE FORM
    daftarTemplateForm = "daftar-template-form",
    tambahTemplateForm = "tambah-template-form",
    detailTemplateForm = "detail-template-form",
    editTemplateForm = "edit-template-form",
    hapusTemplateForm = "hapus-template-form",

    // MASTER DATA - DOKUMEN PENDUKUNG
    daftarDokumenPendukung = "daftar-dokumen-pendukung",
    tambahDokumenPendukung = "tambah-dokumen-pendukung",
    detailDokumenPendukung = "detail-dokumen-pendukung",
    editDokumenPendukung = "edit-dokumen-pendukung",
    hapusDokumenPendukung = "hapus-dokumen-pendukung",

    // MASTER DATA - REMINDER
    tambahReminder = "tambah-reminder",
    daftarReminder = "daftar-reminder",
    detailReminder = "detail-reminder",
    editReminder = "edit-reminder",

    // MASTER DATA - TEMPLATE NOTIFIKASI
    daftarTemplateNotifikasi = "daftar-template-notifikasi",
    tambahTemplateNotifikasi = "tambah-template-notifikasi",
    detailTemplateNotifikasi = "detail-template-notifikasi",
    editTemplateNotifikasi = "edit-template-notifikasi",

    // MASTER DATA - WILAYAH
    daftarWilayah = "daftar-wilayah",
    tambahWilayah = "tambah-wilayah",
    detailWilayah = "detail-wilayah",
    editWilayah = "edit-wilayah",
    hapusWilayah = "hapus-wilayah",

    // MASTER DATA - STAKEHOLDER
    daftarStakeholder = "daftar-stakeholder",
    tambahStakeholder = "tambah-stakeholder",
    detailStakeholder = "detail-stakeholder",
    editStakeholder = "edit-stakeholder",
    hapusStakeholder = "hapus-stakeholder",

    // MASTER DATA - HEADCOUNT
    daftarHeadcount = "daftar-headcount",
    tambahHeadcount = "tambah-headcount",
    detailHeadcount = "detail-headcount",
    editHeadcount = "edit-headcount",
    hapusHeadcount = "hapus-headcount",

    // MASTER DATA - WHATSAPP TEMPLATE
    daftarWhatsappTemplate = "daftar-whatsapp-template",
    tambahWhatsappTemplate = "tambah-whatsapp-template",
    detailWhatsappTemplate = "detail-whatsapp-template",
    editWhatsappTemplate = "edit-whatsapp-template",

    // USER MANAGEMENT - USER
    daftarUser = "daftar-user",
    tambahUser = "tambah-user",
    editUser = "edit-user",
    detailUser = "detail-user",
    hapusUser = "hapus-user",

    // USER MANAGEMENT - ROLE
    daftarRole = "daftar-role",
    tambahRole = "tambah-role",
    detailRole = "detail-role",
    editRole = "edit-role",
    hapusRole = "hapus-role",

    // USER MANAGEMENT - PENERIMA BANTUAN
    daftarPenerimaBantuan = "daftar-penerima-bantuan",
    tambahPenerimaBantuan = "tambah-penerima-bantuan",
    aksiTambahDokumenPendukung = "aksi-tambah-dokumen-pendukung",
    aksiUpdateDokumenPendukung = "aksi-update-dokumen-pendukung",
    detailPenerimaBantuan = "detail-penerima-bantuan",
    editPenerimaBantuan = "edit-penerima-bantuan",
    hapusPenerimaBantuan = "hapus-penerima-bantuan",

    // TRANSAKSI - PROPOSAL
    daftarProposal = "daftar-proposal",
    tambahProposal = "tambah-proposal",
    detailProposal = "detail-proposal",
    editProposal = "edit-proposal",
    hapusProposal = "hapus-proposal",
    prosesFsa = "proses-fsa",
    editFsa = "edit-fsa",
    keputusanFsa = "keputusan-fsa",
    downloadFsaFinal = "download-fsa-final",
    uploadFsaFinal = "upload-fsa-final",
    prosesSurveyLapangan = "proses-survey-lapangan",
    detailSurveyLapangan = "detail-survey-lapangan",
    editSurveyLapangan = "edit-survey-lapangan",
    keputusanSurveyLapangan = "keputusan-survey-lapangan",
    downloadSurveyFinal = "download-survey-final",
    uploadSurveyLapanganFinal = "upload-survey-lapangan-final",
    prosesAssessment = "proses-assessment",
    detailAssessment = "detail-assessment",
    editAssessment = "edit-assessment",
    keputusanAssessment = "keputusan-assessment",
    downloadAssessmentFinal = "download-assessment-final",
    uploadAssessmentFinal = "upload-assessment-final",
    editProposalSetelahProposalSelesai = 'edit-proposal-setelah-proposal-selesai',

    // TRANSAKSI - MEMO PENYALURAN
    daftarMemoPenyaluran = "daftar-memo-penyaluran",
    tambahMemoPenyaluran = "tambah-memo-penyaluran",
    detailMemoPenyaluran = "detail-memo-penyaluran",
    editMemoPenyaluran = "edit-memo-penyaluran",
    hapusMemoPenyaluran = "hapus-memo-penyaluran",
    keputusanMemoPenyaluran = "keputusan-memo-penyaluran",
    downloadMemoPenyaluranFinal = "download-memo-penyaluran-final",
    uploadMemoPenyaluranFinal = "upload-memo-penyaluran-final",
    editMemoPenyaluranSetelahMemoPenyaluranSelesai = 'edit-memo-penyaluran-setelah-memo-penyaluran-selesai',

    // TRANSAKSI - FPKK
    daftarFpkk = "daftar-fpkk",
    tambahFpkk = "tambah-fpkk",
    detailFpkk = "detail-fpkk",
    editFpkk = "edit-fpkk",
    hapusFpkk = "hapus-fpkk",
    menambahBebanHeadcount = "menambah-beban-headcount",
    editBebanHeadcount = "edit-beban-headcount",
    menyetujuiBebanHeadcount = "menyetujui-beban-headcount",
    keputusanFpkk = "keputusan-fpkk",
    downloadFpkkFinal = "download-fpkk-final",
    uploadFpkkFinal = "upload-fpkk-final",
    editFpkkSetelahFpkkSelesai = "edit-fpkk-setelah-fpkk-selesai",

    // TRANSAKSI - DRAFT PKS
    daftarDraftPks = "daftar-draft-pks",
    tambahDraftPks = "tambah-draft-pks",
    detailDraftPks = "detail-draft-pks",
    editDraftPks = "edit-draft-pks",
    hapusDraftPks = "hapus-draft-pks",

    // TRANSAKSI - PKS
    daftarPks = "daftar-pks",
    tambahPks = "tambah-pks",
    detailPks = "detail-pks",
    editPks = "edit-pks",
    hapusPks = "hapus-pks",
    keputusanPks = "keputusan-pks",
    downloadPksFinal = "download-pks-final",
    uploadPksFinal = "upload-pks-final",
    uploadPksVerbal = "upload-pks-verbal",
    editPksSetelahPksSelesai = "edit-pks-setelah-pks-selesai",

    // TRANSAKSI - PENGAJUAN LEGAL REVIEW
    daftarPengajuanLegalReview = "daftar-pengajuan-legal-review",
    tambahPengajuanLegalReview = "tambah-pengajuan-legal-review",
    detailPengajuanLegalReview = "detail-pengajuan-legal-review",
    editPengajuanLegalReview = "edit-pengajuan-legal-review",
    hapusPengajuanLegalReview = "hapus-pengajuan-legal-review",
    keputusanPengajuanLegalReview = "keputusan-pengajuan-legal-review",
    penunjukkanPicLegalReview = "penunjukkan-pic-legal-review",
    downloadPengajuanLegalReviewFinal = "download-pengajuan-legal-review-final",
    uploadPengajuanLegalReviewFinal = "upload-pengajuan-legal-review-final",
    editPengajuanLegalReviewSetelahPengajuanLegalReviewSelesai = "edit-pengajuan-legal-review-setelah-pengajuan-legal-review-selesai",

    // TRANSAKSI - LEGAL REVIEW
    daftarLegalReview = "daftar-legal-review",
    tambahLegalReview = "tambah-legal-review",
    detailLegalReview = "detail-legal-review",
    editLegalReview = "edit-legal-review",
    hapusLegalReview = "hapus-legal-review",
    keputusanLegalReview = "keputusan-legal-review",
    downloadLegalReviewFinal = "download-legal-review-final",
    uploadLegalReviewFinal = "upload-legal-review-final",
    editLegalReviewSetelahLegalReviewSelesai = "edit-legal-review-setelah-legal-review-selesai",

    // TRANSAKSI - BAST
    daftarBast = "daftar-bast",
    tambahBast = "tambah-bast",
    detailBast = "detail-bast",
    editBast = "edit-bast",
    hapusBast = "hapus-bast",
    keputusanBast = "keputusan-bast",
    downloadBastFinal = "download-bast-final",
    uploadBastFinal = "upload-bast-final",
    editBastSetelahBastSelesai = "edit-bast-setelah-bast-selesai",

    // TRASAKSI - SPM/PUM
    daftarSpmpum = "daftar-spmpum",
    tambahSpmpum = "tambah-spmpum",
    detailSpmpum = "detail-spmpum",
    editSpmpum = "edit-spmpum",
    hapusSpmpum = "hapus-spmpum",
    keputusanSpmpum = "keputusan-spmpum",
    downloadSpmpumFinal = "download-spmpum-final",
    uploadSpmpumFinal = "upload-spmpum-final",
    editSpmpumSetelahSpmpumSelesai = "edit-spmpum-setelah-spmpum-selesai",

    // TRANSAKSI - PEMANTAUAN PROGRAM
    daftarPemantauanProgram = "daftar-pemantauan-program",
    tambahPemantauanProgram = "tambah-pemantauan-program",
    detailPemantauanProgram = "detail-pemantauan-program",
    editPemantauanProgram = "edit-pemantauan-program",
    hapusPemantauanProgram = "hapus-pemantauan-program",
    tambahLaporanDokumentasiKegiatan = "tambah-laporan-dokumentasi-kegiatan",
    editLaporanDokumentasiKegiatan = "edit-laporan-dokumentasi-kegiatan",

    // LOG - AUDIT TRAIL
    dashboardAuditTrail = "dashboard-audit-trail",
    daftarAuditTrail = "daftar-audit-trail",
    detailAuditTrail = "detail-audit-trail",
    downloadDaftarAuditTrail = "download-daftar-audit-trail",

    // LAPORAN - WORKFLOW PROCESS
    daftarWorkflowProcess = "daftar-workflow-process",
    detailWorkflowProcess = "detail-workflow-process",

    // LAPORAN - PEMANTAUAN PROGRAM
    laporanDaftarPemantauanProgram = "laporan-daftar-pemantauan-program",
    laporanDetailPemantauanProgram = "laporan-detail-pemantauan-program",

    // LAPORAN
    daftarLaporanTahapanBerdasarkanSektor = "daftar-laporan-tahapan-berdasarkan-sektor",
    daftarLaporanAnggaranBerdasarkanSektor = "daftar-laporan-anggaran-berdasarkan-sektor",
    daftarLaporanAlokasiKomitmenRealisasiBerdasarkanSektor = "daftar-laporan-alokasi-komitmen-realisasi-berdasarkan-sektor",
    daftarLaporanAnggaranBerdasarkanStakeholder = "daftar-laporan-anggaran-berdasarkan-stakeholder",
}
