import React, { useState } from 'react';

const AddNoteBox = ({ onAdd }) => {
    const [texto, setTexto] = useState("");
    return (
        <div className="mt-4">
            <h4 className="font-semibold mb-2 text-gray-700 text-sm">Añadir Nota:</h4>
            <div className="flex gap-2">
                <input
                    className="border p-2 flex-1 text-sm rounded"
                    placeholder="Escribe un comentario..."
                    value={texto}
                    onChange={(e) => setTexto(e.target.value)}
                />
                <button
                    className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-sm rounded-lg transition"
                    onClick={() => { if (!texto) return; onAdd(texto); setTexto(""); }}>
                    Añadir
                </button>
            </div>
        </div>
    );
};

export default AddNoteBox;