import React, { useState, useEffect } from "react";
import { X, Save, Trash2, HelpCircle } from "lucide-react";
import { Article } from "../types";

interface EditArticleModalProps {
  article?: Article; // if undefined, we are creating a new article!
  onClose: () => void;
  onSave: (article: Article) => void;
  onDelete?: (id: string) => void;
}

export default function EditArticleModal({
  article,
  onClose,
  onSave,
  onDelete,
}: EditArticleModalProps) {
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("politics");
  const [byline, setByline] = useState("");
  const [bulletsText, setBulletsText] = useState("");
  const [image, setImage] = useState("");
  const [caption, setCaption] = useState("");
  const [readTime, setReadTime] = useState("");
  const [isLive, setIsLive] = useState(false);
  const [isMainLead, setIsMainLead] = useState(false);
  const [isHero, setIsHero] = useState(false);
  const [isSecondary, setIsSecondary] = useState(false);

  // Load article values if we are editing
  useEffect(() => {
    if (article) {
      setTitle(article.title || "");
      setSummary(article.summary || "");
      setContent(article.content || "");
      setCategory(article.category || "politics");
      setByline(article.byline || "");
      setBulletsText(article.bullets ? article.bullets.join("\n") : "");
      setImage(article.image || "");
      setCaption(article.caption || "");
      setReadTime(article.readTime || "");
      setIsLive(article.isLive || false);
      setIsMainLead(article.isMainLead || false);
      setIsHero(article.isHero || false);
      setIsSecondary(article.isSecondary || false);
    } else {
      // Defaults for a new article
      setTitle("");
      setSummary("");
      setContent("");
      setCategory("politics");
      setByline("STAFF CORRESPONDENT");
      setBulletsText("");
      setImage("");
      setCaption("");
      setReadTime("4 min read");
      setIsLive(false);
      setIsMainLead(false);
      setIsHero(false);
      setIsSecondary(true);
    }
  }, [article]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert("Title and Content are mandatory fields to print!");
      return;
    }

    const bullets = bulletsText
      .split("\n")
      .map((b) => b.trim())
      .filter((b) => b.length > 0);

    const savedArticle: Article = {
      id: article?.id || `custom-art-${Date.now()}`,
      title: title.trim(),
      summary: summary.trim() || undefined,
      content: content.trim(),
      category,
      byline: byline.trim() || undefined,
      bullets: bullets.length > 0 ? bullets : undefined,
      image: image.trim() || undefined,
      caption: caption.trim() || undefined,
      readTime: readTime.trim() || "3 min read",
      isLive,
      isMainLead,
      isHero,
      isSecondary: !isMainLead && !isHero,
      date: article?.date || new Date().toLocaleString(),
    };

    onSave(savedArticle);
  };

  const categories = [
    { value: "politics", label: "Politics" },
    { value: "world", label: "World" },
    { value: "business", label: "Business" },
    { value: "opinion", label: "Opinion" },
    { value: "health", label: "Health" },
    { value: "style", label: "Style" },
    { value: "travel", label: "Travel" },
    { value: "sports", label: "Sports" },
    { value: "arts", label: "Arts" },
    { value: "movies", label: "Movies" },
    { value: "immigration", label: "Immigration" },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4 backdrop-blur-sm">
      <div 
        className="bg-[#fdf8f8] border-4 border-black w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col shadow-2xl animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
        id="edit-article-container"
      >
        {/* Header */}
        <div className="border-b-2 border-black px-6 py-4 flex justify-between items-center bg-black text-white">
          <h2 className="font-serif text-lg font-bold uppercase tracking-wider">
            {article ? "Edit News dispatch" : "Write Custom Article"}
          </h2>
          <button 
            onClick={onClose}
            className="text-white hover:text-gray-300 p-1 focus:outline-none"
            title="Cancel"
            id="editor-close-btn"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* Title */}
          <div>
            <label className="block font-sans text-[10px] font-extrabold uppercase tracking-wider text-black mb-1">
              Headline *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Federal Reserve Announces Major Monetary Shift"
              className="w-full border-2 border-black px-3 py-2 font-serif text-[16px] bg-white focus:bg-amber-50/10 focus:outline-none"
              id="editor-title-input"
            />
          </div>

          {/* Subtitle / summary */}
          <div>
            <label className="block font-sans text-[10px] font-extrabold uppercase tracking-wider text-black mb-1">
              Standfirst / Subheading Summary
            </label>
            <textarea
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="A brief one-sentence hook summarizing the development for high-level scanning."
              className="w-full border border-black px-3 py-2 font-serif text-[14px] bg-white focus:outline-none"
              id="editor-summary-input"
            />
          </div>

          {/* Grid fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Category */}
            <div>
              <label className="block font-sans text-[10px] font-extrabold uppercase tracking-wider text-black mb-1">
                Newspaper Section / Tag
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border border-black px-2 py-1.5 font-sans text-[12px] uppercase bg-white focus:outline-none"
                id="editor-category-select"
              >
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Byline */}
            <div>
              <label className="block font-sans text-[10px] font-extrabold uppercase tracking-wider text-black mb-1">
                Byline / Source
              </label>
              <input
                type="text"
                value={byline}
                onChange={(e) => setByline(e.target.value)}
                placeholder="e.g. E.J. DIONNE JR. or STAFF DESK"
                className="w-full border border-black px-3 py-1.5 font-sans text-[12px] uppercase bg-white focus:outline-none"
                id="editor-byline-input"
              />
            </div>

            {/* Read Time */}
            <div>
              <label className="block font-sans text-[10px] font-extrabold uppercase tracking-wider text-black mb-1">
                Reading Time Label
              </label>
              <input
                type="text"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
                placeholder="e.g. 4 min read"
                className="w-full border border-black px-3 py-1.5 font-sans text-[12px] bg-white focus:outline-none"
                id="editor-readtime-input"
              />
            </div>

            {/* Live Badge Checkbox */}
            <div className="flex items-center space-x-2 pt-5">
              <input
                type="checkbox"
                id="isLive"
                checked={isLive}
                onChange={(e) => setIsLive(e.target.checked)}
                className="border-black focus:ring-0 text-black w-4 h-4"
              />
              <label htmlFor="isLive" className="font-sans text-[10px] font-extrabold uppercase tracking-wider text-[#D0021B] select-none">
                🚨 Print as LIVE story
              </label>
            </div>

          </div>

          {/* Layout Placement */}
          <div className="border border-black p-3 bg-gray-50 space-y-2">
            <span className="block font-sans text-[10px] font-extrabold uppercase tracking-wider text-black">
              Front Page Positioning Rules
            </span>
            <div className="flex flex-wrap gap-4 text-xs">
              <label className="flex items-center space-x-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="positioning"
                  checked={isMainLead}
                  onChange={() => {
                    setIsMainLead(true);
                    setIsHero(false);
                    setIsSecondary(false);
                  }}
                  className="text-black focus:ring-0"
                />
                <span className="font-sans font-bold text-black uppercase text-[10px]">Main Lead Story (Left Col Large)</span>
              </label>
              <label className="flex items-center space-x-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="positioning"
                  checked={isHero}
                  onChange={() => {
                    setIsHero(true);
                    setIsMainLead(false);
                    setIsSecondary(false);
                  }}
                  className="text-black focus:ring-0"
                />
                <span className="font-sans font-bold text-black uppercase text-[10px]">Hero Story (Center Col with Image)</span>
              </label>
              <label className="flex items-center space-x-1.5 cursor-pointer">
                <input
                  type="radio"
                  name="positioning"
                  checked={isSecondary}
                  onChange={() => {
                    setIsSecondary(true);
                    setIsMainLead(false);
                    setIsHero(false);
                  }}
                  className="text-black focus:ring-0"
                />
                <span className="font-sans font-bold text-black uppercase text-[10px]">Standard / Feed Story</span>
              </label>
            </div>
          </div>

          {/* Bullets */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block font-sans text-[10px] font-extrabold uppercase tracking-wider text-black">
                Story Bullet Highlights (One per line)
              </label>
              <span className="font-sans text-[9px] text-gray-500 uppercase">Displays on Main Lead articles</span>
            </div>
            <textarea
              rows={3}
              value={bulletsText}
              onChange={(e) => setBulletsText(e.target.value)}
              placeholder="First critical bullet insight here.&#10;Second critical bullet here.&#10;Third key takeaway here."
              className="w-full border border-black px-3 py-2 font-serif text-[12px] bg-white focus:outline-none"
              id="editor-bullets-input"
            />
          </div>

          {/* Image & Caption */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-sans text-[10px] font-extrabold uppercase tracking-wider text-black mb-1">
                Visual Image URL
              </label>
              <input
                type="url"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://..."
                className="w-full border border-black px-3 py-1.5 font-sans text-[12px] bg-white focus:outline-none"
                id="editor-image-input"
              />
            </div>
            <div>
              <label className="block font-sans text-[10px] font-extrabold uppercase tracking-wider text-black mb-1">
                Image Caption & Credits
              </label>
              <input
                type="text"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="e.g. Protesters gathered outside town hall. AP PHOTO"
                className="w-full border border-black px-3 py-1.5 font-sans text-[12px] bg-white focus:outline-none"
                id="editor-caption-input"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <label className="block font-sans text-[10px] font-extrabold uppercase tracking-wider text-black mb-1">
              Full Narrative Text * (Double return for paragraphs)
            </label>
            <textarea
              rows={8}
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Enter full comprehensive reporting of the story here. Make sure it reads like proper elite investigative journalese. Use double enter to separate paragraphs."
              className="w-full border-2 border-black px-3 py-2 font-serif text-[14px] bg-white focus:outline-none leading-relaxed"
              id="editor-content-input"
            />
          </div>

          {/* Actions Footer */}
          <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
            {article && onDelete ? (
              <button
                type="button"
                onClick={() => {
                  if (confirm("Are you absolutely sure you want to retract and delete this article from rotation?")) {
                    onDelete(article.id);
                  }
                }}
                className="flex items-center space-x-1 text-[#D0021B] hover:underline font-sans text-xs font-bold uppercase py-2 px-1 focus:outline-none"
                id="editor-delete-btn"
              >
                <Trash2 size={13} />
                <span>Delete Story</span>
              </button>
            ) : (
              <div></div>
            )}

            <div className="flex space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="font-sans text-[11px] font-bold uppercase text-black hover:underline px-4 py-2"
                id="editor-cancel-btn"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center space-x-1 bg-black text-white px-5 py-2 font-sans text-[11px] font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors"
                id="editor-save-btn"
              >
                <Save size={13} />
                <span>Print to Paper</span>
              </button>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
}
