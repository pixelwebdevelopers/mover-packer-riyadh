import { Metadata } from "next";
import { getContactCountCollection } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Counter | Movers Packer Riyadh",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default async function CountPage() {
  let total = 0;
  let today = 0;
  let last7Days = 0;
  let last30Days = 0;
  let phone = 0;
  let whatsapp = 0;
  let form = 0;
  let recent: Array<{ method: string; page: string; createdAt: Date }> = [];
  let dbError = "";

  try {
    const collection = await getContactCountCollection();
    const now = Date.now();
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const last7d = new Date(now - 7 * 24 * 60 * 60 * 1000);
    const last30d = new Date(now - 30 * 24 * 60 * 60 * 1000);

    [total, today, last7Days, last30Days, phone, whatsapp, form, recent] =
      await Promise.all([
        collection.countDocuments({}),
        collection.countDocuments({ createdAt: { $gte: startOfToday } }),
        collection.countDocuments({ createdAt: { $gte: last7d } }),
        collection.countDocuments({ createdAt: { $gte: last30d } }),
        collection.countDocuments({ method: "phone" }),
        collection.countDocuments({ method: "whatsapp" }),
        collection.countDocuments({ method: "form" }),
        collection
          .find({}, { projection: { _id: 0, method: 1, page: 1, createdAt: 1 } })
          .sort({ createdAt: -1 })
          .limit(20)
          .toArray(),
      ]);
  } catch (err) {
    dbError = err instanceof Error ? err.message : "Failed to connect to MongoDB";
  }

  return (
    <main className="min-h-screen bg-[#07172C] text-slate-100 py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#FBB017]">
              Private Analytics (Noindex)
            </p>
            <h1 className="text-2xl sm:text-3xl font-black text-white mt-1">
              Movers Packer Riyadh — Contact Count
            </h1>
            <p className="text-sm text-slate-300 mt-1">
              1 count per visitor session (24-hour deduplication window in{" "}
              <code className="text-[#FBB017]">movers_packer_riyadh.contact_count</code>)
            </p>
          </div>
          <a
            href="/count"
            className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#FBB017] text-[#07172C] font-black text-sm hover:bg-[#E09800] transition-colors"
          >
            Refresh
          </a>
        </div>

        {dbError ? (
          <div className="p-5 rounded-2xl bg-red-950/50 border border-red-700/60 text-red-200 text-sm">
            Database connection error: {dbError}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-[#0B2240] border border-white/10">
                <p className="text-xs font-semibold text-slate-300 uppercase">Total Contacts</p>
                <p className="text-3xl font-black text-[#FBB017] mt-2">{total}</p>
              </div>
              <div className="p-5 rounded-2xl bg-[#0B2240] border border-white/10">
                <p className="text-xs font-semibold text-slate-300 uppercase">Today</p>
                <p className="text-3xl font-black text-white mt-2">{today}</p>
              </div>
              <div className="p-5 rounded-2xl bg-[#0B2240] border border-white/10">
                <p className="text-xs font-semibold text-slate-300 uppercase">Last 7 Days</p>
                <p className="text-3xl font-black text-white mt-2">{last7Days}</p>
              </div>
              <div className="p-5 rounded-2xl bg-[#0B2240] border border-white/10">
                <p className="text-xs font-semibold text-slate-300 uppercase">Last 30 Days</p>
                <p className="text-3xl font-black text-white mt-2">{last30Days}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-[#0E294B] border border-white/10">
                <p className="text-xs text-slate-300 font-semibold">WhatsApp</p>
                <p className="text-2xl font-black text-emerald-400 mt-1">{whatsapp}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#0E294B] border border-white/10">
                <p className="text-xs text-slate-300 font-semibold">Phone Call</p>
                <p className="text-2xl font-black text-sky-400 mt-1">{phone}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#0E294B] border border-white/10">
                <p className="text-xs text-slate-300 font-semibold">Contact Form</p>
                <p className="text-2xl font-black text-violet-400 mt-1">{form}</p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0B2240] border border-white/10 overflow-hidden">
              <div className="px-5 py-4 border-b border-white/10">
                <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                  Recent Counted Sessions (Latest 20)
                </h2>
              </div>
              {recent.length === 0 ? (
                <p className="p-6 text-sm text-slate-300">No contact sessions recorded yet.</p>
              ) : (
                <div className="divide-y divide-white/10">
                  {recent.map((row, idx) => (
                    <div
                      key={idx}
                      className="px-5 py-3 flex items-center justify-between gap-4 text-sm"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#07172C] text-[#FBB017] uppercase">
                          {row.method}
                        </span>
                        <span className="text-slate-200 truncate">{row.page}</span>
                      </div>
                      <span className="text-xs text-slate-300 whitespace-nowrap">
                        {new Date(row.createdAt).toLocaleString("en-GB", {
                          timeZone: "Asia/Riyadh",
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}{" "}
                        (KSA)
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
