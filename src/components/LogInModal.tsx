import React, { useState } from "react";
import { X, User, Key, CheckCircle } from "lucide-react";

interface LogInModalProps {
  onClose: () => void;
  onLogInSuccess: (role: "editor" | "subscriber") => void;
}

export default function LogInModal({ onClose, onLogInSuccess }: LogInModalProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<"editor" | "subscriber">("editor");

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogInSuccess(selectedRole);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4 backdrop-blur-sm">
      <div 
        className="bg-[#fdf8f8] border-4 border-black w-full max-w-sm overflow-y-auto flex flex-col shadow-2xl animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
        id="login-modal-container"
      >
        {/* Header */}
        <div className="border-b-2 border-black px-6 py-4 flex justify-between items-center bg-black text-white">
          <h2 className="font-sans text-sm font-extrabold uppercase tracking-widest">
            The Daily Record Gateway
          </h2>
          <button 
            onClick={onClose}
            className="text-white hover:text-gray-300 p-1 focus:outline-none"
            title="Close"
            id="login-modal-close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
          <div className="text-center space-y-1">
            <p className="font-serif text-[13px] text-gray-600 italic">
              Access the digital newsroom and personalized archives.
            </p>
          </div>

          {/* Quick Choice Tabs */}
          <div className="grid grid-cols-2 gap-2 border border-black p-1 bg-gray-50">
            <button
              type="button"
              onClick={() => {
                setSelectedRole("editor");
                setUsername("editor@dailyrecord.com");
                setPassword("••••••••");
              }}
              className={`py-1.5 font-sans text-[10px] font-bold uppercase transition-all ${
                selectedRole === "editor" ? "bg-black text-white" : "text-gray-500 hover:text-black"
              }`}
            >
              News Editor
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedRole("subscriber");
                setUsername("subscriber@gmail.com");
                setPassword("••••••••");
              }}
              className={`py-1.5 font-sans text-[10px] font-bold uppercase transition-all ${
                selectedRole === "subscriber" ? "bg-black text-white" : "text-gray-500 hover:text-black"
              }`}
            >
              Subscriber
            </button>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block font-sans text-[10px] font-extrabold uppercase tracking-wider text-black mb-1">
                E-Mail / Coordinates
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                  <User size={13} />
                </span>
                <input
                  type="email"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={selectedRole === "editor" ? "editor@dailyrecord.com" : "subscriber@gmail.com"}
                  className="w-full border border-black pl-8 pr-3 py-1.5 font-sans text-[12px] bg-white focus:outline-none"
                  id="login-username"
                />
              </div>
            </div>

            <div>
              <label className="block font-sans text-[10px] font-extrabold uppercase tracking-wider text-black mb-1">
                Security Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                  <Key size={13} />
                </span>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full border border-black pl-8 pr-3 py-1.5 font-sans text-[12px] bg-white focus:outline-none"
                  id="login-password"
                />
              </div>
            </div>
          </div>

          <div className="bg-gray-100 p-2 text-[11px] font-sans text-center uppercase tracking-wider font-bold text-gray-600 border border-gray-200">
            Role: {selectedRole === "editor" ? "FULL NEWSROOM EDIT" : "PREMIUM ACCESS"}
          </div>

          <div className="pt-2 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="font-sans text-[11px] font-bold uppercase text-black hover:underline"
              id="login-cancel"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-black text-white px-6 py-2 font-sans text-[11px] font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors"
              id="login-submit"
            >
              Log In
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
