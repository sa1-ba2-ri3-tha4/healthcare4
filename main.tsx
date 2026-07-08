import React, { useState, useEffect } from "react";
import { 
  Activity, Sparkles, Clock, Calendar, AlertTriangle, AlertCircle, CheckCircle2, 
  Trash2, Plus, Users, Smartphone, Mail, MessageSquare, Download, User, 
  Search, Bell, FileText, Check, ChevronLeft, ChevronRight
} from "lucide-react";
import { 
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend 
} from "recharts";
import { MedicalTest, PatientProfile, FamilyMember, Doctor, Hospital } from "../types";

interface MedicalTestReminderSystemProps {
  isDarkMode: boolean;
  profile: PatientProfile;
  name: string;
  familyMembers: FamilyMember[];
  doctors: Doctor[];
  hospitals: Hospital[];
  notifications: string[];
  setNotifications: React.Dispatch<React.SetStateAction<string[]>>;
}

const AVAILABLE_TESTS_CATALOG = [
  "Blood Sugar (Fasting & Postprandial)",
  "HbA1c Test",
  "Blood Pressure Check",
  "Complete Blood Count (CBC)",
  "Lipid Profile (Cholesterol)",
  "Liver Function Test (LFT)",
  "Kidney Function Test (KFT)",
  "Thyroid Profile",
  "Vitamin D & Vitamin B12 Panel",
  "Urine Routine Test",
  "ECG (Electrocardiogram)",
  "Echocardiogram (Echo)",
  "Chest X-ray",
  "CT Scan",
  "MRI Scan",
  "Ultrasound Scan",
  "PET Scan",
  "Mammogram Screening",
  "Pap Smear Screening",
  "Bone Density Scan (DEXA)",
  "Eye Fundus Examination",
  "Dental Routine Check-up",
  "Cancer Screening Tests",
  "Pregnancy Scans",
  "COVID-19 Diagnostic Test"
];

const MOCK_LABS = [
  { id: "lab-1", name: "Metro Wellness Clinical Laboratory", rating: 4.8, distance: "0.2 km", availableSlots: ["08:00 AM", "09:00 AM", "10:30 AM", "11:00 AM", "02:00 PM"] },
  { id: "lab-2", name: "St. Jude Diagnostic Services", rating: 4.9, distance: "1.1 km", availableSlots: ["07:30 AM", "08:30 AM", "09:30 AM", "11:30 AM", "03:30 PM"] },
  { id: "lab-3", name: "Apex Plaza Comprehensive Labs", rating: 4.6, distance: "2.3 km", availableSlots: ["09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "04:00 PM"] }
];

export default function MedicalTestReminderSystem({
  isDarkMode,
  profile,
  name,
  familyMembers,
  doctors,
  hospitals,
  notifications,
  setNotifications
}: MedicalTestReminderSystemProps) {
  // Navigation internal tabs
  const [remindersSubTab, setRemindersSubTab] = useState<"agenda" | "recommendations" | "prescriptions" | "laboratories" | "records">("agenda");
  
  // Selection of family member profile
  const [activeProfileId, setActiveProfileId] = useState<string>("primary");
  
  // Get active profile information (primary user vs family members)
  const getActiveProfileInfo = () => {
    if (activeProfileId === "primary") {
      return {
        id: "primary",
        name: name,
        age: profile.age,
        gender: profile.gender,
        medicalHistory: profile.medicalHistory,
        allergies: profile.allergies,
        relationship: "Self",
        phone: profile.phone
      };
    }
    const fam = familyMembers.find(f => f.id === activeProfileId);
    return fam ? {
      id: fam.id,
      name: fam.name,
      age: fam.age,
      gender: fam.gender,
      medicalHistory: fam.medicalHistory,
      allergies: fam.allergies,
      relationship: fam.relationship,
      phone: fam.phone
    } : {
      id: "primary",
      name: name,
      age: profile.age,
      gender: profile.gender,
      medicalHistory: profile.medicalHistory,
      allergies: profile.allergies,
      relationship: "Self",
      phone: profile.phone
    };
  };

  const activeProfile = getActiveProfileInfo();

  // Helper to get dates relative to today (for fully dynamic calendar rendering)
  const getRelativeDate = (offsetDays: number) => {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().split('T')[0];
  };

  // State for the Phone Simulator
  const [simulatorPhoneNumber, setSimulatorPhoneNumber] = useState(activeProfile.phone || "+1 (555) 019-2830");
  const [simulatedSMSList, setSimulatedSMSList] = useState<{ id: string; sender: string; text: string; time: string }[]>([
    {
      id: "init-sms",
      sender: "HealthGuard AI",
      text: "Welcome to HealthGuard SMS Alerts. Your automated preventative screening notifications are active.",
      time: "Today"
    }
  ]);
  const [pulseScreen, setPulseScreen] = useState(false);
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<string>(new Date().toISOString().split('T')[0]);

  // Sync mobile number whenever the active profile context shifts
  useEffect(() => {
    setSimulatorPhoneNumber(activeProfile.phone || "+1 (555) 019-2830");
  }, [activeProfileId]);

  // Test reminders list state with dynamic relative dates
  const [medicalTests, setMedicalTests] = useState<MedicalTest[]>([
    {
      id: "test-1",
      patientId: "primary",
      patientName: "John Doe",
      testName: "Pulmonary Function Test (Spirometry)",
      type: "Doctor Prescribed",
      date: getRelativeDate(8),
      time: "10:30",
      status: "Upcoming",
      channels: ["push", "sms"],
      notificationTiming: ["7d", "3d", "1d"],
      priorityScore: 85,
      doctorName: "Dr. Susan Foreman",
      labName: "Metro Wellness Clinical Laboratory",
      labSlot: "10:30 AM",
      importanceExplanation: "Assesses how well your lungs work by measuring how much air you inhale/exhale. Critical for your Asthma history.",
      notes: "Avoid using bronchodilator inhalers 4-6 hours prior to blood draw."
    },
    {
      id: "test-2",
      patientId: "fam-3", // Eleanor Doe (Mother)
      patientName: "Eleanor Doe",
      testName: "HbA1c Test",
      type: "Routine",
      date: getRelativeDate(-48), // Overdue
      time: "08:00",
      status: "Overdue",
      channels: ["sms", "email", "whatsapp"],
      notificationTiming: ["1d", "on_date"],
      priorityScore: 95,
      importanceExplanation: "Measures average blood sugar levels over the past 3 months. Essential for Type 2 Diabetes management. You are overdue by 45 days.",
      notes: "No fasting required. Recommended every 3 months.",
      historyData: [
        { date: getRelativeDate(-365), value: 7.2 },
        { date: getRelativeDate(-270), value: 6.9 },
        { date: getRelativeDate(-180), value: 7.4 },
        { date: getRelativeDate(-90), value: 6.5 }
      ]
    },
    {
      id: "test-3",
      patientId: "fam-3", // Eleanor Doe
      patientName: "Eleanor Doe",
      testName: "Blood Pressure Check",
      type: "Routine",
      date: getRelativeDate(1), // Tomorrow!
      time: "09:00",
      status: "Due Soon",
      channels: ["push", "whatsapp"],
      notificationTiming: ["3d", "1d", "on_date"],
      priorityScore: 90,
      importanceExplanation: "To monitor your hypertension management efficacy and titrate Lisinopril medication.",
      notes: "Rest quietly for 5 minutes prior to measurement."
    },
    {
      id: "test-4",
      patientId: "fam-1", // Mary Doe (Spouse)
      patientName: "Mary Doe",
      testName: "Thyroid Profile",
      type: "Doctor Prescribed",
      date: getRelativeDate(3), // In 3 days!
      time: "08:30",
      status: "Due Soon",
      channels: ["sms", "email"],
      notificationTiming: ["3d", "1d"],
      priorityScore: 88,
      doctorName: "Dr. Clara Oswald",
      labName: "Metro Wellness Clinical Laboratory",
      labSlot: "08:30 AM",
      importanceExplanation: "Ensures Levothyroxine 50mcg thyroid hormone replacement dosage is clinically balanced.",
      notes: "Take blood draw in the morning before breakfast and medication.",
      historyData: [
        { date: getRelativeDate(-360), value: 4.8 },
        { date: getRelativeDate(-180), value: 3.2 },
        { date: getRelativeDate(0), value: 2.1 }
      ]
    },
    {
      id: "test-5",
      patientId: "fam-3", // Eleanor Doe
      patientName: "Eleanor Doe",
      testName: "Lipid Profile (Cholesterol)",
      type: "Routine",
      date: getRelativeDate(-7), // Completed
      time: "08:00",
      status: "Completed",
      channels: ["email"],
      notificationTiming: ["7d"],
      priorityScore: 75,
      resultValue: "195",
      resultUnit: "mg/dL",
      labName: "St. Jude Diagnostic Services",
      importanceExplanation: "Measures LDL, HDL, and total cholesterol to evaluate long-term cardiovascular risks.",
      notes: "Requires 12 hours strict fasting. Water is allowed.",
      historyData: [
        { date: getRelativeDate(-730), value: 220 },
        { date: getRelativeDate(-365), value: 205 },
        { date: getRelativeDate(-7), value: 195 }
      ]
    }
  ]);

  // Doctors' digital prescriptions
  const [digitalPrescriptions, setDigitalPrescriptions] = useState([
    {
      id: "pres-1",
      doctorName: "Dr. Robert Miller",
      specialty: "Cardiologist",
      testName: "Lipid Profile (Cholesterol)",
      patientId: "fam-3", // Eleanor
      patientName: "Eleanor Doe",
      urgency: "High",
      frequency: "Every 6 months",
      prescribedDate: getRelativeDate(-1),
      notes: "Patient has hypertension and mild diabetes; lipid balance is critical.",
      scheduled: false
    },
    {
      id: "pres-2",
      doctorName: "Dr. Susan Foreman",
      specialty: "Pulmonologist",
      testName: "Complete Blood Count (CBC)",
      patientId: "primary",
      patientName: "John Doe",
      urgency: "Routine",
      frequency: "Annual",
      prescribedDate: getRelativeDate(-2),
      notes: "Routine baseline checks.",
      scheduled: false
    },
    {
      id: "pres-3",
      doctorName: "Dr. Sarah Jane",
      specialty: "Endocrinologist",
      testName: "Thyroid Profile",
      patientId: "fam-1", // Mary
      patientName: "Mary Doe",
      urgency: "High",
      frequency: "Every 6 months",
      prescribedDate: getRelativeDate(-4),
      notes: "Check TSH to evaluate Levothyroxine dosage.",
      scheduled: true
    }
  ]);

  // Notification simulator logs (In-app notifications center)
  const [simulatorLogs, setSimulatorLogs] = useState<string[]>([
    "System Initialized: Multi-channel notifications synchronized with local cellular networks.",
    "Database Sync: Loaded active dynamic preventative screening and clinical reminders."
  ]);

  // Manual Scheduler Form State
  const [formTestName, setFormTestName] = useState(AVAILABLE_TESTS_CATALOG[0]);
  const [formType, setFormType] = useState<MedicalTest["type"]>("Routine");
  const [formDate, setFormDate] = useState(() => getRelativeDate(7));
  const [formTime, setFormTime] = useState("09:00");
  const [formChannels, setFormChannels] = useState<MedicalTest["channels"]>(["push", "sms"]);
  const [formTiming, setFormTiming] = useState<MedicalTest["notificationTiming"]>(["3d", "1d"]);
  const [formNotes, setFormNotes] = useState("");
  const [formDoctorName, setFormDoctorName] = useState("");

  // Lab booking state
  const [selectedLabId, setSelectedLabId] = useState("lab-1");
  const [selectedSlot, setSelectedSlot] = useState("09:00 AM");
  const [selectedTestToBookId, setSelectedTestToBookId] = useState<string | null>(null);
  const [isBookingInProgress, setIsBookingInProgress] = useState(false);

  // AI Recommendation Engine State
  const [aiRecommendations, setAiRecommendations] = useState<any[]>([]);
  const [aiPriorityScore, setAiPriorityScore] = useState<number>(68);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Handle manual test scheduling
  const handleScheduleTest = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Evaluate initial status based on date
    const testDateObj = new Date(formDate);
    const todayObj = new Date(); // Dynamic present date
    let initialStatus: MedicalTest["status"] = "Upcoming";
    
    // Check difference in days
    const diffTime = testDateObj.getTime() - todayObj.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      initialStatus = "Overdue";
    } else if (diffDays <= 7) {
      initialStatus = "Due Soon";
    }

    const activeProfileData = getActiveProfileInfo();

    const newTest: MedicalTest = {
      id: `test-${Date.now()}`,
      patientId: activeProfileId,
      patientName: activeProfileData.name,
      testName: formTestName,
      type: formType,
      date: formDate,
      time: formTime,
      status: initialStatus,
      channels: formChannels,
      notificationTiming: formTiming,
      priorityScore: formType === "Urgent" ? 95 : formType === "Doctor Prescribed" ? 85 : 60,
      doctorName: formDoctorName || undefined,
      notes: formNotes || "Scheduled by patient on HealthGuard Platform.",
      importanceExplanation: `Recommended clinical analysis for ${formTestName}.`
    };

    setMedicalTests(prev => [newTest, ...prev]);
    setNotifications(prev => [`Scheduled ${formTestName} for ${activeProfileData.name} on ${formDate}`, ...prev]);
    addSimulatorLog(`[SCHEDULED] Created test reminder: ${formTestName} scheduled for ${activeProfileData.name} on ${formDate} at ${formTime}.`);
    
    // Reset form notes
    setFormNotes("");
    setFormDoctorName("");
    alert("Smart Medical Test Scheduled successfully! Reminders configured.");
  };

  const addSimulatorLog = (msg: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setSimulatorLogs(prev => [`[${timestamp}] ${msg}`, ...prev]);
  };

  // Simulate Trigger Notifications
  const simulateNotification = (test: MedicalTest, channel: "push" | "sms" | "email" | "whatsapp") => {
    const channelLabels = {
      push: "📱 MOBILE PUSH DISPATCHED",
      sms: "💬 SMS CELLULAR SENT",
      email: "✉️ EMAIL DELIVERED",
      whatsapp: "🟢 WHATSAPP SECURE MESSAGE"
    };

    const urgencyNote = test.status === "Overdue" ? "🚨 OVERDUE WARNING:" : "📅 UPCOMING TEST REMINDER:";

    const formattedMessage = `${channelLabels[channel]} to ${activeProfile.name} (${simulatorPhoneNumber}): "${urgencyNote} Hi ${activeProfile.name}, your ${test.testName} is ${test.status === 'Overdue' ? 'overdue' : 'scheduled'} for ${test.date} at ${test.time}. Prep: ${test.notes || "Follow baseline preparation rules."} Respond CONFIRM to verify lab attendance. Ref: HealthGuard AI"`;
    
    setNotifications(prev => [formattedMessage, ...prev]);
    addSimulatorLog(formattedMessage);

    // Dynamic message for simulated phone
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setSimulatedSMSList(prev => [
      {
        id: `sms-${Date.now()}`,
        sender: channel === "whatsapp" ? "WhatsApp: HG" : "SMS: HG AI",
        text: `${urgencyNote} Hi ${activeProfile.name}, your ${test.testName} is ${test.status === 'Overdue' ? 'overdue' : 'scheduled'} for ${test.date} at ${test.time}. Prep: ${test.notes || "None."}`,
        time: timeStr
      },
      ...prev
    ]);

    setPulseScreen(true);
    setTimeout(() => setPulseScreen(false), 800);

    // Automatically switch calendar view into present date of month
    setSelectedCalendarDate(new Date().toISOString().split('T')[0]);

    alert(`Simulated ${channel.toUpperCase()} reminder dispatched successfully to ${simulatorPhoneNumber}! Check the live phone simulator widget on the sidebar.`);
  };

  // Fetch AI Recommendations based on Profile
  const fetchAiRecommendations = async () => {
    setIsAiLoading(true);
    try {
      const response = await fetch("/api/gemini/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "medical_reminders_ai",
          payload: {
            name: activeProfile.name,
            age: activeProfile.age,
            gender: activeProfile.gender,
            medicalHistory: activeProfile.medicalHistory,
            allergies: activeProfile.allergies
          }
        })
      });
      const data = await response.json();
      setAiRecommendations(data.recommendations || []);
      setAiPriorityScore(data.healthPriorityScore || 70);
      addSimulatorLog(`[AI ENGINE] Analyzed ${activeProfile.name}'s profile. General Overdue screening score: ${data.healthPriorityScore}/100.`);
    } catch (error) {
      console.error(error);
      addSimulatorLog("[AI ENGINE] Error during medical analysis. Reverting to rule-based logic.");
    } finally {
      setIsAiLoading(false);
    }
  };

  // Run AI analysis on mount or tab change
  useEffect(() => {
    fetchAiRecommendations();
  }, [activeProfileId]);

  // Schedule test directly from AI recommendations
  const handleScheduleFromAi = (rec: any) => {
    const activeProfileData = getActiveProfileInfo();
    const defaultAiDate = getRelativeDate(14);
    const newTest: MedicalTest = {
      id: `test-${Date.now()}`,
      patientId: activeProfileId,
      patientName: activeProfileData.name,
      testName: rec.testName,
      type: "AI Recommended",
      date: defaultAiDate, // Default to two weeks out
      time: "09:00",
      status: "Upcoming",
      channels: ["push", "sms", "email"],
      notificationTiming: ["7d", "1d"],
      priorityScore: rec.priorityScore || 75,
      notes: rec.notes || "Based on personalized AI clinical recommendations.",
      importanceExplanation: rec.importanceExplanation
    };

    setMedicalTests(prev => [newTest, ...prev]);
    setNotifications(prev => [`AI Recommended scheduled: ${rec.testName} for ${activeProfileData.name}`, ...prev]);
    addSimulatorLog(`[AI SCHEDULED] Scheduled AI test: ${rec.testName} on ${defaultAiDate}.`);
    alert(`Successfully scheduled "${rec.testName}" under ${activeProfileData.name}'s profile based on AI recommendation.`);
  };

  // Handle booking laboratory slots
  const handleBookLab = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTestToBookId) {
      alert("Please select a scheduled test to book a laboratory slot.");
      return;
    }

    setIsBookingInProgress(true);
    setTimeout(() => {
      const selectedLab = MOCK_LABS.find(l => l.id === selectedLabId);
      setMedicalTests(prev => prev.map(t => {
        if (t.id === selectedTestToBookId) {
          return {
            ...t,
            labName: selectedLab?.name,
            labSlot: selectedSlot
          };
        }
        return t;
      }));

      const testObj = medicalTests.find(t => t.id === selectedTestToBookId);
      const logMsg = `[LAB BOOKED] Scheduled diagnostic appointment for "${testObj?.testName}" at "${selectedLab?.name}" for slot: ${selectedSlot}.`;
      setNotifications(prev => [logMsg, ...prev]);
      addSimulatorLog(logMsg);
      setIsBookingInProgress(false);
      setSelectedTestToBookId(null);
      alert(`Laboratory Appointment Confirmed! Digital reservation code dispatched to your profile.`);
    }, 1000);
  };

  // Upload Lab Reports Simulation
  const handleSimulateReportUpload = (testId: string) => {
    const test = medicalTests.find(t => t.id === testId);
    if (!test) return;

    let value = "Normal";
    let unit = "";
    if (test.testName.includes("HbA1c")) {
      value = "6.1";
      unit = "%";
    } else if (test.testName.includes("Pressure")) {
      value = "124/82";
      unit = "mmHg";
    } else if (test.testName.includes("Lipid") || test.testName.includes("Cholesterol")) {
      value = "188";
      unit = "mg/dL";
    } else if (test.testName.includes("Thyroid")) {
      value = "2.4";
      unit = "µIU/mL";
    } else if (test.testName.includes("Vitamin")) {
      value = "36";
      unit = "ng/mL";
    }

    setMedicalTests(prev => prev.map(t => {
      if (t.id === testId) {
        const history = t.historyData || [];
        const todayDate = "2026-07-07";
        const numericVal = parseFloat(value);
        return {
          ...t,
          status: "Completed",
          resultValue: value,
          resultUnit: unit,
          historyData: isNaN(numericVal) ? history : [...history, { date: todayDate, value: numericVal }]
        };
      }
      return t;
    }));

    const alertMsg = `🔬 LAB REPORT UPLOADED: Your diagnostic results for "${test.testName}" are ready. Results: ${value} ${unit}. Status updated to Completed.`;
    setNotifications(prev => [alertMsg, ...prev]);
    addSimulatorLog(alertMsg);
    alert("Diagnostic Lab Report auto-compiled and uploaded! Completed status updated.");
  };

  // Doctor digital prescription scheduling
  const handleSchedulePrescription = (pres: any) => {
    const activeProfileData = getActiveProfileInfo();
    const dynamicDate = getRelativeDate(5);
    const newTest: MedicalTest = {
      id: `test-${Date.now()}`,
      patientId: pres.patientId,
      patientName: pres.patientName,
      testName: pres.testName,
      type: "Doctor Prescribed",
      date: dynamicDate, // Default to upcoming week
      time: "09:30",
      status: "Upcoming",
      channels: ["push", "sms", "whatsapp"],
      notificationTiming: ["3d", "1d", "on_date"],
      priorityScore: pres.urgency === "High" ? 95 : 85,
      doctorName: pres.doctorName,
      notes: pres.notes || "Digitally prescribed by clinician.",
      importanceExplanation: `Prescribed by ${pres.doctorName} (${pres.specialty}) for clinical monitoring.`
    };

    setMedicalTests(prev => [newTest, ...prev]);
    setDigitalPrescriptions(prev => prev.map(p => p.id === pres.id ? { ...p, scheduled: true } : p));
    setNotifications(prev => [`Doctor prescribed test scheduled: ${pres.testName} by ${pres.doctorName}`, ...prev]);
    addSimulatorLog(`[DOCTOR INTEGRATION] Scheduled prescribed test "${pres.testName}" on ${dynamicDate}.`);
    alert(`Digital prescription Scheduled! Managed under ${pres.patientName}'s profile.`);
  };

  // Remove test reminder
  const handleDeleteTest = (testId: string) => {
    const test = medicalTests.find(t => t.id === testId);
    if (confirm(`Are you sure you want to cancel the scheduled reminder for "${test?.testName}"?`)) {
      setMedicalTests(prev => prev.filter(t => t.id !== testId));
      addSimulatorLog(`[CANCELLED] Deleted test reminder: ${test?.testName}.`);
    }
  };

  // Emergency trigger alerts simulation
  const handleTriggerEmergencyAlert = (test: MedicalTest) => {
    const alertMsg = `⚠️ EMERGENCY CRISIS RESOLUTION ALERT: Eleanor Doe's high-priority test "${test.testName}" is overdue! Alert dispatched to John Doe (Primary Contact: ${activeProfile.phone}) and treating clinician ${test.doctorName || "Dr. Clara Oswald"}. Real-time warning active on clinical dashboard.`;
    setNotifications(prev => [alertMsg, ...prev]);
    addSimulatorLog(alertMsg);
    alert("Emergency SOS Alerts triggered! High-priority overdue clinical warning broadcasted to medical stakeholders and family members.");
  };

  // DYNAMIC CALENDAR GENERATOR - AUTOMATIC FOR PRESENT DATE OF MONTH
  const getDynamicCalendarDays = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth(); // 0 = Jan, 1 = Feb, etc.
    
    const firstDay = new Date(year, month, 1);
    const startDayOfWeek = firstDay.getDay(); // 0 = Sunday, 1 = Monday, etc.
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();
    
    const calendarGrid = [];
    
    // Fill previous month padding days
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      const dayNum = daysInPrevMonth - i;
      const prevMonth = month === 0 ? 11 : month - 1;
      const prevYear = month === 0 ? year - 1 : year;
      const paddedMonth = (prevMonth + 1) < 10 ? `0${prevMonth + 1}` : `${prevMonth + 1}`;
      const paddedDay = dayNum < 10 ? `0${dayNum}` : `${dayNum}`;
      calendarGrid.push({
        day: dayNum,
        isCurrentMonth: false,
        fullDateString: `${prevYear}-${paddedMonth}-${paddedDay}`
      });
    }

    // Fill current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const paddedMonth = (month + 1) < 10 ? `0${month + 1}` : `${month + 1}`;
      const paddedDay = i < 10 ? `0${i}` : `${i}`;
      calendarGrid.push({
        day: i,
        isCurrentMonth: true,
        fullDateString: `${year}-${paddedMonth}-${paddedDay}`
      });
    }

    // Fill next month padding days
    const remainingSlots = 42 - calendarGrid.length;
    for (let i = 1; i <= remainingSlots; i++) {
      const nextMonth = month === 11 ? 0 : month + 1;
      const nextYear = month === 11 ? year + 1 : year;
      const paddedMonth = (nextMonth + 1) < 10 ? `0${nextMonth + 1}` : `${nextMonth + 1}`;
      const paddedDay = i < 10 ? `0${i}` : `${i}`;
      calendarGrid.push({
        day: i,
        isCurrentMonth: false,
        fullDateString: `${nextYear}-${paddedMonth}-${paddedDay}`
      });
    }

    return calendarGrid;
  };

  const calendarDays = getDynamicCalendarDays();

  // Color Coding Rules:
  // Green - Completed
  // Yellow - Upcoming
  // Orange - Due Soon
  // Red - Overdue
  const getTestStatusColor = (status: MedicalTest["status"]) => {
    switch (status) {
      case "Completed": return "bg-emerald-500 text-white border-emerald-600";
      case "Upcoming": return "bg-yellow-500 text-slate-900 border-yellow-600";
      case "Due Soon": return "bg-orange-500 text-white border-orange-600";
      case "Overdue": return "bg-rose-500 text-white border-rose-600";
      default: return "bg-slate-400 text-white";
    }
  };

  const getTestBadgeColor = (status: MedicalTest["status"]) => {
    switch (status) {
      case "Completed": return "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900/50";
      case "Upcoming": return "bg-yellow-50 text-yellow-800 border-yellow-200 dark:bg-yellow-950/40 dark:text-yellow-300 dark:border-yellow-900/50";
      case "Due Soon": return "bg-orange-50 text-orange-800 border-orange-200 dark:bg-orange-950/40 dark:text-orange-300 dark:border-orange-900/50";
      case "Overdue": return "bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-900/50";
      default: return "bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-900 dark:text-slate-300";
    }
  };

  // Filter tests by active family profile selection
  const filteredTests = medicalTests.filter(t => t.patientId === activeProfileId);

  // Generate customized download report PDF structure
  const handleDownloadPDF = (test: MedicalTest) => {
    const formattedPDF = `
========================================
     HEALTHGUARD CLINICAL LABS INC.     
  Diagnostic Health Report & Analysis   
========================================
PATIENT PROFILE DETAILS:
- Name: ${test.patientName}
- Target Context: ${activeProfile.relationship}
- Vital Age Check: ${activeProfile.age}
- Vital Blood Index: ${activeProfile.gender}

DIAGNOSTIC TEST DETAILS:
- Test Protocol: ${test.testName}
- Scheduled Clinical Class: ${test.type}
- Diagnostic Execution Date: ${test.date} at ${test.time}
- Laboratory Location: ${test.labName || "Metro Wellness Labs"}
- Managing Practitioner: ${test.doctorName || "Dr. Robert Miller"}

DIAGNOSTIC LAB RESULTS & TREND ANALYSIS:
- Clinical Result Value: ${test.resultValue || "N/A"} ${test.resultUnit || ""}
- Baseline Control Status: ${test.status}
- Preventive Health Score Impact: Priority Weight ${test.priorityScore}/100

CLINICAL DIRECTIVE NOTES:
- Recommended Actions: ${test.notes}
- Clinical Significance: ${test.importanceExplanation || "N/A"}

----------------------------------------
Verification Signature: Digital AI Cryptographic Shield Verified
Authorized Officer: Dr. Sarah Jane, Chief Medical Scientist, HealthGuard AI
========================================
`;
    
    // Log simulation in-app
    addSimulatorLog(`[PDF DOWNLOADED] Exported official laboratory clinical report for "${test.testName}" under ${test.patientName}.`);
    
    // Download triggers as TXT resembling PDF format
    const element = document.createElement("a");
    const file = new Blob([formattedPDF], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${test.patientName.replace(/\s+/g, '_')}_${test.testName.replace(/\s+/g, '_')}_Report.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-6">
      
      {/* Banner Component */}
      <div className={`p-6 sm:p-8 rounded-3xl border transition-all ${
        isDarkMode ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-gradient-to-r from-emerald-50 to-teal-50/40 border-emerald-100 text-slate-800"
      }`}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              HealthGuard AI Clinical Desk
            </span>
            <h3 className="text-2xl font-black tracking-tight flex items-center gap-2">
              AI Smart Medical Test & Checkup Desk
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
              Integrate diagnostic timelines, configure predictive screenings based on national clinical safety criteria, book on-premise labs, and monitor historical lab results and trend lines securely.
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-3">
            <div className="flex flex-col text-right hidden sm:block">
              <span className="text-xs font-mono font-black text-slate-700 dark:text-slate-300">Active Profile Context</span>
              <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400">{activeProfile.name} ({activeProfile.relationship})</span>
            </div>
            <div className="h-10 w-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <Activity size={20} className="animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      {/* OVERDUE EMERGENCY ALERTS SECTION */}
      {(() => {
        const overdueTests = medicalTests.filter(t => t.status === "Overdue" && t.patientId === activeProfileId);
        if (overdueTests.length === 0) return null;

        return (
          <div className="p-5 bg-rose-600 text-white rounded-3xl flex items-start gap-4 shadow-lg shadow-rose-100 dark:shadow-none animate-pulse">
            <AlertCircle size={24} className="shrink-0 mt-0.5 text-white" />
            <div className="space-y-2 flex-1">
              <div className="flex items-center justify-between">
                <h4 className="font-extrabold text-xs uppercase tracking-wider">Clinical Overdue Alert Detected</h4>
                <span className="px-2 py-0.5 bg-rose-750 rounded text-[9px] font-mono font-bold uppercase">System Priority Alert</span>
              </div>
              <p className="text-xs text-rose-100 leading-normal max-w-3xl">
                The platform's clinical AI has identified <strong>{overdueTests.length} overdue clinical screening test(s)</strong> for <strong>{activeProfile.name}</strong>. Neglecting recommended screening schedules increases morbidity exposure risks.
              </p>
              <div className="space-y-2.5 border-t border-rose-500/30 pt-3 mt-2">
                {overdueTests.map(ot => (
                  <div key={ot.id} className="flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-3 border-b border-rose-500/10 pb-2 last:border-none">
                    <div>
                      <span className="font-bold block text-sm">• {ot.testName}</span>
                      <span className="text-rose-200 text-[10px] font-mono block">Originally scheduled: {ot.date} | Priority Weight Score: {ot.priorityScore}/100</span>
                      <span className="text-rose-100 text-[10px] italic mt-1 block">Clinical rationale: {ot.importanceExplanation}</span>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button
                        onClick={() => handleTriggerEmergencyAlert(ot)}
                        className="px-2.5 py-1 bg-rose-700 hover:bg-rose-800 text-white text-[10px] font-bold rounded-lg border border-rose-500/40 cursor-pointer"
                      >
                        Simulate Emergency Alerts
                      </button>
                      <button
                        onClick={() => {
                          const customDate = prompt("Reschedule overdue test to (YYYY-MM-DD):", "2026-07-14");
                          if (customDate) {
                            setMedicalTests(prev => prev.map(t => t.id === ot.id ? { ...t, date: customDate, status: "Upcoming" } : t));
                            setNotifications(prev => [`AI rescheduled overdue test: ${ot.testName} set to ${customDate}`, ...prev]);
                            addSimulatorLog(`[RESCHEDULED] Rescheduled overdue test ${ot.testName} to ${customDate}.`);
                          }
                        }}
                        className="px-2.5 py-1 bg-white hover:bg-rose-50 text-rose-700 text-[10px] font-bold rounded-lg cursor-pointer shadow-sm"
                      >
                        Reschedule Test
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Profile Selector Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-2">
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800/60 p-1 rounded-2xl border border-slate-200/40 dark:border-slate-700/50">
          <button
            onClick={() => setActiveProfileId("primary")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeProfileId === "primary"
                ? "bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 shadow-xs"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            John Doe (Self)
          </button>
          {familyMembers.map((member) => (
            <button
              key={member.id}
              onClick={() => setActiveProfileId(member.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeProfileId === member.id
                  ? "bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 shadow-xs"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {member.name} ({member.relationship})
            </button>
          ))}
        </div>
        
        {/* Sub-tab Navigation */}
        <div className="flex flex-wrap gap-1 text-xs">
          <button
            onClick={() => setRemindersSubTab("agenda")}
            className={`px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
              remindersSubTab === "agenda"
                ? "bg-emerald-600 text-white"
                : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800/60"
            }`}
          >
            Agenda & Scheduler
          </button>
          <button
            onClick={() => setRemindersSubTab("recommendations")}
            className={`px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer flex items-center gap-1 ${
              remindersSubTab === "recommendations"
                ? "bg-emerald-600 text-white"
                : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800/60"
            }`}
          >
            <Sparkles size={12} />
            AI Recommendations
          </button>
          <button
            onClick={() => setRemindersSubTab("prescriptions")}
            className={`px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
              remindersSubTab === "prescriptions"
                ? "bg-emerald-600 text-white"
                : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800/60"
            }`}
          >
            Clinician Orders
          </button>
          <button
            onClick={() => setRemindersSubTab("laboratories")}
            className={`px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
              remindersSubTab === "laboratories"
                ? "bg-emerald-600 text-white"
                : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800/60"
            }`}
          >
            Lab Booking
          </button>
          <button
            onClick={() => setRemindersSubTab("records")}
            className={`px-3 py-1.5 rounded-lg font-bold transition-colors cursor-pointer ${
              remindersSubTab === "records"
                ? "bg-emerald-600 text-white"
                : "text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800/60"
            }`}
          >
            Clinical History & Trends
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* Main interactive sub-tab content */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* TAB 1: AGENDA & SCHEDULER */}
          {remindersSubTab === "agenda" && (
            <div className="space-y-6">
              
              {/* INTERACTIVE CALENDAR COMPONENT */}
              <div className={`p-6 rounded-3xl border ${
                isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-xs"
              }`}>
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-100">Monthly Clinical Calendar</h4>
                    <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
                      {new Date().toLocaleString('default', { month: 'long', year: 'numeric' })} (Dynamic Present Month)
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1 text-[9px] font-bold"><span className="h-2 w-2 rounded-full bg-emerald-500"></span> Completed</span>
                    <span className="flex items-center gap-1 text-[9px] font-bold"><span className="h-2 w-2 rounded-full bg-yellow-500"></span> Upcoming</span>
                    <span className="flex items-center gap-1 text-[9px] font-bold"><span className="h-2 w-2 rounded-full bg-orange-500"></span> Due Soon</span>
                    <span className="flex items-center gap-1 text-[9px] font-bold"><span className="h-2 w-2 rounded-full bg-rose-500"></span> Overdue</span>
                  </div>
                </div>

                {/* Calendar Days Grid */}
                <div className="grid grid-cols-7 gap-1.5 text-center mt-4">
                  {/* Days of Week */}
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => (
                    <span key={d} className="text-[10px] font-mono font-bold uppercase text-slate-400 py-1">{d}</span>
                  ))}

                  {calendarDays.map((c, idx) => {
                    // Check if there are any scheduled tests on this fullDateString
                    const testsOnThisDay = medicalTests.filter(t => t.date === c.fullDateString && t.patientId === activeProfileId);
                    const isToday = c.fullDateString === new Date().toISOString().split('T')[0];
                    const isSelected = c.fullDateString === selectedCalendarDate;

                    return (
                      <div 
                        key={idx} 
                        onClick={() => {
                          if (c.isCurrentMonth) {
                            setSelectedCalendarDate(c.fullDateString);
                          }
                        }}
                        className={`min-h-[64px] p-1 rounded-2xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                          isSelected
                            ? "ring-2 ring-emerald-500 bg-emerald-500/10 border-emerald-500 shadow-sm"
                            : c.isCurrentMonth 
                              ? isToday 
                                ? "bg-emerald-50/40 border-emerald-400 dark:bg-emerald-950/20" 
                                : isDarkMode ? "bg-slate-800/40 border-slate-800 hover:bg-slate-800/60" : "bg-slate-50/50 border-slate-100 hover:bg-slate-100/50"
                              : "bg-transparent border-transparent opacity-20 pointer-events-none"
                        }`}
                      >
                        <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                          isSelected ? "bg-emerald-600 text-white" : isToday ? "bg-indigo-600 text-white" : "text-slate-500 dark:text-slate-400"
                        }`}>
                          {c.day}
                        </span>

                        <div className="space-y-0.5 mt-1 overflow-hidden">
                          {testsOnThisDay.map(t => (
                            <div 
                              key={t.id} 
                              onClick={(e) => {
                                e.stopPropagation();
                                alert(`Test details:\nName: ${t.testName}\nStatus: ${t.status}\nTime: ${t.time}\nLab: ${t.labName || 'Not Booked'}`);
                              }}
                              className={`text-[8px] font-semibold truncate p-1 rounded border cursor-pointer ${getTestStatusColor(t.status)}`}
                              title={`${t.testName} (${t.status})`}
                            >
                              {t.testName}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Selected Date Details Panel */}
                <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                      <Calendar size={14} className="text-emerald-500" />
                      Selected Date: <span className="font-mono text-indigo-600 dark:text-indigo-400">{selectedCalendarDate}</span>
                      {selectedCalendarDate === new Date().toISOString().split('T')[0] && (
                        <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[9px] font-mono rounded font-bold uppercase">
                          Present Date of Month
                        </span>
                      )}
                    </span>
                    {selectedCalendarDate !== new Date().toISOString().split('T')[0] && (
                      <button 
                        onClick={() => setSelectedCalendarDate(new Date().toISOString().split('T')[0])}
                        className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold hover:underline cursor-pointer"
                      >
                        ← Back to Present Date
                      </button>
                    )}
                  </div>
                  
                  {(() => {
                    const testsOnSelected = medicalTests.filter(t => t.date === selectedCalendarDate && t.patientId === activeProfileId);
                    if (testsOnSelected.length === 0) {
                      return (
                        <p className="text-xs text-slate-500 italic">
                          No clinical screenings scheduled on this date. Click other dates to view their schedule, or send an SMS simulator alert to automatically switch back to the present date of the month.
                        </p>
                      );
                    }
                    return (
                      <div className="space-y-2 pt-1">
                        {testsOnSelected.map(t => (
                          <div key={t.id} className="p-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs gap-3">
                            <div>
                              <span className="font-bold text-slate-950 dark:text-slate-100">{t.testName}</span>
                              <span className="text-[10px] text-slate-400 block font-mono">{t.time} • Status: {t.status}</span>
                            </div>
                            <span className={`px-2 py-0.5 border text-[9px] font-mono rounded font-bold ${getTestBadgeColor(t.status)}`}>
                              {t.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    );
                  })()}
                </div>
              </div>

              {/* ACTIVE Reminders Agenda */}
              <div className={`p-6 rounded-3xl border space-y-4 ${
                isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-xs"
              }`}>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-100">Chronological Scheduled Tests & Screenings</h4>
                  <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Currently tracking under family scope</p>
                </div>

                <div className="space-y-3.5">
                  {filteredTests.map(test => {
                    const isOverdue = test.status === "Overdue";
                    return (
                      <div 
                        key={test.id} 
                        className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 transition-all ${
                          isDarkMode ? "bg-slate-800/30 border-slate-800/80 hover:bg-slate-800/50" : "bg-slate-50/40 border-slate-100 hover:shadow-xs"
                        }`}
                      >
                        <div className="space-y-1.5 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className={`px-2 py-0.5 border text-[9px] font-mono font-black uppercase rounded ${getTestBadgeColor(test.status)}`}>
                              {test.status}
                            </span>
                            <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-[9px] font-mono rounded text-slate-500 font-bold uppercase">
                              {test.type}
                            </span>
                            {test.doctorName && (
                              <span className="text-[9px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                                🩺 Prescribed by: {test.doctorName}
                              </span>
                            )}
                          </div>
                          <h5 className="font-bold text-sm text-slate-900 dark:text-slate-100">{test.testName}</h5>
                          <p className="text-xs text-slate-500 leading-normal max-w-xl">{test.importanceExplanation || "General diagnostic wellness evaluation screening."}</p>
                          
                          {test.notes && (
                            <p className="text-[10px] font-mono text-slate-400 mt-1">
                              <strong>Prep instructions:</strong> {test.notes}
                            </p>
                          )}

                          <div className="flex flex-wrap items-center gap-4 text-[10px] font-mono text-slate-400 pt-1.5 border-t border-dashed border-slate-100 dark:border-slate-800 mt-2">
                            <span className="flex items-center gap-1"><Calendar size={11} /> {test.date}</span>
                            <span className="flex items-center gap-1"><Clock size={11} /> {test.time}</span>
                            {test.labName ? (
                              <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                                🔬 Lab: {test.labName} ({test.labSlot})
                              </span>
                            ) : (
                              <button 
                                onClick={() => {
                                  setSelectedTestToBookId(test.id);
                                  setRemindersSubTab("laboratories");
                                }}
                                className="text-indigo-600 dark:text-indigo-400 hover:underline font-bold"
                              >
                                🔗 Book Diagnostic Lab Slot
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Interactive simulation controls per test */}
                        <div className="sm:w-44 flex flex-col gap-1.5 self-start shrink-0">
                          {test.status !== "Completed" ? (
                            <>
                              <button
                                onClick={() => handleSimulateReportUpload(test.id)}
                                className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[10px] font-black cursor-pointer shadow-xs transition-colors"
                              >
                                Simulate Lab Completion
                              </button>
                              <div className="grid grid-cols-2 gap-1">
                                <button
                                  onClick={() => simulateNotification(test, "sms")}
                                  className="py-1 bg-indigo-50/50 hover:bg-indigo-100 dark:bg-indigo-950/20 text-indigo-700 dark:text-indigo-300 rounded-lg text-[9px] font-bold border border-indigo-100/30 cursor-pointer"
                                  title="Test SMS dispatch"
                                >
                                  SMS Sim
                                </button>
                                <button
                                  onClick={() => simulateNotification(test, "whatsapp")}
                                  className="py-1 bg-emerald-50/50 hover:bg-emerald-100 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-300 rounded-lg text-[9px] font-bold border border-emerald-100/30 cursor-pointer"
                                  title="Test WhatsApp dispatch"
                                >
                                  WhatsApp
                                </button>
                              </div>
                            </>
                          ) : (
                            <div className="space-y-1.5">
                              <div className="p-2 bg-emerald-50 dark:bg-emerald-950/20 rounded-xl text-center border border-emerald-100 dark:border-emerald-900/30">
                                <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-300 block font-bold">Report Loaded</span>
                                <span className="text-sm font-black text-emerald-600 dark:text-emerald-400 block mt-0.5">{test.resultValue} {test.resultUnit}</span>
                              </div>
                              <button
                                onClick={() => handleDownloadPDF(test)}
                                className="w-full py-1.5 bg-slate-800 hover:bg-slate-900 text-white dark:bg-slate-700 dark:hover:bg-slate-600 rounded-xl text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                              >
                                <Download size={11} /> Download report
                              </button>
                            </div>
                          )}
                          <button
                            onClick={() => handleDeleteTest(test.id)}
                            className="w-full py-1 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded text-[9px] font-bold cursor-pointer border border-transparent transition-all"
                          >
                            Remove Schedule
                          </button>
                        </div>
                      </div>
                    );
                  })}

                  {filteredTests.length === 0 && (
                    <div className="p-8 text-center text-slate-400 italic">
                      No clinical screenings scheduled under {activeProfile.name}'s calendar index. Use the right scheduler panel to add tests.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: AI RECOMMENDATIONS */}
          {remindersSubTab === "recommendations" && (
            <div className="space-y-6">
              
              {/* Dynamic Health Screening Score */}
              <div className={`p-6 rounded-3xl border grid md:grid-cols-12 gap-6 items-center ${
                isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-xs"
              }`}>
                <div className="md:col-span-8 space-y-2">
                  <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-100">Preventive Health Screening Urgency Index</h4>
                  <p className="text-xs text-slate-500 leading-normal">
                    This urgency score evaluates outstanding medical tests based on age metrics, cardiovascular profiles, national standards (ACOG, ADA, AHA), and active history conditions.
                  </p>
                  
                  <div className="flex items-center gap-3 pt-2">
                    <button 
                      onClick={fetchAiRecommendations}
                      disabled={isAiLoading}
                      className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1 transition-all"
                    >
                      <Sparkles size={12} className={isAiLoading ? "animate-spin" : ""} />
                      {isAiLoading ? "Analyzing profile..." : "✨ Force AI Diagnoses Regenerate"}
                    </button>
                    <span className="text-[10px] font-mono text-slate-400 uppercase">Powered by Gemini 3.5-flash</span>
                  </div>
                </div>

                <div className="md:col-span-4 text-center border-l border-slate-100 dark:border-slate-800 pl-4">
                  <div className="inline-flex flex-col items-center justify-center h-24 w-24 rounded-full bg-indigo-50/50 dark:bg-indigo-950/20 border-4 border-indigo-500/20 text-indigo-700 dark:text-indigo-400 shadow-inner">
                    <span className="text-3xl font-black">{aiPriorityScore}</span>
                    <span className="text-[8px] font-mono uppercase font-black">Clinical Urgency</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 block mt-2">
                    {aiPriorityScore > 80 ? "⚠️ URGENT PROTOCOLS PENDING" : "✅ ALL SCREENINGS ON TARGET"}
                  </span>
                </div>
              </div>

              {/* Recommendations Lists */}
              <div className={`p-6 rounded-3xl border space-y-4 ${
                isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-xs"
              }`}>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-100">AI Customized Preventative Screening Schedule</h4>
                  <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Tailored clinically for {activeProfile.name}</p>
                </div>

                <div className="space-y-4">
                  {isAiLoading ? (
                    <div className="py-12 text-center space-y-3">
                      <Sparkles size={32} className="animate-spin text-emerald-600 mx-auto" />
                      <p className="text-xs text-slate-400 italic">HealthGuard AI Engine is parsing clinical history records...</p>
                    </div>
                  ) : (
                    aiRecommendations.map((rec, idx) => (
                      <div 
                        key={idx}
                        className={`p-5 rounded-2xl border ${
                          rec.priorityScore >= 85 
                            ? "bg-rose-50/10 border-rose-100/40" 
                            : isDarkMode ? "bg-slate-800/20 border-slate-800" : "bg-slate-50/30 border-slate-100"
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                          <div className="space-y-1.5 flex-1">
                            <div className="flex items-center gap-2">
                              <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                                rec.priorityScore >= 85 ? "bg-rose-100 text-rose-800" : "bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
                              }`}>
                                {rec.type || "AI Recommended"}
                              </span>
                              <span className="text-[10px] font-mono text-slate-400">
                                🔄 Frequency: {rec.frequency || "Every 6-12 months"}
                              </span>
                              <span className="text-[9px] font-mono font-bold text-slate-500">
                                Urgency Weight: {rec.priorityScore || 70}/100
                              </span>
                            </div>
                            <h5 className="font-bold text-sm text-slate-900 dark:text-slate-100">{rec.testName}</h5>
                            <p className="text-xs text-slate-500 leading-normal">{rec.importanceExplanation}</p>
                            {rec.notes && (
                              <p className="text-[10px] font-mono text-slate-400 italic mt-1">
                                Clinical Note: {rec.notes}
                              </p>
                            )}
                          </div>

                          <div className="shrink-0 self-center">
                            {medicalTests.some(t => t.testName === rec.testName && t.patientId === activeProfileId) ? (
                              <span className="px-3 py-1.5 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 rounded-xl text-xs font-bold border border-emerald-100 dark:border-emerald-900/30 flex items-center gap-1">
                                <Check size={12} /> Scheduled
                              </span>
                            ) : (
                              <button
                                onClick={() => handleScheduleFromAi(rec)}
                                className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold cursor-pointer shadow-xs transition-colors"
                              >
                                Add to Calendar
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  )}

                  {!isAiLoading && aiRecommendations.length === 0 && (
                    <div className="p-8 text-center text-slate-400 italic">
                      Click the analysis button to synchronize AI screening schedules with this profile.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CLINICIAN ORDERS */}
          {remindersSubTab === "prescriptions" && (
            <div className="space-y-6">
              <div className={`p-6 rounded-3xl border space-y-4 ${
                isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-xs"
              }`}>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-100">Clinician Digital Test Orders & Prescriptions</h4>
                  <p className="text-xs text-slate-500 leading-normal">
                    Secure digital prescription transmission from attending physicians at Metro Wellness or St. Jude. Authorized clinicians write schedules, set frequencies, and monitor compliance.
                  </p>
                </div>

                <div className="space-y-4">
                  {digitalPrescriptions.map(pres => {
                    const isForActiveProfile = pres.patientId === activeProfileId;
                    return (
                      <div 
                        key={pres.id}
                        className={`p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 transition-all ${
                          !isForActiveProfile ? "opacity-50" : ""
                        } ${isDarkMode ? "bg-slate-800/30 border-slate-800" : "bg-slate-50/50 border-slate-100"}`}
                      >
                        <div className="space-y-1.5 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 font-bold">
                              👨‍⚕️ Prescribed by: {pres.doctorName} ({pres.specialty})
                            </span>
                            <span className={`px-2 py-0.5 text-[8px] font-mono rounded font-bold uppercase ${
                              pres.urgency === "High" ? "bg-rose-100 text-rose-800" : "bg-slate-100 text-slate-600"
                            }`}>
                              {pres.urgency} Urgency
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">Prescribed: {pres.prescribedDate}</span>
                          </div>
                          <h5 className="font-bold text-sm text-slate-950 dark:text-slate-100">
                            {pres.testName}
                          </h5>
                          <p className="text-xs text-slate-500 leading-normal">{pres.notes}</p>
                          <span className="text-[10px] font-mono text-slate-400 block font-bold">Recommended Cycle: {pres.frequency}</span>
                          
                          {!isForActiveProfile && (
                            <span className="text-[9px] font-bold text-amber-600 dark:text-amber-400 block">
                              ⚠️ Note: This prescription is logged for {pres.patientName}. Switch profile context to schedule.
                            </span>
                          )}
                        </div>

                        <div className="shrink-0 self-center">
                          {pres.scheduled ? (
                            <span className="px-3.5 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-bold flex items-center gap-1">
                              <Check size={12} /> Scheduled
                            </span>
                          ) : (
                            <button
                              onClick={() => handleSchedulePrescription(pres)}
                              disabled={!isForActiveProfile}
                              className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white rounded-xl text-xs font-bold cursor-pointer transition-colors shadow-xs"
                            >
                              Add to Calendar
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: LAB BOOKINGS */}
          {remindersSubTab === "laboratories" && (
            <div className="space-y-6">
              
              <div className={`p-6 rounded-3xl border space-y-4 ${
                isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-xs"
              }`}>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-100">Online Diagnostic Laboratory Integration</h4>
                  <p className="text-xs text-slate-500 leading-normal">
                    Book diagnostic time slots at partner clinical labs. Selecting a slot reserves clinical staff, schedules phlebotomy drawing chairs, and establishes API channels for auto report syncing.
                  </p>
                </div>

                <form onSubmit={handleBookLab} className="space-y-4 text-xs">
                  
                  {/* Select scheduled test to book */}
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-600">1. Select Scheduled Diagnostic Test</label>
                    <select
                      value={selectedTestToBookId || ""}
                      onChange={(e) => setSelectedTestToBookId(e.target.value)}
                      className={`w-full p-3 rounded-xl border ${
                        isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"
                      }`}
                      required
                    >
                      <option value="">-- Choose scheduled test --</option>
                      {filteredTests.map(t => (
                        <option key={t.id} value={t.id}>
                          {t.testName} (Scheduled Date: {t.date} at {t.time}) {t.labName ? `[Currently Booked: ${t.labName}]` : ""}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Select Lab */}
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-600">2. Choose Accredited Laboratory Partner</label>
                    <div className="grid md:grid-cols-3 gap-3">
                      {MOCK_LABS.map(lab => (
                        <div 
                          key={lab.id}
                          onClick={() => setSelectedLabId(lab.id)}
                          className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                            selectedLabId === lab.id 
                              ? "bg-emerald-500/10 border-emerald-500" 
                              : isDarkMode ? "bg-slate-800/40 border-slate-800" : "bg-slate-50/40 border-slate-100"
                          }`}
                        >
                          <div>
                            <span className="font-bold text-slate-950 dark:text-slate-100 block">{lab.name}</span>
                            <span className="text-[10px] text-slate-400 block mt-0.5">⭐ {lab.rating} | 📍 {lab.distance}</span>
                          </div>
                          <span className="text-[9px] font-mono text-emerald-600 dark:text-emerald-400 font-bold mt-2 block">
                            Staff Ready & Available
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Select Slot */}
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-600 font-mono">3. Select Appointment Slot</label>
                    <div className="flex flex-wrap gap-2">
                      {MOCK_LABS.find(l => l.id === selectedLabId)?.availableSlots.map(slot => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`px-3 py-1.5 rounded-lg font-bold border transition-all cursor-pointer ${
                            selectedSlot === slot 
                              ? "bg-indigo-600 text-white border-indigo-700" 
                              : isDarkMode ? "bg-slate-800 border-slate-700 text-slate-300" : "bg-white border-slate-200 text-slate-600"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isBookingInProgress}
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-extrabold rounded-xl text-xs transition-colors cursor-pointer shadow-md mt-2"
                  >
                    {isBookingInProgress ? "Verifying lab slots and establishing secure credentials..." : "Confirm Secure Laboratory Appointment Reservation"}
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* TAB 5: HISTORY & TRENDS */}
          {remindersSubTab === "records" && (
            <div className="space-y-6">
              
              {/* HISTORICAL RECHARTS PROGRESS GRAPH */}
              <div className={`p-6 rounded-3xl border space-y-4 ${
                isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-xs"
              }`}>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-100">Historical Diagnostic Trend Tracker</h4>
                  <p className="text-xs text-slate-500 leading-normal">
                    Visualizing historical clinical tests indexes over chronological parameters. Consistent screening monitoring permits predictive clinical trajectory modeling.
                  </p>
                </div>

                {/* Draw charts for various metrics depending on who is active */}
                {(() => {
                  // Find first test of active profile that has historyData
                  const testWithHistory = filteredTests.find(t => t.historyData && t.historyData.length > 0);
                  
                  if (!testWithHistory || !testWithHistory.historyData) {
                    return (
                      <div className="p-12 text-center text-slate-400 italic">
                        Select a completed diagnostic test (e.g. HbA1c, Cholesterol, or Thyroid) under your active profile tab to graph historical trend metrics.
                      </div>
                    );
                  }

                  return (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-indigo-600 dark:text-indigo-400">
                          📈 Active Graph: {testWithHistory.testName} Trend Line
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">Baseline Unit: {testWithHistory.resultUnit || ""}</span>
                      </div>
                      
                      <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={testWithHistory.historyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                            <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke={isDarkMode ? "#94a3b8" : "#475569"} />
                            <YAxis domain={['auto', 'auto']} tick={{ fontSize: 10 }} stroke={isDarkMode ? "#94a3b8" : "#475569"} />
                            <Tooltip contentStyle={{ backgroundColor: isDarkMode ? "#0f172a" : "#ffffff" }} />
                            <Legend />
                            <Line 
                              type="monotone" 
                              dataKey="value" 
                              stroke="#059669" 
                              strokeWidth={3} 
                              activeDot={{ r: 8 }} 
                              name={testWithHistory.testName}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                      
                      <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl text-[10px] font-mono text-slate-500 leading-normal border border-slate-100 dark:border-slate-800">
                        <strong>AI Clinical Note:</strong> Patient exhibits clear positive development. Value targets are progressively realigning towards baseline standard controls. Maintain active monitoring cycles.
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Records table list */}
              <div className={`p-6 rounded-3xl border space-y-4 ${
                isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-xs"
              }`}>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-100">Preventative Diagnostic Laboratory Logs</h4>
                  <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Completed, pending, and rescheduled tests ledger</p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-mono uppercase text-[9px] tracking-wider">
                        <th className="py-2.5">Diagnostic test</th>
                        <th className="py-2.5">Date</th>
                        <th className="py-2.5">Category</th>
                        <th className="py-2.5">Clinical value</th>
                        <th className="py-2.5">Status</th>
                        <th className="py-2.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTests.map(test => (
                        <tr key={test.id} className="border-b border-slate-50 dark:border-slate-800/40 last:border-none text-slate-700 dark:text-slate-300">
                          <td className="py-3 font-bold text-slate-900 dark:text-white">{test.testName}</td>
                          <td className="py-3 font-mono">{test.date}</td>
                          <td className="py-3">{test.type}</td>
                          <td className="py-3 font-mono">
                            {test.status === "Completed" ? (
                              <span className="font-bold text-emerald-600 dark:text-emerald-400">{test.resultValue} {test.resultUnit}</span>
                            ) : (
                              <span className="text-slate-400 italic">Pending draw</span>
                            )}
                          </td>
                          <td className="py-3">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${getTestBadgeColor(test.status)}`}>
                              {test.status}
                            </span>
                          </td>
                          <td className="py-3 text-right">
                            {test.status === "Completed" ? (
                              <button
                                onClick={() => handleDownloadPDF(test)}
                                className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-600 dark:text-slate-300 cursor-pointer inline-flex items-center gap-1 font-bold"
                                title="Download official PDF report"
                              >
                                <Download size={13} />
                              </button>
                            ) : (
                              <span className="text-[10px] text-slate-400 italic">Awaiting lab</span>
                            )}
                          </td>
                        </tr>
                      ))}

                      {filteredTests.length === 0 && (
                        <tr>
                          <td colSpan={6} className="py-6 text-center text-slate-400 italic">No logs on file.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* SIDEBAR PANEL: Scheduler & Notifications Logs */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Smart scheduler form sidebar widget */}
          <div className={`p-6 rounded-3xl border space-y-4 ${
            isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-xs"
          }`}>
            <div>
              <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-100">Schedule Preventative Test</h4>
              <p className="text-xs text-slate-500 leading-normal">Register manually to initialize automated clinic sync notifications.</p>
            </div>

            <form onSubmit={handleScheduleTest} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-600">Patient Profile Context</label>
                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 space-y-1">
                  <div className="font-extrabold text-slate-800 dark:text-slate-200">
                    {activeProfile.name} ({activeProfile.relationship})
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono flex items-center gap-1.5">
                    <Smartphone size={11} className="text-emerald-500 animate-pulse" />
                    <span>Registered Mobile: <span className="font-black text-slate-700 dark:text-slate-300">{simulatorPhoneNumber}</span></span>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-600">Diagnostic Test Protocol</label>
                <select
                  value={formTestName}
                  onChange={(e) => setFormTestName(e.target.value)}
                  className={`w-full p-2.5 rounded-xl border ${
                    isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"
                  }`}
                  required
                >
                  {AVAILABLE_TESTS_CATALOG.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-600">Urgency Classification</label>
                <select
                  value={formType}
                  onChange={(e: any) => setFormType(e.target.value)}
                  className={`w-full p-2.5 rounded-xl border ${
                    isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"
                  }`}
                >
                  <option value="Routine">Routine (Annual/Periodic Screening)</option>
                  <option value="Doctor Prescribed">Doctor Prescribed (Clinical Referral)</option>
                  <option value="AI Recommended">AI Recommended (Preventative screening)</option>
                  <option value="Urgent">Urgent (Immediate monitoring required)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="font-bold text-slate-600">Target Date</label>
                  <input
                    type="date"
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    className={`w-full p-2.5 rounded-xl border ${
                      isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"
                    }`}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-600">Time</label>
                  <input
                    type="time"
                    value={formTime}
                    onChange={(e) => setFormTime(e.target.value)}
                    className={`w-full p-2.5 rounded-xl border ${
                      isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"
                    }`}
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-600">Prescribing Practitioner (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Dr. Susan Foreman"
                  value={formDoctorName}
                  onChange={(e) => setFormDoctorName(e.target.value)}
                  className={`w-full p-2.5 rounded-xl border ${
                    isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"
                  }`}
                />
              </div>

              {/* Multi-channel toggles */}
              <div className="space-y-1.5 pt-1">
                <label className="font-bold text-slate-600 block">Reminder Channels</label>
                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  {[
                    { key: "sms", label: "💬 SMS Texts", icon: Smartphone },
                    { key: "email", label: "✉️ Email Alerts", icon: Mail },
                    { key: "push", label: "📱 Device Push", icon: Bell },
                    { key: "whatsapp", label: "🟢 WhatsApp", icon: MessageSquare }
                  ].map(chan => {
                    const isChecked = formChannels.includes(chan.key as any);
                    return (
                      <button
                        key={chan.key}
                        type="button"
                        onClick={() => {
                          if (isChecked) {
                            setFormChannels(prev => prev.filter(c => c !== chan.key));
                          } else {
                            setFormChannels(prev => [...prev, chan.key as any]);
                          }
                        }}
                        className={`p-2 rounded-xl border text-left flex items-center gap-1.5 font-bold transition-all cursor-pointer ${
                          isChecked 
                            ? "bg-emerald-500/15 border-emerald-500 text-emerald-700 dark:text-emerald-300" 
                            : "bg-transparent border-slate-200 dark:border-slate-800 text-slate-500"
                        }`}
                      >
                        <chan.icon size={11} />
                        <span>{chan.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom alert timings */}
              <div className="space-y-1.5 pt-1">
                <label className="font-bold text-slate-600 block">Alert Interval Scheduling</label>
                <div className="flex flex-wrap gap-1.5 text-[10px]">
                  {[
                    { key: "30d", label: "30 days before" },
                    { key: "15d", label: "15 days before" },
                    { key: "7d", label: "7 days before" },
                    { key: "3d", label: "3 days before" },
                    { key: "1d", label: "1 day before" },
                    { key: "on_date", label: "On test date" }
                  ].map(t => {
                    const isChecked = formTiming.includes(t.key as any);
                    return (
                      <button
                        key={t.key}
                        type="button"
                        onClick={() => {
                          if (isChecked) {
                            setFormTiming(prev => prev.filter(v => v !== t.key));
                          } else {
                            setFormTiming(prev => [...prev, t.key as any]);
                          }
                        }}
                        className={`px-2 py-1 rounded-lg border font-bold cursor-pointer transition-all ${
                          isChecked 
                            ? "bg-indigo-600 text-white border-indigo-700" 
                            : "bg-transparent border-slate-200 dark:border-slate-800 text-slate-500"
                        }`}
                      >
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-600">Preparatory Clinical Directives</label>
                <textarea
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  placeholder="e.g. Fast for 12 hours. Do not take thyroid pill prior to test."
                  rows={2}
                  className={`w-full p-2.5 rounded-xl border ${
                    isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"
                  }`}
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-xl text-xs transition-all cursor-pointer shadow-md mt-2"
              >
                Confirm Test Reminder Schedule
              </button>
            </form>
          </div>

          {/* 📲 INTERACTIVE LIVE MOBILE SMS SIMULATOR */}
          <div className={`p-6 rounded-3xl border space-y-4 ${
            isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-xs"
          }`}>
            <div>
              <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                <Smartphone size={16} className="text-emerald-500 animate-pulse" />
                Interactive Mobile SMS Simulator
              </h4>
              <p className="text-xs text-slate-500 leading-normal">
                Verify and test clinical test cellular transmissions in real-time.
              </p>
            </div>

            <div className="space-y-3">
              {/* Live phone/mobile selector configuration */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-600 block">Configure User Mobile Number</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={simulatorPhoneNumber}
                    onChange={(e) => setSimulatorPhoneNumber(e.target.value)}
                    placeholder="+1 (555) 019-2830"
                    className={`flex-1 px-3 py-2 text-xs rounded-xl border focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono ${
                      isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"
                    }`}
                  />
                  <button
                    onClick={() => {
                      // Save updated contact number to profile contexts
                      if (activeProfileId === "primary") {
                        profile.phone = simulatorPhoneNumber;
                      } else {
                        const f = familyMembers.find(f => f.id === activeProfileId);
                        if (f) f.phone = simulatorPhoneNumber;
                      }
                      alert(`Contact mobile updated to ${simulatorPhoneNumber}!`);
                      addSimulatorLog(`[UPDATE] Updated ${activeProfile.name}'s cell number to ${simulatorPhoneNumber}.`);
                    }}
                    className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold rounded-xl transition-all cursor-pointer"
                  >
                    Save
                  </button>
                </div>
              </div>

              {/* Quick dynamic SMS dispatch controls */}
              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-2">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">Send Instant Message Alert</span>
                <div className="flex flex-col gap-2">
                  <select
                    id="sms-test-selector"
                    className={`p-2 rounded-xl text-[11px] border focus:outline-none ${
                      isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-white border-slate-200 text-slate-700"
                    }`}
                  >
                    {filteredTests.map(t => (
                      <option key={t.id} value={t.id}>{t.testName} ({t.status})</option>
                    ))}
                    {filteredTests.length === 0 && (
                      <option value="">-- No scheduled tests --</option>
                    )}
                  </select>
                  <button
                    onClick={() => {
                      const selectEl = document.getElementById("sms-test-selector") as HTMLSelectElement;
                      const selectedId = selectEl?.value;
                      const targetTest = filteredTests.find(t => t.id === selectedId);
                      if (targetTest) {
                        simulateNotification(targetTest, "sms");
                      } else {
                        alert("Please schedule a test reminder first to simulate an SMS!");
                      }
                    }}
                    className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-extrabold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <MessageSquare size={12} />
                    <span>Send SMS to User</span>
                  </button>
                </div>
              </div>

              {/* High-fidelity responsive smartphone UI skeleton */}
              <div className={`relative mx-auto w-full max-w-[240px] aspect-[9/17] border-[6px] border-slate-800 dark:border-slate-700 rounded-[2.2rem] bg-slate-950 overflow-hidden shadow-2xl transition-all duration-300 ${pulseScreen ? 'ring-4 ring-emerald-500 scale-102' : ''}`}>
                {/* Speaker/Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-4 bg-slate-800 rounded-b-xl z-20 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-900 mr-2"></div>
                  <div className="w-8 h-1 bg-slate-900 rounded-full"></div>
                </div>

                {/* Smartphone Operating System */}
                <div className="h-full flex flex-col pt-5 pb-2">
                  {/* Status Bar */}
                  <div className="px-3 py-1 flex justify-between text-[8px] font-mono text-slate-400 border-b border-slate-900 bg-slate-900/60">
                    <span>HG Telecom</span>
                    <span className="animate-pulse text-emerald-500">● Live Connection</span>
                    <span>100% 🔋</span>
                  </div>

                  {/* Messaging App Name */}
                  <div className="bg-slate-900 p-2 text-center border-b border-slate-800">
                    <span className="text-[9px] font-bold text-white block">HealthGuard AI Alerts</span>
                    <span className="text-[7px] text-slate-500 font-mono block truncate">{simulatorPhoneNumber}</span>
                  </div>

                  {/* Message Bubble Container */}
                  <div className="flex-1 p-2 overflow-y-auto space-y-2 bg-slate-950 flex flex-col-reverse">
                    {simulatedSMSList.map((sms) => (
                      <div key={sms.id} className="space-y-0.5 animate-fadeIn">
                        <span className="text-[7px] font-mono text-slate-500 block text-center mt-1">
                          {sms.time} • {sms.sender}
                        </span>
                        <div className="max-w-[90%] bg-emerald-600 text-white rounded-2xl rounded-tr-none p-2 text-[9px] leading-relaxed self-end ml-auto shadow-xs">
                          {sms.text}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Dummy reply footer */}
                  <div className="p-1.5 bg-slate-900 border-t border-slate-800 flex items-center gap-1">
                    <input
                      type="text"
                      disabled
                      placeholder="Recipient replies CONFIRM..."
                      className="flex-1 bg-slate-950 border border-slate-800 rounded-full px-2 py-1 text-[8px] text-slate-400"
                    />
                    <button className="h-4 w-4 bg-emerald-600 rounded-full flex items-center justify-center text-white text-[8px] font-black">
                      ➔
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Clinical Alerts and Notification Simulator logs */}
          <div className={`p-6 rounded-3xl border space-y-4 ${
            isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-xs"
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-100">Notification Transmission logs</h4>
                <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Cellular, Push & WhatsApp Transmissions</p>
              </div>
              <button 
                onClick={() => setSimulatorLogs([])}
                className="text-[9px] font-mono font-bold text-slate-400 hover:text-slate-600 hover:underline cursor-pointer"
              >
                Clear logs
              </button>
            </div>

            <div className={`p-4 rounded-2xl border font-mono text-[10px] leading-relaxed max-h-56 overflow-y-auto space-y-2.5 ${
              isDarkMode ? "bg-slate-950 border-slate-900 text-emerald-400" : "bg-slate-950 border-slate-900 text-emerald-400"
            }`}>
              {simulatorLogs.map((log, index) => (
                <div key={index} className="border-b border-slate-800 pb-1.5 last:border-none">
                  {log}
                </div>
              ))}
              {simulatorLogs.length === 0 && (
                <div className="text-center text-slate-600 italic py-6">Logs clear. Trigger a test reminder.</div>
              )}
            </div>
            
            <div className="text-[9px] text-slate-400 leading-normal">
              Clinical notifications auto-sync with patient profile contacts using SMS gateway simulations, secure SMTP relays, and active service frames.
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
