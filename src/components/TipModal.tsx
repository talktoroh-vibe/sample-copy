import React, { useState } from "react";
import { X, Shield, Key, CheckCircle, FileText } from "lucide-react";
import { NewsTip } from "../types";

interface TipModalProps {
  onClose: () => void;
  onSubmit: (tip: NewsTip) => void;
}

export default function TipModal({ onClose, onSubmit }: TipModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tipText, setTipText] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [encryptionKey, setEncryptionKey] = useState("");

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tipText.trim()) return;

    // Generate a random SecureDrop style hex key
    const randKey = Array.from({ length: 4 }, () => 
      Math.floor(Math.random() * 65536).toString(16).toUpperCase().padStart(4, "0")
    ).join("-");

    const newTip: NewsTip = {
      id: `tip-${Date.now()}`,
      name: name.trim() || "Anonymous",
      email: email.trim() || "anonymous@securedrop.local",
      tipText: tipText.trim(),
      submittedAt: new Date().toLocaleString(),
    };

    setEncryptionKey(randKey);
    onSubmit(newTip);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4 backdrop-blur-sm">
      <div 
        className="bg-[#fdf8f8] border-4 border-black w-full max-w-lg overflow-y-auto flex flex-col shadow-2xl animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
        id="tip-modal-container"
      >
        {/* Header */}
        <div className="border-b-2 border-black px-6 py-4 flex justify-between items-center bg-black text-white">
          <div className="flex items-center space-x-2 text-[#D0021B]">
            <Shield size={18} />
            <h2 className="font-sans text-sm font-extrabold uppercase tracking-widest text-white">
              Secure Drop Tip Portal
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="text-white hover:text-gray-300 p-1 focus:outline-none"
            title="Close"
            id="tip-modal-close-btn"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        {!submitted ? (
          <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
            
            <div className="bg-gray-100 p-3.5 border-l-4 border-black">
              <p className="font-serif text-[13px] text-gray-700 leading-relaxed">
                The Daily Record respects source confidentiality. You may submit information completely anonymously. All transmitted text is encrypted using simulated local protocols.
              </p>
            </div>

            {/* Tip text */}
            <div>
              <label className="block font-sans text-[10px] font-extrabold uppercase tracking-wider text-black mb-1">
                Your Classified Information *
              </label>
              <textarea
                required
                rows={5}
                value={tipText}
                onChange={(e) => setTipText(e.target.value)}
                placeholder="Describe the events, stakeholders, and provide any corroborating details. Speak concisely and clearly."
                className="w-full border border-black px-3 py-2 font-serif text-[14px] bg-white focus:outline-none focus:ring-1 focus:ring-black"
                id="tip-modal-text-input"
              />
            </div>

            {/* Optional Identity */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-sans text-[10px] font-extrabold uppercase tracking-wider text-black mb-1">
                  Name / Codename (Optional)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Leave blank for anonymous"
                  className="w-full border border-black px-3 py-1.5 font-sans text-[12px] bg-white focus:outline-none"
                  id="tip-modal-name-input"
                />
              </div>
              <div>
                <label className="block font-sans text-[10px] font-extrabold uppercase tracking-wider text-black mb-1">
                  Contact Coordinates (Optional)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Secure email or burner"
                  className="w-full border border-black px-3 py-1.5 font-sans text-[12px] bg-white focus:outline-none"
                  id="tip-modal-email-input"
                />
              </div>
            </div>

            <div className="pt-4 flex justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="font-sans text-[11px] font-bold uppercase text-black hover:underline px-4 py-2"
                id="tip-modal-cancel-btn"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-[#D0021B] text-white px-5 py-2.5 font-sans text-[11px] font-bold uppercase tracking-wider hover:bg-black transition-colors"
                id="tip-modal-submit-btn"
              >
                Transmit Tip
              </button>
            </div>

          </form>
        ) : (
          <div className="p-6 text-center space-y-5">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600">
              <CheckCircle size={28} />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-lg font-bold text-black">Tip Transmitted Successfully</h3>
              <p className="font-sans text-xs text-gray-500 uppercase tracking-widest">SecureDrop Status: Sealed</p>
            </div>

            <div className="bg-gray-100 p-4 border border-black text-left space-y-3 font-mono text-xs">
              <div className="flex items-center space-x-2 text-black border-b border-gray-300 pb-2">
                <Key size={14} />
                <span className="font-bold">YOUR ESCROW DECRYPTION KEY:</span>
              </div>
              <p className="text-black font-extrabold tracking-wider text-center py-2 text-sm bg-white border border-gray-200">
                {encryptionKey}
              </p>
              <p className="text-[10px] text-gray-500 leading-snug">
                Write this key down. It allows you to check for secure replies from the Editorial Board in future sessions without compromising your digital coordinates.
              </p>
            </div>

            <button
              onClick={onClose}
              className="bg-black text-white px-6 py-2.5 font-sans text-[11px] font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors"
              id="tip-modal-done-btn"
            >
              Close Portal
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
