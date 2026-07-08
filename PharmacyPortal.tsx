import React, { useState } from "react";
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from "recharts";
import { 
  Shield, Plus, Trash2, Heart, Search, CheckCircle2, 
  MapPin, Calendar, FileText, Upload, Volume2, Bell, AlertTriangle, AlertCircle, RefreshCw, Landmark, Globe, FileDown
} from "lucide-react";
import { Hospital, DiseaseHotspot, GovernmentReport } from "../types";

interface GovernmentPortalProps {
  hospitals: Hospital[];
  hotspots: DiseaseHotspot[];
  reports: GovernmentReport[];
  onLogOut: () => void;
  onUpdateHotspots: (updated: DiseaseHotspot[]) => void;
  onUpdateReports: (updated: GovernmentReport[]) => void;
}

export default function GovernmentPortal({ hospitals, hotspots, reports, onLogOut, onUpdateHotspots, onUpdateReports }: GovernmentPortalProps) {
  // Navigation Tabs: 'dashboard' | 'hospitals' | 'heatmap' | 'supply_chain' | 'outbreak_predict' | 'reports'
  const [activeTab, setActiveTab] = useState<"dashboard" | "hospitals" | "heatmap" | "supply_chain" | "outbreak_predict" | "reports">("dashboard");

  // Notifications
  const [notifications, setNotifications] = useState<string[]>([
    "Outbreak Alert: High malaria vector counts detected in Sector B.",
    "Inventory warning: O-Negative blood bank levels low nationwide.",
    "System check: All hospital telemetry lines online."
  ]);

  // Outbreak predictions
  const [predictingOutbreak, setPredictingOutbreak] = useState(false);
  const [outbreakResult, setOutbreakResult] = useState<any>(null);
  const [outbreakQueryDistrict, setOutbreakQueryDistrict] = useState("Downtown Sector B");

  // New report form states
  const [newRepTitle, setNewRepTitle] = useState("");
  const [newRepScope, setNewRepScope] = useState("National");
  const [newRepType, setNewRepType] = useState("Epidemiological Surveillance");
  const [newRepSummary, setNewRepSummary] = useState("");

  // Aggregated capacity calculations
  const totalGeneralBeds = hospitals.reduce((sum, h) => sum + h.availableBeds, 0);
  const totalIcuBeds = hospitals.reduce((sum, h) => sum + h.icuBeds, 0);
  const totalOxygen = hospitals.reduce((sum, h) => sum + h.oxygenCylinders, 0);

  // Recharts hospital comparison data
  const hospitalComparisonData = hospitals.map(h => ({
    name: h.name.slice(0, 15) + "...",
    Beds: h.availableBeds,
    ICU: h.icuBeds,
    Oxygen: h.oxygenCylinders
  }));

  // Add report logic
  const handleAddReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRepTitle.trim()) return;

    const nr: GovernmentReport = {
      id: `rep-${Date.now()}`,
      title: newRepTitle,
      date: new Date().toISOString().split('T')[0],
      scope: newRepScope,
      type: newRepType,
      summary: newRepSummary || "Compiled operational metrics study."
    };

    onUpdateReports([nr, ...reports]);
    setNewRepTitle("");
    setNewRepSummary("");
    setNotifications(prev => [`New Federal Audit Published: "${nr.title}"`, ...prev]);
  };

  // Fully functional downloader for official published directories/reports
  const handleDownloadReport = (rep: GovernmentReport) => {
    const formattedContent = `======================================================================
              FEDERAL HEALTH & LOGISTICS DIRECTORY
               OFFICIAL SURVEILLANCE AUDIT REPORT
======================================================================
Report ID:     ${rep.id}
Date Issued:   ${rep.date}
Title:         ${rep.title}
Scope Level:   ${rep.scope}
Audit Class:   ${rep.type}

----------------------------------------------------------------------
EXECUTIVE SUMMARY & ANALYSIS DETAILS:
----------------------------------------------------------------------
${rep.summary}

----------------------------------------------------------------------
CONNECTED HEALTHCARE ASSETS REAL-TIME STATUS LOG:
----------------------------------------------------------------------
Total Connected Telemetry Nodes: ${hospitals.length}
Aggregated General Beds:        ${totalGeneralBeds}
Active ICU Capacity:            ${totalIcuBeds}
Oxygen Reserve Cylinders:       ${totalOxygen}
Active Outbreak Districts:      ${hotspots.length}

Detailed Disease Cluster Trackers:
${hotspots.map((h, index) => `${index + 1}. District: ${h.district}
   - Tracked Pathogen: ${h.disease}
   - Identified Case Counts: ${h.casesCount}
   - Level Severity: ${h.severity}
   - Coordinates: X: ${h.coordinates.x}%, Y: ${h.coordinates.y}%`).join("\n\n")}

======================================================================
THIS IS A PRIVILEGED DOCUMENT TRANSMITTED ELECTRONICALLY BY THE
DEPARTMENT OF PUBLIC HEALTH LOGISTICS FOR REGULATORY AUDITING.
======================================================================`;

    const blob = new Blob([formattedContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${rep.title.toLowerCase().replace(/[^a-z0-9]/g, "_")}_health_report.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Run AI Outbreak Predictor (uses Gemini /api/gemini/analyze)
  const runAIOutbreakForecast = async () => {
    setPredictingOutbreak(true);
    setOutbreakResult(null);

    try {
      const response = await fetch("/api/gemini/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "prediction",
          payload: {
            predictionType: "outbreak",
            params: {
              district: outbreakQueryDistrict,
              hotspots,
              hospitalsCount: hospitals.length
            }
          }
        })
      });
      const data = await response.json();
      setOutbreakResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setPredictingOutbreak(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Portal Header */}
      <header className="bg-rose-950 text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-rose-900 gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-rose-800 text-white rounded-xl">
            <Globe className="text-rose-300 animate-spin-slow" size={24} />
          </div>
          <div>
            <h2 className="text-lg font-bold tracking-tight">Government Public Health Registry</h2>
            <p className="text-xs text-rose-300 font-mono">ROLE: DEPT OF HEALTH & LOGISTICS • ADMINISTRATOR</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="block text-sm font-semibold">National Command Desk</span>
            <span className="block text-[10px] text-rose-300 font-mono">Telemetry Nodes online: {hospitals.length}</span>
          </div>
          <button 
            onClick={onLogOut}
            className="px-4 py-2 bg-rose-800 hover:bg-rose-700 text-rose-100 rounded-lg text-xs font-semibold border border-rose-700 transition-colors"
          >
            Switch Role
          </button>
        </div>
      </header>

      {/* Main Body Grid */}
      <div className="flex-1 grid lg:grid-cols-12">
        {/* Navigation Sidebar */}
        <aside className="lg:col-span-3 bg-white border-r border-slate-100 p-6 space-y-6">
          <div className="space-y-2">
            <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase">National Oversight</span>
            <nav className="flex flex-col gap-1.5">
              <button 
                onClick={() => setActiveTab("dashboard")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'dashboard' ? 'bg-rose-50 text-rose-800 border-l-4 border-rose-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                📊 Federal Resource Summary
              </button>
              <button 
                onClick={() => setActiveTab("hospitals")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'hospitals' ? 'bg-rose-50 text-rose-800 border-l-4 border-rose-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                🏥 Hospital Oversight
              </button>
              <button 
                onClick={() => setActiveTab("heatmap")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'heatmap' ? 'bg-rose-50 text-rose-800 border-l-4 border-rose-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                🗺 Outbreak Disease Heatmap
              </button>
              <button 
                onClick={() => setActiveTab("supply_chain")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'supply_chain' ? 'bg-rose-50 text-rose-800 border-l-4 border-rose-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                🚚 Supply Chain Pipeline
              </button>
              <button 
                onClick={() => setActiveTab("outbreak_predict")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'outbreak_predict' ? 'bg-rose-50 text-rose-800 border-l-4 border-rose-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                🔮 AI Outbreak Prediction
              </button>
              <button 
                onClick={() => setActiveTab("reports")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'reports' ? 'bg-rose-50 text-rose-800 border-l-4 border-rose-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                📝 Health Policy Reports
              </button>
            </nav>
          </div>

          {/* Federal Alerts Panel */}
          <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl text-center space-y-2">
            <AlertTriangle className="text-rose-600 mx-auto animate-bounce" />
            <h4 className="text-xs font-bold text-rose-950 uppercase">Public Health Sentinel</h4>
            <p className="text-[10px] text-rose-800 leading-normal">Outbreak models monitoring state climate indices.</p>
            <button 
              onClick={() => {
                setActiveTab("outbreak_predict");
                setOutbreakQueryDistrict("Waterfront Slums");
                runAIOutbreakForecast();
              }}
              className="w-full py-1.5 bg-rose-700 hover:bg-rose-800 text-white rounded-lg text-[10px] font-bold"
            >
              Analyze Outbreak Risks
            </button>
          </div>
        </aside>

        {/* Dynamic Content */}
        <main className="lg:col-span-9 p-6 sm:p-8 space-y-8 overflow-y-auto max-h-[calc(100vh-80px)]">
          {/* TAB 1: FEDERAL RESOURCE SUMMARY */}
          {activeTab === "dashboard" && (
            <div className="space-y-8">
              {/* Nationwide Aggregated Counters */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">National General Beds</span>
                  <span className="text-2xl font-extrabold text-indigo-600 block">{totalGeneralBeds} Beds</span>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Active ICU Beds</span>
                  <span className="text-2xl font-extrabold text-emerald-600 block">{totalIcuBeds} Beds</span>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Oxygen reserves</span>
                  <span className="text-2xl font-extrabold text-amber-600 block">{totalOxygen} Cylinders</span>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Disease hotspots</span>
                  <span className="text-2xl font-extrabold text-rose-600 block">{hotspots.length} Sectors</span>
                </div>
              </div>

              {/* National Resource Comparisons Chart */}
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-900">Hospital Node Capacities Comparison</h3>
                  <Landmark size={16} className="text-slate-400" />
                </div>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={hospitalComparisonData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                      <Tooltip />
                      <Legend verticalAlign="top" height={36} iconSize={10} />
                      <Bar dataKey="Beds" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="Oxygen" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Live telemetry logs */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                  <h3 className="text-sm font-bold text-slate-900">Active Disease hotspot indicators</h3>
                  <div className="space-y-3">
                    {hotspots.map((h) => (
                      <div key={h.id} className="p-3 bg-rose-50 border border-rose-100 rounded-xl flex items-center justify-between">
                        <div>
                          <span className="text-xs font-bold text-rose-950 block">{h.district}</span>
                          <span className="text-[10px] text-rose-700 block font-mono">{h.disease} Cluster</span>
                        </div>
                        <span className="text-xs font-bold text-rose-600 font-mono">{h.casesCount} Cases</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                  <h3 className="text-sm font-bold text-slate-900">Health Logistics Sentinel</h3>
                  <div className="space-y-3 max-h-[220px] overflow-y-auto">
                    {notifications.map((note, i) => (
                      <div key={i} className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-600 leading-normal">
                        {note}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: HOSPITAL OVERSIGHT */}
          {activeTab === "hospitals" && (
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                <h3 className="text-base font-bold text-slate-900">Registered Hospital Telemetry Audits</h3>
                <p className="text-xs text-slate-500">Live operational oversight of general capacity metrics across verified federal clinical assets.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {hospitals.map((h) => (
                  <div key={h.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm leading-tight">{h.name}</h4>
                        <span className="text-[10px] text-slate-400 font-mono block mt-1">{h.city}</span>
                      </div>
                      <span className="text-xs font-mono font-bold px-2 py-0.5 bg-rose-50 text-rose-700 border rounded">Audit OK</span>
                    </div>

                    <div className="grid grid-cols-3 gap-4 border-t border-b border-slate-50 py-3">
                      <div>
                        <span className="text-[9px] text-slate-400 uppercase font-mono block">General Beds</span>
                        <span className="text-xs font-bold text-slate-800">{h.availableBeds}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 uppercase font-mono block">ICU Beds</span>
                        <span className="text-xs font-bold text-slate-800">{h.icuBeds}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 uppercase font-mono block">Oxygen reserves</span>
                        <span className="text-xs font-bold text-slate-800">{h.oxygenCylinders}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: OUTBREAK DISEASE HEATMAP */}
          {activeTab === "heatmap" && (
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                <h3 className="text-base font-bold text-slate-900">Epidemiological Outbreak Sentinel Heatmap</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Visualization of localized transmission clusters of waterborne and viral vectors. Interactive circles indicate volume index.
                </p>

                {/* SVG Mock Map Canvas representing regional sectors */}
                <div className="relative aspect-video w-full bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 shadow-inner flex items-center justify-center">
                  <div className="absolute inset-0 bg-[radial-gradient(#1e1b4b_1px,transparent_1px)] [background-size:16px_16px] opacity-45"></div>
                  
                  {/* Map Grid Lines */}
                  <svg className="absolute inset-0 w-full h-full text-slate-800 stroke-[0.5]" xmlns="http://www.w3.org/2000/svg">
                    <line x1="25%" y1="0" x2="25%" y2="100%" />
                    <line x1="50%" y1="0" x2="50%" y2="100%" />
                    <line x1="75%" y1="0" x2="75%" y2="100%" />
                    <line x1="0" y1="33%" x2="100%" y2="33%" />
                    <line x1="0" y1="66%" x2="100%" y2="66%" />
                  </svg>

                  {/* Hotspots visualization */}
                  {hotspots.map((h) => (
                    <div 
                      key={h.id}
                      className="absolute p-2 flex flex-col items-center justify-center"
                      style={{ left: `${h.coordinates.x}%`, top: `${h.coordinates.y}%` }}
                    >
                      {/* Pulse rings */}
                      <span className="relative flex h-8 w-8">
                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                          h.severity === 'Critical' ? 'bg-red-400' : 'bg-rose-400'
                        }`}></span>
                        <span className={`relative inline-flex rounded-full h-8 w-8 items-center justify-center text-[10px] font-bold text-white shadow ${
                          h.severity === 'Critical' ? 'bg-red-600' : 'bg-rose-600'
                        }`}>
                          {h.casesCount}
                        </span>
                      </span>
                      <span className="text-[9px] font-mono text-slate-300 font-bold bg-slate-900/80 px-2 py-0.5 rounded border border-slate-700 mt-1 block">
                        {h.district} ({h.disease})
                      </span>
                    </div>
                  ))}
                  
                  <span className="absolute bottom-4 left-4 text-[10px] font-mono text-slate-400 bg-slate-900 px-3 py-1.5 border border-slate-800 rounded-lg">
                    🗺 METRO DIGITAL VECTOR HEAT MAP
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SUPPLY CHAIN PIPELINE */}
          {activeTab === "supply_chain" && (
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                <h3 className="text-base font-bold text-slate-900">National Healthcare Supply Pipelines</h3>
                <p className="text-xs text-slate-500 leading-relaxed">System-wide surveillance of logistics reserves. Automatically flags shortages.</p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-2">
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wide">Federal Oxygen Reserves</span>
                  <span className="text-2xl font-extrabold text-indigo-600 block">{totalOxygen} Cylinders</span>
                  <p className="text-xs text-slate-500 leading-normal">Satisfies general baseline thresholds for 90 days operations.</p>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-2">
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wide">Dispatched ambulances</span>
                  <span className="text-2xl font-extrabold text-amber-600 block">7 Fleet assets</span>
                  <p className="text-xs text-slate-500 leading-normal">Average Response delay: 8.5 minutes.</p>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-2">
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wide">Pipeline Safety Warnings</span>
                  <span className="text-2xl font-extrabold text-rose-600 block">1 Item low</span>
                  <p className="text-xs text-rose-700 font-semibold">Universal blood supply (O-Neg) low.</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: AI OUTBREAK PREDICTION */}
          {activeTab === "outbreak_predict" && (
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-slate-900">AI Outbreak Predictor</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Forecast district viral transmissions using Google Gemini 3.5-flash trained on historical, meteorological, and population indices.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <select 
                    value={outbreakQueryDistrict}
                    onChange={(e) => setOutbreakQueryDistrict(e.target.value)}
                    className="p-2.5 rounded-xl border border-slate-200 text-xs bg-white font-semibold focus:outline-none"
                  >
                    <option>Downtown Sector B</option>
                    <option>Waterfront Slums</option>
                    <option>East Industrial Girdle</option>
                    <option>Northern Heights</option>
                  </select>

                  <button 
                    onClick={runAIOutbreakForecast}
                    disabled={predictingOutbreak}
                    className="py-2.5 px-6 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-xl text-xs transition-colors"
                  >
                    {predictingOutbreak ? "Formulating Predictor..." : "Execute Outbreak Model"}
                  </button>
                </div>
              </div>

              {predictingOutbreak && (
                <div className="p-8 bg-white rounded-3xl border border-slate-100 text-center space-y-3">
                  <RefreshCw className="animate-spin text-rose-600 mx-auto" size={32} />
                  <p className="text-sm font-semibold text-slate-700">Analyzing District Climate and Hospital Admissions Influxes...</p>
                </div>
              )}

              {outbreakResult && (
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                  <div className="flex flex-wrap items-center justify-between border-b border-slate-100 pb-4 gap-4">
                    <div>
                      <h4 className="font-extrabold text-slate-900 text-lg">{outbreakResult.title}</h4>
                      <p className="text-xs text-slate-500 mt-1">{outbreakResult.prediction}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 font-mono block uppercase">Outbreak Risk</span>
                      <span className="text-lg font-extrabold text-rose-600 font-mono block">{outbreakResult.confidence} Risk level</span>
                    </div>
                  </div>

                  {outbreakResult.forecastData && (
                    <div className="space-y-4">
                      <h5 className="text-xs font-mono text-slate-400 uppercase tracking-wide">Predicted Pathogen Spike Curve</h5>
                      <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={outbreakResult.forecastData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="label" stroke="#94a3b8" fontSize={11} tickLine={false} />
                            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                            <Tooltip />
                            <Line type="monotone" dataKey="value" stroke="#e11d48" strokeWidth={3} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-8 pt-4">
                    <div>
                      <span className="text-xs font-mono text-slate-400 uppercase block mb-2">Primary Inflow Correlates</span>
                      <ul className="space-y-2 text-xs text-slate-600 list-disc pl-4">
                        {outbreakResult.factors?.map((f: string, i: number) => (
                          <li key={i}>{f}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <span className="text-xs font-mono text-slate-400 uppercase block mb-2">Recommended Preemptive Directives</span>
                      <ul className="space-y-2 text-xs text-rose-800 font-semibold pl-4 list-disc">
                        {outbreakResult.recommendations?.map((r: string, i: number) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 6: HEALTH POLICY REPORTS */}
          {activeTab === "reports" && (
            <div className="space-y-8">
              <div className="grid md:grid-cols-12 gap-8">
                {/* Publish Audit Report */}
                <div className="md:col-span-5 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                  <h3 className="text-base font-bold text-slate-900">Publish Health Directive</h3>
                  <form onSubmit={handleAddReport} className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 block">Report / Audit Title</label>
                      <input 
                        type="text" 
                        value={newRepTitle}
                        onChange={(e) => setNewRepTitle(e.target.value)}
                        placeholder="E.g. Q3 Dengue Vector Audit"
                        className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700 block">Registry Scope</label>
                        <select 
                          value={newRepScope}
                          onChange={(e) => setNewRepScope(e.target.value)}
                          className="w-full p-2.5 rounded-xl border border-slate-200 text-xs bg-white"
                        >
                          <option>National</option>
                          <option>District 4</option>
                          <option>District 1</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700 block">Audit Category</label>
                        <select 
                          value={newRepType}
                          onChange={(e) => setNewRepType(e.target.value)}
                          className="w-full p-2.5 rounded-xl border border-slate-200 text-xs bg-white"
                        >
                          <option>Epidemiological Surveillance</option>
                          <option>Oxygen Logistics Audit</option>
                          <option>Pharmaceutical Audit</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 block">Executive Summary</label>
                      <textarea 
                        value={newRepSummary}
                        onChange={(e) => setNewRepSummary(e.target.value)}
                        placeholder="Paste details of the epidemiological monitoring..."
                        rows={4}
                        className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:outline-none"
                        required
                      ></textarea>
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-xl text-xs transition-colors mt-2"
                    >
                      Publish Federal Report
                    </button>
                  </form>
                </div>

                {/* Published Reports directory */}
                <div className="md:col-span-7 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                  <h3 className="text-base font-bold text-slate-900">Published Federal Directives Directory</h3>
                  <div className="space-y-3">
                    {reports.map((rep) => (
                      <div key={rep.id} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-2">
                        <div className="flex justify-between items-start gap-4">
                          <span className="text-xs font-bold text-slate-800">{rep.title}</span>
                          <span className="text-[10px] font-mono text-slate-400 shrink-0">{rep.date}</span>
                        </div>
                        <p className="text-xs text-slate-500 leading-relaxed">{rep.summary}</p>
                        <div className="flex justify-between items-center pt-2">
                          <span className="text-[10px] font-mono bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-semibold">
                            Scope: {rep.scope} • {rep.type}
                          </span>
                          <button 
                            onClick={() => handleDownloadReport(rep)}
                            className="flex items-center gap-1 bg-white hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 border border-slate-200 px-2.5 py-1 rounded-lg text-[10px] font-bold text-slate-600 transition-colors shadow-sm"
                          >
                            <FileDown size={12} className="text-rose-600" />
                            Download Report (.txt)
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
