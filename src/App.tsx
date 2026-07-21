import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Edit2, AlertCircle, PlusCircle, Newspaper, BookOpen, Clock, Heart, Share2, Search, ArrowRight } from "lucide-react";

import { Article, NewsTip, SectionType } from "./types";
import { initialArticles, popularArticles } from "./data";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ArticleViewModal from "./components/ArticleViewModal";
import EditArticleModal from "./components/EditArticleModal";
import TipModal from "./components/TipModal";
import SubscribeModal from "./components/SubscribeModal";
import LogInModal from "./components/LogInModal";
import WeatherWidget from "./components/WeatherWidget";

export default function App() {
  // State
  const [articles, setArticles] = useState<Article[]>(() => {
    const saved = localStorage.getItem("daily_record_articles");
    return saved ? JSON.parse(saved) : initialArticles;
  });

  const [tips, setTips] = useState<NewsTip[]>(() => {
    const saved = localStorage.getItem("daily_record_tips");
    return saved ? JSON.parse(saved) : [];
  });

  const [activeSection, setActiveSection] = useState<SectionType | "frontpage">("frontpage");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Modals
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [editingArticle, setEditingArticle] = useState<Article | undefined>(undefined);
  const [editorOpen, setEditorOpen] = useState(false);
  const [tipOpen, setTipOpen] = useState(false);
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  
  // Statuses
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [editMode, setEditMode] = useState(false);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem("daily_record_articles", JSON.stringify(articles));
  }, [articles]);

  useEffect(() => {
    localStorage.setItem("daily_record_tips", JSON.stringify(tips));
  }, [tips]);

  // Helper actions
  const handleSaveArticle = (savedArt: Article) => {
    setArticles((prev) => {
      const exists = prev.some((a) => a.id === savedArt.id);
      if (exists) {
        return prev.map((a) => (a.id === savedArt.id ? savedArt : a));
      } else {
        return [savedArt, ...prev];
      }
    });
    setEditorOpen(false);
    setEditingArticle(undefined);
    // If we're reading the updated article, refresh the selected view
    if (selectedArticle && selectedArticle.id === savedArt.id) {
      setSelectedArticle(savedArt);
    }
  };

  const handleDeleteArticle = (id: string) => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
    setEditorOpen(false);
    setEditingArticle(undefined);
    if (selectedArticle && selectedArticle.id === id) {
      setSelectedArticle(null);
    }
  };

  const handleAddTip = (newTip: NewsTip) => {
    setTips((prev) => [newTip, ...prev]);
  };

  const handleLogInSuccess = (role: "editor" | "subscriber") => {
    setIsLoggedIn(true);
    setLoginOpen(false);
    if (role === "editor") {
      setEditMode(true);
      alert("Welcome Editor! You have full control over the dispatches. Click pencil icons on articles or + Write Article in the header to modify the paper.");
    } else {
      setIsSubscribed(true);
      alert("Welcome Premium Subscriber! Enjoy unlimited digital viewing and high-level investigative reporting.");
    }
  };

  // Filter logic
  const filteredArticles = articles.filter((art) => {
    const matchesSearch = searchQuery
      ? art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        art.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (art.summary && art.summary.toLowerCase().includes(searchQuery.toLowerCase()))
      : true;

    if (!matchesSearch) return false;

    // On Front Page, we show our specialized structured layout, so filter is done inside sections.
    // On sub-sections, we filter articles belonging to that specific category.
    if (activeSection === "frontpage") {
      return true;
    } else {
      return art.category === activeSection;
    }
  });

  // Front Page specialized layout categorizations
  const mainLead = filteredArticles.find((a) => a.isMainLead && (a.category === "politics" || a.category === "world"));
  const heroArticle = filteredArticles.find((a) => a.isHero && (a.category === "politics" || a.category === "sports"));
  
  // Right feed articles (Politics/Arts/Sports items)
  const secondaryFeed = filteredArticles.filter(
    (a) => a.isSecondary && !a.isMainLead && !a.isHero && a.category === "politics"
  );

  // Immigration articles
  const immigrationLead = filteredArticles.find((a) => a.category === "immigration" && a.summary);
  const immigrationHero = filteredArticles.find((a) => a.category === "immigration" && a.image);
  const immigrationFeeds = filteredArticles.filter(
    (a) => a.category === "immigration" && a.id !== immigrationLead?.id && a.id !== immigrationHero?.id
  );

  // Opinion articles
  const opinionArticles = filteredArticles.filter((a) => a.category === "opinion");

  // Movies
  const movieArticle = filteredArticles.find((a) => a.category === "movies");

  return (
    <div className="flex flex-col min-h-screen bg-[#fdf8f8] text-[#1c1b1b] selection:bg-[#D0021B]/15 selection:text-[#D0021B]">
      
      {/* Header */}
      <Header
        activeSection={activeSection}
        setActiveSection={(sec) => {
          setActiveSection(sec);
          setSearchQuery(""); // Reset search on section change
        }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenSubscribe={() => setSubscribeOpen(true)}
        onOpenLogIn={() => setLoginOpen(true)}
        isLoggedIn={isLoggedIn}
        onLogOut={() => {
          setIsLoggedIn(false);
          setEditMode(false);
          alert("Logged out from the newsroom.");
        }}
        isSubscribed={isSubscribed}
        editMode={editMode}
        setEditMode={setEditMode}
        onOpenCreateModal={() => {
          setEditingArticle(undefined);
          setEditorOpen(true);
        }}
      />

      {/* Main Content Area */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-6 mt-6">
        
        {/* Search Results Notification Banner */}
        {searchQuery && (
          <div className="mb-6 p-4 border border-black bg-white flex justify-between items-center text-xs uppercase tracking-wider font-sans">
            <span>
              Found <strong>{filteredArticles.length}</strong> dispatches matching "<strong>{searchQuery}</strong>"
            </span>
            <button 
              onClick={() => setSearchQuery("")} 
              className="font-bold underline text-[#D0021B]"
            >
              Clear Search
            </button>
          </div>
        )}

        <AnimatePresence mode="wait">
          {activeSection === "frontpage" && !searchQuery ? (
            <motion.div
              key="frontpage-view"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-12"
            >
              {/* Live Alert Banner */}
              <div className="flex items-center space-x-2 border-b border-gray-200 pb-3 mb-6">
                <span className="bg-[#D0021B] text-white font-sans text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 animate-pulse">
                  LIVE
                </span>
                <span className="font-sans text-[11px] font-bold text-gray-800 uppercase tracking-widest">
                  July 19, 2026, 10:04 p.m. ET
                </span>
                <span className="text-gray-300">|</span>
                <span className="font-serif text-[11px] italic text-[#D0021B]">
                  Conflict expansion triggers sudden crude oil rally past $90/barrel.
                </span>
              </div>

              {/* ----------------- SECTION 1: HERO 3-COLUMN GRID ----------------- */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 border-b-2 border-black pb-8">
                
                {/* Left Column: Lead News */}
                <div className="md:col-span-3 border-r border-[#EBEBEB] pr-4 relative group">
                  {editMode && mainLead && (
                    <button
                      onClick={() => {
                        setEditingArticle(mainLead);
                        setEditorOpen(true);
                      }}
                      className="absolute top-1 right-2 bg-black text-white p-1 hover:bg-[#D0021B] transition-colors z-10"
                      title="Edit headline"
                    >
                      <Edit2 size={11} />
                    </button>
                  )}
                  
                  {mainLead ? (
                    <article>
                      <h2 
                        onClick={() => setSelectedArticle(mainLead)}
                        className="font-serif font-bold text-[28px] leading-tight tracking-tight mb-3 hover:text-gray-600 cursor-pointer text-justify"
                      >
                        {mainLead.title}
                      </h2>
                      {mainLead.bullets && mainLead.bullets.length > 0 && (
                        <ul className="space-y-3 mt-4">
                          {mainLead.bullets.map((bullet, idx) => (
                            <li key={idx} className="flex items-start">
                              <span className="text-[#D0021B] mr-2 mt-1.5 flex-shrink-0">&bull;</span>
                              <p className="font-serif text-[14px] text-gray-800 leading-snug cursor-pointer hover:underline text-justify" onClick={() => setSelectedArticle(mainLead)}>
                                {bullet}
                              </p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </article>
                  ) : (
                    <div className="py-6 text-center text-gray-400 font-serif italic">
                      [Main Lead Retracted]
                    </div>
                  )}

                  {/* Secondary items in Left Column */}
                  <div className="border-t border-[#EBEBEB] mt-6 pt-4 space-y-4">
                    {secondaryFeed.slice(0, 1).map((secArt) => (
                      <div key={secArt.id} className="relative group/sub">
                        {editMode && (
                          <button
                            onClick={() => {
                              setEditingArticle(secArt);
                              setEditorOpen(true);
                            }}
                            className="absolute top-1 right-1 bg-black text-white p-1 hover:bg-[#D0021B] transition-colors z-10"
                          >
                            <Edit2 size={10} />
                          </button>
                        )}
                        <h3 
                          onClick={() => setSelectedArticle(secArt)}
                          className="font-serif font-bold text-[18px] leading-snug hover:underline cursor-pointer"
                        >
                          {secArt.title}
                        </h3>
                        <p className="font-sans text-[11px] text-gray-400 uppercase font-bold mt-1">
                          {secArt.readTime || "2 min read"}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Center Column: Big Visual & Hero story */}
                <div className="md:col-span-6 px-2 relative">
                  {heroArticle ? (
                    <div className="group">
                      {editMode && (
                        <button
                          onClick={() => {
                            setEditingArticle(heroArticle);
                            setEditorOpen(true);
                          }}
                          className="absolute top-1 right-3 bg-black text-white p-1 hover:bg-[#D0021B] transition-colors z-10"
                          title="Edit Hero Story"
                        >
                          <Edit2 size={12} />
                        </button>
                      )}

                      {/* Photo figure */}
                      {heroArticle.image && (
                        <figure className="mb-4">
                          <div 
                            onClick={() => setSelectedArticle(heroArticle)}
                            className="aspect-[16/10] w-full bg-gray-100 border border-black overflow-hidden cursor-pointer"
                          >
                            <img 
                              src={heroArticle.image} 
                              alt="Satellite intelligence photo of air base" 
                              className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-300"
                            />
                          </div>
                          {heroArticle.caption && (
                            <figcaption className="mt-2 font-sans text-[11px] text-gray-500 italic leading-snug">
                              {heroArticle.caption} <span className="not-italic font-bold uppercase ml-1 text-black">PLANET LABS PBC, VIA REUTERS</span>
                            </figcaption>
                          )}
                        </figure>
                      )}

                      {/* Main Title & summary */}
                      <article className="mt-6">
                        <h2 
                          onClick={() => setSelectedArticle(heroArticle)}
                          className="font-serif font-bold text-[30px] text-center leading-tight tracking-tight mb-3 border-t border-gray-200 pt-4 hover:text-gray-600 cursor-pointer"
                        >
                          {heroArticle.title}
                        </h2>
                        {heroArticle.summary && (
                          <p className="font-serif text-[15px] text-center text-gray-800 max-w-lg mx-auto leading-relaxed">
                            {heroArticle.summary}
                          </p>
                        )}
                        {heroArticle.byline && (
                          <p className="font-sans text-[11px] font-extrabold tracking-widest text-center uppercase text-gray-500 mt-3">
                            {heroArticle.byline}
                          </p>
                        )}
                      </article>
                    </div>
                  ) : (
                    <div className="py-24 text-center text-gray-400 font-serif italic border border-dashed border-gray-200">
                      [Center Column Vacant]
                    </div>
                  )}
                </div>

                {/* Right Column: Secondary Feed & Most Popular */}
                <div className="md:col-span-3 border-l border-[#EBEBEB] pl-4 space-y-6">
                  {secondaryFeed.slice(1, 3).map((art) => (
                    <article key={art.id} className="relative group">
                      {editMode && (
                        <button
                          onClick={() => {
                            setEditingArticle(art);
                            setEditorOpen(true);
                          }}
                          className="absolute top-1 right-1 bg-black text-white p-1 hover:bg-[#D0021B] transition-colors z-10"
                        >
                          <Edit2 size={10} />
                        </button>
                      )}
                      <span className="font-sans text-[10px] font-extrabold uppercase tracking-wider text-[#D0021B] block mb-1">
                        {art.category === "politics" ? "Sports" : art.category}
                      </span>
                      <h3 
                        onClick={() => setSelectedArticle(art)}
                        className="font-serif font-bold text-[18px] leading-snug hover:underline cursor-pointer mb-1 text-black"
                      >
                        {art.title}
                      </h3>
                      {art.summary && (
                        <p className="font-serif text-[13px] text-gray-600 leading-tight mb-1">
                          {art.summary}
                        </p>
                      )}
                      <p className="font-sans text-[11px] text-gray-400 uppercase font-bold">
                        {art.byline || art.readTime || "3 min read"}
                      </p>
                      <hr className="border-t border-[#EBEBEB] mt-4" />
                    </article>
                  ))}

                  {/* Most Popular Boxed list */}
                  <div className="bg-[#f7f3f2] border border-gray-300 p-4">
                    <h4 className="font-sans text-[11px] font-extrabold uppercase tracking-wider text-black border-b border-black pb-1 mb-3">
                      Most Popular dispatches
                    </h4>
                    <ol className="space-y-4">
                      {popularArticles.map((pop, idx) => (
                        <li key={pop.id} className="flex items-start group">
                          <span className="font-serif font-bold text-[18px] text-gray-400 mr-3 select-none leading-none">
                            {idx + 1}.
                          </span>
                          <p 
                            onClick={() => alert(`Dispatch: "${pop.title}"\nThis is a highly circulated opinion briefing. Subscriptions required to unlock full historical analytics.`)}
                            className="font-serif text-[14px] text-black hover:underline cursor-pointer leading-tight font-bold"
                          >
                            {pop.title}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>

                </div>

              </div>

              {/* ----------------- SECTION 2: IMMIGRATION CLUSTER ----------------- */}
              <section className="space-y-6">
                
                {/* Banner Section Header with horizontal lines */}
                <div className="flex items-center space-x-4">
                  <hr className="flex-grow border-black border-t-2" />
                  <h2 className="font-sans text-[13px] font-extrabold uppercase tracking-widest text-black whitespace-nowrap">
                    U.S. IMMIGRATION CRACKDOWN
                  </h2>
                  <hr className="flex-grow border-black border-t-2" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 border-b-2 border-black pb-8">
                  
                  {/* Left area: 2 columns of stories */}
                  <div className="md:col-span-8 border-r border-[#EBEBEB] pr-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Column part 1: Immigration text lead */}
                      {immigrationLead ? (
                        <article className="relative group">
                          {editMode && (
                            <button
                              onClick={() => {
                                setEditingArticle(immigrationLead);
                                setEditorOpen(true);
                              }}
                              className="absolute top-1 right-1 bg-black text-white p-1 hover:bg-[#D0021B] transition-colors z-10"
                            >
                              <Edit2 size={10} />
                            </button>
                          )}
                          <h3 
                            onClick={() => setSelectedArticle(immigrationLead)}
                            className="font-serif font-bold text-[22px] leading-tight hover:underline cursor-pointer mb-3"
                          >
                            {immigrationLead.title}
                          </h3>
                          <p className="font-serif text-[14px] text-gray-800 leading-relaxed mb-4 text-justify">
                            {immigrationLead.summary}
                          </p>
                          <span className="font-sans text-[10px] font-bold text-gray-500 uppercase">
                            {immigrationLead.readTime || "4 min read"}
                          </span>
                        </article>
                      ) : (
                        <div className="text-center text-gray-400 font-serif italic py-8 border border-dashed">
                          [Immigration Dispatch Retracted]
                        </div>
                      )}

                      {/* Column part 2: Immigration photo & story */}
                      {immigrationHero ? (
                        <div className="flex flex-col relative group">
                          {editMode && (
                            <button
                              onClick={() => {
                                setEditingArticle(immigrationHero);
                                setEditorOpen(true);
                              }}
                              className="absolute top-1 right-2 bg-black text-white p-1 hover:bg-[#D0021B] transition-colors z-10"
                            >
                              <Edit2 size={10} />
                            </button>
                          )}
                          
                          {immigrationHero.image && (
                            <div 
                              onClick={() => setSelectedArticle(immigrationHero)}
                              className="aspect-square bg-gray-100 border border-black overflow-hidden mb-4 cursor-pointer"
                            >
                              <img 
                                src={immigrationHero.image} 
                                alt="Chicago street protest" 
                                className="w-full h-full object-cover grayscale-[15%] hover:grayscale-0 transition-all duration-300"
                              />
                            </div>
                          )}

                          <article>
                            <h3 
                              onClick={() => setSelectedArticle(immigrationHero)}
                              className="font-serif font-bold text-[18px] leading-snug hover:underline cursor-pointer text-black"
                            >
                              {immigrationHero.title}
                            </h3>
                            <span className="font-sans text-[10px] font-bold text-gray-500 uppercase mt-2 block">
                              {immigrationHero.readTime || "5 min read"}
                            </span>
                          </article>
                        </div>
                      ) : (
                        <div className="text-center text-gray-400 font-serif italic py-8 border border-dashed">
                          [Immigration Hero Retracted]
                        </div>
                      )}

                    </div>
                  </div>

                  {/* Right area: Bullet style listing feeds */}
                  <div className="md:col-span-4 pl-2 space-y-4">
                    {immigrationFeeds.map((art) => (
                      <div 
                        key={art.id} 
                        className="border-b border-[#EBEBEB] pb-4 last:border-0 last:pb-0 relative group"
                      >
                        {editMode && (
                          <button
                            onClick={() => {
                              setEditingArticle(art);
                              setEditorOpen(true);
                            }}
                            className="absolute top-1 right-1 bg-black text-white p-1 hover:bg-[#D0021B] transition-colors z-10"
                          >
                            <Edit2 size={10} />
                          </button>
                        )}
                        <h4 
                          onClick={() => setSelectedArticle(art)}
                          className="font-serif font-bold text-[17px] leading-tight hover:underline cursor-pointer text-black mb-1"
                        >
                          {art.title}
                        </h4>
                        <p className="font-sans text-[11px] text-gray-500 font-medium">
                          {art.readTime || "Report details"}
                        </p>
                      </div>
                    ))}
                  </div>

                </div>

              </section>

              {/* ----------------- SECTION 3: CULTURE & MULTIMEDIA ----------------- */}
              <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 mb-12">
                
                {/* Col 1: Opinion Columnists */}
                <div className="border-r border-[#EBEBEB] pr-4 space-y-4">
                  <h2 className="font-sans text-[11px] font-extrabold uppercase tracking-widest text-black border-b border-black pb-1 mb-4">
                    OPINION
                  </h2>
                  
                  {opinionArticles.length > 0 ? (
                    opinionArticles.map((op, idx) => (
                      <React.Fragment key={op.id}>
                        {idx > 0 && <hr className="border-t border-[#EBEBEB] my-4" />}
                        <article className="relative group">
                          {editMode && (
                            <button
                              onClick={() => {
                                setEditingArticle(op);
                                setEditorOpen(true);
                              }}
                              className="absolute top-1 right-1 bg-black text-white p-1 hover:bg-[#D0021B] transition-colors z-10"
                            >
                              <Edit2 size={10} />
                            </button>
                          )}
                          <p className="font-sans text-[11px] font-extrabold uppercase text-[#D0021B] tracking-wider mb-1">
                            {op.byline || "GUEST WRITER"}
                          </p>
                          <h3 
                            onClick={() => setSelectedArticle(op)}
                            className="font-serif font-bold text-[18px] leading-snug hover:underline cursor-pointer italic text-black"
                          >
                            "{op.title}"
                          </h3>
                        </article>
                      </React.Fragment>
                    ))
                  ) : (
                    <p className="text-gray-400 font-serif italic text-sm">No opinion pieces printed.</p>
                  )}
                </div>

                {/* Col 2: Movies */}
                <div className="px-2 space-y-4">
                  <h2 className="font-sans text-[11px] font-extrabold uppercase tracking-widest text-black border-b border-black pb-1 mb-4">
                    MOVIES
                  </h2>
                  
                  {movieArticle ? (
                    <div className="relative group">
                      {editMode && (
                        <button
                          onClick={() => {
                            setEditingArticle(movieArticle);
                            setEditorOpen(true);
                          }}
                          className="absolute top-1 right-2 bg-black text-white p-1 hover:bg-[#D0021B] transition-colors z-10"
                        >
                          <Edit2 size={10} />
                        </button>
                      )}

                      {movieArticle.image && (
                        <div 
                          onClick={() => setSelectedArticle(movieArticle)}
                          className="aspect-[4/3] bg-gray-100 border border-black overflow-hidden mb-4 cursor-pointer"
                        >
                          <img 
                            src={movieArticle.image} 
                            alt="The Odyssey film poster" 
                            className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-300"
                          />
                        </div>
                      )}

                      <article>
                        <h3 
                          onClick={() => setSelectedArticle(movieArticle)}
                          className="font-serif font-bold text-[18px] leading-snug hover:underline cursor-pointer text-black"
                        >
                          {movieArticle.title}
                        </h3>
                        {movieArticle.summary && (
                          <p className="font-serif text-[13px] text-gray-700 leading-relaxed mt-2">
                            {movieArticle.summary}
                          </p>
                        )}
                      </article>
                    </div>
                  ) : (
                    <p className="text-gray-400 font-serif italic text-sm">No cinema dispatches printed.</p>
                  )}
                </div>

                {/* Col 3: The Big Tip & Weather Widget */}
                <div className="border-l border-[#EBEBEB] pl-4 space-y-6">
                  
                  {/* Secure Drop Callout */}
                  <div className="bg-black text-white p-6 border-b border-black">
                    <h2 className="font-sans text-[11px] font-extrabold uppercase tracking-widest text-white border-b border-gray-700 pb-1 mb-4">
                      THE BIG TIP
                    </h2>
                    <p className="font-serif text-[16px] italic leading-relaxed text-gray-200 mb-4 text-center">
                      "The Daily Record offers several ways to send important information confidentially."
                    </p>
                    <button 
                      onClick={() => setTipOpen(true)}
                      className="w-full border border-white text-white py-2 font-sans text-[11px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all"
                      id="submit-tip-btn"
                    >
                      Submit a Tip
                    </button>
                  </div>

                  {/* Operational Weather Widget */}
                  <div>
                    <h2 className="font-sans text-[11px] font-extrabold uppercase tracking-widest text-black border-b border-black pb-1">
                      WEATHER
                    </h2>
                    <WeatherWidget />
                  </div>

                </div>

              </section>

            </motion.div>
          ) : (
            // ----------------- SUB-SECTIONS OR ACTIVE SEARCH RESULTS VIEW -----------------
            <motion.div
              key={`section-${activeSection}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {/* Section Header */}
              <div className="text-center py-6 border-b border-black">
                <span className="font-sans text-xs font-bold text-[#D0021B] uppercase tracking-widest">
                  {searchQuery ? "Search Results Corridor" : `Bureau Desk: ${activeSection}`}
                </span>
                <h1 className="font-serif text-4xl font-bold uppercase text-black tracking-tight mt-2">
                  {searchQuery ? `Dispatches matching: ${searchQuery}` : `${activeSection} Gazette`}
                </h1>
                <p className="font-serif text-sm text-gray-500 italic mt-1 max-w-md mx-auto">
                  {searchQuery ? "Scanning standard digital records and encrypted files." : `The Daily Record's comprehensive coverage of global ${activeSection} issues.`}
                </p>
              </div>

              {filteredArticles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-4">
                  
                  {/* Left big news item of specific section */}
                  <div className="md:col-span-8 space-y-8 border-r border-[#EBEBEB] pr-6">
                    {filteredArticles.map((art, idx) => {
                      if (idx < 2) {
                        return (
                          <article key={art.id} className="border-b border-gray-200 pb-8 last:border-0 last:pb-0 relative group">
                            {editMode && (
                              <button
                                onClick={() => {
                                  setEditingArticle(art);
                                  setEditorOpen(true);
                                }}
                                className="absolute top-1 right-2 bg-black text-white p-1 hover:bg-[#D0021B] transition-colors z-10"
                              >
                                <Edit2 size={11} />
                              </button>
                            )}

                            <span className="font-sans text-[10px] font-extrabold uppercase tracking-widest text-[#D0021B] mb-2 block">
                              {art.category} &bull; {art.readTime || "5 min read"}
                            </span>

                            <h2 
                              onClick={() => setSelectedArticle(art)}
                              className="font-serif font-bold text-2xl md:text-3xl hover:text-gray-600 cursor-pointer text-black leading-tight tracking-tight mb-3"
                            >
                              {art.title}
                            </h2>

                            {art.byline && (
                              <p className="font-sans text-xs font-bold uppercase text-gray-600 mb-2">
                                By {art.byline}
                              </p>
                            )}

                            {art.image && (
                              <div 
                                onClick={() => setSelectedArticle(art)}
                                className="aspect-[21/9] w-full overflow-hidden border border-black my-4 cursor-pointer"
                              >
                                <img 
                                  src={art.image} 
                                  alt={art.title} 
                                  className="w-full h-full object-cover grayscale-[10%]"
                                />
                              </div>
                            )}

                            <p className="font-serif text-[15px] text-gray-800 leading-relaxed text-justify mt-2 mb-4">
                              {art.summary || art.content.split("\n\n")[0]}
                            </p>

                            <button 
                              onClick={() => setSelectedArticle(art)}
                              className="font-sans text-[11px] font-bold uppercase text-[#D0021B] tracking-wider hover:underline flex items-center space-x-1"
                            >
                              <span>Read Full Dispatch</span>
                              <ArrowRight size={12} />
                            </button>
                          </article>
                        );
                      }
                      return null;
                    })}
                  </div>

                  {/* Right feed column of specific section */}
                  <div className="md:col-span-4 space-y-6">
                    <h3 className="font-sans text-[11px] font-extrabold uppercase tracking-wider text-black border-b border-black pb-1 mb-4">
                      Additional Briefings
                    </h3>

                    {filteredArticles.length > 2 ? (
                      filteredArticles.slice(2).map((art) => (
                        <div key={art.id} className="border-b border-[#EBEBEB] pb-4 last:border-0 relative group">
                          {editMode && (
                            <button
                              onClick={() => {
                                setEditingArticle(art);
                                setEditorOpen(true);
                              }}
                              className="absolute top-1 right-1 bg-black text-white p-1 hover:bg-[#D0021B] transition-colors z-10"
                            >
                              <Edit2 size={10} />
                            </button>
                          )}
                          <span className="font-sans text-[9px] font-extrabold uppercase text-gray-400 block mb-1">
                            {art.category} &bull; {art.readTime || "3 min read"}
                          </span>
                          <h4 
                            onClick={() => setSelectedArticle(art)}
                            className="font-serif font-bold text-[18px] leading-snug hover:underline cursor-pointer text-black"
                          >
                            {art.title}
                          </h4>
                          <p className="font-serif text-[13px] text-gray-600 mt-1 leading-snug line-clamp-2">
                            {art.summary || art.content}
                          </p>
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-400 font-serif italic text-sm">
                        No auxiliary dispatches found under this classification.
                      </p>
                    )}

                    {/* Fun AI helper button in sidebar */}
                    <div className="bg-black text-white p-4 text-center mt-8">
                      <p className="font-serif text-[14px] italic text-gray-200 mb-3">
                        "Need to print a new dispatch in {activeSection}?"
                      </p>
                      <button
                        onClick={() => {
                          setEditingArticle(undefined);
                          setEditorOpen(true);
                        }}
                        className="bg-[#D0021B] text-white border border-[#D0021B] w-full py-1.5 font-sans text-[10px] font-bold uppercase tracking-wider hover:bg-white hover:text-black hover:border-white transition-all"
                      >
                        + Print Custom Story
                      </button>
                    </div>

                  </div>

                </div>
              ) : (
                <div className="py-24 text-center space-y-4">
                  <AlertCircle className="mx-auto text-gray-400" size={36} />
                  <p className="font-serif text-lg italic text-gray-500">
                    "All dispatches under this category are currently classified or retracted."
                  </p>
                  <button
                    onClick={() => {
                      setArticles(initialArticles);
                      setActiveSection("frontpage");
                      alert("Restored initial paper database.");
                    }}
                    className="font-sans text-xs font-bold uppercase tracking-wider border border-black px-4 py-2 hover:bg-black hover:text-white transition-colors"
                  >
                    Restore Default Dispatches
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* Footer */}
      <Footer 
        onOpenSubscribe={() => setSubscribeOpen(true)} 
        onSelectSection={(sec) => {
          setActiveSection(sec);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />

      {/* ----------------- DIALOG MODALS CORRIDOR ----------------- */}
      
      {/* 1. Article Reader Modal */}
      {selectedArticle && (
        <ArticleViewModal
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
          onEditClick={(art) => {
            setSelectedArticle(null);
            setEditingArticle(art);
            setEditorOpen(true);
          }}
          editMode={editMode}
        />
      )}

      {/* 2. Custom Article Creator/Editor Modal */}
      {editorOpen && (
        <EditArticleModal
          article={editingArticle}
          onClose={() => {
            setEditorOpen(false);
            setEditingArticle(undefined);
          }}
          onSave={handleSaveArticle}
          onDelete={handleDeleteArticle}
        />
      )}

      {/* 3. Secure Whistleblower Tip submission Modal */}
      {tipOpen && (
        <TipModal
          onClose={() => setTipOpen(false)}
          onSubmit={(newTip) => {
            handleAddTip(newTip);
          }}
        />
      )}

      {/* 4. Subscriptions billing Modal */}
      {subscribeOpen && (
        <SubscribeModal
          onClose={() => setSubscribeOpen(false)}
          onSuccess={() => {
            setIsSubscribed(true);
            setSubscribeOpen(false);
            alert("Payment Authorized! Welcome to The Daily Record Syndicate. Unlimited digital archives have been unlocked under this session client state.");
          }}
        />
      )}

      {/* 5. LogIn Credentials Modal */}
      {loginOpen && (
        <LogInModal
          onClose={() => setLoginOpen(false)}
          onLogInSuccess={handleLogInSuccess}
        />
      )}

    </div>
  );
}
