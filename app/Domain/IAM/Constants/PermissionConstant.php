<?php

namespace App\Domain\IAM\Constants;

class PermissionConstant
{
    // DASHBOARD
    const DASHBOARD = 'dashboard';
    const DOWNLOAD_CHART_GRAPHIC = 'download-chart-graphic';
    const PENGATURAN_TAMPILAN_DASHBOARD = 'pengaturan-tampilan-dashboard';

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
    const DETAIL_FSA = 'detail-fsa';
    const EDIT_FSA = 'edit-fsa';
    const KEPUTUSAN_FSA = 'keputusan-fsa';
    const DOWNLOAD_FSA_FINAL = 'download-fsa-final';
    const UPLOAD_FSA_FINAL = 'upload-fsa-final';
    const PROSES_SURVEY_LAPANGAN = 'proses-survey-lapangan';
    const DETAIL_SURVEY_LAPANGAN = 'detail-survey-lapangan';
    const EDIT_SURVEY_LAPANGAN = 'edit-survey-lapangan';
    const KEPUTUSAN_SURVEY_LAPANGAN = 'keputusan-survey-lapangan';
    const DOWNLOAD_SURVEY_FINAL = 'download-survey-final';
    const UPLOAD_SURVEY_LAPANGAN_FINAL = 'upload-survey-lapangan-final';
    const PROSES_ASSESSMENT = 'proses-assessment';
    const DETAIL_ASSESSMENT = 'detail-assessment';
    const EDIT_ASSESSMENT = 'edit-assessment';
    const KEPUTUSAN_ASSESSMENT = 'keputusan-assessment';
    const DOWNLOAD_ASSESSMENT_FINAL = 'download-assessment-final';
    const UPLOAD_ASSESSMENT_FINAL = 'upload-assessment-final';

    // TRANSAKSI - MEMO PENYALURAN
    const DAFTAR_MEMO_PENYALURAN = 'daftar-memo-penyaluran';
    const TAMBAH_MEMO_PENYALURAN = 'tambah-memo-penyaluran';
    const DETAIL_MEMO_PENYALURAN = 'detail-memo-penyaluran';
    const EDIT_MEMO_PENYALURAN = 'edit-memo-penyaluran';
    const HAPUS_MEMO_PENYALURAN = 'hapus-memo-penyaluran';
    const KEPUTUSAN_MEMO_PENYALURAN = 'keputusan-memo-penyaluran';
    const DOWNLOAD_MEMO_PENYALURAN_FINAL = 'download-memo-penyaluran-final';
    const UPLOAD_MEMO_PENYALURAN_FINAL = 'upload-memo-penyaluran-final';

    // TRANSAKSI - FPKK
    const DAFTAR_FPKK = 'daftar-fpkk';
    const TAMBAH_FPKK = 'tambah-fpkk';
    const DETAIL_FPKK = 'detail-fpkk';
    const EDIT_FPKK = 'edit-fpkk';
    const HAPUS_FPKK = 'hapus-fpkk';
    const MENAMBAH_BEBAN_HEADCOUNT = 'menambah-beban-headcount';
    const EDIT_BEBAN_HEADCOUNT = 'edit-beban-headcount';
    const MENYETUJUI_BEBAN_HEADCOUNT = 'menyetujui-beban-headcount';
    const KEPUTUSAN_FPKK = 'keputusan-fpkk';
    const DOWNLOAD_FPKK_FINAL = 'download-fpkk-final';
    const UPLOAD_FPKK_FINAL = 'upload-fpkk-final';

    // TRANSAKSI - PKS
    const DAFTAR_PKS = 'daftar-pks';
    const TAMBAH_PKS = 'tambah-pks';
    const TAMBAH_LINK_DOKUMEN_PENDUKUNG = 'tambah-link-dokumen-pendukung';
    const EDIT_LINK_DOKUMEN_PENDUKUNG = 'edit-link-dokumen-pendukung';
    const DETAIL_PKS = 'detail-pks';
    const EDIT_PKS = 'edit-pks';
    const HAPUS_PKS = 'hapus-pks';
    const KEPUTUSAN_PKS = 'keputusan-pks';
    const DOWNLOAD_PKS_FINAL = 'download-pks-final';
    const UPLOAD_PKS_FINAL = 'upload-pks-final';
    const UPLOAD_PKS_VERBAL = 'upload-pks-verbal';

    // TRANSAKSI - PENGAJUAN LEGAL REVIEW
    const DAFTAR_PENGAJUAN_LEGAL_REVIEW = 'daftar-pengajuan-legal-review';
    const TAMBAH_PENGAJUAN_LEGAL_REVIEW = 'tambah-pengajuan-legal-review';
    const DETAIL_PENGAJUAN_LEGAL_REVIEW = 'detail-pengajuan-legal-review';
    const EDIT_PENGAJUAN_LEGAL_REVIEW = 'edit-pengajuan-legal-review';
    const HAPUS_PENGAJUAN_LEGAL_REVIEW = 'hapus-pengajuan-legal-review';
    const KEPUTUSAN_PENGAJUAN_LEGAL_REVIEW = 'keputusan-pengajuan-legal-review';
    const PENUNJUKKAN_PIC_LEGAL_REVIEW = 'penunjukkan-pic-legal-review';
    const DOWNLOAD_PENGAJUAN_LEGAL_REVIEW_FINAL = 'download-pengajuan-legal-review-final';
    const UPLOAD_PENGAJUAN_LEGAL_REVIEW_FINAL = 'upload-pengajuan-legal-review-final';

    // TRANSAKSI - LEGAL REVIEW
    const DAFTAR_LEGAL_REVIEW = 'daftar-legal-review';
    const TAMBAH_LEGAL_REVIEW = 'tambah-legal-review';
    const DETAIL_LEGAL_REVIEW = 'detail-legal-review';
    const EDIT_LEGAL_REVIEW = 'edit-legal-review';
    const HAPUS_LEGAL_REVIEW = 'hapus-legal-review';
    const KEPUTUSAN_LEGAL_REVIEW = 'keputusan-legal-review';
    const DOWNLOAD_LEGAL_REVIEW_FINAL = 'download-legal-review-final';
    const UPLOAD_LEGAL_REVIEW_FINAL = 'upload-legal-review-final';

    // TRANSAKSI - BAST
    const DAFTAR_BAST = 'daftar-bast';
    const TAMBAH_BAST = 'tambah-bast';
    const DETAIL_BAST = 'detail-bast';
    const EDIT_BAST = 'edit-bast';
    const HAPUS_BAST = 'hapus-bast';
    const KEPUTUSAN_BAST = 'keputusan-bast';
    const DOWNLOAD_BAST_FINAL = 'download-bast-final';
    const UPLOAD_BAST_FINAL = 'upload-bast-final';

    // TRASAKSI - SPM/PUM
    const DAFTAR_SPMPUM = 'daftar-spmpum';
    const TAMBAH_SPMPUM = 'tambah-spmpum';
    const DETAIL_SPMPUM = 'detail-spmpum';
    const EDIT_SPMPUM = 'edit-spmpum';
    const HAPUS_SPMPUM = 'hapus-spmpum';
    const KEPUTUSAN_SPMPUM = 'keputusan-spmpum';
    const DOWNLOAD_SPMPUM_FINAL = 'download-spmpum-final';
    const UPLOAD_SPMPUM_FINAL = 'upload-spmpum-final';

    // TRANSAKSI - PEMANTAUAN PROGRAM
    const DAFTAR_PEMANTAUAN_PROGRAM = 'daftar-pemantauan-program';
    const TAMBAH_PEMANTAUAN_PROGRAM = 'tambah-pemantauan-program';
    const DETAIL_PEMANTAUAN_PROGRAM = 'detail-pemantauan-program';
    const EDIT_PEMANTAUAN_PROGRAM = 'edit-pemantauan-program';
    const HAPUS_PEMANTAUAN_PROGRAM = 'hapus-pemantauan-program';
    const TAMBAH_LAPORAN_DOKUMENTASI_KEGIATAN = 'tambah-laporan-dokumentasi-kegiatan';
    const EDIT_LAPORAN_DOKUMENTASI_KEGIATAN = 'edit-laporan-dokumentasi-kegiatan';

    // LOG - AUDIT TRAIL
    const DASHBOARD_AUDIT_TRAIL = 'dashboard-audit-trail';
    const DAFTAR_AUDIT_TRAIL = 'daftar-audit-trail';
    const DETAIL_AUDIT_TRAIL = 'detail-audit-trail';
    const DOWNLOAD_DAFTAR_AUDIT_TRAIL = 'download-daftar-audit-trail';

    // LAPORAN - WORKFLOW PROCESS
    const DAFTAR_WORKFLOW_PROCESS = 'daftar-workflow-process';
    const DETAIL_WORKFLOW_PROCESS = 'detail-workflow-process';

    // LAPORAN - PEMANTAUAN PROGRAM
    const LAPORAN_DAFTAR_PEMANTAUAN_PROGRAM = 'laporan-daftar-pemantauan-program';
    const LAPORAN_DETAIL_PEMANTAUAN_PROGRAM = 'laporan-detail-pemantauan-program';

    // LAPORAN - BERDASARKAN SEKTOR
    const REKAP_PROPOSAL_BERDASAR_SEKTOR = 'rekap-proposal-berdasar-sektor';
    const DAFTAR_PROPOSAL_BERDASARKAN_SEKTOR = 'daftar-proposal-berdasarkan-sektor';
    const REKAP_PANTAUAN_PROGRAM_BERDASAR_SEKTOR = 'rekap-pantauan-program-berdasar-sektor';
    const DAFTAR_PANTAUAN_PROGRAM_BERDASAR_SEKTOR = 'daftar-pantauan-program-berdasar-sektor';

    // LAPORAN - BERDASARKAN STAKEHOLDER
    const REKAP_PROPOSAL_BERDASAR_STAKEHOLDER = 'rekap-proposal-berdasar-stakeholder';
    const DAFTAR_PROPOSAL_BERDASARKAN_STAKEHOLDER = 'daftar-proposal-berdasarkan-stakeholder';
    const REKAP_PANTAUAN_PROGRAM_BERDASAR_STAKEHOLDER = 'rekap-pantauan-program-berdasar-stakeholder';
    const DAFTAR_PANTAUAN_PROGRAM_BERDASAR_STAKEHOLDER = 'daftar-pantauan-program-berdasar-stakeholder';
}
