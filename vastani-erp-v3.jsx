import { useState, useMemo } from "react";

// ─── USERS ──────────────────────────────────────────────────────────────────
const USERS = [
  { id:"owner1", name:"Rahul Vastani",  role:"owner",    branch:"both",    pin:"1111", avatar:"RV", color:"from-sky-500 to-cyan-400" },
  { id:"owner2", name:"Suresh Vastani", role:"owner",    branch:"mumbai",  pin:"2222", avatar:"SV", color:"from-violet-500 to-purple-400" },
  { id:"owner3", name:"Kiran Vastani",  role:"owner",    branch:"gujarat", pin:"3333", avatar:"KV", color:"from-emerald-500 to-teal-400" },
  { id:"owner4", name:"Deepak Mehta",   role:"owner",    branch:"both",    pin:"4444", avatar:"DM", color:"from-amber-500 to-orange-400" },
  { id:"owner5", name:"Nitin Vastani",  role:"owner",    branch:"mumbai",  pin:"5555", avatar:"NV", color:"from-rose-500 to-pink-400" },
  { id:"owner6", name:"Pradeep Shah",   role:"owner",    branch:"gujarat", pin:"6666", avatar:"PS", color:"from-indigo-500 to-blue-400" },
  { id:"acc1",   name:"Meera Joshi",    role:"accounts", branch:"mumbai",  pin:"7777", avatar:"MJ", color:"from-teal-500 to-cyan-400" },
  { id:"acc2",   name:"Rohit Gupta",    role:"accounts", branch:"gujarat", pin:"8888", avatar:"RG", color:"from-lime-500 to-green-400" },
  { id:"sales1", name:"Priya Kulkarni", role:"sales",    branch:"mumbai",  pin:"9191", avatar:"PK", color:"from-pink-400 to-rose-400" },
  { id:"sales2", name:"Amit Desai",     role:"sales",    branch:"mumbai",  pin:"9292", avatar:"AD", color:"from-orange-400 to-amber-400" },
  { id:"sales3", name:"Ravi Sharma",    role:"sales",    branch:"gujarat", pin:"9393", avatar:"RS", color:"from-green-400 to-teal-400" },
];

const BRANCHES = { mumbai:"Mumbai", gujarat:"Gujarat" };

// ─── SALESPERSON / COST CENTRE DATA ─────────────────────────────────────────
const SALESPEOPLE = [
  {
    id:"sales1", name:"Priya Kulkarni", branch:"mumbai", avatar:"PK", color:"from-pink-400 to-rose-400",
    mtd_sales:1480000, qtd_sales:3920000, ytd_sales:8640000,
    invoices_mtd:38, customers_active:14, customers_total:18, avg_order:38947,
    target_mtd:1600000, collected_mtd:412000, collection_target:500000,
    overdue_customers:3, oldest_overdue:95,
    top_products:["Epoxy Primer 4L","Polyurethane Topcoat","Alkyd Enamel White"],
    top_customers:["Rajesh Paints Pvt Ltd","Prime Chemichem Co","BrightWall Traders"],
    calls_made:42, followups_pending:3, remarks_added:28,
    mom_growth:-5, avg_margin:33.2,
    monthly:[{m:"Jan",v:1200000},{m:"Feb",v:980000},{m:"Mar",v:1650000},{m:"Apr",v:1420000},{m:"May",v:1560000},{m:"Jun",v:1480000}]
  },
  {
    id:"sales2", name:"Amit Desai", branch:"mumbai", avatar:"AD", color:"from-orange-400 to-amber-400",
    mtd_sales:1820000, qtd_sales:4910000, ytd_sales:10200000,
    invoices_mtd:45, customers_active:18, customers_total:22, avg_order:40444,
    target_mtd:2000000, collected_mtd:562000, collection_target:700000,
    overdue_customers:5, oldest_overdue:72,
    top_products:["Epoxy Primer 4L","Anti-Corrosive Black","Zinc Phosphate Primer"],
    top_customers:["ColorTech Industries","Decor Solutions","Laxmi Industries"],
    calls_made:38, followups_pending:5, remarks_added:31,
    mom_growth:8, avg_margin:34.8,
    monthly:[{m:"Jan",v:1500000},{m:"Feb",v:1380000},{m:"Mar",v:1920000},{m:"Apr",v:1680000},{m:"May",v:1690000},{m:"Jun",v:1820000}]
  },
  {
    id:"sales3", name:"Ravi Sharma", branch:"gujarat", avatar:"RS", color:"from-green-400 to-teal-400",
    mtd_sales:1650000, qtd_sales:4280000, ytd_sales:9100000,
    invoices_mtd:41, customers_active:16, customers_total:20, avg_order:40244,
    target_mtd:1800000, collected_mtd:178000, collection_target:400000,
    overdue_customers:4, oldest_overdue:38,
    top_products:["Alkyd Enamel White","Chlorinated Rubber","Epoxy Hardener"],
    top_customers:["Spectrum Coatings","Gujarat Paint House","Shree Paint House"],
    calls_made:29, followups_pending:8, remarks_added:19,
    mom_growth:-12, avg_margin:31.5,
    monthly:[{m:"Jan",v:1400000},{m:"Feb",v:1200000},{m:"Mar",v:1800000},{m:"Apr",v:1600000},{m:"May",v:1900000},{m:"Jun",v:1650000}]
  },
];

const CUSTOMERS = [
  { id:1, name:"Rajesh Paints Pvt Ltd",  branch:"mumbai",  salesperson:"Priya Kulkarni", outstanding:284500,  creditLimit:500000, overdueDays:23, status:"Payment Promised",    segment:"A", phone:"9876543210", city:"Mumbai" },
  { id:2, name:"ColorTech Industries",   branch:"mumbai",  salesperson:"Amit Desai",     outstanding:512000,  creditLimit:600000, overdueDays:45, status:"Called",             segment:"A", phone:"9812345678", city:"Mumbai" },
  { id:3, name:"Spectrum Coatings",      branch:"gujarat", salesperson:"Ravi Sharma",    outstanding:1250000, creditLimit:800000, overdueDays:72, status:"Dispute",            segment:"A", phone:"9887766554", city:"Ahmedabad" },
  { id:4, name:"Gujarat Paint House",    branch:"gujarat", salesperson:"Ravi Sharma",    outstanding:395000,  creditLimit:450000, overdueDays:0,  status:"Not Contacted",      segment:"B", phone:"9765432100", city:"Surat" },
  { id:5, name:"Prime Chemichem Co",     branch:"mumbai",  salesperson:"Priya Kulkarni", outstanding:340000,  creditLimit:400000, overdueDays:0,  status:"Called",             segment:"A", phone:"9654321098", city:"Mumbai" },
  { id:6, name:"Shree Paint House",      branch:"gujarat", salesperson:"Ravi Sharma",    outstanding:178000,  creditLimit:300000, overdueDays:38, status:"Part Payment Received",segment:"B",phone:"9543210987", city:"Vadodara" },
  { id:7, name:"BrightWall Traders",     branch:"mumbai",  salesperson:"Priya Kulkarni", outstanding:67500,   creditLimit:150000, overdueDays:95, status:"Escalated",          segment:"C", phone:"9432109876", city:"Mumbai" },
  { id:8, name:"Decor Solutions",        branch:"mumbai",  salesperson:"Amit Desai",     outstanding:98000,   creditLimit:200000, overdueDays:0,  status:"Not Contacted",      segment:"B", phone:"9900112233", city:"Pune" },
];

const MONTHLY = [
  { month:"Jan", mumbai_s:1800000, gujarat_s:1400000, mumbai_p:1100000, gujarat_p:1000000 },
  { month:"Feb", mumbai_s:1600000, gujarat_s:1200000, mumbai_p:980000,  gujarat_p:970000 },
  { month:"Mar", mumbai_s:2300000, gujarat_s:1800000, mumbai_p:1500000, gujarat_p:1300000 },
  { month:"Apr", mumbai_s:2100000, gujarat_s:1600000, mumbai_p:1300000, gujarat_p:1200000 },
  { month:"May", mumbai_s:2500000, gujarat_s:1900000, mumbai_p:1600000, gujarat_p:1300000 },
  { month:"Jun", mumbai_s:2200000, gujarat_s:1650000, mumbai_p:1450000, gujarat_p:1150000 },
];

const INVENTORY = [
  { id:1,  name:"Epoxy Primer 4L",          cat:"Primer",    unit:"Can",    mumbai:180, gujarat:95,  reorder:50,  mrp:1850, cost:1180, lot:"LOT-2605-EP", expiry:"2028-04-10", lastSold:2,  trend:[60,72,85,78,92,88] },
  { id:2,  name:"Polyurethane Topcoat 4L",  cat:"Topcoat",   unit:"Can",    mumbai:95,  gujarat:48,  reorder:30,  mrp:2200, cost:1480, lot:"LOT-2604-PU", expiry:"2028-03-15", lastSold:1,  trend:[40,45,52,48,55,50] },
  { id:3,  name:"Alkyd Enamel White 20L",   cat:"Enamel",    unit:"Drum",   mumbai:340, gujarat:210, reorder:100, mrp:4800, cost:2980, lot:"LOT-2603-AE", expiry:"2028-02-20", lastSold:0,  trend:[120,135,118,142,128,138] },
  { id:4,  name:"Zinc Phosphate Primer 4L", cat:"Primer",    unit:"Can",    mumbai:62,  gujarat:35,  reorder:40,  mrp:1650, cost:1050, lot:"LOT-2605-ZP", expiry:"2028-05-01", lastSold:4,  trend:[22,28,25,30,27,24] },
  { id:5,  name:"Chlorinated Rubber 4L",    cat:"Specialty", unit:"Can",    mumbai:28,  gujarat:12,  reorder:20,  mrp:2100, cost:1420, lot:"LOT-2602-CR", expiry:"2027-01-10", lastSold:35, trend:[18,12,8,5,6,4] },
  { id:6,  name:"Bituminous Coating 20L",   cat:"Specialty", unit:"Drum",   mumbai:14,  gujarat:8,   reorder:15,  mrp:3200, cost:2100, lot:"LOT-2511-BC", expiry:"2026-11-05", lastSold:67, trend:[10,8,5,3,2,2] },
  { id:7,  name:"Anti-Corrosive Black 4L",  cat:"Specialty", unit:"Can",    mumbai:76,  gujarat:42,  reorder:30,  mrp:1900, cost:1210, lot:"LOT-2604-AC", expiry:"2028-04-18", lastSold:12, trend:[28,32,30,35,38,36] },
  { id:8,  name:"TiO2 Titanium Dioxide 50kg",cat:"Raw Mat",  unit:"Bag",    mumbai:22,  gujarat:18,  reorder:30,  mrp:8500, cost:7200, lot:"LOT-2606-TD", expiry:"2028-06-01", lastSold:0,  trend:[8,10,9,12,11,8] },
  { id:9,  name:"Epoxy Hardener 500ml",     cat:"Hardener",  unit:"Bottle", mumbai:145, gujarat:88,  reorder:50,  mrp:680,  cost:420,  lot:"LOT-2605-EH", expiry:"2027-05-12", lastSold:3,  trend:[45,52,48,55,60,58] },
  { id:10, name:"Rust Converter 1L",        cat:"Specialty", unit:"Bottle", mumbai:8,   gujarat:4,   reorder:20,  mrp:420,  cost:260,  lot:"LOT-2601-RC", expiry:"2027-01-20", lastSold:45, trend:[15,10,8,6,4,3] },
];

const SUPPLIERS = [
  {name:"Chem Bazaar Wholesale",outstanding:425000,dueDays:-5, branch:"mumbai", priority:"High",  status:"Overdue"},
  {name:"RawMat Exports Ltd",   outstanding:890000,dueDays:15, branch:"both",   priority:"Medium",status:"Scheduled"},
  {name:"TiO2 India Pvt Ltd",   outstanding:1200000,dueDays:-12,branch:"gujarat",priority:"High", status:"Overdue"},
  {name:"Polymer Source Co",    outstanding:310000,dueDays:8,  branch:"mumbai", priority:"Low",   status:"Pending"},
  {name:"National Pigments",    outstanding:560000,dueDays:-30,branch:"gujarat",priority:"High",  status:"Overdue"},
];
const PDC_DATA = [
  {customer:"ColorTech Industries",cheque:"CHQ441029",bank:"HDFC", dueDate:"2026-06-20",amount:250000,status:"Pending", branch:"mumbai"},
  {customer:"Prime Chemichem Co",  cheque:"CHQ881102",bank:"ICICI",dueDate:"2026-06-22",amount:340000,status:"Pending", branch:"mumbai"},
  {customer:"Gujarat Paint House", cheque:"CHQ330771",bank:"SBI",  dueDate:"2026-06-25",amount:150000,status:"Pending", branch:"gujarat"},
  {customer:"Spectrum Coatings",   cheque:"CHQ005511",bank:"Axis", dueDate:"2026-06-10",amount:300000,status:"Returned",branch:"gujarat"},
];
const ACTIVITY = [
  {user:"Meera Joshi",  action:"Uploaded Mumbai stock PDF",          time:"09:14", branch:"mumbai"},
  {user:"Rohit Gupta",  action:"Uploaded Gujarat stock PDF",         time:"09:32", branch:"gujarat"},
  {user:"Priya K",      action:"Updated ColorTech → Called",         time:"10:05", branch:"mumbai"},
  {user:"Amit D",       action:"Added remark: ColorTech cheque ready",time:"10:22",branch:"mumbai"},
  {user:"Ravi S",       action:"Marked Shree Paint follow-up done",  time:"10:45", branch:"gujarat"},
  {user:"Meera Joshi",  action:"Uploaded Sales Register Excel",      time:"11:00", branch:"mumbai"},
  {user:"Rahul Vastani",action:"Exported Owner Dashboard PDF",       time:"12:15", branch:"both"},
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const fmt  = n => new Intl.NumberFormat("en-IN",{maximumFractionDigits:0}).format(n);
const fmtL = n => { if(n>=10000000) return `₹${(n/10000000).toFixed(2)}Cr`; if(n>=100000) return `₹${(n/100000).toFixed(1)}L`; return `₹${fmt(n)}`; };
const pct  = (a,b) => b>0?Math.round((a/b)*100):0;
const overdueColor = d => { if(d<=0) return "bg-emerald-50 text-emerald-700 border-emerald-200"; if(d<=30) return "bg-yellow-50 text-yellow-700 border-yellow-200"; if(d<=60) return "bg-orange-50 text-orange-700 border-orange-200"; if(d<=90) return "bg-red-50 text-red-700 border-red-200"; return "bg-red-900 text-red-100 border-red-800"; };
const overdueBar = d => { if(d<=0) return "bg-emerald-400"; if(d<=30) return "bg-yellow-400"; if(d<=60) return "bg-orange-400"; if(d<=90) return "bg-red-500"; return "bg-red-800"; };
const sColor = s => ({ "Payment Received":"bg-emerald-100 text-emerald-800","Part Payment Received":"bg-blue-100 text-blue-800","Payment Promised":"bg-indigo-100 text-indigo-800","Called":"bg-sky-100 text-sky-700","Not Contacted":"bg-gray-100 text-gray-600","Dispute":"bg-red-100 text-red-700","Escalated":"bg-red-200 text-red-900" }[s]||"bg-gray-100 text-gray-600");
const stockH = (q,r) => { if(q<=0) return{color:"bg-red-100 text-red-700",bar:"bg-red-500",label:"Out of Stock"}; if(q<=r) return{color:"bg-orange-100 text-orange-700",bar:"bg-orange-400",label:"Low Stock"}; if(q<=r*2) return{color:"bg-yellow-100 text-yellow-700",bar:"bg-yellow-400",label:"Watch"}; return{color:"bg-emerald-100 text-emerald-700",bar:"bg-emerald-500",label:"Healthy"}; };
const expDays = e => Math.floor((new Date(e)-new Date())/(864e5));
const expColor = e => { const d=expDays(e); if(d<0) return "bg-red-100 text-red-700"; if(d<180) return "bg-orange-100 text-orange-700"; if(d<365) return "bg-yellow-100 text-yellow-700"; return "bg-gray-100 text-gray-500"; };

// ─── UI ATOMS ────────────────────────────────────────────────────────────────
function KpiCard({ label, value, sub, accent="sky", icon, trend, onClick }) {
  const ac = { sky:"from-sky-500 to-cyan-400", emerald:"from-emerald-500 to-teal-400", amber:"from-amber-500 to-orange-400", red:"from-red-500 to-rose-400", violet:"from-violet-500 to-purple-400", indigo:"from-indigo-500 to-blue-400", pink:"from-pink-500 to-rose-400" };
  return (
    <div onClick={onClick} className={`bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col gap-2 hover:shadow-md transition-all ${onClick?"cursor-pointer":""}`}>
      <div className="flex items-start justify-between gap-2">
        <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider leading-tight">{label}</span>
        <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${ac[accent]||ac.sky} flex items-center justify-center text-white text-xs flex-shrink-0`}>{icon}</div>
      </div>
      <div className="text-2xl font-bold text-gray-900 leading-tight">{value}</div>
      {sub && <div className="text-xs text-gray-500">{sub}</div>}
      {trend!==undefined && <div className={`text-xs font-semibold ${trend>0?"text-emerald-600":trend<0?"text-red-500":"text-gray-400"}`}>{trend>0?"▲":trend<0?"▼":"—"} {Math.abs(trend)}% vs last month</div>}
    </div>
  );
}

function MiniBar({ data, color="bg-sky-500" }) {
  const max = Math.max(...data.map(d=>d.v||d));
  return (
    <div className="flex items-end gap-0.5 h-10">
      {data.map((d,i) => {
        const v = d.v||d; const label = d.m||"";
        return (
          <div key={i} className="flex flex-col items-center gap-0.5 flex-1">
            <div className={`${color} rounded-sm w-full opacity-${i===data.length-1?"100":"70"}`} style={{height:`${(v/max)*36}px`}} />
            {label && <span className="text-[9px] text-gray-400">{label}</span>}
          </div>
        );
      })}
    </div>
  );
}

function BranchBadge({ b }) {
  return <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${b==="mumbai"?"bg-sky-100 text-sky-700":b==="gujarat"?"bg-emerald-100 text-emerald-700":"bg-violet-100 text-violet-600"}`}>{b==="both"?"All":BRANCHES[b]||b}</span>;
}

function BranchToggle({ branch, setBranch, userBranch }) {
  if (userBranch!=="both") return <BranchBadge b={userBranch} />;
  return (
    <div className="flex bg-gray-100 rounded-xl p-0.5 gap-0.5">
      {["both","mumbai","gujarat"].map(b=>(
        <button key={b} onClick={()=>setBranch(b)}
          className={`text-xs px-3 py-1.5 rounded-xl font-semibold transition-all whitespace-nowrap ${branch===b?"bg-white shadow text-sky-700":"text-gray-500 hover:text-gray-700"}`}>
          {b==="both"?"All":BRANCHES[b]}
        </button>
      ))}
    </div>
  );
}

function RingGauge({ value, max, color, label, size=60 }) {
  const p = Math.min(pct(value,max),100);
  const r = (size/2)-6; const circ = 2*Math.PI*r;
  const dash = (p/100)*circ;
  return (
    <div className="flex flex-col items-center gap-1">
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#f3f4f6" strokeWidth="6" />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="6" strokeDasharray={`${dash} ${circ}`} strokeLinecap="round" />
      </svg>
      <div className="text-center -mt-1">
        <div className="text-sm font-black text-gray-900">{p}%</div>
        <div className="text-[10px] text-gray-400">{label}</div>
      </div>
    </div>
  );
}

// ─── LOGIN ────────────────────────────────────────────────────────────────────
function Login({ onLogin }) {
  const [sel, setSel] = useState(null);
  const [pin, setPin] = useState("");
  const [err, setErr] = useState("");
  const doLogin = () => { if(sel&&pin===sel.pin){onLogin(sel);}else{setErr("Wrong PIN");setPin("");} };
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-400 to-cyan-400 items-center justify-center text-white text-2xl font-black shadow-2xl mb-3">V</div>
          <h1 className="text-2xl font-black text-white">Vastani ERP</h1>
          <p className="text-sky-300 text-sm mt-1">Chemicals & Paints · Mumbai & Gujarat</p>
          <div className="flex justify-center gap-2 mt-2">
            <span className="bg-sky-900/50 text-sky-300 text-xs px-2 py-1 rounded-full">6 Owners</span>
            <span className="bg-emerald-900/50 text-emerald-300 text-xs px-2 py-1 rounded-full">2 Accounts</span>
            <span className="bg-violet-900/50 text-violet-300 text-xs px-2 py-1 rounded-full">Sales Team</span>
          </div>
        </div>
        {!sel ? (
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-5 border border-white/10">
            {[["owner","Owners 👑"],["accounts","Accounts 📊"],["sales","Sales Team 💼"]].map(([role,label])=>(
              <div key={role} className="mb-4">
                <p className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-2">{label}</p>
                <div className="grid grid-cols-2 gap-2">
                  {USERS.filter(u=>u.role===role).map(u=>(
                    <button key={u.id} onClick={()=>{setSel(u);setErr("");}}
                      className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/30 transition-all text-left">
                      <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${u.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>{u.avatar}</div>
                      <div><div className="text-sm font-semibold text-white">{u.name.split(" ")[0]}</div><div className="text-xs text-white/40">{u.branch==="both"?"All branches":BRANCHES[u.branch]}</div></div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-white/10">
            <button onClick={()=>{setSel(null);setPin("");setErr("");}} className="text-white/50 hover:text-white text-sm mb-5 flex items-center gap-1">← Back</button>
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${sel.color} flex items-center justify-center text-white text-xl font-bold`}>{sel.avatar}</div>
              <div><div className="text-lg font-bold text-white">{sel.name}</div><div className="text-sm text-white/50 capitalize">{sel.role} · {sel.branch==="both"?"All Branches":BRANCHES[sel.branch]}</div></div>
            </div>
            <div className="flex gap-2 mb-5">
              {[0,1,2,3].map(i=>(
                <div key={i} className={`flex-1 h-12 rounded-xl border-2 flex items-center justify-center text-2xl ${pin.length>i?"border-sky-400 bg-sky-400/20 text-sky-300":"border-white/20 text-white/20"}`}>{pin.length>i?"●":"○"}</div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-2 mb-4">
              {[1,2,3,4,5,6,7,8,9,"",0,"⌫"].map((k,i)=>(
                <button key={i} onClick={()=>{ if(k==="⌫")setPin(p=>p.slice(0,-1)); else if(k!=="")setPin(p=>p.length<4?p+k:p); }}
                  className={`h-11 rounded-xl text-lg font-bold transition-all active:scale-90 ${k===""?"invisible":"bg-white/10 hover:bg-white/20 text-white border border-white/10"}`}>{k}</button>
              ))}
            </div>
            {err&&<p className="text-red-400 text-sm text-center mb-3">{err}</p>}
            <button onClick={doLogin} disabled={pin.length<4} className="w-full bg-sky-500 hover:bg-sky-400 disabled:opacity-30 text-white py-3 rounded-xl font-bold transition-colors">Sign In</button>
            <p className="text-white/30 text-xs text-center mt-3">Owners: 1111–6666 · Accounts: 7777/8888 · Sales: 9191/9292/9393</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── OWNER DASHBOARD ─────────────────────────────────────────────────────────
function OwnerDashboard({ branch }) {
  const custs = branch==="both"?CUSTOMERS:CUSTOMERS.filter(c=>c.branch===branch);
  const chartMax = Math.max(...MONTHLY.map(m=>m.mumbai_s+m.gujarat_s));
  const totalSales = MONTHLY.reduce((a,m)=>a+(branch==="both"?m.mumbai_s+m.gujarat_s:branch==="mumbai"?m.mumbai_s:m.gujarat_s),0)/6;
  const recTotal = custs.reduce((a,c)=>a+c.outstanding,0);
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KpiCard label="Avg Monthly Sales" value={fmtL(totalSales)} sub="6-month avg" accent="sky" icon="📈" trend={-8} />
        <KpiCard label="Gross Profit" value="32.5%" sub="Jun 2026" accent="emerald" icon="💰" trend={3} />
        <KpiCard label="Total Receivables" value={fmtL(recTotal)} sub={`${custs.length} accounts`} accent="violet" icon="📋" />
        <KpiCard label="Overdue" value={fmtL(custs.filter(c=>c.overdueDays>0).reduce((a,c)=>a+c.outstanding,0))} sub="Needs action" accent="red" icon="⚠️" />
      </div>
      {branch==="both" && (
        <div className="grid grid-cols-2 gap-3">
          {["mumbai","gujarat"].map(b=>{
            const bc = CUSTOMERS.filter(c=>c.branch===b);
            const bs = MONTHLY.reduce((a,m)=>a+(b==="mumbai"?m.mumbai_s:m.gujarat_s),0)/6;
            return (
              <div key={b} className={`rounded-2xl p-4 border ${b==="mumbai"?"bg-sky-50 border-sky-100":"bg-emerald-50 border-emerald-100"}`}>
                <div className={`font-bold text-sm mb-3 ${b==="mumbai"?"text-sky-800":"text-emerald-800"}`}>🏢 {BRANCHES[b]}</div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div><div className="text-xs text-gray-500">Avg Sales</div><div className="font-bold text-gray-900">{fmtL(bs)}</div></div>
                  <div><div className="text-xs text-gray-500">Outstanding</div><div className="font-bold">{fmtL(bc.reduce((a,c)=>a+c.outstanding,0))}</div></div>
                  <div><div className="text-xs text-gray-500">Customers</div><div className="font-bold">{bc.length}</div></div>
                  <div><div className="text-xs text-gray-500">Sales Team</div><div className="font-bold">{SALESPEOPLE.filter(s=>s.branch===b).length}</div></div>
                </div>
              </div>
            );
          })}
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">Sales vs Purchase — 6 Months</h3>
          <div className="flex items-end gap-2 h-28">
            {MONTHLY.map((m,i)=>{
              const s=branch==="both"?m.mumbai_s+m.gujarat_s:branch==="mumbai"?m.mumbai_s:m.gujarat_s;
              const p=branch==="both"?m.mumbai_p+m.gujarat_p:branch==="mumbai"?m.mumbai_p:m.gujarat_p;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-0.5">
                  <div className="flex items-end gap-0.5 w-full">
                    <div className="bg-sky-500 rounded-t flex-1" style={{height:`${(s/chartMax)*104}px`}} />
                    <div className="bg-violet-300 rounded-t flex-1" style={{height:`${(p/chartMax)*104}px`}} />
                  </div>
                  <span className="text-[10px] text-gray-400">{m.month}</span>
                </div>
              );
            })}
          </div>
          <div className="flex gap-4 mt-2">
            <span className="flex items-center gap-1 text-xs text-gray-500"><span className="w-2.5 h-2.5 rounded-sm bg-sky-500 inline-block"/>Sales</span>
            <span className="flex items-center gap-1 text-xs text-gray-500"><span className="w-2.5 h-2.5 rounded-sm bg-violet-300 inline-block"/>Purchase</span>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">Cash Flow Forecast</h3>
          {[{p:"7 Days",i:840000,o:425000},{p:"30 Days",i:2100000,o:1800000},{p:"90 Days",i:5600000,o:4900000}].map((f,i)=>(
            <div key={i} className="mb-3 flex items-center gap-3">
              <span className="text-xs font-semibold text-gray-400 w-14">{f.p}</span>
              <div className="flex-1 h-4 bg-gray-100 rounded-full overflow-hidden flex">
                <div className="bg-emerald-400 h-full" style={{width:`${(f.i/(f.i+f.o))*100}%`}} />
                <div className="bg-red-400 h-full flex-1" />
              </div>
              <span className={`text-xs font-bold w-14 text-right ${f.i>f.o?"text-emerald-600":"text-red-600"}`}>{fmtL(f.i-f.o)}</span>
            </div>
          ))}
          <div className="flex gap-4 mt-3">
            <span className="flex items-center gap-1 text-xs text-gray-400"><span className="w-2 h-2 bg-emerald-400 rounded-full inline-block"/>Inflow</span>
            <span className="flex items-center gap-1 text-xs text-gray-400"><span className="w-2 h-2 bg-red-400 rounded-full inline-block"/>Outflow</span>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-800 mb-4">Live Activity Feed</h3>
        <div className="space-y-2">
          {ACTIVITY.filter(a=>branch==="both"||a.branch===branch||a.branch==="both").map((a,i)=>(
            <div key={i} className="flex items-center gap-3 text-sm">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0 ${a.branch==="mumbai"?"bg-sky-500":a.branch==="gujarat"?"bg-emerald-500":"bg-violet-500"}`}>{a.user.split(" ").map(n=>n[0]).join("").slice(0,2)}</div>
              <div className="flex-1"><span className="font-semibold text-gray-800">{a.user}</span> <span className="text-gray-500">{a.action}</span></div>
              <span className="text-xs text-gray-400">{a.time}</span>
              <BranchBadge b={a.branch} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── SALES DASHBOARD + COST CENTRES ──────────────────────────────────────────
function SalesDashboard({ branch, userRole, userId }) {
  const [selected, setSelected] = useState(null);
  const [detailView, setDetailView] = useState(null);

  const salespeople = useMemo(()=>{
    let sp = branch==="both"?SALESPEOPLE:SALESPEOPLE.filter(s=>s.branch===branch);
    if(userRole==="sales") sp = sp.filter(s=>s.id===userId);
    return sp;
  },[branch,userRole,userId]);

  const total_sales = salespeople.reduce((a,s)=>a+s.mtd_sales,0);
  const total_collected = salespeople.reduce((a,s)=>a+s.collected_mtd,0);
  const total_target = salespeople.reduce((a,s)=>a+s.target_mtd,0);

  if(detailView) {
    const sp = detailView;
    const salesPct = pct(sp.mtd_sales,sp.target_mtd);
    const collPct = pct(sp.collected_mtd,sp.collection_target);
    return (
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <button onClick={()=>setDetailView(null)} className="text-gray-400 hover:text-gray-700 font-bold text-lg">←</button>
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${sp.color} flex items-center justify-center text-white font-bold`}>{sp.avatar}</div>
          <div><h2 className="text-xl font-bold text-gray-900">{sp.name}</h2><div className="flex items-center gap-2"><BranchBadge b={sp.branch}/><span className="text-xs text-gray-400">Cost Centre Report</span></div></div>
          <button className="ml-auto bg-sky-600 text-white text-xs px-3 py-2 rounded-xl font-semibold hover:bg-sky-700">Export PDF</button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <KpiCard label="MTD Sales" value={fmtL(sp.mtd_sales)} sub={`Target: ${fmtL(sp.target_mtd)}`} accent="sky" icon="📈" trend={sp.mom_growth} />
          <KpiCard label="Sales Achievement" value={`${salesPct}%`} sub="vs monthly target" accent={salesPct>=80?"emerald":salesPct>=50?"amber":"red"} icon="🎯" />
          <KpiCard label="Collections MTD" value={fmtL(sp.collected_mtd)} sub={`Target: ${fmtL(sp.collection_target)}`} accent="violet" icon="💰" />
          <KpiCard label="Avg Order Value" value={`₹${fmt(sp.avg_order)}`} sub={`${sp.invoices_mtd} invoices`} accent="indigo" icon="🧾" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col items-center gap-3">
            <h3 className="font-bold text-gray-800 self-start">Gauges</h3>
            <div className="flex gap-6 justify-center w-full">
              <RingGauge value={sp.mtd_sales} max={sp.target_mtd} color="#0ea5e9" label="Sales" size={80} />
              <RingGauge value={sp.collected_mtd} max={sp.collection_target} color="#10b981" label="Collection" size={80} />
              <RingGauge value={sp.customers_active} max={sp.customers_total} color="#8b5cf6" label="Active" size={80} />
            </div>
            <div className="w-full grid grid-cols-3 gap-2 text-center text-xs mt-1">
              <div className="bg-sky-50 rounded-xl p-2"><div className="text-sky-500 font-semibold">Sales</div><div className="font-bold text-gray-800">{salesPct}%</div></div>
              <div className="bg-emerald-50 rounded-xl p-2"><div className="text-emerald-500 font-semibold">Collect</div><div className="font-bold text-gray-800">{collPct}%</div></div>
              <div className="bg-violet-50 rounded-xl p-2"><div className="text-violet-500 font-semibold">Activity</div><div className="font-bold text-gray-800">{sp.calls_made} calls</div></div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-3">Monthly Sales Trend</h3>
            <MiniBar data={sp.monthly} color="bg-sky-500" />
            <div className="grid grid-cols-3 gap-2 mt-3 text-xs text-center">
              <div className="bg-gray-50 rounded-xl p-2"><div className="text-gray-400">QTD</div><div className="font-bold text-gray-800">{fmtL(sp.qtd_sales)}</div></div>
              <div className="bg-gray-50 rounded-xl p-2"><div className="text-gray-400">YTD</div><div className="font-bold text-gray-800">{fmtL(sp.ytd_sales)}</div></div>
              <div className="bg-gray-50 rounded-xl p-2"><div className="text-gray-400">Avg Margin</div><div className="font-bold text-emerald-600">{sp.avg_margin}%</div></div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-3">Customer Portfolio</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Total Assigned</span><span className="font-bold text-gray-800">{sp.customers_total}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Active This Month</span><span className="font-bold text-emerald-600">{sp.customers_active}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Overdue Accounts</span><span className="font-bold text-red-600">{sp.overdue_customers}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Oldest Overdue</span><span className="font-bold text-red-600">{sp.oldest_overdue} days</span></div>
            </div>
            <div className="mt-3 border-t border-gray-100 pt-3">
              <div className="text-xs text-gray-400 mb-2">Top Customers</div>
              {sp.top_customers.map((c,i)=><div key={i} className="text-xs text-gray-700 py-0.5">{i+1}. {c}</div>)}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-3">Top Products Sold</h3>
            {sp.top_products.map((p,i)=>(
              <div key={i} className="flex items-center gap-3 mb-2">
                <span className="text-xs font-bold text-gray-400 w-4">{i+1}</span>
                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="bg-sky-400 h-full rounded-full" style={{width:`${100-(i*20)}%`}} />
                </div>
                <span className="text-xs text-gray-700 w-40 truncate">{p}</span>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-3">Activity Summary</h3>
            <div className="grid grid-cols-2 gap-3">
              {[{l:"Calls Made",v:sp.calls_made,c:"bg-sky-50 text-sky-700"},{l:"Pending Follow-ups",v:sp.followups_pending,c:"bg-orange-50 text-orange-700"},{l:"Remarks Added",v:sp.remarks_added,c:"bg-violet-50 text-violet-700"},{l:"MoM Growth",v:`${sp.mom_growth>0?"+":""}${sp.mom_growth}%`,c:sp.mom_growth>=0?"bg-emerald-50 text-emerald-700":"bg-red-50 text-red-700"}].map((m,i)=>(
                <div key={i} className={`${m.c} rounded-xl p-3 text-center`}>
                  <div className="text-xs font-medium opacity-80">{m.l}</div>
                  <div className="text-xl font-black mt-0.5">{m.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Sales Dashboard — Cost Centres</h2>
          <p className="text-xs text-gray-500 mt-0.5">{salespeople.length} salespeople · {fmtL(total_sales)} MTD · Click a card for details</p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KpiCard label="Total MTD Sales" value={fmtL(total_sales)} accent="sky" icon="📈" trend={-5} />
        <KpiCard label="Total Collected" value={fmtL(total_collected)} sub={`vs ₹${fmt(total_target/100000)}L target`} accent="emerald" icon="💰" />
        <KpiCard label="Sales Achievement" value={`${pct(total_sales,total_target)}%`} accent="violet" icon="🎯" />
        <KpiCard label="Active Salespeople" value={salespeople.length} sub="All branches" accent="indigo" icon="👤" />
      </div>

      {/* Leaderboard */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-800 mb-1">🏆 Salesperson Leaderboard — June 2026</h3>
        <p className="text-xs text-gray-400 mb-4">Click any row to view full cost centre report</p>
        <div className="space-y-3">
          {[...salespeople].sort((a,b)=>b.mtd_sales-a.mtd_sales).map((sp,i)=>{
            const sPct = pct(sp.mtd_sales,sp.target_mtd);
            const cPct = pct(sp.collected_mtd,sp.collection_target);
            return (
              <div key={sp.id} onClick={()=>setDetailView(sp)}
                className="flex items-center gap-4 p-4 rounded-2xl border border-gray-100 hover:border-sky-200 hover:bg-sky-50/40 cursor-pointer transition-all">
                <span className="text-2xl w-8 text-center flex-shrink-0">{["🥇","🥈","🥉"][i]||`#${i+1}`}</span>
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${sp.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>{sp.avatar}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-gray-900">{sp.name}</span>
                    <BranchBadge b={sp.branch} />
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${sp.mom_growth>=0?"bg-emerald-100 text-emerald-700":"bg-red-100 text-red-700"}`}>{sp.mom_growth>0?"+":""}{sp.mom_growth}% MoM</span>
                  </div>
                  <div className="flex gap-4 mt-1.5 flex-wrap">
                    <div className="flex items-center gap-1">
                      <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden"><div className="bg-sky-500 h-full rounded-full" style={{width:`${sPct}%`}} /></div>
                      <span className="text-xs text-sky-600 font-semibold">{sPct}% sales</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden"><div className="bg-emerald-500 h-full rounded-full" style={{width:`${cPct}%`}} /></div>
                      <span className="text-xs text-emerald-600 font-semibold">{cPct}% collect</span>
                    </div>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-lg font-black text-gray-900">{fmtL(sp.mtd_sales)}</div>
                  <div className="text-xs text-gray-400">{sp.invoices_mtd} invoices</div>
                </div>
                <span className="text-gray-300 text-lg">›</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Side by side mini comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {salespeople.map(sp=>(
          <div key={sp.id} onClick={()=>setDetailView(sp)} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:border-sky-200 hover:shadow-md cursor-pointer transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${sp.color} flex items-center justify-center text-white font-bold text-sm`}>{sp.avatar}</div>
              <div><div className="font-bold text-gray-800 text-sm">{sp.name}</div><BranchBadge b={sp.branch}/></div>
            </div>
            <div className="mb-3"><MiniBar data={sp.monthly} color="bg-sky-400" /></div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div><div className="text-gray-400">MTD Sales</div><div className="font-bold text-gray-800">{fmtL(sp.mtd_sales)}</div></div>
              <div><div className="text-gray-400">Customers</div><div className="font-bold text-gray-800">{sp.customers_active}/{sp.customers_total}</div></div>
              <div><div className="text-gray-400">Calls</div><div className="font-bold text-sky-600">{sp.calls_made}</div></div>
              <div><div className="text-gray-400">Pending FU</div><div className={`font-bold ${sp.followups_pending>5?"text-red-600":sp.followups_pending>2?"text-orange-500":"text-gray-800"}`}>{sp.followups_pending}</div></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── INVENTORY ────────────────────────────────────────────────────────────────
function Inventory({ branch, userRole }) {
  const [view, setView] = useState("dashboard");
  const [selItem, setSelItem] = useState(null);
  const [catFilter, setCatFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const cats = ["All",...new Set(INVENTORY.map(i=>i.cat))];
  const getQ = item => branch==="both"?item.mumbai+item.gujarat:branch==="mumbai"?item.mumbai:item.gujarat;
  const filtered = INVENTORY.filter(i=>{
    const q=getQ(i); const h=stockH(q,i.reorder);
    if(catFilter!=="All"&&i.cat!==catFilter) return false;
    if(statusFilter==="Low"&&h.label!=="Low Stock") return false;
    if(statusFilter==="Dead"&&i.lastSold<30) return false;
    if(statusFilter==="Expiry"&&expDays(i.expiry)>=180) return false;
    return true;
  });
  const totalVal = INVENTORY.reduce((a,i)=>a+getQ(i)*i.cost,0);
  const low = INVENTORY.filter(i=>getQ(i)<=i.reorder).length;
  const dead = INVENTORY.filter(i=>i.lastSold>30).length;
  const nearExp = INVENTORY.filter(i=>expDays(i.expiry)<180).length;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div><h2 className="text-xl font-bold text-gray-900">Inventory Management</h2><p className="text-xs text-gray-400 mt-0.5">Last stock PDF: Today 09:32</p></div>
        <div className="flex gap-2 flex-wrap">
          {[["dashboard","📊 Dashboard"],["stock","📦 Stock Table"],["upload","📥 Upload"],["alerts","🔔 Alerts"]].map(([v,l])=>(
            <button key={v} onClick={()=>setView(v)} className={`text-xs px-3 py-2 rounded-xl font-semibold transition-all ${view===v?"bg-sky-600 text-white":"bg-white text-gray-600 border border-gray-200 hover:border-sky-300"}`}>{l}</button>
          ))}
        </div>
      </div>

      {view==="dashboard" && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <KpiCard label="Inventory Value" value={fmtL(totalVal)} sub="At cost" accent="violet" icon="💰" />
            <KpiCard label="Total SKUs" value={INVENTORY.length} sub="Active products" accent="sky" icon="📦" onClick={()=>setView("stock")} />
            <KpiCard label="Low / Out of Stock" value={`${low} SKUs`} sub="Need reorder" accent="red" icon="⚠️" onClick={()=>{setStatusFilter("Low");setView("stock");}} />
            <KpiCard label="Near Expiry" value={`${nearExp} SKUs`} sub="< 6 months" accent="amber" icon="📅" onClick={()=>{setStatusFilter("Expiry");setView("stock");}} />
          </div>
          {branch==="both" && (
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800 mb-4">Branch Stock Comparison</h3>
              <div className="space-y-2.5">
                {INVENTORY.slice(0,8).map((item,i)=>{
                  const tot=item.mumbai+item.gujarat;
                  const mp=tot>0?(item.mumbai/tot)*100:50;
                  return (
                    <div key={i} className="flex items-center gap-3">
                      <span className="text-xs text-gray-600 w-36 truncate">{item.name.split(" ").slice(0,3).join(" ")}</span>
                      <div className="flex-1 h-5 rounded-full overflow-hidden flex text-[10px] font-bold">
                        <div className="bg-sky-400 flex items-center justify-center text-white" style={{width:`${mp}%`}}>{item.mumbai>20?item.mumbai:""}</div>
                        <div className="bg-emerald-400 flex items-center justify-center text-white flex-1">{item.gujarat>20?item.gujarat:""}</div>
                      </div>
                      <span className="text-xs text-gray-500 w-14 text-right">{tot} total</span>
                    </div>
                  );
                })}
              </div>
              <div className="flex gap-4 mt-3"><span className="flex items-center gap-1 text-xs text-gray-400"><span className="w-2.5 h-2.5 bg-sky-400 rounded-sm inline-block"/>Mumbai</span><span className="flex items-center gap-1 text-xs text-gray-400"><span className="w-2.5 h-2.5 bg-emerald-400 rounded-sm inline-block"/>Gujarat</span></div>
            </div>
          )}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800 mb-3">🔴 Dead Stock</h3>
              {INVENTORY.filter(i=>i.lastSold>30).map((item,i)=>(
                <div key={i} className={`p-3 rounded-xl flex items-center gap-3 mb-2 ${item.lastSold>60?"bg-red-50":"bg-orange-50"}`}>
                  <span>{item.lastSold>60?"🔴":"🟠"}</span>
                  <div className="flex-1 min-w-0"><div className="text-sm font-semibold text-gray-800 truncate">{item.name}</div><div className="text-xs text-gray-500">{getQ(item)} units · {fmtL(getQ(item)*item.cost)} locked</div></div>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${item.lastSold>60?"bg-red-100 text-red-700":"bg-orange-100 text-orange-700"}`}>{item.lastSold}d idle</span>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800 mb-3">📅 Expiry Monitor</h3>
              {[...INVENTORY].sort((a,b)=>expDays(a.expiry)-expDays(b.expiry)).slice(0,5).map((item,i)=>{
                const d=expDays(item.expiry);
                return (
                  <div key={i} className={`p-3 rounded-xl flex items-center gap-3 mb-2 ${expColor(item.expiry)}`}>
                    <span>{d<0?"💀":d<180?"⚠️":"🕐"}</span>
                    <div className="flex-1 min-w-0"><div className="text-sm font-semibold truncate">{item.name}</div><div className="text-xs opacity-70">{item.lot} · {getQ(item)} units</div></div>
                    <span className="text-xs font-bold">{d<0?"EXPIRED":`${d}d`}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">🤖 AI Inventory Insights</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {[
                {e:"🔴",t:"TiO2 (22+18=40 units) is below reorder level of 30/branch. Raise PO urgently — supplier is already on payment hold."},
                {e:"📉",t:"Chlorinated Rubber: sales fell from 18→4 units/month. ₹57k capital locked. Consider clearance or supplier return."},
                {e:"🔄",t:"Mumbai Epoxy Primer (180) vs Gujarat (95). Both healthy but Gujarat approaching reorder. Monitor next 2 weeks."},
                {e:"💰",t:"Alkyd Enamel White has highest volume (550 units) and 37.9% margin. Prioritise promotion to increase turnover."},
                {e:"⚠️",t:"Bituminous Coating expiry in Nov 2026 — only 22 units remain but 67 days no sale. Clearance sale recommended."},
                {e:"🏆",t:"Epoxy Primer + Polyurethane Topcoat together = 58% of revenue. Ensure stock never drops below 2x reorder level."},
              ].map((ins,i)=>(
                <div key={i} className="flex items-start gap-2 bg-sky-50 rounded-xl p-3 text-sm text-gray-700"><span className="flex-shrink-0 mt-0.5">{ins.e}</span><span>{ins.t}</span></div>
              ))}
            </div>
          </div>
        </>
      )}

      {view==="stock" && (
        <>
          <div className="flex flex-wrap gap-2">
            {cats.map(c=><button key={c} onClick={()=>setCatFilter(c)} className={`text-xs px-3 py-1.5 rounded-full font-medium ${catFilter===c?"bg-sky-600 text-white":"bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{c}</button>)}
            <div className="ml-auto flex gap-2">
              {[["All","All"],["Low","Low Stock"],["Dead","Dead Stock"],["Expiry","Near Expiry"]].map(([v,l])=><button key={v} onClick={()=>setStatusFilter(v)} className={`text-xs px-3 py-1.5 rounded-full font-medium ${statusFilter===v?"bg-orange-500 text-white":"bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{l}</button>)}
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
            <table className="w-full text-sm min-w-[900px]">
              <thead className="bg-gray-50 text-xs text-gray-500 uppercase">
                <tr>{["Product","Cat","Mum","Guj","Total","Reorder","Status","Last Sold","Margin","Expiry","Trend",""].map(h=><th key={h} className="px-3 py-2.5 text-left font-semibold">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((item,i)=>{
                  const q=getQ(item); const h=stockH(q,item.reorder); const d=expDays(item.expiry); const margin=(((item.mrp-item.cost)/item.mrp)*100).toFixed(1);
                  return (
                    <tr key={i} className="hover:bg-sky-50/30 cursor-pointer" onClick={()=>setSelItem(item)}>
                      <td className="px-3 py-2.5"><div className="font-semibold text-gray-800">{item.name}</div><div className="text-[10px] text-gray-400">{item.lot}</div></td>
                      <td className="px-3 py-2.5"><span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{item.cat}</span></td>
                      <td className="px-3 py-2.5 font-bold"><span className={item.mumbai<=item.reorder?"text-red-600":"text-gray-800"}>{item.mumbai}</span></td>
                      <td className="px-3 py-2.5 font-bold"><span className={item.gujarat<=item.reorder?"text-red-600":"text-gray-800"}>{item.gujarat}</span></td>
                      <td className="px-3 py-2.5 font-black text-gray-900">{q}</td>
                      <td className="px-3 py-2.5 text-gray-500">{item.reorder}</td>
                      <td className="px-3 py-2.5"><span className={`text-xs px-2 py-0.5 rounded-full font-medium ${h.color}`}>{h.label}</span></td>
                      <td className="px-3 py-2.5"><span className={`text-xs px-1.5 py-0.5 rounded-full ${item.lastSold>60?"bg-red-100 text-red-700":item.lastSold>30?"bg-orange-100 text-orange-700":"bg-green-100 text-green-700"}`}>{item.lastSold===0?"Today":`${item.lastSold}d`}</span></td>
                      <td className="px-3 py-2.5 font-semibold text-emerald-600">{margin}%</td>
                      <td className="px-3 py-2.5"><span className={`text-xs px-1.5 py-0.5 rounded-full ${expColor(item.expiry)}`}>{d<0?"Expired":`${Math.floor(d/30)}mo`}</span></td>
                      <td className="px-3 py-2.5 w-16"><div className="flex items-end gap-0.5 h-7">{item.trend.map((v,j)=><div key={j} className={`${h.bar} flex-1 rounded-sm`} style={{height:`${(v/Math.max(...item.trend))*24}px`}} />)}</div></td>
                      <td className="px-3 py-2.5"><button className="text-xs bg-sky-50 text-sky-600 px-2 py-1 rounded-lg">View</button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {view==="upload" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {(branch==="both"?["mumbai","gujarat"]:[branch]).map(b=>(
              <div key={b} className={`border-2 border-dashed rounded-2xl p-8 text-center ${b==="mumbai"?"border-sky-200 hover:border-sky-400 bg-sky-50/30":"border-emerald-200 hover:border-emerald-400 bg-emerald-50/30"} transition-all`}>
                <div className="text-4xl mb-2">{b==="mumbai"?"🏙️":"🏭"}</div>
                <div className="font-bold text-gray-700">{BRANCHES[b]} Branch</div>
                <p className="text-sm text-gray-500 mt-1">Drop daily stock PDF here</p>
                <div className="mt-3 inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 text-xs px-3 py-1.5 rounded-full">✓ Last upload: Today 09:{b==="mumbai"?"14":"32"}</div>
                <div className="mt-3"><button className={`${b==="mumbai"?"bg-sky-600 hover:bg-sky-700":"bg-emerald-600 hover:bg-emerald-700"} text-white text-sm px-5 py-2 rounded-xl font-semibold transition-colors`}>Browse PDF</button></div>
              </div>
            ))}
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-sm text-amber-900">
            <div className="font-bold mb-2">📋 PDF Format Guidelines</div>
            <div className="grid grid-cols-2 gap-2 text-xs text-amber-700">
              {["Product Name column (required)","Quantity column (required)","Lot Number (for batch tracking)","Expiry Date (for expiry alerts)","Warehouse Location (optional)","Unit of measurement (optional)"].map((g,i)=><div key={i}>✓ {g}</div>)}
            </div>
          </div>
        </div>
      )}

      {view==="alerts" && (
        <div className="space-y-3">
          {[
            {t:"Critical",items:INVENTORY.filter(i=>getQ(i)===0),label:"Out of Stock",color:"border-red-200 bg-red-50",icon:"🚨",badge:"bg-red-100 text-red-700"},
            {t:"Warning",items:INVENTORY.filter(i=>getQ(i)>0&&getQ(i)<=i.reorder),label:"Low Stock",color:"border-orange-200 bg-orange-50",icon:"⚠️",badge:"bg-orange-100 text-orange-700"},
            {t:"Expiry",items:INVENTORY.filter(i=>expDays(i.expiry)<180),label:"Near Expiry",color:"border-yellow-200 bg-yellow-50",icon:"📅",badge:"bg-yellow-100 text-yellow-700"},
            {t:"Dead",items:INVENTORY.filter(i=>i.lastSold>30),label:"Dead Stock",color:"border-gray-200 bg-gray-50",icon:"🔴",badge:"bg-gray-100 text-gray-600"},
          ].map(group=>(group.items.length>0&&(
            <div key={group.t} className={`border rounded-2xl p-4 ${group.color}`}>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">{group.icon}</span>
                <span className="font-bold text-gray-800">{group.label}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ml-auto ${group.badge}`}>{group.items.length} SKUs</span>
              </div>
              <div className="space-y-1.5">
                {group.items.map((item,i)=>(
                  <div key={i} className="flex items-center gap-3 bg-white/70 rounded-xl px-3 py-2 text-sm">
                    <span className="font-semibold text-gray-800 flex-1">{item.name}</span>
                    <span className="text-gray-500 text-xs">M:{item.mumbai} / G:{item.gujarat}</span>
                    {group.t==="Expiry"&&<span className="text-xs text-orange-700 font-medium">{expDays(item.expiry)}d</span>}
                    {group.t==="Dead"&&<span className="text-xs text-gray-600 font-medium">{item.lastSold}d idle</span>}
                  </div>
                ))}
              </div>
            </div>
          )))}
        </div>
      )}

      {selItem && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={()=>setSelItem(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6" onClick={e=>e.stopPropagation()}>
            <div className="flex justify-between mb-4">
              <div><h3 className="font-bold text-gray-900 text-lg">{selItem.name}</h3><p className="text-xs text-gray-400">{selItem.cat} · {selItem.unit} · {selItem.lot}</p></div>
              <button onClick={()=>setSelItem(null)} className="text-gray-300 hover:text-gray-600 text-xl font-bold">✕</button>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-sky-50 rounded-xl p-3 text-center"><div className="text-xs text-sky-600">Mumbai</div><div className="text-2xl font-black text-sky-800">{selItem.mumbai}</div></div>
              <div className="bg-emerald-50 rounded-xl p-3 text-center"><div className="text-xs text-emerald-600">Gujarat</div><div className="text-2xl font-black text-emerald-800">{selItem.gujarat}</div></div>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-4 text-xs">
              <div className="bg-gray-50 rounded-xl p-2.5 text-center"><div className="text-gray-400">MRP</div><div className="font-bold text-gray-800">₹{fmt(selItem.mrp)}</div></div>
              <div className="bg-gray-50 rounded-xl p-2.5 text-center"><div className="text-gray-400">Cost</div><div className="font-bold text-gray-800">₹{fmt(selItem.cost)}</div></div>
              <div className="bg-emerald-50 rounded-xl p-2.5 text-center"><div className="text-emerald-600">Margin</div><div className="font-bold text-emerald-700">{(((selItem.mrp-selItem.cost)/selItem.mrp)*100).toFixed(1)}%</div></div>
            </div>
            <div className={`rounded-xl p-3 mb-4 text-xs text-center ${expColor(selItem.expiry)}`}>
              <div className="font-semibold">Expiry: {selItem.expiry}</div><div className="mt-0.5">{expDays(selItem.expiry)} days remaining</div>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 mb-4">
              <div className="text-xs text-gray-400 mb-2">6-Month Sales Trend</div>
              <div className="flex items-end gap-1 h-10">
                {selItem.trend.map((v,i)=><div key={i} className="bg-sky-400 flex-1 rounded-sm" style={{height:`${(v/Math.max(...selItem.trend))*36}px`}} />)}
              </div>
              <div className="text-xs text-gray-400 mt-1">Last sold: {selItem.lastSold===0?"Today":`${selItem.lastSold} days ago`}</div>
            </div>
            {userRole==="accounts" && (
              <div className="grid grid-cols-2 gap-2">
                <div><label className="text-xs text-gray-500">Mumbai Qty</label><input type="number" defaultValue={selItem.mumbai} className="w-full mt-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300" /></div>
                <div><label className="text-xs text-gray-500">Gujarat Qty</label><input type="number" defaultValue={selItem.gujarat} className="w-full mt-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-300" /></div>
                <button className="col-span-2 bg-sky-600 text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-sky-700 mt-1">Save Changes</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── RECEIVABLES ──────────────────────────────────────────────────────────────
function Receivables({ branch, userRole, userId }) {
  const [filter, setFilter] = useState("All");
  const [sel, setSel] = useState(null);
  const salesUserId = userId;
  const salesUser = USERS.find(u=>u.id===salesUserId);
  const salesName = salesUser ? `${salesUser.name.split(" ")[0]}` : "";
  const custs = useMemo(()=>{
    let c = branch==="both"?CUSTOMERS:CUSTOMERS.filter(c=>c.branch===branch);
    if(userRole==="sales") c=c.filter(c=>c.salesperson.split(" ")[0]===salesName||(salesUser&&c.salesperson.includes(salesUser.name.split(" ")[0])));
    if(filter!=="All") c=c.filter(c=>c.status===filter);
    return c;
  },[branch,filter,userRole,salesName,salesUser]);
  return (
    <div className="space-y-4">
      <div className="flex justify-between flex-wrap gap-2 items-start">
        <div><h2 className="text-xl font-bold text-gray-900">Receivables CRM</h2><p className="text-xs text-gray-400">{custs.length} accounts · {fmtL(custs.reduce((a,c)=>a+c.outstanding,0))}</p></div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {["All","Not Contacted","Called","Payment Promised","Part Payment Received","Dispute","Escalated"].map(s=>(
          <button key={s} onClick={()=>setFilter(s)} className={`text-xs px-3 py-1.5 rounded-full font-medium ${filter===s?"bg-sky-600 text-white":"bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{s}</button>
        ))}
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
        <table className="w-full text-sm min-w-[700px]">
          <thead className="bg-gray-50 text-xs text-gray-500 uppercase">
            <tr>{["Customer","Branch","Salesperson","Outstanding","Overdue","Status",""].map(h=><th key={h} className="px-4 py-2.5 text-left font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {custs.map((c,i)=>(
              <tr key={i} className="hover:bg-sky-50/30 cursor-pointer" onClick={()=>setSel(c)}>
                <td className="px-4 py-3"><div className="font-semibold text-gray-800">{c.name}</div><div className="text-xs text-gray-400">{c.city}</div></td>
                <td className="px-4 py-3"><BranchBadge b={c.branch}/></td>
                <td className="px-4 py-3 text-xs text-gray-600">{c.salesperson}</td>
                <td className="px-4 py-3"><div className="font-bold text-gray-900">{fmtL(c.outstanding)}</div><div className="text-xs text-gray-400">Lmt:{fmtL(c.creditLimit)}</div></td>
                <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full border ${overdueColor(c.overdueDays)}`}>{c.overdueDays>0?`${c.overdueDays}d`:"Current"}</span></td>
                <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-medium ${sColor(c.status)}`}>{c.status}</span></td>
                <td className="px-4 py-3"><div className="flex gap-1"><button onClick={e=>e.stopPropagation()} className="bg-sky-100 text-sky-700 text-xs px-2 py-1 rounded-lg">📞</button><button onClick={e=>e.stopPropagation()} className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-lg">💬</button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {sel && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-4" onClick={()=>setSel(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6" onClick={e=>e.stopPropagation()}>
            <div className="flex justify-between mb-4"><div><h3 className="font-bold text-lg text-gray-900">{sel.name}</h3><p className="text-xs text-gray-400">{sel.city} · {sel.phone}</p></div><button onClick={()=>setSel(null)} className="text-gray-300 hover:text-gray-600 text-xl font-bold">✕</button></div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-sky-50 rounded-xl p-3 text-center"><div className="text-xs text-sky-600">Outstanding</div><div className="text-xl font-black text-sky-800">{fmtL(sel.outstanding)}</div></div>
              <div className={`${overdueColor(sel.overdueDays)} border rounded-xl p-3 text-center`}><div className="text-xs">Overdue</div><div className="text-xl font-black">{sel.overdueDays>0?`${sel.overdueDays}d`:"Current"}</div></div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-xl p-3 text-xs text-gray-700 mb-3">
              <div className="font-semibold text-green-800 mb-1">📱 WhatsApp Template</div>
              Dear {sel.name.split(" ")[0]}, ₹{fmt(sel.outstanding)} is outstanding on your account with Vastani Chemicals. Request payment at your earliest convenience. Thank you.
            </div>
            <button className="w-full bg-green-500 text-white text-sm py-2.5 rounded-xl font-semibold hover:bg-green-600 mb-3">Open in WhatsApp</button>
            <div className="flex gap-2">
              <select className="flex-1 border border-gray-200 rounded-xl text-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-300">
                {["Not Contacted","Called","Payment Promised","Part Payment Received","Payment Received","Dispute","Escalated"].map(s=><option key={s}>{s}</option>)}
              </select>
              <button className="bg-sky-600 text-white px-4 py-2 rounded-xl text-sm font-semibold">Update</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── SIMPLE STUBS ─────────────────────────────────────────────────────────────
function Payables({branch}){
  const sups=branch==="both"?SUPPLIERS:SUPPLIERS.filter(s=>s.branch===branch||s.branch==="both");
  return(
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-900">Payables</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KpiCard label="Total Payables" value={fmtL(sups.reduce((a,s)=>a+s.outstanding,0))} accent="amber" icon="📤"/>
        <KpiCard label="Overdue" value={fmtL(sups.filter(s=>s.dueDays<0).reduce((a,s)=>a+s.outstanding,0))} accent="red" icon="⚠️"/>
        <KpiCard label="Due This Week" value={fmtL(1200000)} accent="violet" icon="📅"/>
        <KpiCard label="Suppliers" value={sups.length} accent="sky" icon="🏭"/>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
        <table className="w-full text-sm min-w-[600px]">
          <thead className="bg-gray-50 text-xs text-gray-500 uppercase"><tr>{["Supplier","Branch","Outstanding","Due","Priority","Status"].map(h=><th key={h} className="px-4 py-2.5 text-left font-semibold">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-gray-50">
            {sups.map((s,i)=>(
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-semibold text-gray-800">{s.name}</td>
                <td className="px-4 py-3"><BranchBadge b={s.branch}/></td>
                <td className="px-4 py-3 font-bold text-gray-900">{fmtL(s.outstanding)}</td>
                <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full border ${overdueColor(-s.dueDays)}`}>{s.dueDays<0?`${-s.dueDays}d overdue`:`${s.dueDays}d left`}</span></td>
                <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-medium ${s.priority==="High"?"bg-red-100 text-red-700":s.priority==="Medium"?"bg-yellow-100 text-yellow-700":"bg-gray-100 text-gray-600"}`}>{s.priority}</span></td>
                <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-medium ${s.status==="Overdue"?"bg-red-100 text-red-700":s.status==="Scheduled"?"bg-blue-100 text-blue-700":"bg-gray-100 text-gray-600"}`}>{s.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PDCTracker({branch}){
  const pdcs=branch==="both"?PDC_DATA:PDC_DATA.filter(p=>p.branch===branch);
  return(
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-900">PDC Tracker</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KpiCard label="PDC Pending" value={fmtL(pdcs.filter(p=>p.status==="Pending").reduce((a,p)=>a+p.amount,0))} accent="sky" icon="📑"/>
        <KpiCard label="Returned" value={fmtL(pdcs.filter(p=>p.status==="Returned").reduce((a,p)=>a+p.amount,0))} accent="red" icon="🔄"/>
        <KpiCard label="Total Cheques" value={pdcs.length} accent="violet" icon="🧾"/>
        <KpiCard label="Due This Week" value={fmtL(590000)} accent="amber" icon="📅"/>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
        <table className="w-full text-sm min-w-[600px]">
          <thead className="bg-gray-50 text-xs text-gray-500 uppercase"><tr>{["Customer","Branch","Cheque","Bank","Due","Amount","Status"].map(h=><th key={h} className="px-4 py-2.5 text-left font-semibold">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-gray-50">
            {pdcs.map((p,i)=>(
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-semibold text-gray-800">{p.customer}</td>
                <td className="px-4 py-3"><BranchBadge b={p.branch}/></td>
                <td className="px-4 py-3 font-mono text-xs text-gray-600">{p.cheque}</td>
                <td className="px-4 py-3 text-gray-600">{p.bank}</td>
                <td className="px-4 py-3 text-gray-700">{p.dueDate}</td>
                <td className="px-4 py-3 font-bold text-gray-900">{fmtL(p.amount)}</td>
                <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full font-medium ${p.status==="Cleared"?"bg-emerald-100 text-emerald-700":p.status==="Returned"?"bg-red-100 text-red-700":"bg-yellow-100 text-yellow-700"}`}>{p.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function FileUpload({branch,user}){
  const [drag,setDrag]=useState(null);
  const types=["Sales Register","Purchase Register","Receivables Outstanding","Payables Outstanding"];
  return(
    <div className="space-y-5">
      <h2 className="text-xl font-bold text-gray-900">File Upload</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-gray-700">📊 Tally Excel Exports</h3>
          {types.map(t=>(
            <div key={t} onDragOver={e=>{e.preventDefault();setDrag(t);}} onDragLeave={()=>setDrag(null)} onDrop={e=>{e.preventDefault();setDrag(null);}}
              className={`border-2 border-dashed rounded-2xl p-4 flex items-center gap-3 transition-all ${drag===t?"border-sky-400 bg-sky-50":"border-gray-200 hover:border-sky-200 bg-gray-50"}`}>
              <span className="text-2xl">📊</span>
              <div className="flex-1 min-w-0"><div className="font-semibold text-sm text-gray-800">{t}</div><div className="text-xs text-gray-400 truncate">Last: Jun_2026.xlsx</div></div>
              <button className="bg-sky-100 text-sky-700 text-xs px-3 py-1.5 rounded-xl font-medium">Upload</button>
            </div>
          ))}
        </div>
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-gray-700">📄 Daily Stock PDFs</h3>
          {(user.branch==="both"?["mumbai","gujarat"]:[user.branch]).map(b=>(
            <div key={b} onDragOver={e=>{e.preventDefault();setDrag(b+"p");}} onDragLeave={()=>setDrag(null)} onDrop={e=>{e.preventDefault();setDrag(null);}}
              className={`border-2 border-dashed rounded-2xl p-4 flex items-center gap-3 transition-all ${drag===b+"p"?"border-emerald-400 bg-emerald-50":"border-gray-200 hover:border-emerald-200 bg-gray-50"}`}>
              <span className="text-2xl">{b==="mumbai"?"🏙️":"🏭"}</span>
              <div className="flex-1"><div className="font-semibold text-sm text-gray-800">{BRANCHES[b]} Stock PDF</div><div className="text-xs text-gray-400">✅ Today 09:{b==="mumbai"?"14":"32"}</div></div>
              <button className="bg-emerald-100 text-emerald-700 text-xs px-3 py-1.5 rounded-xl font-medium">Upload PDF</button>
            </div>
          ))}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-800">
            <div className="font-bold mb-1.5">PDF Requirements</div>
            {["Product Name + Qty (required)","Lot No. for batch tracking","Expiry Date for expiry alerts","One PDF per branch per day"].map((g,i)=><div key={i} className="text-amber-700">✓ {g}</div>)}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── NAV ──────────────────────────────────────────────────────────────────────
const NAV_OWNER   = [{id:"owner",l:"Dashboard",i:"🏠"},{id:"sales_cc",l:"Sales / Cost Centres",i:"📊"},{id:"inventory",l:"Inventory",i:"📦"},{id:"receivables",l:"Receivables CRM",i:"📋"},{id:"payables",l:"Payables",i:"📤"},{id:"pdc",l:"PDC Tracker",i:"📑"},{id:"upload",l:"File Upload",i:"📂"}];
const NAV_ACCOUNTS= [{id:"upload",l:"File Upload",i:"📂"},{id:"inventory",l:"Inventory",i:"📦"},{id:"receivables",l:"Receivables",i:"📋"},{id:"payables",l:"Payables",i:"📤"},{id:"pdc",l:"PDC Tracker",i:"📑"}];
const NAV_SALES   = [{id:"sales_cc",l:"My Performance",i:"📊"},{id:"receivables",l:"My Customers",i:"📋"}];

// ─── ONLINE INDICATOR ─────────────────────────────────────────────────────────
function OnlineBar({user}){
  const others = USERS.filter(u=>u.id!==user.id).slice(0,4);
  return(
    <div className="flex items-center gap-1">
      <span className="text-[10px] text-gray-400 mr-1 hidden sm:block">Online:</span>
      {others.map((u,i)=>(
        <div key={u.id} title={u.name} style={{marginLeft:i>0?"-4px":"0"}}
          className={`w-6 h-6 rounded-full bg-gradient-to-br ${u.color} flex items-center justify-center text-white text-[9px] font-bold border-2 border-white shadow-sm`}>{u.avatar}</div>
      ))}
      <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse ml-1.5" title="Live" />
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App(){
  const [user,setUser]=useState(null);
  const [active,setActive]=useState("owner");
  const [branch,setBranch]=useState("both");
  const [sidebar,setSidebar]=useState(false);

  const handleLogin=(u)=>{setUser(u);setBranch(u.branch);setActive(u.role==="accounts"?"upload":u.role==="sales"?"sales_cc":"owner");};

  if(!user) return <Login onLogin={handleLogin}/>;

  const nav=user.role==="accounts"?NAV_ACCOUNTS:user.role==="sales"?NAV_SALES:NAV_OWNER;

  const Page=()=>{
    const p={branch,userRole:user.role,userId:user.id,user};
    switch(active){
      case "owner": return <OwnerDashboard {...p}/>;
      case "sales_cc": return <SalesDashboard {...p}/>;
      case "inventory": return <Inventory {...p}/>;
      case "receivables": return <Receivables {...p}/>;
      case "payables": return <Payables {...p}/>;
      case "pdc": return <PDCTracker {...p}/>;
      case "upload": return <FileUpload {...p}/>;
      default: return <OwnerDashboard {...p}/>;
    }
  };

  return(
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-56 bg-white border-r border-gray-100 flex flex-col transition-transform ${sidebar?"translate-x-0":"-translate-x-full lg:translate-x-0"}`}>
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-400 flex items-center justify-center text-white font-black text-sm flex-shrink-0">V</div>
            <div><div className="font-black text-gray-900 text-sm">Vastani ERP</div><div className="text-[10px] text-gray-400">Chemicals & Paints</div></div>
          </div>
        </div>
        {user.branch==="both" && (
          <div className="px-3 pt-3">
            <div className="text-[10px] text-gray-400 uppercase font-semibold mb-1.5 px-1">Branch</div>
            <BranchToggle branch={branch} setBranch={setBranch} userBranch={user.branch}/>
          </div>
        )}
        <nav className="flex-1 p-2.5 space-y-0.5 overflow-y-auto mt-2">
          {nav.map(n=>(
            <button key={n.id} onClick={()=>{setActive(n.id);setSidebar(false);}}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left ${active===n.id?"bg-sky-600 text-white shadow-sm":"text-gray-600 hover:bg-gray-50"}`}>
              <span>{n.i}</span><span>{n.l}</span>
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-gray-100">
          <div className="flex items-center gap-2 px-1">
            <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${user.color} flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0`}>{user.avatar}</div>
            <div className="flex-1 min-w-0"><div className="text-xs font-bold text-gray-800 truncate">{user.name.split(" ")[0]}</div><div className="text-[10px] text-gray-400 capitalize">{user.role} · {user.branch==="both"?"All":BRANCHES[user.branch]||user.branch}</div></div>
            <button onClick={()=>setUser(null)} className="text-gray-300 hover:text-red-400 text-xs p-1" title="Switch user">⇄</button>
          </div>
        </div>
      </aside>
      {sidebar&&<div className="fixed inset-0 bg-black/30 z-30 lg:hidden" onClick={()=>setSidebar(false)}/>}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-100 px-4 py-2.5 flex items-center gap-3">
          <button onClick={()=>setSidebar(!sidebar)} className="lg:hidden text-gray-400 p-1">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
          <div className="flex-1 max-w-xs hidden sm:block">
            <input placeholder="Search customer, product, invoice…" className="w-full pl-4 pr-3 py-1.5 text-xs border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-sky-300"/>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <OnlineBar user={user}/>
            <span className="text-xs text-gray-400 hidden sm:block">Jun 18, 2026</span>
            {user.branch!=="both"&&<BranchBadge b={user.branch}/>}
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 lg:p-5"><Page/></main>
      </div>
    </div>
  );
}
