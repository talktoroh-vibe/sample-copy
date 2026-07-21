import React from "react";

interface FooterProps {
  onOpenSubscribe: () => void;
  onSelectSection: (sec: any) => void;
}

export default function Footer({ onOpenSubscribe, onSelectSection }: FooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-white dark:bg-[#fdf8f8] w-full mt-12 border-t-2 border-black">
      <div className="flex flex-col items-center py-8 px-6 w-full max-w-7xl mx-auto">
        
        {/* Top footer columns */}
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-gray-200 pb-12 mb-8">
          
          <div className="md:col-span-4">
            <h2 
              onClick={handleScrollToTop}
              className="font-serif text-2xl font-bold text-black mb-4 cursor-pointer hover:opacity-85 inline-block"
              id="footer-title"
            >
              The Daily Record
            </h2>
            <p className="font-serif text-[13px] text-gray-600 leading-relaxed max-w-sm">
              The Paper of Record since 1851. Delivering trusted international and domestic journalism, opinion essays, cultural critiques, and investigative reporting.
            </p>
          </div>

          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8 md:pl-8">
            <div className="flex flex-col space-y-2">
              <h4 className="font-sans text-[11px] font-bold uppercase text-black tracking-wider mb-2">Company</h4>
              <button onClick={() => alert("About The Daily Record: Founded in 1851, the newspaper delivers uncompromising editorial rigor.")} className="text-left font-sans text-[12px] text-gray-600 hover:text-black hover:underline focus:outline-none">About</button>
              <button onClick={() => alert("Contact: editor@dailyrecord.com\nTel: +1 (212) 555-0199")} className="text-left font-sans text-[12px] text-gray-600 hover:text-black hover:underline focus:outline-none">Contact Us</button>
              <button onClick={() => alert("Careers: We are always looking for stellar investigative journalists. Submit CV to careers@dailyrecord.com")} className="text-left font-sans text-[12px] text-gray-600 hover:text-black hover:underline focus:outline-none">Work with us</button>
            </div>

            <div className="flex flex-col space-y-2">
              <h4 className="font-sans text-[11px] font-bold uppercase text-black tracking-wider mb-2">Advertising</h4>
              <button onClick={() => alert("Advertise with us: Premium physical and digital ad spots available. Contact ads@dailyrecord.com")} className="text-left font-sans text-[12px] text-gray-600 hover:text-black hover:underline focus:outline-none">Advertise</button>
              <button onClick={() => alert("T Brand Studio: Customized content marketing in the classic journalistic style.")} className="text-left font-sans text-[12px] text-gray-600 hover:text-black hover:underline focus:outline-none">T Brand Studio</button>
            </div>

            <div className="flex flex-col space-y-2">
              <h4 className="font-sans text-[11px] font-bold uppercase text-black tracking-wider mb-2">Legal</h4>
              <button onClick={() => alert("Privacy Policy: Your data is managed strictly in compliance with media privacy statutes.")} className="text-left font-sans text-[12px] text-gray-600 hover:text-black hover:underline focus:outline-none">Privacy Policy</button>
              <button onClick={() => alert("Terms of Service: Media distribution terms apply. Copyright 2026.")} className="text-left font-sans text-[12px] text-gray-600 hover:text-black hover:underline focus:outline-none">Terms of Service</button>
            </div>
          </div>

        </div>

        {/* Bottom meta */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
          <span className="font-sans text-[12px] text-gray-500">
            © 2026 The Daily Record Company. All rights reserved.
          </span>
          <div className="flex flex-wrap justify-center gap-6">
            <button onClick={() => alert("Privacy configurations are managed locally.")} className="font-sans text-[12px] text-gray-500 hover:text-black hover:underline focus:outline-none">Manage Privacy</button>
            <button onClick={() => alert("Help Center: FAQ and customer support are available at support@dailyrecord.com")} className="font-sans text-[12px] text-gray-500 hover:text-black hover:underline focus:outline-none">Help</button>
            <button onClick={onOpenSubscribe} className="font-sans text-[12px] text-gray-500 hover:text-black hover:underline focus:outline-none">Subscriptions</button>
          </div>
        </div>

      </div>
    </footer>
  );
}
