import React from "react";

const UploadInstructions = () => {
    return (
        <div className="mt-1 mb-2">
            <div className="fs-10 text-muted italic" style={{ lineHeight: '1.4' }}>
                <i className="fas fa-info-circle mr-1 text-primary-tjsl opacity-75"></i>
                Lengkapi dokumen pendukung: Akte Notaris, SK Kemenkumham, NPWP, NIB, Domisili, Rekening Koran, Profil Lembaga (Format: PDF, JPG, JPEG, Maks 10MB).
            </div>
        </div>
    );
};

export default UploadInstructions;
