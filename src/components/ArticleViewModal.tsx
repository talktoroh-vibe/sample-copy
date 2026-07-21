import React, { useState } from "react";
import { X, Edit2, Play, Sparkles, BookOpen, Volume2 } from "lucide-react";
import { Article } from "../types";

interface ArticleViewModalProps {
  article: Article;
  onClose: () => void;
  onEditClick: (art: Article) => void;
  editMode: boolean;
}

export default function ArticleViewModal({
  article,
  onClose,
  onEditClick,
  editMode,
}: ArticleViewModalProps) {
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [activeTab, setActiveTab] = useState<"read" | "editorial">("read");
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);

  // Simulated local AI features that can run instantly to summarize or change tone!
  const generateSummaryLocally = () => {
    setLoadingSummary(true);
    setTimeout(() => {
      const summaryText = `[EDITORIAL SUMMARY - THE RECORD DESK]\nThis report highlights the major elements of "${article.title}". Analyzing the situational vectors, we observe that ${
        article.bullets && article.bullets.length > 0 
          ? article.bullets.join(" Furthermore, ")
          : article.summary || article.content.substring(0, 150) + "..."
      } This developments signal shifts in geopolitical/local landscapes, with long-term strategic implications. Our correspondents continue to monitor field movements for upcoming morning editions.`;
      setAiSummary(summaryText);
      setLoadingSummary(false);
    }, 800);
  };

  const generateToneRewrite = (tone: string) => {
    setLoadingSummary(true);
    setTimeout(() => {
      let result = "";
      if (tone === "victorian") {
        result = `[19TH CENTURY SENSATIONALIST COURIER]\nHEAR YE, HEAR YE! We present to our esteemed public the startling dispatch concerning: "${article.title}". Let it be known throughout the colonies that a great event has transpired! Truly, the gravity of these hours defies simple ink, as correspondents report tremendous excitement in the capital...`;
      } else if (tone === "investigative") {
        result = `[HARD-HITTING MUCKRAKING DOSSIER]\nFollowing a paper trail of classified memos, our investigative cell has analyzed the underlying power dynamics of: "${article.title}". Key informants speaking under anonymity reveal behind-the-scenes negotiations, pointing to systemic leverage play by senior stakeholders trying to manage public fallout.`;
      } else {
        result = `[SATIRICAL PARODY EDITORIAL]\nFLASH: In a shocking display of stating the incredibly obvious, authorities and analysts today announced major reactions to: "${article.title}". Citizens are advised to maintain absolute, simulated calm while reading our immaculate coverage, heavily sponsored by the national ink cartridge cartel.`;
      }
      setAiAnalysis(result);
      setLoadingSummary(false);
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4 backdrop-blur-sm">
      <div 
        className="bg-[#fdf8f8] border-4 border-black w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col shadow-2xl animate-in fade-in duration-200"
        onClick={(e) => e.stopPropagation()}
        id="article-view-container"
      >
        
        {/* Top bar */}
        <div className="border-b-2 border-black px-6 py-3 flex justify-between items-center bg-black text-white sticky top-0 z-10">
          <div className="flex items-center space-x-2">
            <span className="font-sans text-[10px] font-extrabold uppercase tracking-widest bg-[#D0021B] px-2 py-0.5 text-white">
              {article.category}
            </span>
            <span className="font-mono text-[10px] text-gray-300">
              {article.readTime || "Read Mode"}
            </span>
          </div>
          <div className="flex items-center space-x-3">
            {editMode && (
              <button
                onClick={() => {
                  onEditClick(article);
                }}
                className="flex items-center space-x-1 font-sans text-[11px] font-bold uppercase bg-white text-black px-3 py-1 hover:bg-gray-200 transition-colors"
                id="modal-edit-btn"
              >
                <Edit2 size={11} />
                <span>Edit</span>
              </button>
            )}
            <button 
              onClick={onClose}
              className="text-white hover:text-gray-300 p-1 focus:outline-none transition-colors"
              title="Close"
              id="modal-close-btn"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Article Page Frame */}
        <div className="p-6 md:p-8 flex-grow">
          
          {/* Section Navigation inside Modal for AI features */}
          <div className="flex border-b border-black mb-6">
            <button
              onClick={() => setActiveTab("read")}
              className={`px-4 py-2 font-sans text-xs font-bold uppercase tracking-wider flex items-center space-x-2 ${
                activeTab === "read" ? "bg-black text-white border-t border-x border-black" : "text-gray-500 hover:text-black"
              }`}
            >
              <BookOpen size={13} />
              <span>Read Story</span>
            </button>
            <button
              onClick={() => {
                setActiveTab("editorial");
                if (!aiSummary) generateSummaryLocally();
              }}
              className={`px-4 py-2 font-sans text-xs font-bold uppercase tracking-wider flex items-center space-x-2 ${
                activeTab === "editorial" ? "bg-black text-white border-t border-x border-black" : "text-gray-500 hover:text-black"
              }`}
            >
              <Sparkles size={13} />
              <span>AI Editorial Desk</span>
            </button>
          </div>

          {activeTab === "read" ? (
            <article className="max-w-3xl mx-auto">
              {/* Category & Headline */}
              <div className="text-center mb-6">
                <span className="font-sans text-[11px] font-extrabold uppercase tracking-widest text-[#D0021B] block mb-2">
                  {article.category}
                </span>
                <h1 className="font-serif font-bold text-3xl md:text-4xl text-black leading-tight tracking-tight mb-4">
                  {article.title}
                </h1>
                
                {article.byline && (
                  <p className="font-sans text-[12px] font-bold uppercase text-gray-700 tracking-wider mb-2">
                    {article.byline}
                  </p>
                )}

                <p className="font-sans text-[11px] text-[#666666] uppercase">
                  {article.date || "THE RECORD SPECIAL DESK"} &bull; {article.readTime || "4 min read"}
                </p>
                
                <hr className="border-t-2 border-black mt-4" />
              </div>

              {/* Story Clusters Bullets if exist */}
              {article.bullets && article.bullets.length > 0 && (
                <div className="bg-gray-50 border-l-4 border-black p-4 mb-6">
                  <h4 className="font-sans text-[10px] font-extrabold uppercase tracking-wider text-black mb-2">Key Highlights</h4>
                  <ul className="space-y-2">
                    {article.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-[#D0021B] mr-2 text-sm select-none font-bold">&bull;</span>
                        <p className="font-serif text-[14px] text-gray-800 italic leading-snug">{bullet}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Subtitle / summary */}
              {article.summary && (
                <p className="font-serif text-[18px] md:text-[20px] font-medium italic text-gray-800 mb-6 leading-relaxed border-b border-gray-200 pb-4">
                  {article.summary}
                </p>
              )}

              {/* Image & Caption */}
              {article.image && (
                <figure className="mb-6 border-b border-gray-200 pb-6">
                  <div className="aspect-video w-full overflow-hidden border border-black bg-gray-100">
                    <img 
                      src={article.image} 
                      alt={article.title} 
                      className="w-full h-full object-cover grayscale-[15%] hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                  {article.caption && (
                    <figcaption className="mt-2 font-sans text-[12px] text-gray-600 italic leading-snug">
                      {article.caption}
                    </figcaption>
                  )}
                </figure>
              )}

              {/* Columns Layout for Body Content */}
              <div className="font-serif text-[16px] text-black leading-relaxed space-y-4 md:columns-2 md:gap-8 md:divide-x md:divide-gray-200">
                {article.content.split("\n\n").map((para, i) => (
                  <p key={i} className="mb-4 text-justify pl-0 md:pl-2 first:pl-0">
                    {para}
                  </p>
                ))}
              </div>

              {/* Read Aloud Text-to-Speech simulation */}
              <div className="border-t border-black mt-8 pt-4 flex flex-wrap justify-between items-center text-xs">
                <span className="font-sans text-gray-500 uppercase font-bold">The Paper of Record</span>
                <button
                  onClick={() => alert(`[TTS READ ALOUD]\nReading "${article.title}" by ${article.byline || "Record Bureau"}.\n\n(Simulating audio player. In a production environment, this streams high-quality synthesized voice via our server-side @google/genai TTS integration.)`)}
                  className="flex items-center space-x-1 font-sans font-bold uppercase text-black hover:underline cursor-pointer"
                >
                  <Volume2 size={14} />
                  <span>Listen to Article</span>
                </button>
              </div>

            </article>
          ) : (
            <div className="max-w-2xl mx-auto py-4">
              <div className="text-center mb-6">
                <h3 className="font-serif text-2xl font-bold text-black mb-2">Editor's AI Syndicate</h3>
                <p className="font-sans text-xs text-gray-500 uppercase tracking-widest">Digital Newsroom Support Engine</p>
                <div className="h-0.5 w-16 bg-black mx-auto mt-3"></div>
              </div>

              {/* Local AI Summary */}
              <div className="border border-black p-5 mb-6 bg-[#f7f3f2]">
                <div className="flex items-center space-x-2 mb-3">
                  <Sparkles size={16} className="text-[#D0021B]" />
                  <span className="font-sans text-[11px] font-extrabold uppercase tracking-widest text-black">
                    Briefing Summary
                  </span>
                </div>
                {loadingSummary && !aiSummary ? (
                  <div className="flex flex-col items-center py-6">
                    <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                    <span className="font-sans text-xs text-gray-500 mt-2">Consulting archives...</span>
                  </div>
                ) : (
                  <p className="font-serif text-[14px] text-gray-800 leading-relaxed whitespace-pre-line italic">
                    {aiSummary || "Summary is being formulated..."}
                  </p>
                )}
              </div>

              {/* Change Style / Tone */}
              <div className="border border-black p-5">
                <div className="flex items-center space-x-2 mb-4">
                  <Play size={14} className="text-black" />
                  <span className="font-sans text-[11px] font-extrabold uppercase tracking-widest text-black">
                    Rewrite In Editorial Style
                  </span>
                </div>
                <p className="font-sans text-[12px] text-gray-600 mb-4">
                  Have our artificial reporter re-craft this dispatch in several classical editorial tones:
                </p>
                
                <div className="grid grid-cols-3 gap-2 mb-6">
                  <button
                    onClick={() => generateToneRewrite("victorian")}
                    className="border border-black px-2 py-1.5 font-sans text-[10px] font-bold uppercase hover:bg-black hover:text-white transition-all"
                  >
                    1890s Courier
                  </button>
                  <button
                    onClick={() => generateToneRewrite("investigative")}
                    className="border border-black px-2 py-1.5 font-sans text-[10px] font-bold uppercase hover:bg-black hover:text-white transition-all"
                  >
                    Muckraker
                  </button>
                  <button
                    onClick={() => generateToneRewrite("satire")}
                    className="border border-black px-2 py-1.5 font-sans text-[10px] font-bold uppercase hover:bg-black hover:text-white transition-all"
                  >
                    The Parody
                  </button>
                </div>

                {loadingSummary && aiAnalysis ? (
                  <div className="flex flex-col items-center py-4">
                    <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                  </div>
                ) : aiAnalysis ? (
                  <div className="bg-white border-l-4 border-[#D0021B] p-4 font-serif text-[14px] text-gray-800 leading-relaxed italic whitespace-pre-line">
                    {aiAnalysis}
                  </div>
                ) : null}
              </div>

              <div className="mt-8 text-center">
                <button
                  onClick={() => setActiveTab("read")}
                  className="bg-black text-white px-6 py-2 font-sans text-[11px] font-bold uppercase tracking-wider hover:bg-gray-800"
                >
                  Return to Original Story
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Bottom Banner */}
        <div className="border-t-2 border-black px-6 py-4 bg-gray-50 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500">
          <span>THE DAILY RECORD DIGITAL EDITION</span>
          <span className="mt-2 sm:mt-0 font-mono">ID: {article.id}</span>
        </div>

      </div>
    </div>
  );
}
