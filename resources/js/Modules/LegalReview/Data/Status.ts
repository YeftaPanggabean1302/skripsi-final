import { ELegalReviewStatus } from "../Entity/LegalReview";

export const statusLegalReviewColors = {
    [ELegalReviewStatus.DRAFT]: "",
    [ELegalReviewStatus.APPROVAL_LEGAL_REVIEW]: "purple",
    [ELegalReviewStatus.FEEDBACK_LEGAL_REVIEW]: "orange",
    [ELegalReviewStatus.LEGAL_REVIEW_UPLOAD_FINAL]: "blue",
    [ELegalReviewStatus.PROCESS_UPDATE_PKS]: "green",
};
