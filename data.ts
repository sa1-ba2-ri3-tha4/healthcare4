import React, { useState } from "react";
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from "recharts";
import { 
  Activity, Shield, Plus, Trash2, Heart, Search, CheckCircle2, 
  MapPin, Calendar, FileText, Upload, Volume2, Bell, AlertTriangle, AlertCircle, RefreshCw, Layers, TrendingUp
} from "lucide-react";
import { Hospital, Ambulance, Doctor, Appointment } from "../types";

interface HospitalPortalProps {
  hospitals: Hospital[];
  ambulances: Ambulance[];
  onLogOut: () => void;
  onUpdateHospital: (updated: Hospital) => void;
  doctors: Doctor[];
  onUpdateDoctors: React.Dispatch<React.SetStateAction<Doctor[]>>;
  appointments: Appointment[];
  onUpdateAppointments: React.Dispatch<React.SetStateAction<Appointment[]>>;
}

export default function HospitalPortal({ 
  hospitals, 
  ambulances, 
  onLogOut, 
  onUpdateHospital,
  doctors,
  onUpdateDoctors,
  appointments,
  onUpdateAppointments
}: HospitalPortalProps) {
  // Managing active node
  const [selectedHospitalId, setSelectedHospitalId] = useState<string>(() => hospitals[0]?.id || "hospital-1");
  const hospital = hospitals.find(h => h.id === selectedHospitalId) || hospitals[0];

  // Navigation Tabs: 'dashboard' | 'patients' | 'doctors' | 'inventory' | 'predictions' | 'appointments'
  const [activeTab, setActiveTab] = useState<"dashboard" | "patients" | "doctors" | "inventory" | "predictions" | "appointments">("dashboard");

  // Notifications
  const [notifications, setNotifications] = useState<string[]>([
    "Low Stock alert: Ibuprofen 400mg under alert levels.",
    "Critical Admission: ICU Bed occupied in Emergency Wing.",
    "Refill complete: Oxygen pressure restored to 120 Cylinders."
  ]);

  // Patients lists
  const [patients, setPatients] = useState<any[]>([
    { id: "p-101", name: "Alice Jenkins", age: 42, gender: "Female", blood: "A+", department: "Cardiology", status: "Admitted (ICU)", history: "Post-op coronary bypass recovery." },
    { id: "p-102", name: "Bob Carter", age: 58, gender: "Male", blood: "O+", department: "General Medicine", status: "Outpatient", history: "Chronic Hypertension." },
    { id: "p-103", name: "Charlie Evans", age: 19, gender: "Male", blood: "B-", department: "Pediatrics", status: "Discharged", history: "Acute Bronchitis." }
  ]);
  const [newPatientName, setNewPatientName] = useState("");
  const [newPatientAge, setNewPatientAge] = useState("");
  const [newPatientGender, setNewPatientGender] = useState("Male");
  const [newPatientBlood, setNewPatientBlood] = useState("O+");
  const [newPatientDept, setNewPatientDept] = useState("General Medicine");
  const [newPatientStatus, setNewPatientStatus] = useState("Outpatient");

  const hospitalDoctors = doctors.filter(d => d.hospitalId === hospital.id);

  const toggleDoctorAvailability = (docId: string) => {
    const statuses: Array<"Available" | "In Surgery" | "On Leave" | "Busy"> = ["Available", "In Surgery", "On Leave", "Busy"];
    onUpdateDoctors(prev => prev.map(d => {
      if (d.id === docId) {
        const nextIndex = (statuses.indexOf(d.availability) + 1) % statuses.length;
        const nextStatus = statuses[nextIndex];
        return { ...d, availability: nextStatus };
      }
      return d;
    }));
  };

  const [newDocName, setNewDocName] = useState("");
  const [newDocSpecialty, setNewDocSpecialty] = useState("General Physician");
  const [newDocDept, setNewDocDept] = useState("General Medicine");

  // AI Forecasting state
  const [forecasting, setForecasting] = useState(false);
  const [forecastResult, setForecastResult] = useState<any>(null);
  const [selectedPredictionType, setSelectedPredictionType] = useState<"medicine" | "oxygen" | "blood" | "bed_occupancy">("medicine");

  // Simple static Recharts data for general dashboard visualization
  const resourceCapacityData = [
    { name: "General Beds", Active: hospital.availableBeds, PredictedPeak: Math.floor(hospital.availableBeds * 1.15) },
    { name: "ICU Beds", Active: hospital.icuBeds, PredictedPeak: hospital.icuBeds + 4 },
    { name: "Oxygen Cyl", Active: hospital.oxygenCylinders, PredictedPeak: Math.floor(hospital.oxygenCylinders * 0.8) },
    { name: "Blood (O+)", Active: hospital.bloodBank["O+"] || 10, PredictedPeak: 30 }
  ];

  // Restock logic
  const handleRestockOxygen = () => {
    const updated = { ...hospital, oxygenCylinders: hospital.oxygenCylinders + 50 };
    onUpdateHospital(updated);
    setNotifications(prev => ["Restocked: 50 Oxygen Cylinders added successfully.", ...prev]);
  };

  // Restock Blood
  const handleRestockBlood = (group: string) => {
    const updatedBank = { ...hospital.bloodBank };
    updatedBank[group] = (updatedBank[group] || 0) + 10;
    const updated = { ...hospital, bloodBank: updatedBank };
    onUpdateHospital(updated);
    setNotifications(prev => [`Restocked: 10 Units of Blood Group ${group} added.`, ...prev]);
  };

  // Add Patient
  const handleAddPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatientName.trim()) return;

    const np = {
      id: `p-${Date.now()}`,
      name: newPatientName,
      age: Number(newPatientAge) || 30,
      gender: newPatientGender,
      blood: newPatientBlood,
      department: newPatientDept,
      status: newPatientStatus,
      history: "Initial entry record created."
    };

    setPatients(prev => [np, ...prev]);
    setNewPatientName("");
    setNewPatientAge("");

    // If admitted, reduce general beds
    if (newPatientStatus.includes("Admitted")) {
      onUpdateHospital({
        ...hospital,
        availableBeds: Math.max(0, hospital.availableBeds - 1)
      });
    }

    setNotifications(prev => [`Patient ${newPatientName} registered under ${newPatientDept}.`, ...prev]);
  };

  // Discharge patient
  const handleDischarge = (id: string) => {
    setPatients(prev => prev.map(p => {
      if (p.id === id) {
        if (p.status.includes("Admitted")) {
          onUpdateHospital({
            ...hospital,
            availableBeds: hospital.availableBeds + 1
          });
        }
        return { ...p, status: "Discharged" };
      }
      return p;
    }));
    setNotifications(prev => [`Success: Discharged patient record.`, ...prev]);
  };

  // Add doctor
  const handleAddDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocName.trim()) return;

    const nd: Doctor = {
      id: `doc-${Date.now()}`,
      name: newDocName,
      specialty: newDocSpecialty,
      availability: "Available",
      department: newDocDept,
      hospitalId: hospital.id
    };

    onUpdateDoctors(prev => [...prev, nd]);
    setNewDocName("");
    setNotifications(prev => [`Registered new doctor: ${newDocName} at ${hospital.name}.`, ...prev]);
  };

  // Query AI predictions (uses Gemini `/api/gemini/analyze`)
  const runAIForecast = async () => {
    setForecasting(true);
    setForecastResult(null);

    const params = {
      hospitalName: hospital.name,
      currentBeds: hospital.availableBeds,
      icuBeds: hospital.icuBeds,
      oxygenStock: hospital.oxygenCylinders,
      bloodBankStock: hospital.bloodBank,
      medicinesList: hospital.medicines
    };

    try {
      const response = await fetch("/api/gemini/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "prediction",
          payload: {
            predictionType: selectedPredictionType,
            params
          }
        })
      });
      const data = await response.json();
      setForecastResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setForecasting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Portal Header */}
      <header className="bg-indigo-950 text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-indigo-900 gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-800 text-white rounded-xl">
            <Layers size={24} className="text-indigo-300" />
          </div>
          <div>
            <h2 className="text-lg font-bold tracking-tight">Hospital Clinical Management Desk</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[10px] text-indigo-300 font-mono font-bold uppercase tracking-wide">Managing Node:</span>
              <select 
                value={selectedHospitalId}
                onChange={(e) => setSelectedHospitalId(e.target.value)}
                className="bg-indigo-900 text-indigo-100 font-sans text-xs rounded border border-indigo-700 px-2 py-0.5 focus:outline-none focus:ring-1 focus:ring-indigo-300 font-semibold cursor-pointer"
              >
                {hospitals.map(h => (
                  <option key={h.id} value={h.id}>{h.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="block text-sm font-semibold">{hospital.city}</span>
            <span className="block text-[10px] text-indigo-300 font-mono">Rating: {hospital.rating} ★ | Waiting: {hospital.waitingTime}m</span>
          </div>
          <button 
            onClick={onLogOut}
            className="px-4 py-2 bg-indigo-800 hover:bg-indigo-700 text-indigo-100 rounded-lg text-xs font-semibold border border-indigo-700 transition-colors"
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
            <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase">Operational Hub</span>
            <nav className="flex flex-col gap-1.5">
              <button 
                onClick={() => setActiveTab("dashboard")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'dashboard' ? 'bg-indigo-50 text-indigo-800 border-l-4 border-indigo-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                📊 Clinic Metrics Dashboard
              </button>
              <button 
                onClick={() => setActiveTab("patients")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'patients' ? 'bg-indigo-50 text-indigo-800 border-l-4 border-indigo-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                👤 Patient Management
              </button>
              <button 
                onClick={() => setActiveTab("doctors")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'doctors' ? 'bg-indigo-50 text-indigo-800 border-l-4 border-indigo-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                🩺 Practitioner Schedules
              </button>
              <button 
                onClick={() => setActiveTab("appointments")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'appointments' ? 'bg-indigo-50 text-indigo-800 border-l-4 border-indigo-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                📅 Patient Appointments {appointments.filter(a => a.hospitalId === hospital.id && a.status === 'pending').length > 0 && (
                  <span className="ml-1.5 bg-rose-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold animate-pulse">
                    {appointments.filter(a => a.hospitalId === hospital.id && a.status === 'pending').length}
                  </span>
                )}
              </button>
              <button 
                onClick={() => setActiveTab("inventory")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'inventory' ? 'bg-indigo-50 text-indigo-800 border-l-4 border-indigo-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                💊 Medical Stock Registry
              </button>
              <button 
                onClick={() => setActiveTab("predictions")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'predictions' ? 'bg-indigo-50 text-indigo-800 border-l-4 border-indigo-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                🔮 Predictive AI Supply Chain
              </button>
            </nav>
          </div>

          {/* Quick Actions Panel */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-4">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">Logistics Rapid Refill</span>
            <div className="space-y-2">
              <button 
                onClick={handleRestockOxygen}
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition-colors"
              >
                Refill Oxygen (+50 Cylinders)
              </button>
              <button 
                onClick={() => handleRestockBlood("O+")}
                className="w-full py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-semibold transition-colors"
              >
                Request O+ Blood (+10 Units)
              </button>
            </div>
          </div>
        </aside>

        {/* Dynamic Content */}
        <main className="lg:col-span-9 p-6 sm:p-8 space-y-8 overflow-y-auto max-h-[calc(100vh-80px)]">
          {/* TAB 1: CLINIC METRICS */}
          {activeTab === "dashboard" && (
            <div className="space-y-8">
              {/* Dynamic Counters Row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Emergency Waiting</span>
                  <span className="text-2xl font-extrabold text-rose-600 block">~{hospital.waitingTime} Mins</span>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Free General Beds</span>
                  <span className="text-2xl font-extrabold text-emerald-600 block">{hospital.availableBeds} Units</span>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">ICU Beds Free</span>
                  <span className="text-2xl font-extrabold text-indigo-600 block">{hospital.icuBeds} Beds</span>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Active Ambulances</span>
                  <span className="text-2xl font-extrabold text-amber-600 block">
                    {ambulances.filter(a => a.status === 'available').length} Available
                  </span>
                </div>
              </div>

              {/* Live resource utilization chart */}
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-900">Resource Stockpile vs. AI Demand Forecasts</h3>
                  <TrendingUp size={16} className="text-slate-400" />
                </div>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={resourceCapacityData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                      <Tooltip />
                      <Legend verticalAlign="top" height={36} iconSize={10} />
                      <Bar dataKey="Active" fill="#6366f1" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="PredictedPeak" fill="#fda4af" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Low stock indicators */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Medicine Stock Overview */}
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                  <h3 className="text-sm font-bold text-slate-900">Hospital Pharmacy Stock</h3>
                  <div className="space-y-2">
                    {hospital.medicines.map((m, i) => (
                      <div key={i} className="flex justify-between items-center text-xs p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
                        <div>
                          <span className="font-semibold block text-slate-800">{m.name}</span>
                          <span className="text-[10px] text-slate-400 block font-mono">Generic: {m.genericAlternative}</span>
                        </div>
                        <span className={`font-mono font-bold ${m.stock < 100 ? 'text-rose-600 animate-pulse' : 'text-emerald-600'}`}>
                          {m.stock} Units
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Blood stocks overview */}
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                  <h3 className="text-sm font-bold text-slate-900">Hospital Red Blood Reserves</h3>
                  <div className="grid grid-cols-4 gap-3">
                    {Object.entries(hospital.bloodBank).map(([group, val]) => (
                      <div key={group} className="text-center p-3 bg-slate-50 border border-slate-100 rounded-2xl">
                        <span className="text-xs font-extrabold text-rose-600 block">{group}</span>
                        <span className="text-sm font-bold text-slate-800 font-mono block mt-1">{val}</span>
                        <span className="text-[9px] text-slate-400 font-mono uppercase block mt-1">Units</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PATIENTS */}
          {activeTab === "patients" && (
            <div className="space-y-8">
              <div className="grid md:grid-cols-12 gap-8">
                {/* Patient registration Form */}
                <div className="md:col-span-5 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                  <h3 className="text-base font-bold text-slate-900">Admit or Log New Patient</h3>
                  <form onSubmit={handleAddPatient} className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 block">Patient Name</label>
                      <input 
                        type="text" 
                        value={newPatientName}
                        onChange={(e) => setNewPatientName(e.target.value)}
                        placeholder="E.g. Janet Jackson"
                        className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700 block">Age</label>
                        <input 
                          type="number" 
                          value={newPatientAge}
                          onChange={(e) => setNewPatientAge(e.target.value)}
                          className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none"
                          required
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700 block">Gender</label>
                        <select 
                          value={newPatientGender}
                          onChange={(e) => setNewPatientGender(e.target.value)}
                          className="w-full p-2.5 rounded-xl border border-slate-200 text-xs bg-white"
                        >
                          <option>Male</option>
                          <option>Female</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700 block">Blood Group</label>
                        <select 
                          value={newPatientBlood}
                          onChange={(e) => setNewPatientBlood(e.target.value)}
                          className="w-full p-2.5 rounded-xl border border-slate-200 text-xs bg-white"
                        >
                          <option>O+</option>
                          <option>O-</option>
                          <option>A+</option>
                          <option>A-</option>
                          <option>B+</option>
                          <option>B-</option>
                          <option>AB+</option>
                          <option>AB-</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700 block">Admission Type</label>
                        <select 
                          value={newPatientStatus}
                          onChange={(e) => setNewPatientStatus(e.target.value)}
                          className="w-full p-2.5 rounded-xl border border-slate-200 text-xs bg-white"
                        >
                          <option>Outpatient</option>
                          <option>Admitted (General)</option>
                          <option>Admitted (ICU)</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 block">Clinical Department</label>
                      <select 
                        value={newPatientDept}
                        onChange={(e) => setNewPatientDept(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-slate-200 text-xs bg-white"
                      >
                        <option>General Medicine</option>
                        <option>Cardiology</option>
                        <option>Pulmonology</option>
                        <option>Pediatrics</option>
                      </select>
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs transition-colors mt-2"
                    >
                      Register Admission Record
                    </button>
                  </form>
                </div>

                {/* Patient Roster */}
                <div className="md:col-span-7 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                  <h3 className="text-base font-bold text-slate-900">Current Admission Roster</h3>
                  <div className="space-y-3">
                    {patients.map((p) => (
                      <div key={p.id} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-between flex-wrap gap-4">
                        <div>
                          <span className="text-xs font-bold text-slate-800 block">{p.name} ({p.gender}, {p.age} yrs)</span>
                          <span className="text-[10px] text-slate-400 block font-mono">ID: {p.id} • Dept: {p.department} • Blood: {p.blood}</span>
                          <span className="text-[10px] text-slate-500 block leading-relaxed mt-1">History: {p.history}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            p.status.includes('Admitted (ICU)') ? 'bg-red-100 text-red-800' :
                            p.status.includes('Admitted') ? 'bg-indigo-100 text-indigo-800' :
                            p.status === 'Discharged' ? 'bg-slate-200 text-slate-600' :
                            'bg-emerald-100 text-emerald-800'
                          }`}>
                            {p.status}
                          </span>
                          {p.status.includes('Admitted') && (
                            <button 
                              onClick={() => handleDischarge(p.id)}
                              className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 text-[10px] font-semibold border border-rose-100 rounded"
                            >
                              Discharge
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: DOCTORS */}
          {activeTab === "doctors" && (
            <div className="space-y-8">
              <div className="grid md:grid-cols-12 gap-8">
                {/* Doctor Registration */}
                <div className="md:col-span-5 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                  <h3 className="text-base font-bold text-slate-900">Add Practitioner Profile</h3>
                  <form onSubmit={handleAddDoctor} className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 block">Doctor's Name</label>
                      <input 
                        type="text" 
                        value={newDocName}
                        onChange={(e) => setNewDocName(e.target.value)}
                        placeholder="E.g. Dr. Susan Foreman"
                        className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 block">Clinical Specialty</label>
                      <input 
                        type="text" 
                        value={newDocSpecialty}
                        onChange={(e) => setNewDocSpecialty(e.target.value)}
                        placeholder="E.g. Pulmonologist"
                        className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 block">Roster Department</label>
                      <select 
                        value={newDocDept}
                        onChange={(e) => setNewDocDept(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-slate-200 text-xs bg-white"
                      >
                        <option>General Medicine</option>
                        <option>Cardiology</option>
                        <option>Pulmonology</option>
                        <option>Pediatrics</option>
                      </select>
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs transition-colors mt-2"
                    >
                      Add Doctor to Registry
                    </button>
                  </form>
                </div>

                {/* Doctors Directory */}
                <div className="md:col-span-7 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                  <h3 className="text-base font-bold text-slate-900">Active Practitioner Status Directory</h3>
                  <div className="space-y-3">
                    {hospitalDoctors.map((d) => (
                      <div key={d.id} className="p-3 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-between gap-4">
                        <div>
                          <span className="text-xs font-bold text-slate-800 block">{d.name}</span>
                          <span className="text-[10px] text-slate-400 block">{d.specialty} • Dept: {d.department}</span>
                        </div>
                        <button 
                          onClick={() => toggleDoctorAvailability(d.id)}
                          title="Click to toggle availability"
                          className={`px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider transition-all hover:brightness-95 cursor-pointer ${
                            d.availability === 'Available' ? 'bg-emerald-100 text-emerald-800' :
                            d.availability === 'In Surgery' ? 'bg-indigo-100 text-indigo-800 animate-pulse' :
                            d.availability === 'Busy' ? 'bg-rose-100 text-rose-800' :
                            'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {d.availability} 🔄
                        </button>
                      </div>
                    ))}
                    {hospitalDoctors.length === 0 && (
                      <div className="p-6 text-center text-slate-400 text-xs font-medium">
                        No practitioners registered on this node.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: MEDICINE STOCK REGISTRY */}
          {activeTab === "inventory" && (
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-900">Clinical Pharmaceutical Database</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">Add, modify, or verify hospital dispensaries and set alert thresholds.</p>
                </div>

                <div className="space-y-3">
                  {hospital.medicines.map((m, i) => (
                    <div key={i} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex justify-between items-center flex-wrap gap-4">
                      <div>
                        <span className="text-xs font-bold text-slate-800 block">{m.name}</span>
                        <span className="text-[10px] text-slate-400 block font-mono">Standard Dosage Unit price: ${m.price.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <span className={`text-xs font-bold font-mono ${m.stock < 100 ? 'text-rose-600 animate-pulse font-extrabold' : 'text-slate-700'}`}>
                            {m.stock} Units
                          </span>
                        </div>
                        <button 
                          onClick={() => {
                            const list = [...hospital.medicines];
                            list[i].stock += 100;
                            onUpdateHospital({ ...hospital, medicines: list });
                            setNotifications(prev => [`Stock Refilled: added 100 units to ${m.name}.`, ...prev]);
                          }}
                          className="py-1 px-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[10px] font-semibold border border-indigo-100 rounded"
                        >
                          +100 Restock
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: PREDICTIVE AI SUPPLY CHAIN */}
          {activeTab === "predictions" && (
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-slate-900">AI Supply Chain Predictive Analytics</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Formulate predictive demand spikes using Google Gemini 3.5-flash based on current active bed counts, ICU loads, and blood bank stockpiles.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <select 
                    value={selectedPredictionType}
                    onChange={(e) => setSelectedPredictionType(e.target.value as any)}
                    className="p-2.5 rounded-xl border border-slate-200 text-xs bg-white font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="medicine">Medicine Shortage Prediction</option>
                    <option value="oxygen">Oxygen Demand Prediction</option>
                    <option value="blood">Blood Demand Prediction</option>
                    <option value="bed_occupancy">Bed Occupancy Prediction</option>
                  </select>

                  <button 
                    onClick={runAIForecast}
                    disabled={forecasting}
                    className="py-2.5 px-6 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs transition-colors disabled:opacity-50"
                  >
                    {forecasting ? "Predicting..." : "Execute AI Forecasting"}
                  </button>
                </div>
              </div>

              {forecasting && (
                <div className="p-8 bg-white rounded-3xl border border-slate-100 text-center space-y-3">
                  <RefreshCw className="animate-spin text-indigo-600 mx-auto" size={32} />
                  <p className="text-sm font-semibold text-slate-700">Synthesizing Logistics Predictors with Gemini AI...</p>
                </div>
              )}

              {forecastResult && (
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-8">
                  <div className="flex flex-wrap items-center justify-between border-b border-slate-100 pb-4 gap-4">
                    <div>
                      <h4 className="text-lg font-bold text-slate-900">{forecastResult.title}</h4>
                      <p className="text-xs text-slate-500 mt-1">{forecastResult.prediction}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 font-mono block uppercase">Confidence Interval</span>
                      <span className="text-lg font-extrabold text-indigo-600 font-mono block">{forecastResult.confidence}</span>
                    </div>
                  </div>

                  {/* Forecast Line Chart if forecastData exists */}
                  {forecastResult.forecastData && (
                    <div className="space-y-4">
                      <h5 className="text-xs font-mono text-slate-400 uppercase tracking-wide">Predicted Demand Trend Curve</h5>
                      <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={forecastResult.forecastData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="label" stroke="#94a3b8" fontSize={11} tickLine={false} />
                            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                            <Tooltip />
                            <Line type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={3} activeDot={{ r: 8 }} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-8 border-t border-slate-100 pt-6">
                    <div>
                      <span className="text-xs font-mono text-slate-400 uppercase block mb-2">Driving Factors</span>
                      <ul className="space-y-2 text-xs text-slate-600 list-disc pl-4">
                        {forecastResult.factors?.map((f: string, i: number) => (
                          <li key={i}>{f}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <span className="text-xs font-mono text-slate-400 uppercase block mb-2">Recommended Corrective Actions</span>
                      <ul className="space-y-2 text-xs text-emerald-800 font-medium list-none">
                        {forecastResult.recommendations?.map((r: string, i: number) => (
                          <li key={i} className="flex items-center gap-2">
                            <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 6: APPOINTMENTS MANAGEMENT */}
          {activeTab === "appointments" && (
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4 font-sans text-left">
                <h3 className="text-xl font-bold text-slate-900">Patient Appointment Control Panel</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Review incoming medical consultation requests, verify physician availability, and approve or decline reservations.
                </p>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-bold text-slate-900">Requested Slots ({appointments.filter(a => a.hospitalId === hospital.id).length})</h4>
                  <div className="text-xs text-slate-400 font-mono">NODE: {hospital.name}</div>
                </div>

                <div className="space-y-3">
                  {appointments.filter(a => a.hospitalId === hospital.id).map((apt) => (
                    <div key={apt.id} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex flex-wrap items-center justify-between gap-4 font-sans text-left">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-800">{apt.patientName}</span>
                          <span className="text-[10px] font-mono text-slate-400">ID: {apt.patientId}</span>
                        </div>
                        <div className="text-[11px] text-slate-600 mt-0.5 font-semibold">
                          Doctor: <span className="text-indigo-600 font-bold">{apt.doctorName}</span> ({apt.specialty})
                        </div>
                        <div className="text-[10px] text-slate-400 mt-1">
                          Requested slot: <span className="font-semibold text-slate-700">{apt.date}</span> at <span className="font-semibold text-slate-700">{apt.time}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wide ${
                          apt.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' :
                          apt.status === 'cancelled' ? 'bg-rose-100 text-rose-800' :
                          'bg-amber-100 text-amber-800'
                        }`}>
                          {apt.status}
                        </span>

                        {apt.status === "pending" && (
                          <div className="flex gap-2">
                            <button 
                              onClick={() => {
                                onUpdateAppointments(prev => prev.map(a => a.id === apt.id ? { ...a, status: 'confirmed' } : a));
                                setNotifications(prev => [`Approved appointment for ${apt.patientName} with ${apt.doctorName}.`, ...prev]);
                              }}
                              className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-semibold rounded-lg shadow-sm transition-colors cursor-pointer"
                            >
                              Confirm
                            </button>
                            <button 
                              onClick={() => {
                                onUpdateAppointments(prev => prev.map(a => a.id === apt.id ? { ...a, status: 'cancelled' } : a));
                                setNotifications(prev => [`Declined appointment for ${apt.patientName}.`, ...prev]);
                              }}
                              className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 text-[10px] font-semibold border border-rose-100 rounded-lg transition-colors cursor-pointer"
                            >
                              Decline
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  {appointments.filter(a => a.hospitalId === hospital.id).length === 0 && (
                    <div className="p-8 text-center text-slate-400 text-xs font-medium bg-slate-50 border border-slate-100 rounded-2xl">
                      No appointment bookings for this hospital node yet.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
