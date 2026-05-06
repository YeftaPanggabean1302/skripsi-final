/* eslint-disable @typescript-eslint/naming-convention */
// This file should always be the same with app/Domain/IAM/Constants/PermissionConstant.php
export enum PermissionTJSL {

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

    // Proposal
    tjslProposalViewOnly = 'tjsl-proposal-view-only',
    tjslProposalView = 'tjsl-proposal-view',
    tjslProposalCreate = 'tjsl-proposal-create',
    tjslProposalEdit = 'tjsl-proposal-edit',
    tjslProposalDelete = 'tjsl-proposal-delete',
    tjslProposalApprove = 'tjsl-proposal-approve',
    tjslProposalSignature = 'tjsl-proposal-signature',
    tjslProposalChangePic = 'tjsl-proposal-change-pic',

    // LPB Portal
    lpbPortalView = 'lpb-portal-view',

    // Lembaga Penerima Bantuan
    tjslLembagaPenerimaBantuanViewOnly = 'tjsl-lembaga-penerima-bantuan-view-only',
    tjslLembagaPenerimaBantuanView = 'tjsl-lembaga-penerima-bantuan-view',
    tjslLembagaPenerimaBantuanCreate = 'tjsl-lembaga-penerima-bantuan-create',
    tjslLembagaPenerimaBantuanEdit = 'tjsl-lembaga-penerima-bantuan-edit',
    tjslLembagaPenerimaBantuanDelete = 'tjsl-lembaga-penerima-bantuan-delete',
    tjslLembagaPenerimaBantuanApprove = 'tjsl-lembaga-penerima-bantuan-approve',

    // Stakeholder
    tjslStakeholderView = 'tjsl-stakeholder-view',
    tjslStakeholderCreate = 'tjsl-stakeholder-create',
    tjslStakeholderEdit = 'tjsl-stakeholder-edit',
    tjslStakeholderDelete = 'tjsl-stakeholder-delete',

    // Assessment
    tjslAssessmentView = 'tjsl-assessment-view',
    tjslAssessmentCreate = 'tjsl-assessment-create',
    tjslAssessmentEdit = 'tjsl-assessment-edit',
    tjslAssessmentDelete = 'tjsl-assessment-delete',
    tjslAssessmentChangePic = 'tjsl-assessment-change-pic',

    // Surat Pernyataan
    tjslSuratPernyataanView = 'tjsl-surat-pernyataan-view',
    tjslSuratPernyataanCreate = 'tjsl-surat-pernyataan-create',
    tjslSuratPernyataanEdit = 'tjsl-surat-pernyataan-edit',
    tjslSuratPernyataanDelete = 'tjsl-surat-pernyataan-delete',
    tjslSuratPernyataanChangePic = 'tjsl-surat-pernyataan-change-pic',

    // Survey
    tjslSurveyView = 'tjsl-survey-view',
    tjslSurveyCreate = 'tjsl-survey-create',
    tjslSurveyEdit = 'tjsl-survey-edit',
    tjslSurveyDelete = 'tjsl-survey-delete',
    tjslSurveyChangePic = 'tjsl-survey-change-pic',

    // Memo Payung
    tjslMemoPayungViewOnly = 'tjsl-memo-payung-view-only',
    tjslMemoPayungView = 'tjsl-memo-payung-view',
    tjslMemoPayungCreate = 'tjsl-memo-payung-create',
    tjslMemoPayungEdit = 'tjsl-memo-payung-edit',
    tjslMemoPayungDelete = 'tjsl-memo-payung-delete',

    // Memo Penyaluran
    tjslMemoPenyaluranViewOnly = 'tjsl-memo-penyaluran-view-only',
    tjslMemoPenyaluranView = 'tjsl-memo-penyaluran-view',
    tjslMemoPenyaluranCreate = 'tjsl-memo-penyaluran-create',
    tjslMemoPenyaluranEdit = 'tjsl-memo-penyaluran-edit',
    tjslMemoPenyaluranDelete = 'tjsl-memo-penyaluran-delete',

    // FSA
    tjslFsaView = 'tjsl-fsa-view',
    tjslFsaCreate = 'tjsl-fsa-create',
    tjslFsaEdit = 'tjsl-fsa-edit',
    tjslFsaDelete = 'tjsl-fsa-delete',
    tjslFsaChangePic = 'tjsl-fsa-change-pic',

    // Master Jenis Stakeholder
    tjslMasterJenisStakeholderView = 'tjsl-master-jenis-stakeholder-view',
    tjslMasterJenisStakeholderCreate = 'tjsl-master-jenis-stakeholder-create',
    tjslMasterJenisStakeholderEdit = 'tjsl-master-jenis-stakeholder-edit',
    tjslMasterJenisStakeholderDelete = 'tjsl-master-jenis-stakeholder-delete',

    // Master Partai
    tjslMasterPartaiView = 'tjsl-master-partai-view',
    tjslMasterPartaiCreate = 'tjsl-master-partai-create',
    tjslMasterPartaiEdit = 'tjsl-master-partai-edit',
    tjslMasterPartaiDelete = 'tjsl-master-partai-delete',

    // Master Tema
    tjslMasterTemaView = 'tjsl-master-tema-view',
    tjslMasterTemaCreate = 'tjsl-master-tema-create',
    tjslMasterTemaEdit = 'tjsl-master-tema-edit',
    tjslMasterTemaDelete = 'tjsl-master-tema-delete',

    // General Setting
    tjslGeneralSettingView = 'tjsl-general-setting-view',
    tjslGeneralSettingCreate = 'tjsl-general-setting-create',
    tjslGeneralSettingEdit = 'tjsl-general-setting-edit',
    tjslGeneralSettingDelete = 'tjsl-general-setting-delete',

    // Master SDG
    tjslMasterSdgView = 'tjsl-master-sdg-view',
    tjslMasterSdgCreate = 'tjsl-master-sdg-create',
    tjslMasterSdgEdit = 'tjsl-master-sdg-edit',
    tjslMasterSdgDelete = 'tjsl-master-sdg-delete',

    // FPKK
    tjslFpkkView = 'tjsl-fpkk-view',
    tjslFpkkCreate = 'tjsl-fpkk-create',
    tjslFpkkEdit = 'tjsl-fpkk-edit',
    tjslFpkkDelete = 'tjsl-fpkk-delete',
    tjslFpkkChangePic = 'tjsl-fpkk-change-pic',
    tjslFpkkApprove = 'tjsl-fpkk-approve',

    // PKS
    tjslPksView = 'tjsl-pks-view',
    tjslPksEdit = 'tjsl-pks-edit',
    tjslPksChangePic = 'tjsl-pks-change-pic',

    // SPM/PUM
    tjslSpmPumView = 'tjsl-spmpum-view',
    tjslSpmPumCreate = 'tjsl-spmpum-create',
    tjslSpmPumEdit = 'tjsl-spmpum-edit',
    tjslSpmPumDelete = 'tjsl-spmpum-delete',
    tjslSpmPumChangePic = 'tjsl-spmpum-change-pic',
    tjslSpmPumApprove = 'tjsl-spmpum-approve',

    // BAST
    tjslBastView = 'tjsl-bast-view',
    tjslBastCreate = 'tjsl-bast-create',
    tjslBastEdit = 'tjsl-bast-edit',
    tjslBastDelete = 'tjsl-bast-delete',
    tjslBastChangePic = 'tjsl-bast-change-pic',
    tjslBastApprove = 'tjsl-bast-approve',
    keputusanFpkk = 'keputusan-fpkk',
    keputusanBast = 'keputusan-bast',
    keputusanSpmPum = 'keputusan-spmpum',

    // Anggaran
    tjslAnggaranViewOnly = 'tjsl-anggaran-view-only',
    tjslAnggaranView = 'tjsl-anggaran-view',
    tjslAnggaranCreate = 'tjsl-anggaran-create',
    tjslAnggaranEdit = 'tjsl-anggaran-edit',
    tjslAnggaranDelete = 'tjsl-anggaran-delete',

    // Rekap Penyaluran
    tjslRekapPenyaluranLembagaPenerimaBantuanView = 'tjsl-rekap-penyaluran-lembaga-penerima-bantuan-view',
    tjslRekapPenyaluranStakeholderView = 'tjsl-rekap-penyaluran-stakeholder-view',

    // Sektor Penyaluran
    tjslSektorPenyaluranRegulatorView = 'tjsl-sektor-penyaluran-regulator-view',
    tjslSektorPenyaluranUmumView = 'tjsl-sektor-penyaluran-umum-view',

    // Covenants
    tjslCovenantsViewOnly = 'tjsl-covenant-view-only',
    tjslCovenantsView = 'tjsl-covenant-view',
    tjslCovenantsCreate = 'tjsl-covenant-create',
    tjslCovenantsEdit = 'tjsl-covenant-edit',
    tjslCovenantsDelete = 'tjsl-covenant-delete',
    tjslCovenantsApprove = 'tjsl-covenant-approve',
}
