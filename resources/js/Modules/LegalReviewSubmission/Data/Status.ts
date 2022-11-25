import { ELegalReviewSubmissionStatus } from "../Entity/LegalReviewSubmission";

export const statusLegalReviewSubmissionColors = {
    [ELegalReviewSubmissionStatus.DRAFT]: "",
    [ELegalReviewSubmissionStatus.ADD_PIC_DH]: "gold",
    [ELegalReviewSubmissionStatus.APPROVAL_LEGAL_REVIEW_REQUEST]: "purple",
    [ELegalReviewSubmissionStatus.APPROVED_LEGAL_REVIEW_REQUEST]: "purple",
    [ELegalReviewSubmissionStatus.FEEDBACK_LEGAL_REVIEW_REQUEST]: "orange",
    [ELegalReviewSubmissionStatus.UPLOAD_LEGAL_REVIEW_REQUEST]: "blue",
    [ELegalReviewSubmissionStatus.CREATED_LEGAL_REVIEW]: "green",
};
