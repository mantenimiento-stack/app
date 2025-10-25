import React, { useState } from 'react';

const FileUpload = ({ onFileUpload }) => {
    const [uploading, setUploading] = useState(false);

    const onFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setUploading(true);
        try {
            await onFileUpload(file);
        } catch (error) {
            console.error("Upload failed:", error);
        } finally {
            setUploading(false);
            e.target.value = null;
        }
    };

    return (
        <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Adjuntar Archivo</label>
            <input
                type="file"
                onChange={onFileChange}
                disabled={uploading}
                className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
            {uploading && <p className="text-xs text-blue-600 mt-1">Subiendo...</p>}
        </div>
    );
};

export default FileUpload;