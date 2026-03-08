import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell
} from 'recharts';
import {
  Factory, Database, FileSpreadsheet, TrendingDown, AlertTriangle,
  Settings, Activity, DollarSign, Layers, ArrowRight, CheckCircle2,
  BarChart3, PieChart as PieChartIcon, LineChart as LineChartIcon,
  Cpu, HardHat, Truck, Zap, Droplets, Receipt
} from 'lucide-react';

// --- Reusable Layout Components ---

const SlideLayout = ({ title, children, subtitle }: { title: string, children: React.ReactNode, subtitle?: string }) => (
  <div className="flex flex-col h-full w-full max-w-7xl mx-auto p-8 md:p-12 lg:p-16">
    <div className="mb-8 md:mb-12">
      <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">{title}</h2>
      {subtitle && <p className="text-xl text-slate-500 mt-4">{subtitle}</p>}
    </div>
    <div className="flex-1 min-h-0">
      {children}
    </div>
  </div>
);

const SplitLayout = ({ left, right }: { left: React.ReactNode, right: React.ReactNode }) => (
  <div className="flex flex-col lg:flex-row gap-8 h-full">
    <div className="flex-1 flex flex-col justify-center">
      {left}
    </div>
    <div className="flex-1 flex flex-col justify-center relative">
      {right}
    </div>
  </div>
);

const InsightList = ({ items }: { items: { icon: React.ReactNode, text: string }[] }) => (
  <ul className="space-y-6">
    {items.map((item, i) => (
      <li key={i} className="flex items-start gap-4">
        <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg shrink-0">
          {item.icon}
        </div>
        <p className="text-lg text-slate-700 leading-relaxed pt-1">{item.text}</p>
      </li>
    ))}
  </ul>
);

// --- Slides ---

const Slide1 = () => (
  <div className="h-full w-full flex flex-col items-center justify-center bg-slate-900 text-white p-12 relative overflow-hidden">
    {/* Background Image */}
    <div 
      className="absolute inset-0 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1530037335614-e68828dcf258?auto=format&fit=crop&q=80&w=2070')" }}
    />
    {/* Dark Overlay */}
    <div className="absolute inset-0 bg-slate-900/80 mix-blend-multiply" />
    <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/70 to-slate-900/90" />
    
    <div className="z-10 text-center max-w-5xl flex flex-col items-center">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 backdrop-blur-md border border-slate-600/50 text-slate-300 font-medium text-sm mb-8 tracking-wide">
        <Activity className="w-4 h-4 text-emerald-400" /> Plant Intelligence Solutions
      </div>
      
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight text-white drop-shadow-lg">
        Custom MIS & Plant <br />
        <span className="text-emerald-400">Intelligence System</span>
      </h1>
      
      <p className="text-xl md:text-2xl text-slate-300 font-light mb-12 drop-shadow-md">
        For rPET Manufacturing Companies
      </p>

      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {[
          { icon: <Factory className="w-4 h-4" />, text: "Production" },
          { icon: <TrendingDown className="w-4 h-4" />, text: "Yield" },
          { icon: <Zap className="w-4 h-4" />, text: "Power" },
          { icon: <Layers className="w-4 h-4" />, text: "Inventory" },
          { icon: <BarChart3 className="w-4 h-4" />, text: "Profit" }
        ].map((badge, i) => (
          <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/40 backdrop-blur-sm border border-slate-600/30 text-slate-300 text-sm font-medium">
            <span className="text-emerald-400">{badge.icon}</span>
            {badge.text}
          </div>
        ))}
      </div>

      <p className="text-sm font-semibold tracking-widest text-slate-400 uppercase mt-8">
        Presented by Webwise Solution
      </p>
    </div>
  </div>
);

const Slide2 = () => (
  <SlideLayout title="Reality of Manufacturing Operations Today">
    <SplitLayout
      left={
        <InsightList items={[
          { icon: <FileSpreadsheet />, text: "Fragmented data scattered across multiple manual Excel reports." },
          { icon: <Database />, text: "Isolated ERP data that is difficult to extract and analyze quickly." },
          { icon: <TrendingDown />, text: "Delayed financial insights leading to reactive rather than proactive decisions." }
        ]} />
      }
      right={
        <div className="grid grid-cols-2 gap-4 h-full max-h-[400px]">
          <div className="bg-red-50 border border-red-100 rounded-xl p-6 flex flex-col items-center justify-center text-center">
            <FileSpreadsheet className="w-12 h-12 text-red-400 mb-4" />
            <span className="font-semibold text-red-900">Manual Excel Hell</span>
          </div>
          <div className="bg-orange-50 border border-orange-100 rounded-xl p-6 flex flex-col items-center justify-center text-center">
            <Database className="w-12 h-12 text-orange-400 mb-4" />
            <span className="font-semibold text-orange-900">Siloed ERP Systems</span>
          </div>
          <div className="bg-amber-50 border border-amber-100 rounded-xl p-6 flex flex-col items-center justify-center text-center">
            <AlertTriangle className="w-12 h-12 text-amber-400 mb-4" />
            <span className="font-semibold text-amber-900">Unclear Production Costs</span>
          </div>
          <div className="bg-rose-50 border border-rose-100 rounded-xl p-6 flex flex-col items-center justify-center text-center">
            <TrendingDown className="w-12 h-12 text-rose-400 mb-4" />
            <span className="font-semibold text-rose-900">Weak Yield Tracking</span>
          </div>
        </div>
      }
    />
  </SlideLayout>
);

const Slide3 = () => {
  const data = [
    { name: 'Mon', inward: 4000, output: 2400 },
    { name: 'Tue', inward: 3000, output: 1398 },
    { name: 'Wed', inward: 2000, output: 9800 },
    { name: 'Thu', inward: 2780, output: 3908 },
    { name: 'Fri', inward: 1890, output: 4800 },
    { name: 'Sat', inward: 2390, output: 3800 },
    { name: 'Sun', inward: 3490, output: 4300 },
  ];

  return (
    <SlideLayout title="Why Production Data Consolidation Matters">
      <SplitLayout
        left={
          <InsightList items={[
            { icon: <Truck />, text: "Track Raw Material (RM) inward to ensure consistent supply chain flow." },
            { icon: <Factory />, text: "Monitor production output across different machine lines in real-time." },
            { icon: <Activity />, text: "Calculate precise yield percentages and identify process losses immediately." },
            { icon: <DollarSign />, text: "Determine accurate cost per kg to protect profit margins." }
          ]} />
        }
        right={
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 h-full flex flex-col">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">RM Inward vs Output (kg)</h3>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorInward" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#94a3b8" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorOutput" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Area type="monotone" dataKey="inward" stroke="#94a3b8" fillOpacity={1} fill="url(#colorInward)" name="RM Inward" />
                  <Area type="monotone" dataKey="output" stroke="#10b981" fillOpacity={1} fill="url(#colorOutput)" name="Production Output" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        }
      />
    </SlideLayout>
  );
};

const Slide4 = () => (
  <SlideLayout title="The Hidden Cost of Lack of Visibility">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 h-full content-center">
      {[
        { title: "Yield Loss", desc: "Undetected process inefficiencies leading to lower output per ton of RM.", icon: <TrendingDown className="w-8 h-8 text-rose-500" />, color: "border-rose-200 bg-rose-50" },
        { title: "Cost Leakage", desc: "Unmonitored power, chemical, and labor costs eating into your margins.", icon: <Droplets className="w-8 h-8 text-amber-500" />, color: "border-amber-200 bg-amber-50" },
        { title: "Delayed Payments", desc: "Poor receivable visibility causing working capital blockage.", icon: <Receipt className="w-8 h-8 text-orange-500" />, color: "border-orange-200 bg-orange-50" },
        { title: "Higher Interest", desc: "Increased bank borrowing to cover cash flow gaps from delayed receivables.", icon: <DollarSign className="w-8 h-8 text-red-500" />, color: "border-red-200 bg-red-50" }
      ].map((item, i) => (
        <div key={i} className={`rounded-2xl border p-8 flex flex-col items-center text-center ${item.color}`}>
          <div className="p-4 bg-white rounded-full shadow-sm mb-6">
            {item.icon}
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
          <p className="text-slate-600 leading-relaxed">{item.desc}</p>
        </div>
      ))}
    </div>
  </SlideLayout>
);

const Slide5 = () => (
  <SlideLayout title="Introducing Custom MIS Development">
    <SplitLayout
      left={
        <div className="space-y-8">
          <p className="text-2xl font-light text-slate-600 leading-relaxed">
            A <strong className="font-semibold text-slate-900">tailor-made plant intelligence system</strong> built specifically for each manufacturing plant.
          </p>
          <InsightList items={[
            { icon: <Settings />, text: "Custom-built for your specific machines, processes, and yield calculations." },
            { icon: <Layers />, text: "Sits on top of your existing ERP—no need to replace your current systems." },
            { icon: <Cpu />, text: "Consolidates production, cost, sales, and ERP data into a single command center." }
          ]} />
        </div>
      }
      right={
        <div className="relative h-full w-full flex items-center justify-center">
          <div className="absolute inset-0 bg-slate-100 rounded-full blur-3xl opacity-50"></div>
          <div className="relative z-10 grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100 flex flex-col items-center text-center transform -translate-y-4">
              <Database className="w-10 h-10 text-slate-400 mb-3" />
              <span className="font-medium text-slate-700">Existing ERP</span>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100 flex flex-col items-center text-center transform translate-y-4">
              <Factory className="w-10 h-10 text-slate-400 mb-3" />
              <span className="font-medium text-slate-700">Plant Floor Data</span>
            </div>
            <div className="col-span-2 bg-emerald-600 p-6 rounded-xl shadow-xl border border-emerald-500 flex flex-col items-center text-center text-white mt-4 relative">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex gap-8">
                <ArrowRight className="w-6 h-6 text-emerald-400 rotate-90" />
                <ArrowRight className="w-6 h-6 text-emerald-400 rotate-90" />
              </div>
              <Activity className="w-12 h-12 text-emerald-200 mb-3" />
              <span className="text-xl font-bold">Custom MIS Dashboard</span>
              <span className="text-emerald-100 text-sm mt-1">Unified Plant Intelligence</span>
            </div>
          </div>
        </div>
      }
    />
  </SlideLayout>
);

const Slide6 = () => {
  const steps = [
    { name: "RM Inward", icon: <Truck /> },
    { name: "Sorting", icon: <Layers /> },
    { name: "Washing", icon: <Droplets /> },
    { name: "Flakes Production", icon: <Settings /> },
    { name: "Chips / Fiber", icon: <Factory /> },
    { name: "Finished Product", icon: <CheckCircle2 /> }
  ];

  return (
    <SlideLayout title="Raw Material to Finished Product Tracking" subtitle="Monitor RM consumption, yield %, process loss %, and conversion efficiency at every stage.">
      <div className="h-full flex flex-col justify-center py-12">
        <div className="flex flex-wrap md:flex-nowrap items-center justify-between gap-4 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-200 -translate-y-1/2 z-0"></div>
          
          {steps.map((step, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center w-full md:w-auto">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-md mb-4 transition-transform hover:scale-110 ${
                i === 0 ? 'bg-slate-800 text-white' : 
                i === steps.length - 1 ? 'bg-emerald-600 text-white' : 
                'bg-white border-2 border-slate-200 text-slate-600'
              }`}>
                {step.icon}
              </div>
              <span className="text-sm font-semibold text-slate-700 text-center max-w-[100px]">{step.name}</span>
              
              {/* Mobile connector */}
              {i < steps.length - 1 && (
                <ArrowRight className="md:hidden w-6 h-6 text-slate-300 my-2 rotate-90" />
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
            <div className="text-sm text-slate-500 font-medium uppercase tracking-wider mb-1">Overall Yield</div>
            <div className="text-4xl font-bold text-slate-900">82.4<span className="text-2xl text-slate-500">%</span></div>
          </div>
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
            <div className="text-sm text-slate-500 font-medium uppercase tracking-wider mb-1">Process Loss</div>
            <div className="text-4xl font-bold text-rose-600">17.6<span className="text-2xl text-rose-400">%</span></div>
          </div>
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
            <div className="text-sm text-slate-500 font-medium uppercase tracking-wider mb-1">Conversion Efficiency</div>
            <div className="text-4xl font-bold text-emerald-600">94.2<span className="text-2xl text-emerald-400">%</span></div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

const Slide7 = () => {
  const data = [
    { name: 'Line 1', val: 400 },
    { name: 'Line 2', val: 300 },
    { name: 'Line 3', val: 300 },
    { name: 'Line 4', val: 200 },
  ];
  const COLORS = ['#0f172a', '#334155', '#64748b', '#94a3b8'];

  return (
    <SlideLayout title="Production Intelligence Dashboard">
      <SplitLayout
        left={
          <InsightList items={[
            { icon: <BarChart3 />, text: "Track daily production and product-wise output." },
            { icon: <Activity />, text: "Monitor machine line production and plant capacity utilization." },
            { icon: <LineChartIcon />, text: "Analyze production trends over time to replace manual Excel reporting." }
          ]} />
        }
        right={
          <div className="bg-slate-900 rounded-2xl p-6 shadow-2xl h-full flex flex-col text-white">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-medium text-slate-300">Plant Capacity Utilization</h3>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-xs font-medium">Live</span>
            </div>
            <div className="flex-1 min-h-0 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="val"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc' }}
                    itemStyle={{ color: '#f8fafc' }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        }
      />
    </SlideLayout>
  );
};

const Slide8 = () => {
  const data = [
    { name: 'Raw Material', cost: 65 },
    { name: 'Power', cost: 15 },
    { name: 'Chemicals', cost: 8 },
    { name: 'Labor', cost: 7 },
    { name: 'Maintenance', cost: 5 },
  ];

  return (
    <SlideLayout title="Cost Intelligence">
      <SplitLayout
        left={
          <InsightList items={[
            { icon: <Receipt />, text: "Consolidate all major cost heads: raw material, power, chemicals, labor, maintenance, and logistics." },
            { icon: <DollarSign />, text: "Automatically calculate cost per kg, cost per batch, and cost per product." },
            { icon: <PieChartIcon />, text: "Identify cost drivers instantly to protect margins." }
          ]} />
        }
        right={
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-lg h-full flex flex-col">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Cost Breakdown per KG (%)</h3>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                  <XAxis type="number" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#475569', fontWeight: 500}} />
                  <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="cost" fill="#0f172a" radius={[0, 4, 4, 0]}>
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? '#0f172a' : '#64748b'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        }
      />
    </SlideLayout>
  );
};

const Slide9 = () => (
  <SlideLayout title="Contribution Margin Tracking">
    <div className="flex flex-col lg:flex-row gap-8 h-full items-center">
      <div className="flex-1 w-full">
        <div className="bg-slate-900 text-white rounded-2xl p-8 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <DollarSign className="w-32 h-32" />
          </div>
          <h3 className="text-2xl font-bold mb-2 text-emerald-400">Contribution Margin 1 (CM1)</h3>
          <p className="text-slate-400 mb-6">Tracks direct product profitability.</p>
          
          <div className="space-y-3 font-mono text-lg">
            <div className="flex justify-between border-b border-slate-700 pb-2">
              <span>Sales Revenue</span>
              <span className="text-slate-300">100%</span>
            </div>
            <div className="flex justify-between text-rose-400 border-b border-slate-700 pb-2">
              <span>- Raw Material Cost</span>
              <span>(65%)</span>
            </div>
            <div className="flex justify-between text-rose-400 border-b border-slate-700 pb-2">
              <span>- Direct Variable Cost</span>
              <span>(10%)</span>
            </div>
            <div className="flex justify-between font-bold text-emerald-400 pt-2 text-xl">
              <span>= CM1</span>
              <span>25%</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex-none hidden lg:flex items-center justify-center">
        <ArrowRight className="w-12 h-12 text-slate-300" />
      </div>
      
      <div className="flex-1 w-full">
        <div className="bg-white border-2 border-slate-200 rounded-2xl p-8 shadow-lg relative overflow-hidden">
          <h3 className="text-2xl font-bold mb-2 text-slate-900">Contribution Margin 2 (CM2)</h3>
          <p className="text-slate-500 mb-6">Tracks operational efficiency.</p>
          
          <div className="space-y-3 font-mono text-lg">
            <div className="flex justify-between border-b border-slate-200 pb-2">
              <span className="font-bold text-emerald-600">CM1</span>
              <span className="font-bold text-emerald-600">25%</span>
            </div>
            <div className="flex justify-between text-rose-500 border-b border-slate-200 pb-2">
              <span>- Power Cost</span>
              <span>(8%)</span>
            </div>
            <div className="flex justify-between text-rose-500 border-b border-slate-200 pb-2">
              <span>- Processing Cost</span>
              <span>(5%)</span>
            </div>
            <div className="flex justify-between text-rose-500 border-b border-slate-200 pb-2">
              <span>- Variable Overheads</span>
              <span>(2%)</span>
            </div>
            <div className="flex justify-between font-bold text-slate-900 pt-2 text-xl">
              <span>= CM2</span>
              <span>10%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

const Slide10 = () => {
  const data = [
    { name: '0-30 Days', amount: 4000 },
    { name: '31-60 Days', amount: 3000 },
    { name: '61-90 Days', amount: 2000 },
    { name: '>90 Days', amount: 1000 },
  ];

  return (
    <SlideLayout title="Receivable Intelligence">
      <SplitLayout
        left={
          <InsightList items={[
            { icon: <Receipt />, text: "Track customer outstanding balances and invoice aging in real-time." },
            { icon: <AlertTriangle />, text: "Identify delayed payments and monitor credit cycles automatically." },
            { icon: <TrendingDown />, text: "Recover payments faster to improve cash flow and reduce working capital pressure." },
            { icon: <DollarSign />, text: "Reduce interest burden caused by bank borrowing for cash flow gaps." }
          ]} />
        }
        right={
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-sm h-full flex flex-col">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Invoice Aging Analysis</h3>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                  <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={
                        index === 0 ? '#10b981' : 
                        index === 1 ? '#f59e0b' : 
                        index === 2 ? '#f97316' : '#ef4444'
                      } />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        }
      />
    </SlideLayout>
  );
};

const Slide11 = () => (
  <SlideLayout title="ERP Integration Layer">
    <div className="h-full flex flex-col items-center justify-center">
      <div className="max-w-3xl text-center mb-12">
        <h3 className="text-3xl font-bold text-slate-900 mb-4">MIS sits <span className="text-emerald-600">on top</span> of your ERP.</h3>
        <p className="text-xl text-slate-600">No ERP replacement required. We extract data via database access, APIs, or exports and combine it with production data.</p>
      </div>
      
      <div className="flex flex-col md:flex-row items-center gap-8 w-full max-w-4xl">
        <div className="flex-1 bg-white border-2 border-slate-200 p-8 rounded-2xl shadow-sm text-center w-full">
          <Database className="w-16 h-16 text-slate-400 mx-auto mb-4" />
          <h4 className="text-xl font-bold text-slate-800 mb-2">Existing ERP</h4>
          <p className="text-sm text-slate-500">Transactional data, basic accounting, inventory.</p>
        </div>
        
        <div className="flex flex-col items-center">
          <div className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-bold mb-2">API / Export</div>
          <ArrowRight className="w-8 h-8 text-emerald-500 hidden md:block" />
          <ArrowRight className="w-8 h-8 text-emerald-500 md:hidden rotate-90" />
        </div>
        
        <div className="flex-1 bg-slate-900 text-white p-8 rounded-2xl shadow-xl text-center w-full relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 opacity-10">
            <LineChartIcon className="w-32 h-32" />
          </div>
          <Activity className="w-16 h-16 text-emerald-400 mx-auto mb-4 relative z-10" />
          <h4 className="text-xl font-bold text-white mb-2 relative z-10">Custom MIS</h4>
          <p className="text-sm text-slate-400 relative z-10">Advanced analytics, management-level insights, consolidated dashboards.</p>
        </div>
      </div>
    </div>
  </SlideLayout>
);

const Slide12 = () => {
  const steps = [
    { num: "01", title: "Plant Study", desc: "Deep dive into your specific machinery and operations." },
    { num: "02", title: "Process Mapping", desc: "Documenting material flow from inward to finished goods." },
    { num: "03", title: "Cost Structure Mapping", desc: "Identifying all variable and fixed cost drivers." },
    { num: "04", title: "MIS Development", desc: "Building the custom software architecture and integrations." },
    { num: "05", title: "Dashboard Deployment", desc: "Going live with your new plant command center." }
  ];

  return (
    <SlideLayout title="Implementation Approach">
      <div className="h-full flex flex-col justify-center">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {steps.map((step, i) => (
            <div key={i} className="relative group">
              <div className="bg-white border border-slate-200 rounded-xl p-6 h-full shadow-sm hover:shadow-md transition-shadow hover:border-emerald-200">
                <div className="text-4xl font-black text-slate-100 mb-4 group-hover:text-emerald-50 transition-colors">{step.num}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600">{step.desc}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-px bg-slate-300 z-10"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
};

const Slide13 = () => (
  <SlideLayout title="Expected Business Impact">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full content-center">
      {[
        { title: "Cost Visibility", desc: "Pinpoint exact cost per kg and eliminate hidden margin leakages.", icon: <DollarSign className="w-6 h-6" />, color: "bg-slate-900 text-white" },
        { title: "Yield Control", desc: "Maximize output and minimize process loss with real-time tracking.", icon: <Activity className="w-6 h-6" />, color: "bg-emerald-600 text-white" },
        { title: "Working Capital", desc: "Accelerate cash flow by proactively managing receivables and aging.", icon: <Receipt className="w-6 h-6" />, color: "bg-white border-2 border-slate-200 text-slate-900" },
        { title: "Profitability", desc: "Make data-driven decisions based on accurate CM1 and CM2 metrics.", icon: <TrendingDown className="w-6 h-6 rotate-180" />, color: "bg-slate-100 text-slate-900" }
      ].map((item, i) => (
        <div key={i} className={`rounded-2xl p-8 flex items-start gap-6 ${item.color}`}>
          <div className={`p-3 rounded-xl shrink-0 ${i < 2 ? 'bg-white/20' : 'bg-slate-200'}`}>
            {item.icon}
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
            <p className={`text-lg ${i < 2 ? 'text-white/80' : 'text-slate-600'}`}>{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </SlideLayout>
);

const Slide14 = () => (
  <div className="h-full w-full flex flex-col items-center justify-center bg-slate-900 text-white p-12 relative overflow-hidden text-center">
    <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGg2MHY2MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDBMMjAgMjBNNjAgMEw0MCAyME0wIDYwTDIwIDQwTTYwIDYwTDQwIDQwIiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMSIvPjwvc3ZnPg==')]"></div>
    
    <div className="z-10 max-w-3xl">
      <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-8 leading-tight">
        Build Your Plant’s <span className="text-emerald-400">Custom Intelligence System</span>
      </h1>
      
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 mb-10">
        <h3 className="text-2xl font-medium mb-6 text-slate-200">Next Steps:</h3>
        <ul className="text-left space-y-4 inline-block">
          <li className="flex items-center gap-3 text-xl">
            <CheckCircle2 className="text-emerald-400 w-6 h-6" /> MIS Consultation
          </li>
          <li className="flex items-center gap-3 text-xl">
            <CheckCircle2 className="text-emerald-400 w-6 h-6" /> Plant Analytics Assessment
          </li>
          <li className="flex items-center gap-3 text-xl">
            <CheckCircle2 className="text-emerald-400 w-6 h-6" /> Live Dashboard Demo
          </li>
        </ul>
      </div>
      
      <button className="bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold text-lg px-8 py-4 rounded-full transition-colors shadow-lg shadow-emerald-500/30 flex items-center gap-2 mx-auto">
        Schedule a Consultation <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  </div>
);

export const slides = [
  Slide1, Slide2, Slide3, Slide4, Slide5, Slide6, Slide7, Slide8, Slide9, Slide10, Slide11, Slide12, Slide13, Slide14
];
