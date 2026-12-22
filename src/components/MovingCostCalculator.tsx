"use client";

import React, { useState } from "react";
import { Calculator, Truck, Users, Wind, Package, ArrowRight, ArrowLeft } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/config/site";

type HomeSize = "studio" | "2br" | "3br" | "villa";

export const MovingCostCalculator: React.FC = () => {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const [size, setSize] = useState<HomeSize>("2br");
  const [hasElevator, setHasElevator] = useState<boolean>(true);
  const [acUnits, setAcUnits] = useState<number>(2);
  const [fullPacking, setFullPacking] = useState<boolean>(true);
  const [outsideRiyadh, setOutsideRiyadh] = useState<boolean>(false);

  const baseRates: Record<HomeSize, { min: number; max: number; labelEn: string; labelAr: string; truckEn: string; truckAr: string }> = {
    studio: {
      min: 300,
      max: 450,
      labelEn: "Studio / 1-Bedroom",
      labelAr: "استوديو / غرفة وصالة",
      truckEn: "1x 4.5m Closed Dyna + 3 Movers",
      truckAr: "دينا مقفلة 4.5م + 3 عمال",
    },
    "2br": {
      min: 450,
      max: 650,
      labelEn: "2-Bedroom Apartment",
      labelAr: "شقة غرفتين وصالة",
      truckEn: "1x 4.5m Closed Dyna + 3–4 Movers + Carpenter",
      truckAr: "دينا مقفلة 4.5م + 3-4 عمال + نجار",
    },
    "3br": {
      min: 650,
      max: 950,
      labelEn: "3-Bedroom Apartment",
      labelAr: "شقة 3 غرف وصالة",
      truckEn: "6m Jumbo Dyna + 4–5 Movers + Carpenter",
      truckAr: "دينا جامبو 6م + 4-5 عمال + نجار",
    },
    villa: {
      min: 1500,
      max: 2800,
      labelEn: "Full Villa (4–6 BR)",
      labelAr: "فيلا كاملة (4-6 غرف)",
      truckEn: "2x 6m Jumbo Dyna + 6+ Crew + 2 Carpenters",
      truckAr: "شاحنتين دينا جامبو + +6 عمال + 2 نجار",
    },
  };

  const base = baseRates[size];
  const stairsFee = hasElevator ? 0 : 100;
  const acFeeMin = acUnits * 120;
  const acFeeMax = acUnits * 160;
  const packFeeMin = fullPacking ? (size === "villa" ? 300 : 150) : 0;
  const packFeeMax = fullPacking ? (size === "villa" ? 500 : 250) : 0;
  const regionalFeeMin = outsideRiyadh ? 250 : 0;
  const regionalFeeMax = outsideRiyadh ? 550 : 0;

  const totalMin = base.min + stairsFee + acFeeMin + packFeeMin + regionalFeeMin;
  const totalMax = base.max + stairsFee + acFeeMax + packFeeMax + regionalFeeMax;

  const waMessage = isAr
    ? `السلام عليكم، استخدمت حاسبة الأسعار في موقعكم:
- الحجم: ${base.labelAr}
- مصعد: ${hasElevator ? "متوفر" : "بدون مصعد"}
- مكيفات سبليت: ${acUnits}
- التغليف الكامل: ${fullPacking ? "نعم" : "تغليف أساسي"}
- الوجهة: ${outsideRiyadh ? "خارج الرياض / المحافظات" : "داخل أحياء الرياض"}
- التكلفة التقديرية: ${totalMin} - ${totalMax} ريال`
    : `Hello Movers Packer Riyadh, I calculated an estimate on your site:
- Home Size: ${base.labelEn}
- Elevator: ${hasElevator ? "Yes" : "No (Stairs)"}
- Split AC Units: ${acUnits}
- Full 3-Layer Packing: ${fullPacking ? "Yes" : "Standard"}
- Route: ${outsideRiyadh ? "Riyadh Governorate / Outside City" : "Inside Riyadh"}
- Estimated Range: ${totalMin} – ${totalMax} SAR`;

  return (
    <section className="py-10 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="bg-white rounded-3xl border-2 border-[#0B2240]/15 shadow-xl overflow-hidden">
        <div className="bg-[#0B2240] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#FBB017] text-[#07172C] flex items-center justify-center shrink-0">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {isAr
                  ? "حاسبة تكلفة نقل العفش بالرياض"
                  : "Interactive Riyadh Moving Cost Calculator"}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                {isAr
                  ? "حدد حجم المنزل والخدمات الإضافية لمعرفة السعر التقديري فوراً بالريال السعودي."
                  : "Select your home size, elevator access, AC units, and packing to see an instant SAR estimate."}
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#FBB017]/20 border border-[#FBB017]/40 text-[#FBB017] text-xs font-black self-start sm:self-auto">
            {isAr ? "تقدير فوري" : "Instant SAR Estimate"}
          </span>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Home Size */}
            <div>
              <label className="block text-xs font-black text-[#0B2240] uppercase tracking-wider mb-2.5">
                {isAr ? "1. اختر حجم الشقة أو الفيلا:" : "1. Select Home / Property Size:"}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {(Object.keys(baseRates) as HomeSize[]).map((key) => {
                  const active = size === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSize(key)}
                      className={`p-3 rounded-xl border text-xs font-black transition-all ${
                        active
                          ? "bg-[#0B2240] text-white border-[#0B2240] shadow-md"
                          : "bg-[#F7F5F0] text-[#0B2240] border-slate-200 hover:border-[#FBB017]"
                      }`}
                    >
                      {isAr ? baseRates[key].labelAr : baseRates[key].labelEn}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Elevator & Route */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black text-[#0B2240] uppercase tracking-wider mb-2">
                  {isAr ? "2. توفر المصعد:" : "2. Elevator Access:"}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setHasElevator(true)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border ${
                      hasElevator
                        ? "bg-[#0B2240] text-white border-[#0B2240]"
                        : "bg-[#F7F5F0] text-[#0B2240] border-slate-200"
                    }`}
                  >
                    {isAr ? "مصعد متوفر" : "Elevator Available"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setHasElevator(false)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border ${
                      !hasElevator
                        ? "bg-[#0B2240] text-white border-[#0B2240]"
                        : "bg-[#F7F5F0] text-[#0B2240] border-slate-200"
                    }`}
                  >
                    {isAr ? "سلالم (+100 ريال)" : "Stairs Only (+100)"}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-[#0B2240] uppercase tracking-wider mb-2">
                  {isAr ? "3. مسافة النقل:" : "3. Moving Distance:"}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setOutsideRiyadh(false)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border ${
                      !outsideRiyadh
                        ? "bg-[#0B2240] text-white border-[#0B2240]"
                        : "bg-[#F7F5F0] text-[#0B2240] border-slate-200"
                    }`}
                  >
                    {isAr ? "داخل الرياض" : "Inside Riyadh"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setOutsideRiyadh(true)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border ${
                      outsideRiyadh
                        ? "bg-[#0B2240] text-white border-[#0B2240]"
                        : "bg-[#F7F5F0] text-[#0B2240] border-slate-200"
                    }`}
                  >
                    {isAr ? "محافظات الرياض" : "Governorates"}
                  </button>
                </div>
              </div>
            </div>

            {/* 3. Split AC Units & Packing */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center justify-between text-xs font-black text-[#0B2240] uppercase tracking-wider mb-2">
                  <span className="flex items-center gap-1.5">
                    <Wind className="w-4 h-4 text-[#D98A00]" />
                    <span>{isAr ? "4. مكيفات سبليت (فك وتركيب):" : "4. Split AC Units:"}</span>
                  </span>
                  <span className="text-[#9A6000] font-black">{acUnits}</span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={8}
                  value={acUnits}
                  onChange={(e) => setAcUnits(Number(e.target.value))}
                  className="w-full accent-[#FBB017] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-bold mt-1">
                  <span>0</span>
                  <span>2</span>
                  <span>4</span>
                  <span>6</span>
                  <span>8</span>
                </div>
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-black text-[#0B2240] uppercase tracking-wider mb-2">
                  <Package className="w-4 h-4 text-[#D98A00]" />
                  <span>{isAr ? "5. مستوى التغليف:" : "5. Packing Level:"}</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFullPacking(true)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border ${
                      fullPacking
                        ? "bg-[#0B2240] text-white border-[#0B2240]"
                        : "bg-[#F7F5F0] text-[#0B2240] border-slate-200"
                    }`}
                  >
                    {isAr ? "تغليف شامل 3 طبقات" : "Full 3-Layer Pack"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFullPacking(false)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border ${
                      !fullPacking
                        ? "bg-[#0B2240] text-white border-[#0B2240]"
                        : "bg-[#F7F5F0] text-[#0B2240] border-slate-200"
                    }`}
                  >
                    {isAr ? "تغليف أساسي" : "Basic Wrap"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Live Output Summary (5 Cols) */}
          <div className="lg:col-span-5 bg-[#F7F5F0] rounded-2xl p-6 border border-slate-200 space-y-4">
            <p className="text-xs font-black text-slate-500 uppercase tracking-wider">
              {isAr ? "التكلفة التقديرية المتوقعة:" : "Estimated Total Cost:"}
            </p>
            <div className="text-3xl sm:text-4xl font-black text-[#0B2240]">
              {totalMin.toLocaleString()} – {totalMax.toLocaleString()}{" "}
              <span className="text-lg text-[#9A6000]">{isAr ? "ريال" : "SAR"}</span>
            </div>

            <div className="space-y-2 pt-3 border-t border-slate-200 text-xs text-slate-700 font-semibold">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#D98A00] shrink-0" />
                <span>{isAr ? base.truckAr : base.truckEn}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#D98A00] shrink-0" />
                <span>
                  {isAr
                    ? "يشمل الفك والتركيب والتحميل والتنزيل"
                    : "Includes dismantling, loading, transport & reassembly"}
                </span>
              </div>
            </div>

            <a
              href={`https://wa.me/${SITE_CONFIG.phoneRaw}?text=${encodeURIComponent(waMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-white font-black text-sm shadow-md transition-all"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>{isAr ? "تثبيت السعر عبر واتساب" : "Lock This Quote on WhatsApp"}</span>
              <ArrowIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
