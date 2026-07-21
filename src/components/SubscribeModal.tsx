import React, { useState } from "react";
import { X, Check, Award, ShieldAlert, CreditCard } from "lucide-react";

interface SubscribeModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

export default function SubscribeModal({ onClose, onSuccess }: SubscribeModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<string | null>("standard");
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [step, setStep] = useState<"choose" | "pay">("choose");

  const plans = [
    {
      id: "standard",
      name: "Digital Standard",
      price: "$1.00",
      period: "week",
      description: "Unlimited access to all digital dispatches, blogs, and interactive features on any screen.",
      features: ["All digital articles", "Interactive crossword access", "AI news summarization desk", "Weekly email briefs"]
    },
    {
      id: "allaccess",
      name: "The Paper of Record Delivery",
      price: "$4.99",
      period: "week",
      description: "Daily home delivery of the physical broadsheet newspaper, plus full Digital Standard access.",
      features: ["Daily print delivery", "All digital articles", "Historical archives (since 1851)", "Share account with 3 family members"]
    },
    {
      id: "patron",
      name: "Syndicate Patron Alliance",
      price: "$9.99",
      period: "week",
      description: "Support heavy-hitting global investigative cells. Includes all print and digital access, plus special acknowledgments.",
      features: ["Support muckraker journalists", "Print + Digital access", "Ad-free reading environment", "Bi-annual board zoom briefing"]
    }
  ];

  const handlePaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4 backdrop-blur-sm">
      <div 
        className="bg-[#fdf8f8] border-4 border-black w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col shadow-2xl animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
        id="subscribe-modal-container"
      >
        {/* Header */}
        <div className="border-b-2 border-black px-6 py-4 flex justify-between items-center bg-black text-white">
          <div className="flex items-center space-x-2">
            <Award size={18} className="text-[#D0021B]" />
            <h2 className="font-sans text-sm font-extrabold uppercase tracking-widest text-white">
              The Daily Record Subscription Bureau
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="text-white hover:text-gray-300 p-1 focus:outline-none"
            title="Close"
            id="sub-modal-close-btn"
          >
            <X size={20} />
          </button>
        </div>

        {step === "choose" ? (
          <div className="p-6 space-y-6">
            <div className="text-center space-y-2">
              <h3 className="font-serif text-2xl font-bold text-black">Fund Independent, Rigorous Journalism</h3>
              <p className="font-sans text-xs text-gray-500 uppercase tracking-wider">Independent since 1851 &bull; Cancel anytime</p>
            </div>

            {/* Plans Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`border-2 p-4 flex flex-col justify-between cursor-pointer transition-all ${
                    selectedPlan === plan.id
                      ? "border-black bg-gray-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                      : "border-gray-200 hover:border-black"
                  }`}
                >
                  <div>
                    <h4 className="font-serif text-[15px] font-bold text-black mb-1">{plan.name}</h4>
                    <div className="flex items-baseline mb-2">
                      <span className="font-serif text-2xl font-extrabold text-black">{plan.price}</span>
                      <span className="font-sans text-[10px] text-gray-500 uppercase ml-1">/{plan.period}</span>
                    </div>
                    <p className="font-serif text-[12px] text-gray-600 mb-4 leading-snug">
                      {plan.description}
                    </p>
                  </div>

                  <ul className="space-y-1.5 border-t border-gray-100 pt-3">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start text-[11px] font-serif text-gray-700">
                        <Check size={12} className="text-green-600 mr-1 mt-0.5 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
              <span className="font-serif text-[12px] text-gray-500">
                Billing starts immediately. Annual subscriptions are discounted.
              </span>
              <button
                onClick={() => setStep("pay")}
                className="bg-black text-white px-6 py-2.5 font-sans text-[11px] font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors"
                id="sub-modal-next-btn"
              >
                Continue to Payment
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handlePaySubmit} className="p-6 space-y-4">
            <div className="text-center space-y-1">
              <h3 className="font-serif text-xl font-bold text-black">Complete Your Authorization</h3>
              <p className="font-sans text-[10px] text-gray-500 uppercase tracking-widest">
                Plan: {plans.find((p) => p.id === selectedPlan)?.name} &bull; {plans.find((p) => p.id === selectedPlan)?.price}/{plans.find((p) => p.id === selectedPlan)?.period}
              </p>
            </div>

            <div className="bg-gray-100 p-3.5 border-l-4 border-black flex items-start space-x-2">
              <CreditCard size={16} className="text-black mt-0.5" />
              <p className="font-serif text-[12px] text-gray-600 leading-snug">
                Simulated secure clearing terminal. Real transactions are processed under strictly sandboxed client-side states. No funds will be charged to your card.
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block font-sans text-[10px] font-extrabold uppercase tracking-wider text-black mb-1">
                  Cardholder Full Name
                </label>
                <input
                  type="text"
                  required
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  placeholder="e.g. Alexander Hamilton"
                  className="w-full border border-black px-3 py-1.5 font-sans text-[12px] bg-white focus:outline-none"
                  id="sub-cardname"
                />
              </div>

              <div>
                <label className="block font-sans text-[10px] font-extrabold uppercase tracking-wider text-black mb-1">
                  Credit Card Number
                </label>
                <input
                  type="text"
                  required
                  maxLength={19}
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="4111 2222 3333 4444"
                  className="w-full border border-black px-3 py-1.5 font-sans text-[12px] bg-white focus:outline-none"
                  id="sub-cardnumber"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-[10px] font-extrabold uppercase tracking-wider text-black mb-1">
                    Expiration Date
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="MM/YY"
                    maxLength={5}
                    className="w-full border border-black px-3 py-1.5 font-sans text-[12px] bg-white focus:outline-none text-center"
                    id="sub-cardexpiry"
                  />
                </div>
                <div>
                  <label className="block font-sans text-[10px] font-extrabold uppercase tracking-wider text-black mb-1">
                    CVC Code
                  </label>
                  <input
                    type="password"
                    required
                    maxLength={3}
                    placeholder="•••"
                    className="w-full border border-black px-3 py-1.5 font-sans text-[12px] bg-white focus:outline-none text-center"
                    id="sub-cardcvc"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-between items-center border-t border-gray-200">
              <button
                type="button"
                onClick={() => setStep("choose")}
                className="font-sans text-[11px] font-bold uppercase text-black hover:underline"
                id="sub-pay-back"
              >
                Back to Plans
              </button>
              <button
                type="submit"
                className="bg-[#D0021B] text-white px-6 py-2.5 font-sans text-[11px] font-bold uppercase tracking-wider hover:bg-black transition-colors"
                id="sub-pay-submit"
              >
                Authorize & Subscribe
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
