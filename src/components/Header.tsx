import React, { useState } from "react";
import { Search, Menu, LogIn, LogOut, Edit, HelpCircle, Calendar, Newspaper, User } from "lucide-react";
import { SectionType } from "../types";

interface HeaderProps {
  activeSection: SectionType | "frontpage";
  setActiveSection: (sec: SectionType | "frontpage") => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onOpenSubscribe: () => void;
  onOpenLogIn: () => void;
  isLoggedIn: boolean;
  onLogOut: () => void;
  isSubscribed: boolean;
  editMode: boolean;
  setEditMode: (val: boolean) => void;
  onOpenCreateModal: () => void;
}

export default function Header({
  activeSection,
  setActiveSection,
  searchQuery,
  setSearchQuery,
  onOpenSubscribe,
  onOpenLogIn,
  isLoggedIn,
  onLogOut,
  isSubscribed,
  editMode,
  setEditMode,
  onOpenCreateModal,
}: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  // Format today's date exactly like the physical paper: "SUNDAY, JULY 19, 2026"
  const getFormattedDate = () => {
    return "SUNDAY, JULY 19, 2026";
  };

  const sections: { id: SectionType | "frontpage"; label: string }[] = [
    { id: "frontpage", label: "Front Page" },
    { id: "world", label: "World" },
    { id: "politics", label: "Politics" },
    { id: "business", label: "Business" },
    { id: "opinion", label: "Opinion" },
    { id: "health", label: "Health" },
    { id: "style", label: "Style" },
    { id: "travel", label: "Travel" },
  ];

  return (
    <header className="bg-white dark:bg-[#fdf8f8] w-full border-b-2 border-black">
      <div className="flex flex-col items-center w-full px-6 max-w-7xl mx-auto py-4">
        
        {/* Utility Bar */}
        <div className="w-full flex justify-between items-center mb-4">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => alert("The Daily Record Menu: Choose a section below, use search, or toggle Edit Mode to write your own news!")}
              className="text-black hover:text-gray-600 transition-colors p-1 focus:outline-none"
              title="Menu"
              id="header-menu-btn"
            >
              <Menu size={20} />
            </button>
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => setSearchOpen(!searchOpen)}
                className="text-black hover:text-gray-600 transition-colors p-1 focus:outline-none"
                title="Search Articles"
                id="header-search-btn"
              >
                <Search size={20} />
              </button>
              {searchOpen && (
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="border border-black px-2 py-1 text-xs font-sans uppercase tracking-wider focus:outline-none w-40 md:w-56"
                  autoFocus
                  id="header-search-input"
                />
              )}
            </div>
          </div>

          {/* Action Tools & User Panel */}
          <div className="flex items-center space-x-3 md:space-x-4">
            {/* Custom Writer Tool */}
            <button
              onClick={() => {
                setEditMode(!editMode);
                if (!editMode) {
                  alert("Editorial Mode Enabled! Click 'Add Custom Article' or edit any existing article by clicking the pencil icon.");
                }
              }}
              className={`flex items-center space-x-1 font-sans text-[11px] font-bold uppercase border px-3 py-1.5 transition-colors duration-200 ${
                editMode 
                  ? "bg-black text-white border-black animate-pulse" 
                  : "border-black text-black hover:bg-black hover:text-white"
              }`}
              title="Toggle Editorial Mode"
              id="header-edit-mode-btn"
            >
              <Edit size={12} />
              <span className="hidden sm:inline">{editMode ? "Editor ON" : "Edit Mode"}</span>
            </button>

            {editMode && (
              <button
                onClick={onOpenCreateModal}
                className="bg-[#D0021B] text-white border border-[#D0021B] font-sans text-[11px] font-bold uppercase px-3 py-1.5 hover:bg-black hover:border-black transition-colors"
                id="header-create-article-btn"
              >
                + Write Article
              </button>
            )}

            {/* Subscribe Button */}
            <button 
              onClick={onOpenSubscribe}
              className={`font-sans text-[11px] font-bold uppercase border border-black px-4 py-1.5 hover:bg-black hover:text-white transition-colors duration-200 ${
                isSubscribed ? "bg-black text-white" : ""
              }`}
              id="header-subscribe-btn"
            >
              {isSubscribed ? "✓ Subscribed" : "Subscribe"}
            </button>

            {/* Log In/Log Out */}
            {isLoggedIn ? (
              <div className="flex items-center space-x-1">
                <span className="hidden md:inline font-sans text-[11px] uppercase tracking-wider text-gray-600 font-medium">
                  Hi, Editor
                </span>
                <button 
                  onClick={onLogOut}
                  className="font-sans text-[11px] font-bold uppercase text-black hover:underline flex items-center space-x-1"
                  id="header-logout-btn"
                >
                  <LogOut size={12} className="md:hidden" />
                  <span className="hidden md:inline">Log Out</span>
                </button>
              </div>
            ) : (
              <button 
                onClick={onOpenLogIn}
                className="font-sans text-[11px] font-bold uppercase text-black hover:underline"
                id="header-login-btn"
              >
                Log In
              </button>
            )}
          </div>
        </div>

        {/* Masthead */}
        <div className="py-2 w-full text-center border-b border-black">
          <h1 
            onClick={() => setActiveSection("frontpage")}
            className="font-serif font-extrabold text-black tracking-tighter text-center cursor-pointer select-none hover:opacity-90 active:scale-[0.99] transition-all"
            style={{ fontSize: "clamp(40px, 7vw, 76px)", lineHeight: "0.95" }}
            id="header-masthead-title"
          >
            The Daily Record
          </h1>
        </div>

        {/* Date/Weather/Edition Meta */}
        <div className="w-full border-b border-black flex justify-between py-1.5 px-1 mt-2 text-[12px] font-sans font-bold uppercase text-black tracking-wider">
          <span id="header-date">{getFormattedDate()}</span>
          <div className="flex items-center space-x-4">
            <span className="hidden md:inline text-gray-500 font-normal">Vol. CLXXV No. 58,103</span>
            <span className="text-black cursor-pointer hover:underline" onClick={() => setActiveSection("frontpage")}>
              Today's Paper
            </span>
          </div>
        </div>

        {/* Main Nav */}
        <nav className="w-full flex flex-wrap justify-center gap-x-6 gap-y-2 py-2.5 mt-1 border-b border-gray-200">
          {sections.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => setActiveSection(sec.id)}
                className={`font-sans text-[11px] font-bold uppercase tracking-widest pb-0.5 transition-all ${
                  isActive
                    ? "text-black border-b-2 border-black"
                    : "text-gray-500 hover:text-black hover:underline decoration-1"
                }`}
                id={`nav-link-${sec.id}`}
              >
                {sec.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
