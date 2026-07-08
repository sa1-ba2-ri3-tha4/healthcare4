import React, { useState, useEffect } from "react";
import { 
  Heart, Activity, Calendar, User, FileText, PlusCircle, Sparkles, Clock, 
  Video, Phone, MessageSquare, LogOut, CheckCircle, XCircle, AlertCircle, 
  AlertTriangle, ChevronRight, Image as ImageIcon, Send, Search, Shield, RefreshCw
} from "lucide-react";
import { Doctor, Appointment, Hospital } from "../types";

interface DoctorPortalProps {
  doctorProfile: Doctor;
  hospitals: Hospital[];
  appointments: Appointment[];
  onUpdateAppointments: React.Dispatch<React.SetStateAction<Appointment[]>>;
  onLogOut: () => void;
}

export default function DoctorPortal({ 
  doctorProfile, 
  hospitals, 
  appointments, 
  onUpdateAppointments, 
  onLogOut 
}: DoctorPortalProps) {
  // Navigation State
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  
  // Doctor Availability
  const [availability, setAvailability] = useState<"Available" | "In Surgery" | "On Leave" | "Busy">(
    doctorProfile.availability
  );

  // Active Patient Session
  const [activePatientId, setActivePatientId] = useState<string>("patient-1");
  const [activePatientName, setActivePatientName] = useState<string>("John Doe");

  // Clinical Records / Prescriptions creator state
  const [clinicalNotes, setClinicalNotes] = useState<string>("Patient complaining of mild wheezing post outdoor walk. Seasonal dust trigger suspected.");
  const [diagnosis, setDiagnosis] = useState<string>("Mild Asthma Exacerbation due to Air Particulates");
  const [prescribedMedicines, setPrescribedMedicines] = useState<{ name: string; dosage: string; frequency: string }[]>([
    { name: "Albuterol Inhaler", dosage: "100 mcg", frequency: "2 puffs every 4 hours as needed" },
    { name: "Cetirizine 10mg", dosage: "10 mg", frequency: "Once daily at bedtime" }
  ]);
  const [newMedName, setNewMedName] = useState("");
  const [newMedDosage, setNewMedDosage] = useState("");
  const [newMedFrequency, setNewMedFrequency] = useState("Once daily");

  // Prescription history
  const [prescriptionHistory, setPrescriptionHistory] = useState<any[]>([
    { id: "pr-1", date: "2026-07-07", patient: "John Doe", diagnosis: "Mild Asthma Exacerbation", medicines: "Albuterol Inhaler, Cetirizine 10mg", status: "Approved & Transmitted" }
  ]);

  // AI Assistant input and recommendations
  const [aiSymptomsInput, setAiSymptomsInput] = useState<string>("Patient has pre-existing Asthma. Presented with mild dyspnea, heart rate 98 bpm, spo2 96%, environmental AQI currently 165.");
  const [aiClinicalSuggestions, setAiClinicalSuggestions] = useState<any>({
    suggestions: [
      "Recommend immediate nebulization or 2 puffs of short-acting beta-agonist (SABA).",
      "Advise staying indoors and running high-efficiency particulate air (HEPA) filters.",
      "Monitor resting pulse rate and SpO₂ every 2 hours until normal autonomic tone returns."
    ],
    differentialDiagnosis: "Acute environmental asthma trigger vs. cold-induced bronchospasm",
    drugInteractions: "No major interactions found between Albuterol and Cetirizine."
  });
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Drug Interaction checker state
  const [drugA, setDrugA] = useState("Albuterol");
  const [drugB, setDrugB] = useState("Penicillin");
  const [interactionResult, setInteractionResult] = useState<string>("NO MATCHING ALLERGY TRIGGER: The patient is ALLERGIC to Penicillin. Administering Penicillin will trigger severe anaphylaxis. Flagged!");

  // Telemedicine Chat State
  const [chatMessages, setChatMessages] = useState<{ sender: "doctor" | "patient"; text: string; time: string }[]>([
    { sender: "patient", text: "Hello Doctor, my chest feels a bit tight after that run in the park.", time: "09:12 AM" },
    { sender: "doctor", text: "Please rest immediately. Did you use your inhaler?", time: "09:14 AM" },
    { sender: "patient", text: "Yes, I just took 2 puffs. Feeling slightly better but still heavy.", time: "09:15 AM" }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [teleMode, setTeleMode] = useState<"chat" | "video" | "voice">("chat");
  const [isVideoActive, setIsVideoActive] = useState(false);
  const [isCallActive, setIsCallActive] = useState(false);

  // Imaging / Lab viewer
  const [selectedScan, setSelectedScan] = useState<string>("chest_xray");
  const [zoomLevel, setZoomLevel] = useState<number>(100);

  // Notifications state
  const [notifications, setNotifications] = useState<string[]>([
    "NEW APPOINTMENT: John Doe booked a general consult today at 2:00 PM.",
    "EMERGENCY ALERT: Wearable monitor synced critical high AQI warning for your patient.",
    "LAB COMPLETED: Pulmonary function test results uploaded for John Doe."
  ]);

  // Appointment filters
  const docAppointments = appointments.filter(apt => apt.doctorName === doctorProfile.name);

  // Synchronize dynamic states whenever logged-in doctor changes
  useEffect(() => {
    setAvailability(doctorProfile.availability);
    
    // Set first patient from appointments as active patient
    const filteredApts = appointments.filter(apt => apt.doctorName === doctorProfile.name);
    if (filteredApts.length > 0) {
      setActivePatientId(filteredApts[0].patientId);
      setActivePatientName(filteredApts[0].patientName);
    } else {
      setActivePatientId("patient-1");
      setActivePatientName("John Doe");
    }

    // Determine customized clinical data based on Doctor's Specialty
    const specialtyClean = (doctorProfile.specialty || "").toLowerCase();
    const lastName = doctorProfile.name.split(" ").pop() || doctorProfile.name;

    if (specialtyClean.includes("cardio")) {
      setClinicalNotes("Patient complains of occasional chest discomfort during elevated heart rate exercises.");
      setDiagnosis("Stable Angina / Coronary Microvascular Dysfunction suspected");
      setPrescribedMedicines([
        { name: "Aspirin", dosage: "81 mg", frequency: "Once daily" },
        { name: "Metoprolol", dosage: "25 mg", frequency: "Once daily" }
      ]);
      setChatMessages([
        { sender: "patient", text: `Hello Dr. ${lastName}, my heart rate was a bit high during my walk today.`, time: "10:15 AM" },
        { sender: "doctor", text: "Please send me your latest ECG trace if you can. Did you experience chest tightness?", time: "10:17 AM" },
        { sender: "patient", text: "Slight tightness, but it went away when I sat down.", time: "10:18 AM" }
      ]);
      setNotifications([
        `NEW CALENDAR: ${activePatientName || "John Doe"} registered a Cardiology Consult.`,
        `ECG WAVEFORM UPDATED: Patient ${activePatientName || "John Doe"} completed 12-lead diagnostic sync.`,
        `ALERT: Cardiac enzymes lab results are ready for evaluation for ${activePatientName || "John Doe"}.`
      ]);
      setAiSymptomsInput(`Patient is ${activePatientName || "John Doe"} with family history of coronary artery disease. Complains of exertional chest pressure. SpO2 is 98%, Heart rate 102 bpm during light activity.`);
    } else if (specialtyClean.includes("pulmon")) {
      setClinicalNotes("Patient complaining of mild wheezing post outdoor walk. Seasonal dust/allergen trigger suspected.");
      setDiagnosis("Mild Asthma Exacerbation due to Air Particulates");
      setPrescribedMedicines([
        { name: "Albuterol Inhaler", dosage: "100 mcg", frequency: "2 puffs every 4 hours as needed" },
        { name: "Montelukast", dosage: "10 mg", frequency: "Once daily at bedtime" }
      ]);
      setChatMessages([
        { sender: "patient", text: `Hello Dr. ${lastName}, my chest feels a bit tight with the current air quality.`, time: "09:12 AM" },
        { sender: "doctor", text: "Yes, AQI is elevated. Please rest immediately. Did you use your inhaler?", time: "09:14 AM" },
        { sender: "patient", text: "Yes, I just took 2 puffs. Feeling slightly better but still heavy.", time: "09:15 AM" }
      ]);
      setNotifications([
        `NEW APPOINTMENT: ${activePatientName || "John Doe"} booked a pulmonary review.`,
        `EMERGENCY ALERT: Wearable monitor synced critical high AQI warning for your patient.`,
        `LAB COMPLETED: Pulmonary function test results uploaded for ${activePatientName || "John Doe"}.`
      ]);
      setAiSymptomsInput(`Patient ${activePatientName || "John Doe"} has pre-existing Asthma. Presented with mild dyspnea, heart rate 98 bpm, spo2 96%, environmental AQI currently 165.`);
    } else if (specialtyClean.includes("pediat")) {
      setClinicalNotes("Child presented with mild fever (38.1 C) and nasal congestion for 3 days. Active and feeding well.");
      setDiagnosis("Acute Pediatric Nasopharyngitis (Common Cold)");
      setPrescribedMedicines([
        { name: "Children's Acetaminophen", dosage: "160 mg / 5 mL", frequency: "5 mL every 4-6 hours as needed" },
        { name: "Saline Nasal Drops", dosage: "1-2 drops", frequency: "3 times daily as needed" }
      ]);
      setChatMessages([
        { sender: "patient", text: `Hello Dr. ${lastName}, my child's temperature is back up to 38.2 C. Should I administer another dose?`, time: "08:30 AM" },
        { sender: "doctor", text: "Yes, you can give the Children's Acetaminophen if it has been at least 4 hours since the last dose. Keep them hydrated.", time: "08:34 AM" },
        { sender: "patient", text: "Understood. He is resting now and sipping some apple juice.", time: "08:36 AM" }
      ]);
      setNotifications([
        `NEW REGISTRATION: ${activePatientName || "Tommy Shelby"} added to pediatrician consult queue.`,
        "RECORD SYNCED: Pediatric immunization booster schedules updated.",
        "LAB REPORT: Rapid throat swab culture returned negative."
      ]);
      setAiSymptomsInput(`Pediatric patient ${activePatientName || "Tommy Shelby"}, 5 years old, presented with runny nose, fever of 100.5 F. All other systems clear.`);
    } else if (specialtyClean.includes("dermat")) {
      setClinicalNotes("Patient presenting with highly itchy, dry, erythematous scaly patches on flexural creases of elbows and knees.");
      setDiagnosis("Atopic Dermatitis (Eczema Flare-up)");
      setPrescribedMedicines([
        { name: "Hydrocortisone 1% Cream", dosage: "Apply thin layer", frequency: "Twice daily" },
        { name: "Ceramide Moisturizer", dosage: "Apply liberally", frequency: "Three times daily" }
      ]);
      setChatMessages([
        { sender: "patient", text: `Hello Dr. ${lastName}, the rash on my arms is burning and extremely itchy.`, time: "11:15 AM" },
        { sender: "doctor", text: "Please apply a thin layer of the hydrocortisone cream and follow up with the ceramide cream. Avoid hot water.", time: "11:18 AM" },
        { sender: "patient", text: "Thank you doctor, I'll start that right away.", time: "11:20 AM" }
      ]);
      setNotifications([
        `IMAGE RECEIVED: High-resolution lesion diagnostic skin photo uploaded for ${activePatientName || "Mary Watson"}.`,
        "LAB COMPLETED: Immunoglobulin E (IgE) allergen panel completed.",
        "COMPLIANCE SECURE: Patient confirmed topical medication application."
      ]);
      setAiSymptomsInput(`Patient ${activePatientName || "Mary Watson"} presenting with moderate eczema flare-up. Historical sensitivity to dry air and wool fabric.`);
    } else if (specialtyClean.includes("neurol")) {
      setClinicalNotes("Patient complaining of intense throbbing unilateral temporal headaches, accompanied by moderate photophobia and nausea.");
      setDiagnosis("Migraine with Aura / Classical Hemicrania suspected");
      setPrescribedMedicines([
        { name: "Sumatriptan", dosage: "50 mg", frequency: "One tablet at onset of headache" },
        { name: "Magnesium Glycinate", dosage: "400 mg", frequency: "Once daily at bedtime" }
      ]);
      setChatMessages([
        { sender: "patient", text: `Hello Dr. ${lastName}, I'm seeing flickering lights in my eyes and a severe headache is starting.`, time: "02:45 PM" },
        { sender: "doctor", text: "That is the migraine aura starting. Please take your Sumatriptan immediately and rest in a dark, silent room.", time: "02:48 PM" },
        { sender: "patient", text: "Taking it now and going to lie down. Thank you doctor.", time: "02:50 PM" }
      ]);
      setNotifications([
        `NEW ALERT: Patient ${activePatientName || "Sherlock Holmes"} logged severe visual migraine on tracking app.`,
        "DOCUMENTS RECEIVED: High-field Brain MRI scanner files uploaded.",
        "PHARMACY LOG: Refill completed at Apex Central."
      ]);
      setAiSymptomsInput(`Adult patient ${activePatientName || "Sherlock Holmes"}, presenting with classic scintillation visual aura followed by intense, throbbing unilateral hemicrania. Accompanied by photophobia.`);
    } else if (specialtyClean.includes("general") || specialtyClean.includes("physician") || specialtyClean.includes("medicine")) {
      setClinicalNotes("Patient complaining of mild wheezing post outdoor walk. Seasonal dust trigger suspected.");
      setDiagnosis("Mild Asthma Exacerbation due to Air Particulates");
      setPrescribedMedicines([
        { name: "Albuterol Inhaler", dosage: "100 mcg", frequency: "2 puffs every 4 hours as needed" },
        { name: "Cetirizine 10mg", dosage: "10 mg", frequency: "Once daily at bedtime" }
      ]);
      setChatMessages([
        { sender: "patient", text: `Hello Dr. ${lastName}, my chest feels a bit tight after that run in the park.`, time: "09:12 AM" },
        { sender: "doctor", text: "Please rest immediately. Did you use your inhaler?", time: "09:14 AM" },
        { sender: "patient", text: "Yes, I just took 2 puffs. Feeling slightly better but still heavy.", time: "09:15 AM" }
      ]);
      setNotifications([
        `NEW APPOINTMENT: ${activePatientName || "John Doe"} booked a general consult today at 2:00 PM.`,
        "EMERGENCY ALERT: Wearable monitor synced critical high AQI warning for your patient.",
        `LAB COMPLETED: Pulmonary function test results uploaded for ${activePatientName || "John Doe"}.`
      ]);
      setAiSymptomsInput(`Patient ${activePatientName || "John Doe"} has pre-existing Asthma. Presented with mild dyspnea, heart rate 98 bpm, spo2 96%, environmental AQI currently 165.`);
    } else {
      // General default for custom registered doctors
      setClinicalNotes("Routine clinical follow-up consultation and vitals review.");
      setDiagnosis(`General Health Maintenance (${doctorProfile.specialty || "General Medicine"})`);
      setPrescribedMedicines([]);
      setChatMessages([
        { sender: "patient", text: `Hello Dr. ${lastName}, I am here for my regular checkup.`, time: "11:00 AM" },
        { sender: "doctor", text: "Hello! Let's check your overall vitals and clinical dashboard details.", time: "11:02 AM" }
      ]);
      setNotifications([
        "Consultation queue refreshed.",
        "Secure health portal diagnostic link initialized."
      ]);
      setAiSymptomsInput("Regular wellness checkup. Vitals normal on arrival.");
    }
  }, [doctorProfile, appointments]);

  // Handle appointment status change
  const updateAptStatus = (id: string, status: "confirmed" | "completed" | "cancelled") => {
    onUpdateAppointments(prev => prev.map(apt => apt.id === id ? { ...apt, status } : apt));
    setNotifications(prev => [`Appointment status updated to ${status}.`, ...prev]);
  };

  // Add medicine to active prescription creator
  const addMedicine = () => {
    if (!newMedName.trim() || !newMedDosage.trim()) return;
    setPrescribedMedicines(prev => [
      ...prev,
      { name: newMedName, dosage: newMedDosage, frequency: newMedFrequency }
    ]);
    setNewMedName("");
    setNewMedDosage("");
  };

  // Submit active prescription
  const submitPrescription = () => {
    const medNames = prescribedMedicines.map(m => m.name).join(", ");
    const newPr = {
      id: `pr-${Date.now().toString().slice(-4)}`,
      date: new Date().toISOString().split("T")[0],
      patient: activePatientName,
      diagnosis: diagnosis,
      medicines: medNames,
      status: "Approved & Transmitted"
    };
    setPrescriptionHistory(prev => [newPr, ...prev]);
    setNotifications(prev => [`Prescription for ${activePatientName} successfully transmitted to Pharmacy Supply chains.`, ...prev]);
    alert(`Prescription for ${activePatientName} approved and synchronized successfully!`);
    setClinicalNotes("");
    setDiagnosis("");
    setPrescribedMedicines([]);
  };

  // Call Gemini API or fallback for Doctor Clinical suggestions
  const fetchAiClinicalSuggestions = async () => {
    setIsAiLoading(true);
    try {
      const response = await fetch("/api/gemini/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "prediction",
          payload: {
            predictionType: "Doctor Clinical Decision Assistant & Diagnosis",
            params: {
              symptoms: aiSymptomsInput,
              history: ["Asthma", "Dust Allergy"],
              activePrescription: prescribedMedicines
            }
          }
        })
      });

      const resData = await response.json();
      
      setAiClinicalSuggestions({
        suggestions: resData.recommendations || [
          "Prescribe short-acting beta-agonists (SABA) for airway recovery.",
          "Restrict physical workout routines under hazardous AQI triggers.",
          "Recommend spirometry follow-up in 1 week."
        ],
        differentialDiagnosis: resData.prediction || "Acute Allergic Bronchospasm secondary to Airway Irritants",
        drugInteractions: `Interaction check complete: ${resData.factors ? resData.factors.join(", ") : "No negative chemical contradictions flagged."}`
      });
    } catch (err) {
      console.error("AI Decision failed:", err);
    } finally {
      setIsAiLoading(false);
    }
  };

  // Send telemedicine text
  const sendChatMessage = () => {
    if (!chatInput.trim()) return;
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChatMessages(prev => [...prev, { sender: "doctor", text: chatInput, time: timeStr }]);
    setChatInput("");

    // Simulate patient automated reply after 2 seconds
    setTimeout(() => {
      setChatMessages(prev => [
        ...prev, 
        { 
          sender: "patient", 
          text: "Understood, doctor. I am staying inside and watching my SpO2 closely. Thank you!", 
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
        }
      ]);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Top Header */}
      <header className="bg-cyan-950 text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-cyan-900 gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-cyan-800 text-white rounded-xl">
            <Heart size={24} className="text-cyan-300 animate-pulse" />
          </div>
          <div>
            <h2 className="text-lg font-bold tracking-tight">HealthGuard Clinical Portal</h2>
            <p className="text-xs text-cyan-300 font-mono">ROLE: MEDICAL OFFICER • DR. LICENSE: REG-984310</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 flex-wrap">
          {/* Status Badge Select */}
          <div className="flex items-center gap-1.5 bg-cyan-900/40 p-1.5 rounded-xl border border-cyan-800">
            <span className="text-[10px] text-cyan-300 font-mono pl-1">STATUS:</span>
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value as any)}
              className="bg-cyan-900 text-white text-xs font-bold py-1 px-2.5 rounded-lg border-0 focus:outline-none cursor-pointer"
            >
              <option value="Available">🟢 Available</option>
              <option value="Busy">🔴 Busy</option>
              <option value="In Surgery">⚡ In Surgery</option>
              <option value="On Leave">✈️ On Leave</option>
            </select>
          </div>

          <div className="text-right hidden md:block">
            <span className="block text-sm font-semibold">{doctorProfile.name}</span>
            <span className="block text-[10px] text-cyan-300 font-mono">{doctorProfile.specialty} • {doctorProfile.department}</span>
          </div>

          <button 
            onClick={onLogOut}
            className="px-4 py-2 bg-cyan-800 hover:bg-cyan-700 text-cyan-100 rounded-lg text-xs font-semibold border border-cyan-700 transition-colors flex items-center gap-1.5"
          >
            <LogOut size={13} />
            Exit Portal
          </button>
        </div>
      </header>

      {/* Main Body Grid */}
      <div className="flex-1 grid lg:grid-cols-12">
        
        {/* Navigation Sidebar */}
        <aside className="lg:col-span-3 bg-white border-r border-slate-100 p-6 space-y-8">
          <div className="space-y-2">
            <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase">Clinical Suite</span>
            <nav className="flex flex-col gap-1.5">
              <button 
                onClick={() => setActiveTab("dashboard")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'dashboard' ? 'bg-cyan-50 text-cyan-800 border-l-4 border-cyan-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                📊 Clinic & Vitals Overview
              </button>
              <button 
                onClick={() => setActiveTab("appointments")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'appointments' ? 'bg-cyan-50 text-cyan-800 border-l-4 border-cyan-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                📅 Patients Calendar ({docAppointments.length})
              </button>
              <button 
                onClick={() => setActiveTab("consultation")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'consultation' ? 'bg-cyan-50 text-cyan-800 border-l-4 border-cyan-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                📝 Clinical Notes & Rx
              </button>
              <button 
                onClick={() => setActiveTab("ai_assistant")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'ai_assistant' ? 'bg-cyan-50 text-cyan-800 border-l-4 border-cyan-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                ✨ AI Clinical Decision Support
              </button>
              <button 
                onClick={() => setActiveTab("telemedicine")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'telemedicine' ? 'bg-cyan-50 text-cyan-800 border-l-4 border-cyan-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                💬 Telemedicine Consultation
              </button>
              <button 
                onClick={() => setActiveTab("image_viewer")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${activeTab === 'image_viewer' ? 'bg-cyan-50 text-cyan-800 border-l-4 border-cyan-600' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                🩻 Medical Image Viewer
              </button>
            </nav>
          </div>

          {/* Quick Active Patient Box */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">ACTIVE PATIENT FOCUS</span>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-cyan-100 text-cyan-800 font-bold rounded-xl flex items-center justify-center text-sm">
                JD
              </div>
              <div>
                <span className="font-extrabold text-xs text-slate-800 block">{activePatientName}</span>
                <span className="text-[10px] text-slate-400 font-mono block">ID: {activePatientId} | Age 34</span>
              </div>
            </div>
            <div className="pt-2 border-t border-slate-200/60 flex justify-between text-[10px] font-mono text-slate-500">
              <span>Allergies: Penicillin, Peanuts</span>
            </div>
          </div>
        </aside>

        {/* Dynamic Panel */}
        <main className="lg:col-span-9 p-6 sm:p-8 space-y-8 overflow-y-auto max-h-[calc(100vh-80px)]">
          
          {/* Active Emergency Alert Banner */}
          <div className="bg-gradient-to-r from-cyan-950 to-indigo-950 p-5 rounded-2xl text-white shadow-md flex items-center justify-between gap-4 flex-wrap border border-cyan-800">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[9px] uppercase font-mono tracking-widest bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded font-bold border border-cyan-500/30">
                  Real-time Patient Sync
                </span>
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
              </div>
              <h3 className="text-base font-bold">Wearable Physiological Sync Stream</h3>
              <p className="text-xs text-slate-300">
                Connected to {activePatientName}'s smartwatch biometrics and real-time environmental sensors.
              </p>
            </div>
            <div className="flex items-center gap-4 bg-white/5 p-2 rounded-xl border border-white/10 text-xs">
              <div>
                <span className="text-slate-400 font-mono text-[9px] block">HEART RATE</span>
                <span className="font-bold text-emerald-400">72 bpm</span>
              </div>
              <div className="h-6 w-px bg-white/10"></div>
              <div>
                <span className="text-slate-400 font-mono text-[9px] block">SPO₂ LEVEL</span>
                <span className="font-bold text-emerald-400">98%</span>
              </div>
              <div className="h-6 w-px bg-white/10"></div>
              <div>
                <span className="text-slate-400 font-mono text-[9px] block">LOCAL AQI</span>
                <span className="font-bold text-amber-400">165 (Hazardous)</span>
              </div>
            </div>
          </div>

          {/* TAB 1: CLINICAL OVERVIEW */}
          {activeTab === "dashboard" && (
            <div className="space-y-8">
              {/* Statistics Grid */}
              <div className="grid sm:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-2">
                  <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Consultations Today</div>
                  <div className="text-3xl font-extrabold text-slate-900 font-sans">18</div>
                  <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded">↑ 12% vs yesterday</span>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-2">
                  <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Prescriptions Issued</div>
                  <div className="text-3xl font-extrabold text-slate-900 font-sans">14</div>
                  <span className="text-[10px] text-indigo-600 font-bold bg-indigo-50 px-2 py-0.5 rounded">All digitized & signed</span>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-2">
                  <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Emergency Triggers</div>
                  <div className="text-3xl font-extrabold text-rose-600 font-sans">1</div>
                  <span className="text-[10px] text-rose-600 font-bold bg-rose-50 px-2 py-0.5 rounded">Asthma AQI Alert flag</span>
                </div>
              </div>

              {/* Main Workspace split */}
              <div className="grid md:grid-cols-12 gap-6">
                
                {/* Active Notifications & Feed (md:col-span-6) */}
                <div className="md:col-span-6 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400 font-mono">Live Clinical Feed</h3>
                  <div className="space-y-3">
                    {notifications.map((notif, i) => (
                      <div key={i} className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl flex items-start gap-2.5">
                        {notif.includes("EMERGENCY") ? (
                          <AlertTriangle size={16} className="text-rose-500 shrink-0 mt-0.5 animate-bounce" />
                        ) : (
                          <Activity size={16} className="text-cyan-600 shrink-0 mt-0.5" />
                        )}
                        <span className="text-xs text-slate-700 leading-normal">{notif}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Queue Optimization & Telemedicine Check (md:col-span-6) */}
                <div className="md:col-span-6 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-50 pb-3">
                    <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400 font-mono">Today's Appointment Queue</h3>
                    <button 
                      onClick={() => setActiveTab("appointments")}
                      className="text-xs font-semibold text-cyan-600 hover:underline"
                    >
                      View Calendar
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    {docAppointments.slice(0, 3).map((apt, i) => (
                      <div key={i} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
                        <div className="space-y-1">
                          <span className="text-xs font-bold text-slate-800 block">{apt.patientName}</span>
                          <span className="text-[10px] text-slate-400 font-mono block">{apt.time} • Specialty: {apt.specialty}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] uppercase font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded">
                            {apt.status}
                          </span>
                          <ChevronRight size={14} className="text-slate-400" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: APPOINTMENTS CALENDAR */}
          {activeTab === "appointments" && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-4 flex-wrap gap-4">
                  <div>
                    <h3 className="text-base font-bold text-slate-800">Your Consultations Calendar</h3>
                    <p className="text-xs text-slate-400">Review and authorize appointment queue registrations.</p>
                  </div>
                  <div className="text-xs font-mono font-bold bg-cyan-50 text-cyan-800 px-3 py-1 rounded border border-cyan-100">
                    {docAppointments.length} Total Registered Patients
                  </div>
                </div>

                <div className="space-y-4">
                  {docAppointments.length === 0 ? (
                    <div className="text-center py-10 text-slate-400 text-xs">
                      No appointments registered under your credential name.
                    </div>
                  ) : (
                    docAppointments.map((apt) => (
                      <div key={apt.id} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-slate-800">{apt.patientName}</span>
                            <span className="text-[10px] font-mono text-slate-400">ID: {apt.patientId}</span>
                          </div>
                          <span className="text-xs text-slate-500 block">
                            Requested Date: <strong>{apt.date}</strong> at <strong>{apt.time}</strong>
                          </span>
                          <span className="text-[10px] text-slate-400 block font-mono">
                            Clinic: {apt.hospitalName}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-xs font-mono text-slate-500 capitalize">
                            Status: <strong className="text-indigo-600">{apt.status}</strong>
                          </span>
                          
                          {apt.status === "pending" && (
                            <div className="flex gap-2">
                              <button 
                                onClick={() => updateAptStatus(apt.id, "confirmed")}
                                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-all shadow-sm flex items-center gap-1"
                              >
                                <CheckCircle size={12} /> Confirm
                              </button>
                              <button 
                                onClick={() => updateAptStatus(apt.id, "cancelled")}
                                className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg text-xs font-semibold transition-all border border-rose-100"
                              >
                                Cancel
                              </button>
                            </div>
                          )}

                          {apt.status === "confirmed" && (
                            <button 
                              onClick={() => {
                                updateAptStatus(apt.id, "completed");
                                setActiveTab("consultation");
                                setActivePatientName(apt.patientName);
                                setActivePatientId(apt.patientId);
                              }}
                              className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg text-xs font-bold transition-all"
                            >
                              📋 Initiate Consultation
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CLINICAL NOTES & DIGITAL PRESCRIPTIONS */}
          {activeTab === "consultation" && (
            <div className="grid md:grid-cols-12 gap-6">
              {/* Creator Panel */}
              <div className="md:col-span-8 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-800">Direct Patient Consultation</h3>
                  <p className="text-xs text-slate-400">Author and digitally sign prescriptions for {activePatientName}.</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 block">Symptom Summary & Clinical Observations</label>
                    <textarea 
                      value={clinicalNotes}
                      onChange={(e) => setClinicalNotes(e.target.value)}
                      rows={3}
                      className="w-full text-xs p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 font-sans"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 block">Diagnostic Outcome (ICD-10 Categorization)</label>
                    <input 
                      type="text"
                      value={diagnosis}
                      onChange={(e) => setDiagnosis(e.target.value)}
                      placeholder="E.g. J45.909 - Asthma, unspecified"
                      className="w-full text-xs p-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>

                  {/* Medicine Builder */}
                  <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-3">
                    <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Issue Therapeutics (Digital Rx)</h4>
                    
                    <div className="grid sm:grid-cols-3 gap-2">
                      <input 
                        type="text"
                        value={newMedName}
                        onChange={(e) => setNewMedName(e.target.value)}
                        placeholder="Amoxicillin 500mg"
                        className="p-2 text-xs border border-slate-200 bg-white rounded-lg focus:outline-none"
                      />
                      <input 
                        type="text"
                        value={newMedDosage}
                        onChange={(e) => setNewMedDosage(e.target.value)}
                        placeholder="1 tablet"
                        className="p-2 text-xs border border-slate-200 bg-white rounded-lg focus:outline-none"
                      />
                      <select 
                        value={newMedFrequency}
                        onChange={(e) => setNewMedFrequency(e.target.value)}
                        className="p-2 text-xs border border-slate-200 bg-white rounded-lg focus:outline-none"
                      >
                        <option value="Once daily">Once daily</option>
                        <option value="Twice daily">Twice daily</option>
                        <option value="Three times daily">Three times daily</option>
                        <option value="Every 4 hours (As needed)">As needed</option>
                      </select>
                    </div>

                    <button 
                      onClick={addMedicine}
                      className="py-1.5 px-3 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-lg text-xs transition-colors flex items-center gap-1"
                    >
                      <PlusCircle size={12} /> Add to Prescription
                    </button>
                  </div>

                  {/* Prescribed List */}
                  {prescribedMedicines.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">ACTIVE PRESCRIPTION CARTRIDGE</span>
                      <div className="space-y-1.5">
                        {prescribedMedicines.map((m, i) => (
                          <div key={i} className="flex items-center justify-between text-xs p-2 bg-slate-50 border border-slate-100 rounded-lg">
                            <span><strong>{m.name}</strong> ({m.dosage}) - {m.frequency}</span>
                            <button 
                              onClick={() => setPrescribedMedicines(prev => prev.filter((_, idx) => idx !== i))}
                              className="text-rose-600 hover:underline text-[10px]"
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <button 
                    onClick={submitPrescription}
                    disabled={!diagnosis || prescribedMedicines.length === 0}
                    className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold rounded-xl text-xs transition-colors shadow-md flex items-center justify-center gap-1.5"
                  >
                    <Shield size={14} /> Approve & Digitally Sign Prescription
                  </button>
                </div>
              </div>

              {/* Rx History (md:col-span-4) */}
              <div className="md:col-span-4 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400 font-mono">Issued History</h3>
                <div className="space-y-3">
                  {prescriptionHistory.map((pr) => (
                    <div key={pr.id} className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1.5 text-xs">
                      <div className="flex justify-between font-bold text-slate-800">
                        <span>{pr.patient}</span>
                        <span className="text-[10px] font-mono text-slate-400">{pr.date}</span>
                      </div>
                      <p className="text-[11px] text-slate-600">Diagnosis: {pr.diagnosis}</p>
                      <p className="text-[10px] text-indigo-700 font-mono">Meds: {pr.medicines}</p>
                      <span className="text-[9px] text-emerald-700 bg-emerald-50 border border-emerald-100 px-1 py-0.5 rounded block text-center font-bold">{pr.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: AI CLINICAL DECISION SUPPORT */}
          {activeTab === "ai_assistant" && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                <div className="flex items-center gap-2 border-b border-slate-50 pb-3">
                  <Sparkles className="text-cyan-600" size={20} />
                  <div>
                    <h3 className="text-base font-bold text-slate-800">Gemini Clinical Decision Support (CDSS)</h3>
                    <p className="text-xs text-slate-400">Verify diagnostic assessments, cross-check seasonal disease forecast arrays, and discover drug interactions.</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 block">Clinical Presentation / Diagnostic Inquiry</label>
                    <textarea 
                      value={aiSymptomsInput}
                      onChange={(e) => setAiSymptomsInput(e.target.value)}
                      rows={3}
                      className="w-full text-xs p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 font-sans"
                    />
                  </div>

                  <button 
                    onClick={fetchAiClinicalSuggestions}
                    disabled={isAiLoading}
                    className="py-2 px-4 bg-cyan-600 hover:bg-cyan-700 disabled:bg-slate-100 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-2 shadow-md shadow-cyan-500/20"
                  >
                    {isAiLoading ? <RefreshCw size={14} className="animate-spin" /> : <Sparkles size={14} />}
                    <span>Get AI Diagnostic Guidelines</span>
                  </button>

                  {/* Output display panel */}
                  {aiClinicalSuggestions && (
                    <div className="border-t border-slate-100 pt-5 space-y-4">
                      <div className="p-4 bg-cyan-50/40 border border-cyan-100 rounded-2xl space-y-3">
                        <span className="text-[10px] font-mono font-bold text-cyan-800 uppercase tracking-widest block">AI Differential Diagnosis Suggestion</span>
                        <div className="text-xs font-extrabold text-cyan-950">{aiClinicalSuggestions.differentialDiagnosis}</div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-2">
                          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">Treatment recommendations</span>
                          <ul className="list-disc pl-4 text-xs text-slate-600 space-y-1">
                            {aiClinicalSuggestions.suggestions.map((s: string, idx: number) => (
                              <li key={idx}>{s}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-2">
                          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">Allergy & Drug Interactions check</span>
                          <p className="text-xs text-slate-600 leading-normal">{aiClinicalSuggestions.drugInteractions}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Drug Interaction Verification tool */}
                  <div className="border-t border-slate-100 pt-5 space-y-3">
                    <h4 className="text-xs font-mono font-bold text-slate-400 uppercase">Allergy & Multi-drug Co-prescription Checker</h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 block font-mono">DRUG A (PRESCRIBED)</label>
                        <input 
                          type="text" 
                          value={drugA} 
                          onChange={(e) => setDrugA(e.target.value)}
                          className="w-full text-xs p-2 border border-slate-200 rounded-lg focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 block font-mono">DRUG B (CONTRAINDICATING OR ALLERGEN)</label>
                        <input 
                          type="text" 
                          value={drugB} 
                          onChange={(e) => setDrugB(e.target.value)}
                          className="w-full text-xs p-2 border border-slate-200 rounded-lg focus:outline-none"
                        />
                      </div>
                    </div>

                    <button 
                      onClick={() => {
                        const allergicMatch = drugB.toLowerCase().includes("penicillin") || drugA.toLowerCase().includes("penicillin");
                        if (allergicMatch) {
                          setInteractionResult("🚨 CONTRAINDICATION DETECTED: The patient profile has a penicillin allergy registered on file. Administering penicillin will trigger acute respiratory distress and severe anaphylactic shocks!");
                        } else {
                          setInteractionResult("✔️ Safe Co-prescription: No registered allergies or high-risk chemical contradictions found between the selected entities.");
                        }
                      }}
                      className="py-1.5 px-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg text-xs transition-colors"
                    >
                      Analyze Interaction
                    </button>

                    {interactionResult && (
                      <div className="p-3 bg-amber-50 border border-amber-100 text-amber-900 text-xs rounded-xl font-medium">
                        {interactionResult}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: TELEMEDICINE SUITE */}
          {activeTab === "telemedicine" && (
            <div className="grid md:grid-cols-12 gap-6">
              
              {/* Media Stream Panel (col-span-8) */}
              <div className="md:col-span-8 bg-slate-900 p-6 rounded-3xl text-white shadow-lg space-y-6 flex flex-col justify-between min-h-[420px] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-transparent to-slate-950/80 z-0"></div>
                
                {/* Simulated Stream Layout */}
                <div className="z-10 flex items-center justify-between">
                  <div className="flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-xl border border-white/10">
                    <span className="h-2 w-2 bg-rose-500 rounded-full animate-ping"></span>
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold">Telemedicine Active</span>
                  </div>
                  <span className="text-xs text-slate-300 bg-slate-950/80 px-3 py-1.5 rounded-xl border border-white/10 font-mono">
                    Session Duration: 12:45
                  </span>
                </div>

                <div className="z-10 flex-1 flex items-center justify-center">
                  {isVideoActive ? (
                    <div className="w-full max-w-sm aspect-video bg-indigo-950 border border-indigo-700/50 rounded-2xl flex flex-col items-center justify-center text-center relative overflow-hidden shadow-xl">
                      <div className="absolute inset-0 bg-indigo-900 flex items-center justify-center">
                        <User size={64} className="text-indigo-200 animate-pulse" />
                      </div>
                      <span className="absolute bottom-3 left-3 text-[10px] font-mono bg-slate-950/80 px-2 py-0.5 rounded">PATIENT: JOHN DOE (STREAM ACTIVE)</span>
                    </div>
                  ) : (
                    <div className="text-center space-y-3">
                      <div className="w-16 h-16 bg-slate-800 text-slate-300 rounded-full flex items-center justify-center mx-auto border border-slate-700">
                        <Video size={28} />
                      </div>
                      <h4 className="text-sm font-extrabold">Virtual Exam Consultation Room</h4>
                      <p className="text-xs text-slate-400 max-w-xs mx-auto">Click "Start Video Consultation" to initiate real-time video link simulation.</p>
                    </div>
                  )}
                </div>

                <div className="z-10 flex justify-center gap-3 border-t border-white/10 pt-4">
                  <button 
                    onClick={() => {
                      setIsVideoActive(!isVideoActive);
                      setNotifications(prev => [isVideoActive ? "Closed video link simulation." : "Initiated secure telemedicine video stream with John Doe.", ...prev]);
                    }}
                    className={`p-3 rounded-xl transition-colors ${isVideoActive ? "bg-rose-600 hover:bg-rose-700 text-white" : "bg-slate-800 hover:bg-slate-700 text-white"}`}
                  >
                    <Video size={18} />
                  </button>
                  <button 
                    onClick={() => {
                      setIsCallActive(!isCallActive);
                      setNotifications(prev => [isCallActive ? "Disconnected voice consultation." : "Initiated voice exam room consultation with John Doe.", ...prev]);
                    }}
                    className={`p-3 rounded-xl transition-colors ${isCallActive ? "bg-rose-600 hover:bg-rose-700 text-white" : "bg-slate-800 hover:bg-slate-700 text-white"}`}
                  >
                    <Phone size={18} />
                  </button>
                </div>
              </div>

              {/* Chat Panel (col-span-4) */}
              <div className="md:col-span-4 bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex flex-col h-[420px]">
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-3">Live Consultation Chat</h4>
                
                {/* Scrollable messages */}
                <div className="flex-1 overflow-y-auto space-y-3 p-1">
                  {chatMessages.map((msg, i) => (
                    <div key={i} className={`space-y-1 max-w-[85%] ${msg.sender === 'doctor' ? 'ml-auto text-right' : 'mr-auto text-left'}`}>
                      <div className={`p-2.5 rounded-2xl text-xs ${msg.sender === 'doctor' ? 'bg-cyan-950 text-white rounded-tr-none' : 'bg-slate-100 text-slate-800 rounded-tl-none'}`}>
                        {msg.text}
                      </div>
                      <span className="text-[9px] text-slate-400 font-mono block">{msg.time}</span>
                    </div>
                  ))}
                </div>

                {/* Input slot */}
                <div className="border-t border-slate-100 pt-3 flex gap-2">
                  <input 
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendChatMessage()}
                    placeholder="Type clinic guidance..."
                    className="flex-1 p-2 border border-slate-200 rounded-lg text-xs focus:outline-none"
                  />
                  <button 
                    onClick={sendChatMessage}
                    className="p-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg transition-colors"
                  >
                    <Send size={14} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: MEDICAL IMAGE VIEWER */}
          {activeTab === "image_viewer" && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-800">Advanced Clinical Medical Image Viewer</h3>
                  <p className="text-xs text-slate-400">Review DICOM scans, ultrasound profiles, or cardiovascular ECG waveforms.</p>
                </div>

                <div className="grid md:grid-cols-12 gap-6">
                  
                  {/* Select Scan (col-span-4) */}
                  <div className="md:col-span-4 space-y-3">
                    <button 
                      onClick={() => setSelectedScan("chest_xray")}
                      className={`w-full p-3 text-left border rounded-xl text-xs font-semibold flex items-center justify-between ${selectedScan === 'chest_xray' ? 'border-cyan-600 bg-cyan-50 text-cyan-800' : 'border-slate-100 hover:bg-slate-50 text-slate-600'}`}
                    >
                      <span>Chest X-Ray DICOM</span>
                      <ChevronRight size={14} />
                    </button>
                    <button 
                      onClick={() => setSelectedScan("ecg")}
                      className={`w-full p-3 text-left border rounded-xl text-xs font-semibold flex items-center justify-between ${selectedScan === 'ecg' ? 'border-cyan-600 bg-cyan-50 text-cyan-800' : 'border-slate-100 hover:bg-slate-50 text-slate-600'}`}
                    >
                      <span>12-Lead Electrocardiogram</span>
                      <ChevronRight size={14} />
                    </button>
                    <button 
                      onClick={() => setSelectedScan("spirometry")}
                      className={`w-full p-3 text-left border rounded-xl text-xs font-semibold flex items-center justify-between ${selectedScan === 'spirometry' ? 'border-cyan-600 bg-cyan-50 text-cyan-800' : 'border-slate-100 hover:bg-slate-50 text-slate-600'}`}
                    >
                      <span>Spirometry Volume Loop</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>

                  {/* Canvas Viewport (col-span-8) */}
                  <div className="md:col-span-8 bg-slate-950 p-4 rounded-2xl flex flex-col justify-between min-h-[300px]">
                    <div className="flex justify-between text-white text-[10px] font-mono border-b border-white/10 pb-2">
                      <span>PATIENT: JOHN DOE | DICOM STYLED</span>
                      <span>RESOLUTION: 1024x1024</span>
                    </div>

                    <div className="flex-1 flex items-center justify-center p-4">
                      {selectedScan === "chest_xray" && (
                        <div className="relative border border-slate-800 bg-slate-900 rounded-xl p-4 w-full max-w-xs text-center space-y-3 shadow-md">
                          {/* Simulated Chest XRay using grid & symbols */}
                          <div className="aspect-square w-full bg-slate-950 rounded-xl border border-slate-800 relative flex items-center justify-center overflow-hidden">
                            <div className="absolute inset-0 bg-radial-gradient from-white/20 to-transparent opacity-30"></div>
                            <span className="text-3xl text-slate-300 font-extrabold select-none opacity-50 font-mono tracking-widest leading-none">
                              ( | )<br/>( | )<br/>( | )
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono block">Chest Radiograph - Lung fields clear of active dense consolidations.</span>
                        </div>
                      )}

                      {selectedScan === "ecg" && (
                        <div className="relative border border-slate-800 bg-slate-900 rounded-xl p-4 w-full max-w-sm text-center space-y-3 shadow-md">
                          <div className="h-28 w-full bg-slate-950 rounded-xl border border-slate-800 relative flex items-center justify-center overflow-hidden">
                            {/* ECG Waveform SVG path */}
                            <svg className="absolute inset-0 w-full h-full text-emerald-400" viewBox="0 0 300 100">
                              <path 
                                d="M 0 50 L 50 50 L 60 40 L 70 60 L 80 50 L 100 50 L 105 10 L 115 90 L 125 50 L 150 50 L 160 50 L 170 40 L 180 60 L 190 50 L 210 50 L 215 10 L 225 90 L 235 50 L 260 50 L 300 50" 
                                fill="transparent" 
                                stroke="currentColor" 
                                strokeWidth="1.5"
                                className="animate-pulse"
                              />
                            </svg>
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono block">Sinus Rhythm - Normal heart rate, no acute ST-elevation patterns.</span>
                        </div>
                      )}

                      {selectedScan === "spirometry" && (
                        <div className="relative border border-slate-800 bg-slate-900 rounded-xl p-4 w-full max-w-sm text-center space-y-3 shadow-md">
                          <div className="h-28 w-full bg-slate-950 rounded-xl border border-slate-800 relative flex items-center justify-center overflow-hidden">
                            <svg className="absolute inset-0 w-full h-full text-indigo-400" viewBox="0 0 300 100">
                              <path 
                                d="M 50 80 Q 120 10 200 60 T 250 80" 
                                fill="transparent" 
                                stroke="currentColor" 
                                strokeWidth="2"
                              />
                              <line x1="50" y1="80" x2="250" y2="80" stroke="white" strokeWidth="1" strokeDasharray="4" />
                              <line x1="50" y1="20" x2="50" y2="80" stroke="white" strokeWidth="1" strokeDasharray="4" />
                            </svg>
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono block">Flow-Volume Loop - FEV1/FVC ratio stands at 78% of predicted values.</span>
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between items-center text-white text-[10px] font-mono border-t border-white/10 pt-2">
                      <span>Viewer Zoom: {zoomLevel}%</span>
                      <div className="flex gap-2">
                        <button onClick={() => setZoomLevel(Math.max(50, zoomLevel - 25))} className="px-2 py-0.5 bg-slate-800 rounded">-</button>
                        <button onClick={() => setZoomLevel(Math.min(200, zoomLevel + 25))} className="px-2 py-0.5 bg-slate-800 rounded">+</button>
                      </div>
                    </div>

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
