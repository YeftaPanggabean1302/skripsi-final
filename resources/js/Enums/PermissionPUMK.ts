/* eslint-disable @typescript-eslint/naming-convention */
// This file should always be the same with app/Domain/IAM/Constants/PermissionConstant.php
export enum PermissionPUMK {

    // Lembaga Penyaluran
    pumkLembagaPenyaluranViewOnly = 'pumk-lembaga-penyaluran-view-only',
    pumkLembagaPenyaluranView = 'pumk-lembaga-penyaluran-view',
    pumkLembagaPenyaluranCreate = 'pumk-lembaga-penyaluran-create',
    pumkLembagaPenyaluranEdit = 'pumk-lembaga-penyaluran-edit',
    pumkLembagaPenyaluranDelete = 'pumk-lembaga-penyaluran-delete',

    // Sektor Penyalyuran
    pumkSektorPenyaluranViewOnly = "pumk-sektor-penyaluran-view-only",

    // Kalkulator Ekonomi
    pumkKalkulatorEkonomiViewOnly = "pumk-kalkulator-ekonomi-view-only",
    pumkKalkulatorEkonomiView = "pumk-kalkulator-ekonomi-view",
    pumkKalkulatorEkonomiCreate = "pumk-kalkulator-ekonomi-create",
    pumkKalkulatorEkonomiEdit = "pumk-kalkulator-ekonomi-edit",
    pumkKalkulatorEkonomiDelete = "pumk-kalkulator-ekonomi-delete",

    // Assessment
    pumkAssessmentView = "pumk-assessment-view",
    pumkAssessmentCreate = "pumk-assessment-create",
    pumkAssessmentEdit = "pumk-assessment-edit",
    pumkAssessmentDelete = "pumk-assessment-delete",

    // Memo Penyaluran
    pumkMemoPenyalurView = "pumk-memo-penyalur-view",
    pumkMemoPenyalurCreate = "pumk-memo-penyalur-create",
    pumkMemoPenyalurEdit = "pumk-memo-penyalur-edit",
    pumkMemoPenyalurDelete = "pumk-memo-penyalur-delete",

    // PKS
    pumkPerjanjianKerjasamaView = "pumk-perjanjian-kerjasama-view",
    pumkPerjanjianKerjasamaCreate = "pumk-perjanjian-kerjasama-create",
    pumkPerjanjianKerjasamaEdit = "pumk-perjanjian-kerjasama-edit",
    pumkPerjanjianKerjasamaDelete = "pumk-perjanjian-kerjasama-delete",

    // Verifikasi
    pumkVerifikasiView = "pumk-verifikasi-view",
    pumkVerifikasiCreate = "pumk-verifikasi-create",
    pumkVerifikasiEdit = "pumk-verifikasi-edit",
    pumkVerifikasiDelete = "pumk-verifikasi-delete",

    // FPKK
    pumkFpkkView = "pumk-fpkk-view",
    pumkFpkkCreate = "pumk-fpkk-create",
    pumkFpkkEdit = "pumk-fpkk-edit",
    pumkFpkkDelete = "pumk-fpkk-delete",

    // SPM/PUM
    pumkSpmPumView = "pumk-spmpum-view",
    pumkSpmPumCreate = "pumk-spmpum-create",
    pumkSpmPumEdit = "pumk-spmpum-edit",
    pumkSpmPumDelete = "pumk-spmpum-delete",

    // Mitra Binaan
    pumkMitraBinaanView = "pumk-mitra-binaan-view",
    pumkMitraBinaanCreate = "pumk-mitra-binaan-create",
    pumkMitraBinaanEdit = "pumk-mitra-binaan-edit",
    pumkMitraBinaanDelete = "pumk-mitra-binaan-delete",

    // Kartu Angsuran
    pumkKartuAngsuranViewOnly = "pumk-kartu-angsuran-view-only",
    pumkKartuAngsuranView = "pumk-kartu-angsuran-view",
    pumkKartuAngsuranCreate = "pumk-kartu-angsuran-create",
    pumkKartuAngsuranEdit = "pumk-kartu-angsuran-edit",
    pumkKartuAngsuranDelete = "pumk-kartu-angsuran-delete",

    // Covenant
    pumkCovenantApprove = "pumk-covenant-approve",
    pumkCovenantView = "pumk-covenant-view",
    pumkCovenantCreate = "pumk-covenant-create",
    pumkCovenantEdit = "pumk-covenant-edit",
    pumkCovenantDelete = "pumk-covenant-delete",
    pumkCovenantViewOnly = "pumk-covenant-view-only",

    // Audit Trail
    pumkAuditTrailView = "pumk-audit-trail-view",
    pumkAuditTrailExport = "pumk-audit-trail-export",

    // Rekap Penyaluran
    pumkRekapPenyaluranViewOnly = "pumk-rekap-penyaluran-view-only",

    // Notifikasi
    pumkNotifikasiView = "pumk-notifikasi-view",
    pumkNotifikasiCreate = "pumk-notifikasi-create",
    pumkNotifikasiEdit = "pumk-notifikasi-edit",
    pumkNotifikasiDelete = "pumk-notifikasi-delete",
}
