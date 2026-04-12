<?php

namespace App\Domain\IAM\Constants;

class PermissionConstant
{
    // DASHBOARD
    const DASHBOARD_JUMLAH_PROPOSAL = 'dashboard-jumlah-proposal';
    const DASHBOARD_JUMLAH_REALISASI_PROGRAM = 'dashboard-jumlah-realisasi-program';
    const DASHBOARD_PRESENTASE_REALISASI_ANGGARAN = 'dashboard-presentase-realisasi-anggaran';
    const DASHBOARD_REKAP_PROGRES_PROGRAM = 'dashboard-rekap-progres-program';
    const DASHBOARD_ANGGARAN = 'dashboard-anggaran';
    const DASHBOARD_PROGRAM_BERDASARKAN_STAKEHOLDER = 'dashboard-program-berdasarkan-stakeholder';
    const DASHBOARD_ANGGARAN_PER_WILAYAH = 'dashboard-anggaran-per-wilayah';
    const DASHBOARD_SEBARAN_WILAYAH_BANTUAN = 'dashboard-sebaran-wilayah-bantuan';

    // MASTER DATA - SEKTOR
    const DAFTAR_SEKTOR = 'daftar-sektor';
    const TAMBAH_SEKTOR = 'tambah-sektor';
    const DETAIL_SEKTOR = 'detail-sektor';
    const EDIT_SEKTOR = 'edit-sektor';
    const HAPUS_SEKTOR = 'hapus-sektor';

    // MASTER DATA - TEMPLATE FORM
    const DAFTAR_TEMPLATE_FORM = 'daftar-template-form';
    const TAMBAH_TEMPLATE_FORM = 'tambah-template-form';
    const DETAIL_TEMPLATE_FORM = 'detail-template-form';
    const EDIT_TEMPLATE_FORM = 'edit-template-form';
    const HAPUS_TEMPLATE_FORM = 'hapus-template-form';

    // MASTER DATA - DOKUMEN PENDUKUNG
    const DAFTAR_DOKUMEN_PENDUKUNG = 'daftar-dokumen-pendukung';
    const TAMBAH_DOKUMEN_PENDUKUNG = 'tambah-dokumen-pendukung';
    const DETAIL_DOKUMEN_PENDUKUNG = 'detail-dokumen-pendukung';
    const EDIT_DOKUMEN_PENDUKUNG = 'edit-dokumen-pendukung';
    const HAPUS_DOKUMEN_PENDUKUNG = 'hapus-dokumen-pendukung';

    // MASTER DATA - REMINDER
    const TAMBAH_REMINDER = 'tambah-reminder';
    const DAFTAR_REMINDER = 'daftar-reminder';
    const DETAIL_REMINDER = 'detail-reminder';
    const EDIT_REMINDER = 'edit-reminder';

    // MASTER DATA - TEMPLATE NOTIFIKASI
    const DAFTAR_TEMPLATE_NOTIFIKASI = 'daftar-template-notifikasi';
    const TAMBAH_TEMPLATE_NOTIFIKASI = 'tambah-template-notifikasi';
    const DETAIL_TEMPLATE_NOTIFIKASI = 'detail-template-notifikasi';
    const EDIT_TEMPLATE_NOTIFIKASI = 'edit-template-notifikasi';

    // MASTER DATA - WILAYAH
    const DAFTAR_WILAYAH = 'daftar-wilayah';
    const TAMBAH_WILAYAH = 'tambah-wilayah';
    const DETAIL_WILAYAH = 'detail-wilayah';
    const EDIT_WILAYAH = 'edit-wilayah';
    const HAPUS_WILAYAH = 'hapus-wilayah';

    // MASTER DATA - STAKEHOLDER
    const DAFTAR_STAKEHOLDER = 'daftar-stakeholder';
    const TAMBAH_STAKEHOLDER = 'tambah-stakeholder';
    const DETAIL_STAKEHOLDER = 'detail-stakeholder';
    const EDIT_STAKEHOLDER = 'edit-stakeholder';
    const HAPUS_STAKEHOLDER = 'hapus-stakeholder';

    // MASTER DATA - HEADCOUNT
    const DAFTAR_HEADCOUNT  = 'daftar-headcount';
    const TAMBAH_HEADCOUNT = 'tambah-headcount';
    const DETAIL_HEADCOUNT = 'detail-headcount';
    const EDIT_HEADCOUNT = 'edit-headcount';
    const HAPUS_HEADCOUNT = 'hapus-headcount';

    // MASTER DATA - WHATSAPP TEMPLATE
    const DAFTAR_WHATSAPP_TEMPLATE  = 'daftar-whatsapp-template';
    const TAMBAH_WHATSAPP_TEMPLATE = 'tambah-whatsapp-template';
    const DETAIL_WHATSAPP_TEMPLATE = 'detail-whatsapp-template';
    const EDIT_WHATSAPP_TEMPLATE = 'edit-whatsapp-template';

    // USER MANAGEMENT - USER
    const DAFTAR_USER = 'daftar-user';
    const TAMBAH_USER = 'tambah-user';
    const EDIT_USER = 'edit-user';
    const DETAIL_USER = 'detail-user';
    const HAPUS_USER = 'hapus-user';

    // USER MANAGEMENT - ROLE
    const DAFTAR_ROLE = 'daftar-role';
    const TAMBAH_ROLE = 'tambah-role';
    const DETAIL_ROLE = 'detail-role';
    const EDIT_ROLE = 'edit-role';
    const HAPUS_ROLE = 'hapus-role';

    // USER MANAGEMENT - PENERIMA BANTUAN
    const DAFTAR_PENERIMA_BANTUAN = 'daftar-penerima-bantuan';
    const TAMBAH_PENERIMA_BANTUAN = 'tambah-penerima-bantuan';
    const AKSI_TAMBAH_DOKUMEN_PENDUKUNG = 'aksi-tambah-dokumen-pendukung';
    const AKSI_UPDATE_DOKUMEN_PENDUKUNG = 'aksi-update-dokumen-pendukung';
    const DETAIL_PENERIMA_BANTUAN = 'detail-penerima-bantuan';
    const EDIT_PENERIMA_BANTUAN = 'edit-penerima-bantuan';
    const HAPUS_PENERIMA_BANTUAN = 'hapus-penerima-bantuan';

    // TRANSAKSI - PROPOSAL
    const DAFTAR_PROPOSAL = 'daftar-proposal';
    const TAMBAH_PROPOSAL = 'tambah-proposal';
    const DETAIL_PROPOSAL = 'detail-proposal';
    const EDIT_PROPOSAL = 'edit-proposal';
    const HAPUS_PROPOSAL = 'hapus-proposal';
    const PROSES_FSA = 'proses-fsa';
    const EDIT_FSA = 'edit-fsa';
    const DOWNLOAD_FSA_FINAL = 'download-fsa-final';
    const PROSES_SURVEY_LAPANGAN = 'proses-survey-lapangan';
    const EDIT_SURVEY_LAPANGAN = 'edit-survey-lapangan';
    const DOWNLOAD_SURVEY_FINAL = 'download-survey-final';
    const PROSES_ASSESSMENT = 'proses-assessment';
    const EDIT_ASSESSMENT = 'edit-assessment';
    const DOWNLOAD_ASSESSMENT_FINAL = 'download-assessment-final';
    const EDIT_PROPOSAL_SETELAH_PROPOSAL_SELESAI = 'edit-proposal-setelah-proposal-selesai';

    // TRANSAKSI - MEMO PENYALURAN
    const DAFTAR_MEMO_PENYALURAN = 'daftar-memo-penyaluran';
    const TAMBAH_MEMO_PENYALURAN = 'tambah-memo-penyaluran';
    const DETAIL_MEMO_PENYALURAN = 'detail-memo-penyaluran';
    const EDIT_MEMO_PENYALURAN = 'edit-memo-penyaluran';
    const HAPUS_MEMO_PENYALURAN = 'hapus-memo-penyaluran';
    const EDIT_MEMO_PENYALURAN_SETELAH_MEMO_PENYALURAN_SELESAI = 'edit-memo-penyaluran-setelah-memo-penyaluran-selesai';

    // TRANSAKSI - FPKK
    const DAFTAR_FPKK = 'daftar-fpkk';
    const TAMBAH_FPKK = 'tambah-fpkk';
    const DETAIL_FPKK = 'detail-fpkk';
    const EDIT_FPKK = 'edit-fpkk';
    const HAPUS_FPKK = 'hapus-fpkk';
    const MENAMBAH_BEBAN_HEADCOUNT = 'menambah-beban-headcount';
    const KEPUTUSAN_FPKK = 'keputusan-fpkk';
    const UPLOAD_FPKK_FINAL = 'upload-fpkk-final';
    const EDIT_FPKK_SETELAH_FPKK_SELESAI = 'edit-fpkk-setelah-fpkk-selesai';

    // TRANSAKSI - DRAFT PKS
    const DAFTAR_DRAFT_PKS = 'daftar-draft-pks';
    const TAMBAH_DRAFT_PKS = 'tambah-draft-pks';
    const EDIT_DRAFT_PKS = 'edit-draft-pks';
    const DETAIL_DRAFT_PKS = 'detail-draft-pks';
    const HAPUS_DRAFT_PKS = 'hapus-draft-pks';

    // TRANSAKSI - PKS
    const DAFTAR_PKS = 'daftar-pks';
    const DETAIL_PKS = 'detail-pks';
    const EDIT_PKS = 'edit-pks';
    const KEPUTUSAN_PKS = 'keputusan-pks';
    const UPLOAD_PKS_FINAL = 'upload-pks-final';
    const UPLOAD_PKS_VERBAL = 'upload-pks-verbal';
    const EDIT_PKS_SETELAH_PKS_SELESAI = 'edit-pks-setelah-pks-selesai';

    // TRANSAKSI - PENGAJUAN LEGAL REVIEW
    const DAFTAR_PENGAJUAN_LEGAL_REVIEW = 'daftar-pengajuan-legal-review';
    const TAMBAH_PENGAJUAN_LEGAL_REVIEW = 'tambah-pengajuan-legal-review';
    const DETAIL_PENGAJUAN_LEGAL_REVIEW = 'detail-pengajuan-legal-review';
    const EDIT_PENGAJUAN_LEGAL_REVIEW = 'edit-pengajuan-legal-review';
    const HAPUS_PENGAJUAN_LEGAL_REVIEW = 'hapus-pengajuan-legal-review';
    const KEPUTUSAN_PENGAJUAN_LEGAL_REVIEW = 'keputusan-pengajuan-legal-review';
    const PENUNJUKKAN_PIC_LEGAL_REVIEW = 'penunjukkan-pic-legal-review';
    const UPLOAD_PENGAJUAN_LEGAL_REVIEW_FINAL = 'upload-pengajuan-legal-review-final';
    const EDIT_PENGAJUAN_LEGAL_REVIEW_SETELAH_PENGAJUAN_LEGAL_REVIEW_SELESAI = 'edit-pengajuan-legal-review-setelah-pengajuan-legal-review-selesai';

    // TRANSAKSI - LEGAL REVIEW
    const DAFTAR_LEGAL_REVIEW = 'daftar-legal-review';
    const TAMBAH_LEGAL_REVIEW = 'tambah-legal-review';
    const DETAIL_LEGAL_REVIEW = 'detail-legal-review';
    const EDIT_LEGAL_REVIEW = 'edit-legal-review';
    const HAPUS_LEGAL_REVIEW = 'hapus-legal-review';
    const KEPUTUSAN_LEGAL_REVIEW = 'keputusan-legal-review';
    const UPLOAD_LEGAL_REVIEW_FINAL = 'upload-legal-review-final';
    const EDIT_LEGAL_REVIEW_SETELAH_LEGAL_REVIEW_SELESAI = 'edit-legal-review-setelah-legal-review-selesai';

    // TRANSAKSI - BAST
    const DAFTAR_BAST = 'daftar-bast';
    const TAMBAH_BAST = 'tambah-bast';
    const DETAIL_BAST = 'detail-bast';
    const EDIT_BAST = 'edit-bast';
    const HAPUS_BAST = 'hapus-bast';
    const KEPUTUSAN_BAST = 'keputusan-bast';
    const UPLOAD_BAST_FINAL = 'upload-bast-final';
    const EDIT_BAST_SETELAH_BAST_SELESAI = 'edit-bast-setelah-bast-selesai';

    // TRASAKSI - SPM/PUM
    const DAFTAR_SPMPUM = 'daftar-spmpum';
    const TAMBAH_SPMPUM = 'tambah-spmpum';
    const DETAIL_SPMPUM = 'detail-spmpum';
    const EDIT_SPMPUM = 'edit-spmpum';
    const HAPUS_SPMPUM = 'hapus-spmpum';
    const KEPUTUSAN_SPMPUM = 'keputusan-spmpum';
    const UPLOAD_SPMPUM_FINAL = 'upload-spmpum-final';
    const EDIT_SPMPUM_SETELAH_SPMPUM_SELESAI = 'edit-spmpum-setelah-spmpum-selesai';

    // TRANSAKSI - PEMANTAUAN PROGRAM
    const DAFTAR_PEMANTAUAN_PROGRAM = 'daftar-pemantauan-program';
    const TAMBAH_PEMANTAUAN_PROGRAM = 'tambah-pemantauan-program';
    const DETAIL_PEMANTAUAN_PROGRAM = 'detail-pemantauan-program';
    const EDIT_PEMANTAUAN_PROGRAM = 'edit-pemantauan-program';
    const HAPUS_PEMANTAUAN_PROGRAM = 'hapus-pemantauan-program';

    // LAPORAN - BERDASARKAN SEKTOR
    const DAFTAR_LAPORAN_ANGGARAN_BERDASARKAN_SEKTOR = 'daftar-laporan-anggaran-berdasarkan-sektor';
    const DAFTAR_LAPORAN_TAHAPAN_BERDASARKAN_SEKTOR = 'daftar-laporan-tahapan-berdasarkan-sektor';
    const DAFTAR_LAPORAN_ALOKASI_KOMITMEN_REALISASI_BERDASARKAN_SEKTOR = 'daftar-laporan-alokasi-komitmen-realisasi-berdasarkan-sektor';

    // LAPORAN -BERDASARKAN STAKEHOLDER
    const DAFTAR_LAPORAN_ANGGARAN_BERDASARKAN_STAKEHOLDER = 'daftar-laporan-anggaran-berdasarkan-stakeholder';

    // ===== PUMK MODULES =====
    const PUMK_LEMBAGA_PENYALURAN_VIEW_ONLY = 'pumk-lembaga-penyaluran-view-only';
    const PUMK_LEMBAGA_PENYALURAN_VIEW = 'pumk-lembaga-penyaluran-view';
    const PUMK_LEMBAGA_PENYALURAN_CREATE = 'pumk-lembaga-penyaluran-create';
    const PUMK_LEMBAGA_PENYALURAN_EDIT = 'pumk-lembaga-penyaluran-edit';
    const PUMK_LEMBAGA_PENYALURAN_DELETE = 'pumk-lembaga-penyaluran-delete';

    const PUMK_SEKTOR_PENYALURAN_VIEW_ONLY = "pumk-sektor-penyaluran-view-only";

    const PUMK_KALKULATOR_EKONOMI_VIEW_ONLY = "pumk-kalkulator-ekonomi-view-only";
    const PUMK_KALKULATOR_EKONOMI_VIEW = "pumk-kalkulator-ekonomi-view";
    const PUMK_KALKULATOR_EKONOMI_CREATE = "pumk-kalkulator-ekonomi-create";
    const PUMK_KALKULATOR_EKONOMI_EDIT = "pumk-kalkulator-ekonomi-edit";
    const PUMK_KALKULATOR_EKONOMI_DELETE = "pumk-kalkulator-ekonomi-delete";

    const PUMK_ASSESSMENT_VIEW = "pumk-assessment-view";
    const PUMK_ASSESSMENT_CREATE = "pumk-assessment-create";
    const PUMK_ASSESSMENT_EDIT = "pumk-assessment-edit";
    const PUMK_ASSESSMENT_DELETE = "pumk-assessment-delete";

    const PUMK_MEMO_PENYALUR_VIEW = "pumk-memo-penyalur-view";
    const PUMK_MEMO_PENYALUR_CREATE = "pumk-memo-penyalur-create";
    const PUMK_MEMO_PENYALUR_EDIT = "pumk-memo-penyalur-edit";
    const PUMK_MEMO_PENYALUR_DELETE = "pumk-memo-penyalur-delete";

    const PUMK_PERJANJIAN_KERJASAMA_VIEW = "pumk-perjanjian-kerjasama-view";
    const PUMK_PERJANJIAN_KERJASAMA_CREATE = "pumk-perjanjian-kerjasama-create";
    const PUMK_PERJANJIAN_KERJASAMA_EDIT = "pumk-perjanjian-kerjasama-edit";
    const PUMK_PERJANJIAN_KERJASAMA_DELETE = "pumk-perjanjian-kerjasama-delete";

    const PUMK_VERIFIKASI_VIEW = "pumk-verifikasi-view";
    const PUMK_VERIFIKASI_CREATE = "pumk-verifikasi-create";
    const PUMK_VERIFIKASI_EDIT = "pumk-verifikasi-edit";
    const PUMK_VERIFIKASI_DELETE = "pumk-verifikasi-delete";

    const PUMK_FPKK_VIEW = "pumk-fpkk-view";
    const PUMK_FPKK_CREATE = "pumk-fpkk-create";
    const PUMK_FPKK_EDIT = "pumk-fpkk-edit";
    const PUMK_FPKK_DELETE = "pumk-fpkk-delete";

    const PUMK_SPM_PUM_VIEW = "pumk-spmpum-view";
    const PUMK_SPM_PUM_CREATE = "pumk-spmpum-create";
    const PUMK_SPM_PUM_EDIT = "pumk-spmpum-edit";
    const PUMK_SPM_PUM_DELETE = "pumk-spmpum-delete";

    const PUMK_MITRA_BINAAN_VIEW = "pumk-mitra-binaan-view";
    const PUMK_MITRA_BINAAN_CREATE = "pumk-mitra-binaan-create";
    const PUMK_MITRA_BINAAN_EDIT = "pumk-mitra-binaan-edit";
    const PUMK_MITRA_BINAAN_DELETE = "pumk-mitra-binaan-delete";

    const PUMK_KARTU_ANGSURAN_VIEW_ONLY = "pumk-kartu-angsuran-view-only";
    const PUMK_KARTU_ANGSURAN_VIEW = "pumk-kartu-angsuran-view";
    const PUMK_KARTU_ANGSURAN_CREATE = "pumk-kartu-angsuran-create";
    const PUMK_KARTU_ANGSURAN_EDIT = "pumk-kartu-angsuran-edit";
    const PUMK_KARTU_ANGSURAN_DELETE = "pumk-kartu-angsuran-delete";

    const PUMK_AUDIT_TRAIL_VIEW = "pumk-audit-trail-view";
    const PUMK_AUDIT_TRAIL_EXPORT = "pumk-audit-trail-export";

    const PUMK_REKAP_PENYALURAN_VIEW_ONLY = "pumk-rekap-penyaluran-view-only";

    const PUMK_COVENANT_APPROVE = "pumk-covenant-approve";
    const PUMK_COVENANT_VIEW = "pumk-covenant-view";
    const PUMK_COVENANT_CREATE = "pumk-covenant-create";
    const PUMK_COVENANT_EDIT = "pumk-covenant-edit";
    const PUMK_COVENANT_DELETE = "pumk-covenant-delete";
    const PUMK_COVENANT_VIEW_ONLY = "pumk-covenant-view-only";

    const  PUMK_NOTIFIKASI_VIEW = "pumk-notifikasi-view";
    const  PUMK_NOTIFIKASI_CREATE = "pumk-notifikasi-create";
    const  PUMK_NOTIFIKASI_EDIT = "pumk-notifikasi-edit";
    const  PUMK_NOTIFIKASI_DELETE = "pumk-notifikasi-delete";

    // ===== TJSL MODULES =====
    const TJSL_PROPOSAL_VIEW_ONLY = 'tjsl-proposal-view-only';
    const TJSL_PROPOSAL_VIEW = 'tjsl-proposal-view';
    const TJSL_PROPOSAL_CREATE = 'tjsl-proposal-create';
    const TJSL_PROPOSAL_EDIT = 'tjsl-proposal-edit';
    const TJSL_PROPOSAL_DELETE = 'tjsl-proposal-delete';
    const TJSL_PROPOSAL_APPROVE = 'tjsl-proposal-approve';
    const TJSL_PROPOSAL_SIGNATURE = 'tjsl-proposal-signature';
    const TJSL_PROPOSAL_CHANGE_PIC = 'tjsl-proposal-change-pic';

    const TJSL_LEMBAGA_PENERIMA_BANTUAN_VIEW_ONLY = 'tjsl-lembaga-penerima-bantuan-view-only';
    const TJSL_LEMBAGA_PENERIMA_BANTUAN_VIEW = 'tjsl-lembaga-penerima-bantuan-view';
    const TJSL_LEMBAGA_PENERIMA_BANTUAN_CREATE = 'tjsl-lembaga-penerima-bantuan-create';
    const TJSL_LEMBAGA_PENERIMA_BANTUAN_EDIT = 'tjsl-lembaga-penerima-bantuan-edit';
    const TJSL_LEMBAGA_PENERIMA_BANTUAN_DELETE = 'tjsl-lembaga-penerima-bantuan-delete';
    const TJSL_LEMBAGA_PENERIMA_BANTUAN_APPROVE = 'tjsl-lembaga-penerima-bantuan-approve';

    const TJSL_STAKEHOLDER_VIEW = 'tjsl-stakeholder-view';
    const TJSL_STAKEHOLDER_CREATE = 'tjsl-stakeholder-create';
    const TJSL_STAKEHOLDER_EDIT = 'tjsl-stakeholder-edit';
    const TJSL_STAKEHOLDER_DELETE = 'tjsl-stakeholder-delete';

    const TJSL_ASSESSMENT_VIEW = 'tjsl-assessment-view';
    const TJSL_ASSESSMENT_CREATE = 'tjsl-assessment-create';
    const TJSL_ASSESSMENT_EDIT = 'tjsl-assessment-edit';
    const TJSL_ASSESSMENT_DELETE = 'tjsl-assessment-delete';
    const TJSL_ASSESSMENT_CHANGE_PIC = 'tjsl-assessment-change-pic';

    const TJSL_SURAT_PERNYATAAN_VIEW = 'tjsl-surat-pernyataan-view';
    const TJSL_SURAT_PERNYATAAN_CREATE = 'tjsl-surat-pernyataan-create';
    const TJSL_SURAT_PERNYATAAN_EDIT = 'tjsl-surat-pernyataan-edit';
    const TJSL_SURAT_PERNYATAAN_DELETE = 'tjsl-surat-pernyataan-delete';
    const TJSL_SURAT_PERNYATAAN_CHANGE_PIC = 'tjsl-surat-pernyataan-change-pic';

    const TJSL_SURVEY_VIEW = 'tjsl-survey-view';
    const TJSL_SURVEY_CREATE = 'tjsl-survey-create';
    const TJSL_SURVEY_EDIT = 'tjsl-survey-edit';
    const TJSL_SURVEY_DELETE = 'tjsl-survey-delete';
    const TJSL_SURVEY_CHANGE_PIC = 'tjsl-survey-change-pic';

    const TJSL_MEMO_PAYUNG_VIEW_ONLY = 'tjsl-memo-payung-view-only';
    const TJSL_MEMO_PAYUNG_VIEW = 'tjsl-memo-payung-view';
    const TJSL_MEMO_PAYUNG_CREATE = 'tjsl-memo-payung-create';
    const TJSL_MEMO_PAYUNG_EDIT = 'tjsl-memo-payung-edit';
    const TJSL_MEMO_PAYUNG_DELETE = 'tjsl-memo-payung-delete';

    const TJSL_MEMO_PENYALURAN_VIEW_ONLY = 'tjsl-memo-penyaluran-view-only';
    const TJSL_MEMO_PENYALURAN_VIEW = 'tjsl-memo-penyaluran-view';
    const TJSL_MEMO_PENYALURAN_CREATE = 'tjsl-memo-penyaluran-create';
    const TJSL_MEMO_PENYALURAN_EDIT = 'tjsl-memo-penyaluran-edit';
    const TJSL_MEMO_PENYALURAN_DELETE = 'tjsl-memo-penyaluran-delete';

    const TJSL_FSA_VIEW = 'tjsl-fsa-view';
    const TJSL_FSA_CREATE = 'tjsl-fsa-create';
    const TJSL_FSA_EDIT = 'tjsl-fsa-edit';
    const TJSL_FSA_DELETE = 'tjsl-fsa-delete';
    const TJSL_FSA_CHANGE_PIC = 'tjsl-fsa-change-pic';

    const TJSL_MASTER_JENIS_STAKEHOLDER_VIEW = 'tjsl-master-jenis-stakeholder-view';
    const TJSL_MASTER_JENIS_STAKEHOLDER_CREATE = 'tjsl-master-jenis-stakeholder-create';
    const TJSL_MASTER_JENIS_STAKEHOLDER_EDIT = 'tjsl-master-jenis-stakeholder-edit';
    const TJSL_MASTER_JENIS_STAKEHOLDER_DELETE = 'tjsl-master-jenis-stakeholder-delete';

    const TJSL_MASTER_PARTAI_VIEW = 'tjsl-master-partai-view';
    const TJSL_MASTER_PARTAI_CREATE = 'tjsl-master-partai-create';
    const TJSL_MASTER_PARTAI_EDIT = 'tjsl-master-partai-edit';
    const TJSL_MASTER_PARTAI_DELETE = 'tjsl-master-partai-delete';

    const TJSL_MASTER_TEMA_VIEW = 'tjsl-master-tema-view';
    const TJSL_MASTER_TEMA_CREATE = 'tjsl-master-tema-create';
    const TJSL_MASTER_TEMA_EDIT = 'tjsl-master-tema-edit';
    const TJSL_MASTER_TEMA_DELETE = 'tjsl-master-tema-delete';

    const TJSL_GENERAL_SETTING_VIEW = 'tjsl-general-setting-view';
    const TJSL_GENERAL_SETTING_CREATE = 'tjsl-general-setting-create';
    const TJSL_GENERAL_SETTING_EDIT = 'tjsl-general-setting-edit';
    const TJSL_GENERAL_SETTING_DELETE = 'tjsl-general-setting-delete';

    const TJSL_MASTER_SDG_VIEW = 'tjsl-master-sdg-view';
    const TJSL_MASTER_SDG_CREATE = 'tjsl-master-sdg-create';
    const TJSL_MASTER_SDG_EDIT = 'tjsl-master-sdg-edit';
    const TJSL_MASTER_SDG_DELETE = 'tjsl-master-sdg-delete';

    const TJSL_FPKK_VIEW = 'tjsl-fpkk-view';
    const TJSL_FPKK_CREATE = 'tjsl-fpkk-create';
    const TJSL_FPKK_EDIT = 'tjsl-fpkk-edit';
    const TJSL_FPKK_DELETE = 'tjsl-fpkk-delete';
    const TJSL_FPKK_CHANGE_PIC = 'tjsl-fpkk-change-pic';
    const TJSL_FPKK_APPROVE = 'tjsl-fpkk-approve';

    const TJSL_PKS_VIEW = 'tjsl-pks-view';
    const TJSL_PKS_EDIT = 'tjsl-pks-edit';
    const TJSL_PKS_CHANGE_PIC = 'tjsl-pks-change-pic';

    const TJSL_SPM_PUM_VIEW = 'tjsl-spmpum-view';
    const TJSL_SPM_PUM_CREATE = 'tjsl-spmpum-create';
    const TJSL_SPM_PUM_EDIT = 'tjsl-spmpum-edit';
    const TJSL_SPM_PUM_DELETE = 'tjsl-spmpum-delete';
    const TJSL_SPM_PUM_CHANGE_PIC = 'tjsl-spmpum-change-pic';
    const TJSL_SPM_PUM_APPROVE = 'tjsl-spmpum-approve';

    const TJSL_BAST_VIEW = 'tjsl-bast-view';
    const TJSL_BAST_CREATE = 'tjsl-bast-create';
    const TJSL_BAST_EDIT = 'tjsl-bast-edit';
    const TJSL_BAST_DELETE = 'tjsl-bast-delete';
    const TJSL_BAST_CHANGE_PIC = 'tjsl-bast-change-pic';
    const TJSL_BAST_APPROVE = 'tjsl-bast-approve';

    // ANGGARAN
    const TJSL_ANGGARAN_VIEW_ONLY = 'tjsl-anggaran-view-only';
    const TJSL_ANGGARAN_VIEW = 'tjsl-anggaran-view';
    const TJSL_ANGGARAN_CREATE = 'tjsl-anggaran-create';
    const TJSL_ANGGARAN_EDIT = 'tjsl-anggaran-edit';
    const TJSL_ANGGARAN_DELETE = 'tjsl-anggaran-delete';

    // REKAP PENYALURAN
    const TJSL_REKAP_PENYALURAN_LEMBAGA_PENERIMA_BANTUAN_VIEW = 'tjsl-rekap-penyaluran-lembaga-penerima-bantuan-view';
    const TJSL_REKAP_PENYALURAN_STAKEHOLDER_VIEW = 'tjsl-rekap-penyaluran-stakeholder-view';

    // SEKTOR PENYALURAN
    const TJSL_SEKTOR_PENYALURAN_REGULATOR_VIEW = 'tjsl-sektor-penyaluran-regulator-view';
    const TJSL_SEKTOR_PENYALURAN_UMUM_VIEW = 'tjsl-sektor-penyaluran-umum-view';

    // COVENANT
    const TJSL_COVENANT_VIEW_ONLY = 'tjsl-covenant-view-only';
    const TJSL_COVENANT_VIEW = 'tjsl-covenant-view';
    const TJSL_COVENANT_CREATE = 'tjsl-covenant-create';
    const TJSL_COVENANT_EDIT = 'tjsl-covenant-edit';
    const TJSL_COVENANT_DELETE = 'tjsl-covenant-delete';
    const TJSL_COVENANT_APPROVE = 'tjsl-covenant-approve';

    // LPB PORTAL
    const LPB_PORTAL_VIEW = 'lpb-portal-view';
}
