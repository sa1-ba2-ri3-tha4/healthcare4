import React, { useState, useEffect } from "react";
import { 
  Activity, Shield, Clock, Plus, Trash2, Heart, Search, CheckCircle2, 
  MapPin, Calendar, FileText, Upload, Volume2, Bell, AlertTriangle, AlertCircle, RefreshCw, Send, ArrowLeft,
  Sun, Wind, Droplets, Zap, Eye, Thermometer, Flame, Map, User, Navigation, Compass, Smile, MessageSquare, Check, Sparkles,
  CreditCard, Users, Smartphone, Receipt, Download, CheckSquare, Moon, Hotel, Utensils, Store, CalendarDays, TrendingUp, Wallet
} from "lucide-react";
import { 
  PatientProfile, Appointment, MedicineReminder, MedicalReport, Hospital, Ambulance, Doctor,
  FamilyMember, HospitalParking, EssentialService, BillInvoice, FollowUpReminder
} from "../types";
import MedicalTestReminderSystem from "./MedicalTestReminderSystem";

interface PatientPortalProps {
  profile: PatientProfile;
  name: string;
  hospitals: Hospital[];
  ambulances: Ambulance[];
  onLogOut: () => void;
  doctors: Doctor[];
  appointments: Appointment[];
  onUpdateAppointments: React.Dispatch<React.SetStateAction<Appointment[]>>;
}

export default function PatientPortal({ 
  profile, 
  name, 
  hospitals, 
  ambulances, 
  onLogOut,
  doctors,
  appointments,
  onUpdateAppointments
}: PatientPortalProps) {
  // Navigation Tabs including new convenience tabs
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "symptom_checker" | "report_analyzer" | "hospitals" | "appointments" | 
    "blood_medicine" | "biometric_env_sync" | "family_profiles" | "parking_services" | 
    "billing_payments" | "reminders_calendar"
  >("dashboard");

  // Light/Dark Theme State
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  // FAMILY PROFILE STATES
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([
    {
      id: "fam-1",
      name: "Mary Doe",
      relationship: "Spouse",
      age: 32,
      gender: "Female",
      bloodGroup: "O+",
      phone: "+1 (555) 019-2835",
      allergies: ["Sulfa Drugs", "Shellfish"],
      medicalHistory: ["Hypothyroidism", "Migraine"],
      vaccinations: [
        { name: "HPV Vaccine", date: "2024-05-10" },
        { name: "COVID-19 Booster", date: "2025-12-01" }
      ],
      insuranceName: "BlueCross Core",
      insurancePolicy: "POL-99120",
      medications: ["Levothyroxine 50mcg", "Sumatriptan 50mg"]
    },
    {
      id: "fam-2",
      name: "Tommy Doe",
      relationship: "Son",
      age: 8,
      gender: "Male",
      bloodGroup: "A+",
      phone: "+1 (555) 019-2834",
      allergies: ["Dairy"],
      medicalHistory: ["Mild Pediatric Asthma"],
      vaccinations: [
        { name: "MMR Vaccine", date: "2023-08-14" },
        { name: "Polio Vaccine", date: "2024-02-18" },
        { name: "Chickenpox Vaccine", date: "2024-06-11" }
      ],
      insuranceName: "BlueCross KidCare",
      insurancePolicy: "POL-99121",
      medications: ["Albuterol HFA Inhaler"]
    },
    {
      id: "fam-3",
      name: "Eleanor Doe",
      relationship: "Mother",
      age: 65,
      gender: "Female",
      bloodGroup: "B-",
      phone: "+1 (555) 019-2800",
      allergies: ["Aspirin"],
      medicalHistory: ["Hypertension", "Type 2 Diabetes"],
      vaccinations: [
        { name: "Shingles Vaccine", date: "2025-02-20" },
        { name: "Pneumococcal Vaccine", date: "2024-11-05" }
      ],
      insuranceName: "Medicare Part B",
      insurancePolicy: "MC-445892",
      medications: ["Lisinopril 10mg", "Metformin 1000mg"]
    }
  ]);

  const [selectedProfileId, setSelectedProfileId] = useState<string>("primary"); // "primary" or "fam-1", etc.
  const [editingFamilyMember, setEditingFamilyMember] = useState<FamilyMember | null>(null);
  const [familySearchQuery, setFamilySearchQuery] = useState("");
  
  // New Family Member Form State
  const [newFamName, setNewFamName] = useState("");
  const [newFamRelation, setNewFamRelation] = useState("Spouse");
  const [newFamAge, setNewFamAge] = useState<number>(30);
  const [newFamGender, setNewFamGender] = useState("Female");
  const [newFamBlood, setNewFamBlood] = useState("O+");
  const [newFamPhone, setNewFamPhone] = useState("");
  const [newFamAllergies, setNewFamAllergies] = useState("");
  const [newFamHistory, setNewFamHistory] = useState("");
  const [newFamMeds, setNewFamMeds] = useState("");
  const [newFamInsuranceName, setNewFamInsuranceName] = useState("");
  const [newFamInsurancePolicy, setNewFamInsurancePolicy] = useState("");

  // SMART PARKING STATES
  const [parkingData, setParkingData] = useState<HospitalParking[]>([
    {
      hospitalId: "hospital-1",
      totalSlots: 150,
      occupiedSlots: 112,
      reservations: [],
      peakHoursAlert: "⚠️ High demand expected from 09:00 AM to 12:30 PM. Peak utilization at 92%.",
      walkingDistance: "2 mins (approx. 150m from Main Gate A)"
    },
    {
      hospitalId: "hospital-2",
      totalSlots: 80,
      occupiedSlots: 74,
      reservations: [],
      peakHoursAlert: "🚨 Parking almost FULL. Peak demand ongoing. Suggest nearby public transit stops.",
      walkingDistance: "4 mins (approx. 300m from Lobby North)"
    },
    {
      hospitalId: "hospital-3",
      totalSlots: 250,
      occupiedSlots: 88,
      reservations: [],
      peakHoursAlert: "✅ Low occupancy. Excellent availability. Accessible zones clear.",
      walkingDistance: "1 min (approx. 80m from Cardiovascular Trauma Lobby)"
    }
  ]);
  const [selectedParkingHospitalId, setSelectedParkingHospitalId] = useState<string>("hospital-1");
  const [userParkingSlotNumber, setUserParkingSlotNumber] = useState<number | null>(null);
  const [isReservingParking, setIsReservingParking] = useState(false);

  // ESSENTIAL SERVICES DATA
  const [essentialServices] = useState<EssentialService[]>([
    // Hospital 1 (Metro Wellness) services
    { id: "s-1", hospitalId: "hospital-1", name: "Grand Vista Lodge & Suites", category: "hotel", rating: 4.6, distance: "0.2 km", hours: "24/7 Check-in", contact: "+1 (555) 092-2300", address: "142 Wellness Pkwy", priceLevel: "$$" },
    { id: "s-2", hospitalId: "hospital-1", name: "Budget Stay Rooms", category: "hotel", rating: 4.1, distance: "0.5 km", hours: "06:00 - 23:00", contact: "+1 (555) 092-2311", address: "90 Health Blvd", priceLevel: "$" },
    { id: "s-3", hospitalId: "hospital-1", name: "Nourish Garden Clinic Cafe", category: "canteen", rating: 4.5, distance: "Inside Hospital", hours: "06:00 - 22:00", contact: "+1 (555) 092-2390", address: "1st Floor Food Court", priceLevel: "$" },
    { id: "s-4", hospitalId: "hospital-1", name: "24/7 Apex Plaza Pharmacy", category: "pharmacy", rating: 4.8, distance: "0.1 km", hours: "24/7 Open", contact: "+1 (555) 991-8822", address: "12 Apex Plaza", priceLevel: "$$" },
    { id: "s-5", hospitalId: "hospital-1", name: "Metro Transit Central Hub", category: "transport", rating: 4.2, distance: "0.3 km", hours: "Trains 04:30 - 01:00", contact: "+1 (555) 122-3344", address: "Avenue B Central Station", priceLevel: "$" },
    { id: "s-6", hospitalId: "hospital-1", name: "Chase ATM & Banking", category: "atm", rating: 4.4, distance: "0.15 km", hours: "24/7", contact: "None", address: "Corner of 5th & Pkwy" },
    { id: "s-7", hospitalId: "hospital-1", name: "Metro First-Response Ambulance Depot", category: "ambulance", rating: 4.9, distance: "0.2 km", hours: "24/7 Emergency Dispatch", contact: "+1 (555) 911-3000", address: "Sector 3 Garage" },

    // Hospital 2 (City Central Clinical Center)
    { id: "s-8", hospitalId: "hospital-2", name: "Downtown Clinical Lodge", category: "hotel", rating: 4.3, distance: "0.3 km", hours: "24/7 Check-in", contact: "+1 (555) 441-2990", address: "55 Sector B St", priceLevel: "$$" },
    { id: "s-9", hospitalId: "hospital-2", name: "Savory Bites Cafeteria", category: "canteen", rating: 4.0, distance: "0.1 km", hours: "07:00 - 21:00", contact: "None", address: "Adjacent Market Complex", priceLevel: "$" },
    { id: "s-10", hospitalId: "hospital-2", name: "Wellness Corner Medical", category: "pharmacy", rating: 4.5, distance: "Inside Lobby", hours: "08:00 - 22:00", contact: "+1 (555) 441-2930", address: "Lobby North Pharmacy counter", priceLevel: "$$" },
    { id: "s-11", hospitalId: "hospital-2", name: "Downtown Sub-Way Stop", category: "transport", rating: 3.9, distance: "0.4 km", hours: "Subway 24/7", contact: "None", address: "3rd St Subway Entrance" },
    { id: "s-12", hospitalId: "hospital-2", name: "Bank of America ATM", category: "atm", rating: 4.2, distance: "0.1 km", hours: "24/7", contact: "None", address: "Commercial Arcade Lobby" },

    // Hospital 3 (St. Jude)
    { id: "s-13", hospitalId: "hospital-3", name: "St. Jude Attendant Sanctuary", category: "hotel", rating: 4.9, distance: "0.1 km", hours: "24/7 Check-in", contact: "+1 (555) 773-1000", address: "5 St. Jude Way", priceLevel: "$$" },
    { id: "s-14", hospitalId: "hospital-3", name: "The Healthy Spoon Bistro", category: "canteen", rating: 4.7, distance: "0.2 km", hours: "07:00 - 23:00", contact: "+1 (555) 773-1044", address: "18 North Plaza Rd", priceLevel: "$$" },
    { id: "s-15", hospitalId: "hospital-3", name: "St. Jude 24/7 Super Pharmacy", category: "pharmacy", rating: 4.9, distance: "Inside Hospital", hours: "24/7", contact: "+1 (555) 773-1099", address: "Ground Floor East wing", priceLevel: "$$" },
    { id: "s-16", hospitalId: "hospital-3", name: "St. Jude Bus Station", category: "transport", rating: 4.5, distance: "0.1 km", hours: "05:00 - 00:00", contact: "None", address: "St. Jude Hospital Main Entrance Bus Shelter" },
    { id: "s-17", hospitalId: "hospital-3", name: "National Union Bank & ATM", category: "atm", rating: 4.5, distance: "0.2 km", hours: "ATM 24/7, Bank 09:00-16:00", contact: "+1 (555) 773-5500", address: "24 Plaza West" }
  ]);
  const [selectedServiceCategory, setSelectedServiceCategory] = useState<string>("all");
  const [serviceSearchQuery, setServiceSearchQuery] = useState("");

  // MEDICAL BILLING & PAYMENTS STATES
  const [billingInvoices, setBillingInvoices] = useState<BillInvoice[]>([
    {
      id: "inv-2026-001",
      patientId: "primary",
      patientName: "John Doe",
      hospitalId: "hospital-1",
      hospitalName: "Metro Wellness General Hospital",
      doctorName: "Dr. Robert Miller",
      date: "2026-06-15",
      consultationCost: 75.00,
      laboratoryCost: 150.00,
      pharmacyCost: 45.50,
      roomCost: 0.00,
      treatmentCost: 120.00,
      totalAmount: 390.50,
      status: "Paid",
      paidAmount: 390.50
    },
    {
      id: "inv-2026-002",
      patientId: "fam-2", // Tommy Doe
      patientName: "Tommy Doe",
      hospitalId: "hospital-1",
      hospitalName: "Metro Wellness General Hospital",
      doctorName: "Dr. Susan Foreman",
      date: "2026-07-01",
      consultationCost: 60.00,
      laboratoryCost: 0.00,
      pharmacyCost: 28.00,
      roomCost: 0.00,
      treatmentCost: 50.00,
      totalAmount: 138.00,
      status: "Paid",
      paidAmount: 138.00
    },
    {
      id: "inv-2026-003",
      patientId: "fam-3", // Eleanor Doe
      patientName: "Eleanor Doe",
      hospitalId: "hospital-3",
      hospitalName: "St. Jude Heart & Emergency Institute",
      doctorName: "Dr. Sarah Jane",
      date: "2026-07-03",
      consultationCost: 120.00,
      laboratoryCost: 280.00,
      pharmacyCost: 85.00,
      roomCost: 450.00,
      treatmentCost: 950.00,
      totalAmount: 1885.00,
      status: "Pending",
      paidAmount: 0.00
    },
    {
      id: "inv-2026-004",
      patientId: "primary",
      patientName: "John Doe",
      hospitalId: "hospital-2",
      hospitalName: "City Central Clinical Center",
      doctorName: "Dr. Martha Jones",
      date: "2026-07-06",
      consultationCost: 85.00,
      laboratoryCost: 65.00,
      pharmacyCost: 18.20,
      roomCost: 0.00,
      treatmentCost: 100.00,
      totalAmount: 268.20,
      status: "Partially Paid",
      paidAmount: 100.00
    },
    {
      id: "inv-2026-005",
      patientId: "fam-1", // Mary Doe
      patientName: "Mary Doe",
      hospitalId: "hospital-1",
      hospitalName: "Metro Wellness General Hospital",
      doctorName: "Dr. Clara Oswald",
      date: "2026-07-07",
      consultationCost: 100.00,
      laboratoryCost: 120.00,
      pharmacyCost: 35.00,
      roomCost: 0.00,
      treatmentCost: 200.00,
      totalAmount: 455.00,
      status: "Pending",
      paidAmount: 0.00
    }
  ]);
  const [billingSearchQuery, setBillingSearchQuery] = useState("");
  const [billingFilterStatus, setBillingFilterStatus] = useState<"All" | "Paid" | "Pending" | "Partially Paid">("All");
  const [selectedInvoiceForPayment, setSelectedInvoiceForPayment] = useState<BillInvoice | null>(null);
  const [paymentOption, setPaymentOption] = useState<"upi" | "card" | "wallet" | "netbanking">("upi");
  const [upiVpa, setUpiVpa] = useState("");
  const [cardNumberVal, setCardNumberVal] = useState("");
  const [cardExpiryVal, setCardExpiryVal] = useState("");
  const [cardCvvVal, setCardCvvVal] = useState("");
  const [cardHolderVal, setCardHolderVal] = useState("");
  const [selectedWallet, setSelectedWallet] = useState("paypal");
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [lastPaymentReceipt, setLastPaymentReceipt] = useState<BillInvoice | null>(null);

  // AI-POWERED REMINDERS STATE
  const [followUpReminders, setFollowUpReminders] = useState<FollowUpReminder[]>([
    {
      id: "frem-1",
      patientId: "primary",
      patientName: "John Doe",
      title: "Asthma Lung Capacity Check (Pulmonology)",
      type: "Doctor Follow-up",
      date: "2026-07-15",
      time: "10:30",
      status: "pending",
      notes: "Follow up with Dr. Susan Foreman for spirometry and check inhaler dosage efficiency."
    },
    {
      id: "frem-2",
      patientId: "fam-3", // Eleanor Doe
      patientName: "Eleanor Doe",
      title: "Fast Glucose & HbA1c Panel Check",
      type: "Lab Test",
      date: "2026-07-10",
      time: "08:00",
      status: "pending",
      notes: "Must remain in fasting state for 12 hours prior to draw."
    },
    {
      id: "frem-3",
      patientId: "fam-1", // Mary Doe
      patientName: "Mary Doe",
      title: "Levothyroxine 50mcg Prescription Refill",
      type: "Medicine Refill",
      date: "2026-07-12",
      time: "09:00",
      status: "pending",
      notes: "Stock running low. Suggest 30-day generic formulation reservation."
    },
    {
      id: "frem-4",
      patientId: "fam-2", // Tommy Doe
      patientName: "Tommy Doe",
      title: "Pediatric booster immunization",
      type: "Vaccination",
      date: "2026-07-20",
      time: "14:00",
      status: "pending",
      notes: "Scheduled pediatric wellness check and DTap booster dose at City Central Center."
    },
    {
      id: "frem-5",
      patientId: "primary",
      patientName: "John Doe",
      title: "Comprehensive Cardiac Stress check",
      type: "Health Check",
      date: "2026-06-25", // Missed!
      time: "11:00",
      status: "pending", // Missed indicator handled visually
      notes: "Overdue appointment. Peak stress monitoring recommended due to environmental heat index thresholds."
    }
  ]);
  const [customReminderTitle, setCustomReminderTitle] = useState("");
  const [customReminderType, setCustomReminderType] = useState<FollowUpReminder["type"]>("Doctor Follow-up");
  const [customReminderDate, setCustomReminderDate] = useState("2026-07-10");
  const [customReminderTime, setCustomReminderTime] = useState("09:00");
  const [customReminderNotes, setCustomReminderNotes] = useState("");
  const [reminderSelectedProfileId, setReminderSelectedProfileId] = useState("primary");

  // Biometric & Environmental Sync States
  const [selectedWearable, setSelectedWearable] = useState<"apple" | "google" | "fitbit" | "garmin" | "samsung" | "amazfit">("fitbit");
  const [isWearableSynced, setIsWearableSynced] = useState(true);
  
  const [biometrics, setBiometrics] = useState({
    heartRate: 72,
    restingHeartRate: 62,
    bloodPressureSystolic: 120,
    bloodPressureDiastolic: 80,
    spo2: 98,
    bodyTemperature: 37.0,
    respiratoryRate: 16,
    sleepDuration: 7.5,
    stressLevel: 32,
    dailySteps: 8420,
    caloriesBurned: 2150,
    exerciseDuration: 40
  });

  const [envPreset, setEnvPreset] = useState("normal");
  const [environment, setEnvironment] = useState({
    weather: "Sunny / Clear",
    temperature: 24,
    humidity: 48,
    rainForecast: 10,
    uvIndex: 3,
    aqi: 42,
    pm25: 11,
    pm10: 18,
    carbonMonoxide: 0.2,
    nitrogenDioxide: 12,
    ozone: 28,
    pollenLevel: "Low",
    dustLevel: "Low",
    heatIndex: 24,
    windSpeed: 14
  });

  const [syncResult, setSyncResult] = useState<any>(null);
  const [isSyncing, setIsSyncing] = useState(false);

  // Chatbot for the Sync tab
  const [syncChatMessages, setSyncChatMessages] = useState<any[]>([
    { sender: "ai", text: "Hello! I am your AI Biometric-Environmental Health Assistant. Feel free to ask questions like: 'Can I go for a walk today?' or 'Is today's AQI dangerous for my asthma?' and I'll explain your synchronized recommendations in simple language." }
  ]);
  const [syncChatInput, setSyncChatInput] = useState("");
  const [isSyncChatLoading, setIsSyncChatLoading] = useState(false);

  const performSyncAnalysis = async (customBiometrics?: typeof biometrics, customEnv?: typeof environment) => {
    setIsSyncing(true);
    try {
      const response = await fetch("/api/gemini/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "biometric_env_sync",
          payload: {
            patientProfile: profile,
            biometrics: customBiometrics || biometrics,
            environment: customEnv || environment
          }
        })
      });
      const data = await response.json();
      
      // Map API response to the format expected by the Patient Portal UI components
      const mappedData: any = {};
      
      mappedData.healthScore = data.healthScore || 85;
      if (mappedData.healthScore >= 80) {
        mappedData.healthStatus = "Optimal";
      } else if (mappedData.healthScore >= 60) {
        mappedData.healthStatus = "Moderate";
      } else {
        mappedData.healthStatus = "High Risk";
      }
      
      mappedData.alerts = data.notifications || data.alerts || ["Vitals and environmental inputs synced successfully."];
      
      // Risks mapping
      if (data.riskPredictions && Array.isArray(data.riskPredictions)) {
        mappedData.risks = data.riskPredictions.map((rp: any) => ({
          name: rp.riskName || rp.name || "General Risk Indicator",
          score: rp.score || 10,
          severity: rp.severity || "Low",
          advice: rp.prevention || rp.advice || "No specific guidance required."
        }));
      } else if (data.risks && Array.isArray(data.risks)) {
        mappedData.risks = data.risks;
      } else {
        mappedData.risks = [
          { name: "Asthma Attack Risk", score: 15, severity: "Low", advice: "Current AQI and pollen are low. Safe to exercise outdoors." }
        ];
      }
      
      // Workout mapping
      if (data.workoutPlanner) {
        mappedData.workout = {
          recommendation: data.workoutPlanner.activity || "Indoor Breathing & Light Stretching",
          recoveryTips: Array.isArray(data.workoutPlanner.recoveryTips) 
            ? data.workoutPlanner.recoveryTips.join(" ") 
            : (data.workoutPlanner.recoveryTips || "Maintain consistent breathing cycles."),
          duration: data.workoutPlanner.duration || 30,
          targetCalories: data.workoutPlanner.caloriesTarget || 200,
          waterGoal: data.workoutPlanner.waterIntakeGoal || 1500
        };
      } else if (data.workout) {
        mappedData.workout = data.workout;
      } else {
        mappedData.workout = {
          recommendation: "Outdoor Cardio (Moderate Walk / Jog)",
          recoveryTips: "Focus on deep nasal breathing. Stretch hamstrings and calves post-run.",
          duration: 45,
          targetCalories: 280,
          waterGoal: 1000
        };
      }
      
      // Reminders mapping
      if (data.medicationReminders && Array.isArray(data.medicationReminders)) {
        mappedData.reminders = data.medicationReminders.map((mr: any) => {
          if (typeof mr === 'string') return mr;
          return `${mr.name || mr.title || "Measure"}: ${mr.action || mr.instruction || "No action specified"}`;
        });
      } else if (data.reminders && Array.isArray(data.reminders)) {
        mappedData.reminders = data.reminders;
      } else {
        mappedData.reminders = ["Carry Albuterol inhaler during outdoor activities."];
      }
      
      // Recommendations mapping
      const recObj: any = { asthma: "", heart: "", hypertension: "", diabetes: "" };
      if (data.recommendations) {
        if (Array.isArray(data.recommendations)) {
          data.recommendations.forEach((item: any) => {
            const cond = (item.condition || "").toLowerCase();
            const tipsStr = Array.isArray(item.tips) ? item.tips.join(". ") : (item.tips || "");
            if (cond.includes("asthma")) recObj.asthma = tipsStr;
            if (cond.includes("heart")) recObj.heart = tipsStr;
            if (cond.includes("hyper")) recObj.hypertension = tipsStr;
            if (cond.includes("diabet")) recObj.diabetes = tipsStr;
          });
        } else if (typeof data.recommendations === 'object') {
          Object.assign(recObj, data.recommendations);
        }
      }
      mappedData.recommendations = recObj;

      setSyncResult(mappedData);
      
      // Merge notifications
      if (data.notifications && data.notifications.length > 0) {
        setNotifications(prev => {
          const filtered = data.notifications.filter((n: string) => !prev.includes(n));
          return [...filtered, ...prev];
        });
      }
    } catch (err) {
      console.error("Sync analysis failed:", err);
    } finally {
      setIsSyncing(false);
    }
  };

  const applyPreset = (preset: string) => {
    setEnvPreset(preset);
    let newEnv = { ...environment };
    let newBio = { ...biometrics };

    if (preset === "normal") {
      newEnv = {
        weather: "Sunny / Clear",
        temperature: 24,
        humidity: 48,
        rainForecast: 10,
        uvIndex: 3,
        aqi: 42,
        pm25: 11,
        pm10: 18,
        carbonMonoxide: 0.2,
        nitrogenDioxide: 12,
        ozone: 28,
        pollenLevel: "Low",
        dustLevel: "Low",
        heatIndex: 24,
        windSpeed: 14
      };
      newBio = {
        ...newBio,
        heartRate: 72,
        bodyTemperature: 37.0,
        stressLevel: 32,
        spo2: 98
      };
    } else if (preset === "heatwave") {
      newEnv = {
        weather: "Hazy / Severe Heat",
        temperature: 39,
        humidity: 82,
        rainForecast: 5,
        uvIndex: 10,
        aqi: 165,
        pm25: 135,
        pm10: 210,
        carbonMonoxide: 0.8,
        nitrogenDioxide: 45,
        ozone: 78,
        pollenLevel: "High",
        dustLevel: "High",
        heatIndex: 46,
        windSpeed: 8
      };
      newBio = {
        ...newBio,
        heartRate: 98,
        bodyTemperature: 37.8,
        stressLevel: 75,
        spo2: 96
      };
    } else if (preset === "freezing") {
      newEnv = {
        weather: "Cold / Windy",
        temperature: 4,
        humidity: 35,
        rainForecast: 15,
        uvIndex: 1,
        aqi: 85,
        pm25: 28,
        pm10: 45,
        carbonMonoxide: 0.3,
        nitrogenDioxide: 18,
        ozone: 32,
        pollenLevel: "High",
        dustLevel: "Moderate",
        heatIndex: 2,
        windSpeed: 28
      };
      newBio = {
        ...newBio,
        heartRate: 85,
        bodyTemperature: 36.4,
        stressLevel: 45,
        spo2: 97
      };
    } else if (preset === "duststorm") {
      newEnv = {
        weather: "Dust Storm / Wind",
        temperature: 37,
        humidity: 15,
        rainForecast: 0,
        uvIndex: 8,
        aqi: 198,
        pm25: 152,
        pm10: 310,
        carbonMonoxide: 1.1,
        nitrogenDioxide: 52,
        ozone: 40,
        pollenLevel: "Low",
        dustLevel: "High",
        heatIndex: 38,
        windSpeed: 45
      };
      newBio = {
        ...newBio,
        heartRate: 105,
        bodyTemperature: 37.3,
        stressLevel: 82,
        spo2: 93
      };
    }

    setEnvironment(newEnv);
    setBiometrics(newBio);
    performSyncAnalysis(newBio, newEnv);
  };

  const sendSyncChatMessage = async (e?: React.FormEvent, presetMessage?: string) => {
    if (e) e.preventDefault();
    const query = presetMessage || syncChatInput;
    if (!query.trim()) return;

    const userMsg = { sender: "user", text: query };
    setSyncChatMessages(prev => [...prev, userMsg]);
    setSyncChatInput("");
    setIsSyncChatLoading(true);

    try {
      const response = await fetch("/api/gemini/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "chat",
          payload: {
            message: query,
            patientProfile: profile,
            biometrics: biometrics,
            environment: environment,
            syncData: syncResult
          }
        })
      });
      const data = await response.json();
      setSyncChatMessages(prev => [...prev, { sender: "ai", text: data.reply, followUps: data.followUps }]);
    } catch (err) {
      console.error("Chat message failed:", err);
      setSyncChatMessages(prev => [...prev, { sender: "ai", text: "I'm sorry, I'm experiencing connectivity issues synchronizing with the AI. Let me know if you have other questions!" }]);
    } finally {
      setIsSyncChatLoading(false);
    }
  };

  useEffect(() => {
    performSyncAnalysis();
  }, []);

  const getScoreColor = (score: number) => {
    if (score >= 80) return "#10b981"; // Emerald
    if (score >= 60) return "#f59e0b"; // Amber
    if (score >= 40) return "#f97316"; // Orange
    return "#ef4444"; // Red
  };

  const getSeverityBg = (sev: string) => {
    const s = (sev || "").toLowerCase();
    if (s.includes("crit") || s.includes("danger") || s.includes("severe")) return "bg-rose-50 text-rose-700 border-rose-100";
    if (s.includes("high") || s.includes("elevated")) return "bg-orange-50 text-orange-700 border-orange-100";
    if (s.includes("mod") || s.includes("warn")) return "bg-amber-50 text-amber-700 border-amber-100";
    return "bg-emerald-50 text-emerald-700 border-emerald-100";
  };

  const data = syncResult || {
    healthScore: 84,
    healthStatus: "Optimal",
    alerts: ["All environmental readings are within standard thresholds for your profile."],
    risks: [
      { name: "Asthma Attack Risk", score: 15, severity: "Low", advice: "Current AQI and pollen are low. Safe to exercise outdoors." },
      { name: "Heat Exhaustion Risk", score: 10, severity: "Low", advice: "Temperature is comfortable. Stay hydrated normally." },
      { name: "Dehydration Risk", score: 12, severity: "Low", advice: "Standard hydration of 250ml per hour of activity is recommended." },
      { name: "Cardiovascular Stress Risk", score: 18, severity: "Low", advice: "Vitals are stable. Resting heart rate indicates good recovery." }
    ],
    workout: {
      recommendation: "Outdoor Cardio (Moderate Walk / Jog)",
      location: "Outdoor Park / Open Air",
      duration: 45,
      targetCalories: 280,
      waterGoal: 1000,
      recoveryTips: "Focus on deep nasal breathing. Stretch hamstrings and calves post-run."
    },
    reminders: [
      "Carry your standard rescue inhaler as a precaution.",
      "Apply SPF 30+ sunscreen if exercising in direct daylight."
    ],
    recommendations: {
      asthma: "Environmental triggers are minimal. Ensure your rescue inhaler is within expiration date.",
      heart: "Resting heart rate of 62 bpm shows good autonomic tone. Keep up the active recovery.",
      diabetes: "Plan post-workout snack with complex carbs. Steps are on track.",
      hypertension: "Blood pressure of 120/80 is optimal. Maintain current low-sodium diet guidelines."
    }
  };

  // Notifications
  const [notifications, setNotifications] = useState<string[]>([
    "Upcoming Appointment: Dr. Robert Miller at 2:00 PM today.",
    "Reminder: Take Paracetamol 650mg at 1:00 PM.",
    "Alert: High allergen count (Dust) in Metro City Downtown today."
  ]);

  // SOS state
  const [sosActive, setSosActive] = useState(false);
  const [sosStatus, setSosStatus] = useState("");

  // Appointments state
  const [selectedHospitalId, setSelectedHospitalId] = useState<string>(() => hospitals[0]?.id || "");
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(() => {
    const defaultDoc = doctors.find(d => d.hospitalId === (hospitals[0]?.id || ""));
    return defaultDoc?.id || "";
  });
  const [bookingDate, setBookingDate] = useState("2026-07-08");
  const [bookingTime, setBookingTime] = useState("09:00");

  // New Interactive Hospitals Directory and Options states
  const [selectedDetailHospital, setSelectedDetailHospital] = useState<Hospital | null>(null);
  const [hospitalSearchQuery, setHospitalSearchQuery] = useState("");
  const [hospitalFilterType, setHospitalFilterType] = useState<"all" | "icu" | "oxygen" | "beds" | "ambulance">("all");
  const [activeHospitalTab, setActiveHospitalTab] = useState<"overview" | "doctors" | "pharmacy" | "blood" | "route">("overview");
  const [reservedMedicinesLog, setReservedMedicinesLog] = useState<string[]>([]);

  // Medicine Reminders state
  const [reminders, setReminders] = useState<MedicineReminder[]>([
    { id: "rem-1", name: "Paracetamol 650mg", dosage: "1 tablet", time: "13:00", frequency: "Twice daily", takenToday: false },
    { id: "rem-2", name: "Amoxicillin 500mg", dosage: "1 capsule", time: "09:00", frequency: "Thrice daily", takenToday: true },
    { id: "rem-3", name: "Cetirizine 10mg", dosage: "1 tablet", time: "21:00", frequency: "Nightly", takenToday: false }
  ]);

  // Symptom Checker State
  const [symptoms, setSymptoms] = useState("");
  const [isCheckingSymptoms, setIsCheckingSymptoms] = useState(false);
  const [symptomResult, setSymptomResult] = useState<any>(null);
  const [voiceText, setVoiceText] = useState("");
  const [isRecording, setIsRecording] = useState(false);

  // Medical Report Analyzer State
  const [reportInput, setReportInput] = useState("");
  const [isAnalyzingReport, setIsAnalyzingReport] = useState(false);
  const [reportResult, setReportResult] = useState<any>(null);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  // Blood & Medicine Search States
  const [bloodSearchGroup, setBloodSearchGroup] = useState("O+");
  const [bloodSearchCity, setBloodSearchCity] = useState("Metro City");
  const [bloodResults, setBloodResults] = useState<any[]>([]);

  const [medicineSearchName, setMedicineSearchName] = useState("");
  const [medicineResults, setMedicineResults] = useState<any[]>([]);
  const [reservedMedicines, setReservedMedicines] = useState<string[]>([]);

  // Ambulance booking states
  const [bookingAmbulance, setBookingAmbulance] = useState(false);
  const [ambulanceBookingDetail, setAmbulanceBookingDetail] = useState<any>(null);

  // SOS activation triggers
  const triggerSOS = () => {
    setSosActive(true);
    setSosStatus("Sharing high-precision GPS coordinates... Informing Metro Wellness General Emergency Desk...");
    // Add real notification
    setNotifications(prev => [
      "🚨 SOS ACTIVATED: Ambulance dispatched. Location and medical profile shared.",
      ...prev
    ]);
    setTimeout(() => {
      setSosStatus("Ambulance dispatched. Driver Marcus Vance (License MV-108) is on route. ETA: 4 mins.");
    }, 3000);
  };

  // Toggle medicine reminder
  const toggleReminder = (id: string) => {
    setReminders(prev => prev.map(r => r.id === id ? { ...r, takenToday: !r.takenToday } : r));
    // Push reminder notifications
    const rem = reminders.find(r => r.id === id);
    if (rem && !rem.takenToday) {
      setNotifications(prev => [`Success: Logged dosage of ${rem.name} as taken.`, ...prev]);
    }
  };

  // Check symptoms with backend (uses Gemini API `/api/gemini/analyze`)
  const checkSymptoms = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptoms.trim()) return;

    setIsCheckingSymptoms(true);
    setSymptomResult(null);

    try {
      const response = await fetch("/api/gemini/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "symptom_checker",
          payload: { symptoms, voiceText }
        })
      });
      const data = await response.json();
      setSymptomResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsCheckingSymptoms(false);
    }
  };

  // Analyze Clinical Reports with backend
  const analyzeMedicalReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportInput.trim() && uploadedFiles.length === 0) return;

    setIsAnalyzingReport(true);
    setReportResult(null);

    const reportText = reportInput || "Simulated uploaded CBC blood panel with Hemoglobin: 10.8 g/dL and Total Cholesterol: 225 mg/dL.";

    try {
      const response = await fetch("/api/gemini/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "report_analyzer",
          payload: { reportText }
        })
      });
      const data = await response.json();
      setReportResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzingReport(false);
    }
  };

  // Smart Booking
  const handleBookAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    const doc = doctors.find(d => d.id === selectedDoctorId);
    const hosp = hospitals.find(h => h.id === selectedHospitalId);
    if (!doc || !hosp) return;

    const newApt: Appointment = {
      id: `apt-${Date.now()}`,
      patientId: profile.id || "pat-1",
      patientName: name,
      doctorName: doc.name,
      specialty: doc.specialty,
      date: bookingDate,
      time: bookingTime,
      status: "pending",
      hospitalId: hosp.id,
      hospitalName: hosp.name
    };

    onUpdateAppointments(prev => [newApt, ...prev]);
    setNotifications(prev => [`New: Requested appointment with ${doc.name} at ${hosp.name}. Wait for hospital confirmation.`, ...prev]);
  };

  // Search blood availability
  const searchBloodBanks = () => {
    const results: any[] = [];
    hospitals.forEach(h => {
      if (h.bloodBank[bloodSearchGroup] !== undefined) {
        results.push({
          hospitalName: h.name,
          city: h.city,
          units: h.bloodBank[bloodSearchGroup],
          rating: h.rating
        });
      }
    });
    setBloodResults(results);
  };

  // Search medicines
  const searchMedicineStock = () => {
    const results: any[] = [];
    hospitals.forEach(h => {
      const match = h.medicines.find(m => m.name.toLowerCase().includes(medicineSearchName.toLowerCase()));
      if (match) {
        results.push({
          hospitalName: h.name,
          medicineName: match.name,
          stock: match.stock,
          price: match.price,
          generic: match.genericAlternative
        });
      }
    });
    setMedicineResults(results);
  };

  // Handle mock image upload
  const handleDropFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArr = Array.from(e.target.files) as File[];
      setUploadedFiles(filesArr);
      setReportInput(`Uploaded Lab Report File: ${filesArr[0].name} (Size: ${(filesArr[0].size/1024).toFixed(1)} KB)`);
    }
  };

  const startAmbulanceBooking = () => {
    setBookingAmbulance(true);
    setTimeout(() => {
      const targetAmb = ambulances[0];
      setAmbulanceBookingDetail(targetAmb);
      setBookingAmbulance(false);
      setNotifications(prev => [`Ambulance booking confirmed! Marcus Vance is arriving in ${targetAmb.eta}.`, ...prev]);
    }, 2000);
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${isDarkMode ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-800"}`}>
      {/* Portal Header with Theme Toggle */}
      <header className={`px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between border-b gap-4 transition-colors duration-300 ${
        isDarkMode ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-emerald-950 border-emerald-900 text-white"
      }`}>
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl transition-colors ${isDarkMode ? "bg-slate-800 text-emerald-400" : "bg-emerald-800 text-white"}`}>
            <Heart size={24} className="text-emerald-300 animate-pulse" />
          </div>
          <div>
            <h2 className="text-lg font-bold tracking-tight">HealthGuard Patient Portal</h2>
            <p className={`text-xs font-mono uppercase tracking-wide ${isDarkMode ? "text-slate-400" : "text-emerald-300"}`}>
              ROLE: REGISTERED CITIZEN • LEVEL 1 PRIVILEGE
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="block text-sm font-semibold">{name}</span>
            <span className={`block text-[10px] font-mono ${isDarkMode ? "text-slate-400" : "text-emerald-300"}`}>
              ID: {profile.id} | Blood: {profile.bloodGroup}
            </span>
          </div>
          
          {/* Theme Toggle Button */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-2 rounded-lg border transition-all cursor-pointer ${
              isDarkMode 
                ? "bg-slate-800 hover:bg-slate-700 border-slate-700 text-amber-400" 
                : "bg-emerald-800 hover:bg-emerald-700 border-emerald-700 text-emerald-100"
            }`}
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button 
            onClick={onLogOut}
            className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-colors ${
              isDarkMode 
                ? "bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-100" 
                : "bg-emerald-800 hover:bg-emerald-700 border-emerald-700 text-emerald-100"
            }`}
          >
            Switch Role
          </button>
        </div>
      </header>

      {/* Main Body */}
      <div className="flex-1 grid lg:grid-cols-12">
        {/* Navigation Sidebar */}
        <aside className={`lg:col-span-3 border-r p-6 space-y-8 transition-colors duration-300 ${
          isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100"
        }`}>
          <div className="space-y-2">
            <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase">Interactive Hub</span>
            <nav className="flex flex-col gap-1.5">
              <button 
                onClick={() => setActiveTab("dashboard")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'dashboard' 
                    ? (isDarkMode ? 'bg-slate-800 text-emerald-400 border-l-4 border-emerald-500' : 'bg-emerald-50 text-emerald-800 border-l-4 border-emerald-600') 
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                📊 Health Summary & SOS
              </button>
              
              <button 
                onClick={() => setActiveTab("family_profiles")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'family_profiles' 
                    ? (isDarkMode ? 'bg-slate-800 text-emerald-400 border-l-4 border-emerald-500' : 'bg-emerald-50 text-emerald-800 border-l-4 border-emerald-600') 
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                👥 Family Member Profiles
              </button>

              <button 
                onClick={() => setActiveTab("symptom_checker")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'symptom_checker' 
                    ? (isDarkMode ? 'bg-slate-800 text-emerald-400 border-l-4 border-emerald-500' : 'bg-emerald-50 text-emerald-800 border-l-4 border-emerald-600') 
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                🩺 AI Symptom Diagnostic
              </button>
              
              <button 
                onClick={() => setActiveTab("report_analyzer")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'report_analyzer' 
                    ? (isDarkMode ? 'bg-slate-800 text-emerald-400 border-l-4 border-emerald-500' : 'bg-emerald-50 text-emerald-800 border-l-4 border-emerald-600') 
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                📁 AI Clinical Report Analyzer
              </button>
              
              <button 
                onClick={() => setActiveTab("hospitals")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'hospitals' 
                    ? (isDarkMode ? 'bg-slate-800 text-emerald-400 border-l-4 border-emerald-500' : 'bg-emerald-50 text-emerald-800 border-l-4 border-emerald-600') 
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                🏥 Smart Hospital Directory
              </button>

              <button 
                onClick={() => setActiveTab("parking_services")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'parking_services' 
                    ? (isDarkMode ? 'bg-slate-800 text-emerald-400 border-l-4 border-emerald-500' : 'bg-emerald-50 text-emerald-800 border-l-4 border-emerald-600') 
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                🅿️ Smart Parking & Services
              </button>

              <button 
                onClick={() => setActiveTab("appointments")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'appointments' 
                    ? (isDarkMode ? 'bg-slate-800 text-emerald-400 border-l-4 border-emerald-500' : 'bg-emerald-50 text-emerald-800 border-l-4 border-emerald-600') 
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                📅 Appointment Booking
              </button>

              <button 
                onClick={() => setActiveTab("reminders_calendar")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'reminders_calendar' 
                    ? (isDarkMode ? 'bg-slate-800 text-emerald-400 border-l-4 border-emerald-500' : 'bg-emerald-50 text-emerald-800 border-l-4 border-emerald-600') 
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                🔔 Reminders & Calendar
              </button>

              <button 
                onClick={() => setActiveTab("billing_payments")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'billing_payments' 
                    ? (isDarkMode ? 'bg-slate-800 text-emerald-400 border-l-4 border-emerald-500' : 'bg-emerald-50 text-emerald-800 border-l-4 border-emerald-600') 
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                💳 Billing & Payments
              </button>

              <button 
                onClick={() => setActiveTab("blood_medicine")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'blood_medicine' 
                    ? (isDarkMode ? 'bg-slate-800 text-emerald-400 border-l-4 border-emerald-500' : 'bg-emerald-50 text-emerald-800 border-l-4 border-emerald-600') 
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                🧪 Blood Bank & Medicines
              </button>
              
              <button 
                onClick={() => setActiveTab("biometric_env_sync")}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'biometric_env_sync' 
                    ? (isDarkMode ? 'bg-slate-800 text-emerald-400 border-l-4 border-emerald-500' : 'bg-emerald-50 text-emerald-800 border-l-4 border-emerald-600') 
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                🔄 AI Biometric & Environmental Sync
              </button>
            </nav>
          </div>

          {/* Quick SOS Trigger Panel */}
          <div className={`p-4 border rounded-2xl text-center space-y-3 ${
            isDarkMode ? "bg-rose-950/40 border-rose-900 text-rose-100" : "bg-rose-50 border-rose-100 text-slate-800"
          }`}>
            <AlertTriangle className="text-rose-600 mx-auto animate-bounce" size={24} />
            <div>
              <h4 className="text-xs font-bold text-rose-950 uppercase tracking-wide">Emergency SOS Signal</h4>
              <p className="text-[10px] text-rose-700 leading-normal mt-1">
                Instantly transmit location and medical history to emergency responders.
              </p>
            </div>
            {sosActive ? (
              <div className="p-2 bg-rose-600 text-white rounded-xl text-xs font-bold animate-pulse">
                SOS TRANSMITTING...
              </div>
            ) : (
              <button 
                onClick={triggerSOS}
                className="w-full py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-md transition-all"
              >
                ONE-CLICK EMERGENCY SOS
              </button>
            )}
          </div>
        </aside>

        {/* Dynamic Content Panel */}
        <main className="lg:col-span-9 p-6 sm:p-8 space-y-8 overflow-y-auto max-h-[calc(100vh-80px)]">
          {sosActive && (
            <div className="p-4 bg-rose-600 text-white rounded-3xl flex items-start gap-3 shadow-lg shadow-rose-100 animate-pulse">
              <AlertCircle size={24} className="shrink-0 mt-0.5" />
              <div>
                <h4 className="font-extrabold text-sm uppercase">Active Emergency SOS Status</h4>
                <p className="text-xs text-rose-100 mt-1 leading-relaxed">{sosStatus}</p>
              </div>
            </div>
          )}

          {/* TAB 1: DASHBOARD */}
          {activeTab === "dashboard" && (
            <div className="space-y-8">
              {/* AI Biometric & Environmental Health Sync Interactive Gateway */}
              <div className="bg-gradient-to-r from-emerald-900 to-indigo-950 p-6 rounded-3xl text-white shadow-md flex flex-col md:flex-row md:items-center md:justify-between gap-6 border border-emerald-800">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] uppercase font-mono tracking-widest bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-bold border border-emerald-500/30">
                      Sync Feature Active
                    </span>
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
                  </div>
                  <h3 className="text-lg font-bold tracking-tight">AI Biometric & Environmental Health Sync</h3>
                  <p className="text-xs text-emerald-100/90 leading-relaxed max-w-2xl">
                    Study how micro-climate changes (Heatwaves, Dust Storms) and air pollutants synchronize with your vitals to generate dynamic clinical directives.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab("biometric_env_sync")}
                  className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-emerald-500/20 shrink-0 self-start md:self-center cursor-pointer"
                >
                  <span>Access Sync Hub</span>
                  <Sparkles size={14} className="text-emerald-200" />
                </button>
              </div>

              {/* Top Summary Banner */}
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-500 uppercase tracking-wide">AI Health Index</span>
                    <span className="p-1 bg-emerald-50 text-emerald-600 rounded-lg text-xs font-bold">Safe</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-extrabold text-slate-900">{profile.aiScore}%</span>
                    <span className="text-xs text-slate-500">Risk Assessment Score</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full" style={{ width: `${profile.aiScore}%` }}></div>
                  </div>
                  <button
                    onClick={() => setActiveTab("biometric_env_sync")}
                    className="w-full py-1.5 px-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-xl text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors border border-emerald-100"
                  >
                    <span>Analyze Sync Trends</span>
                    <Sparkles size={12} className="text-emerald-600 animate-pulse" />
                  </button>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-3">
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-wide block">Primary Vitals</span>
                  <div className="grid grid-cols-2 gap-4 pt-1">
                    <div>
                      <span className="text-[10px] text-slate-400 block uppercase font-mono">Heart Rate</span>
                      <span className="text-base font-bold text-slate-800">72 bpm</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block uppercase font-mono">Blood Pressure</span>
                      <span className="text-base font-bold text-slate-800">120/80</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-wide block mb-2">Ambulance SOS Hub</span>
                  {ambulanceBookingDetail ? (
                    <div className="bg-emerald-50 p-3 border border-emerald-100 rounded-xl space-y-1">
                      <span className="text-xs font-bold text-emerald-900 block">Ambulance Dispatched</span>
                      <p className="text-[10px] text-emerald-700">Driver: {ambulanceBookingDetail.driverName} • ETA: {ambulanceBookingDetail.eta}</p>
                    </div>
                  ) : (
                    <button 
                      onClick={startAmbulanceBooking}
                      disabled={bookingAmbulance}
                      className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition-all disabled:opacity-50"
                    >
                      {bookingAmbulance ? "Contacting Dispatcher..." : "Call Nearby Ambulance"}
                    </button>
                  )}
                </div>
              </div>

              <div className="grid md:grid-cols-12 gap-8">
                {/* Active Reminders */}
                <div className="md:col-span-6 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                  <h3 className="text-base font-bold text-slate-900">Today's Medicine Reminders</h3>
                  <div className="space-y-3">
                    {reminders.map((r) => (
                      <div 
                        key={r.id} 
                        onClick={() => toggleReminder(r.id)}
                        className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${r.takenToday ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-slate-50 border-slate-100 text-slate-700 hover:border-slate-300'}`}
                      >
                        <div className="flex items-center gap-3">
                          <CheckCircle2 size={18} className={r.takenToday ? "text-emerald-600" : "text-slate-400"} />
                          <div>
                            <span className={`text-xs font-bold block ${r.takenToday ? 'line-through text-emerald-600' : ''}`}>{r.name}</span>
                            <span className="text-[10px] text-slate-400 block">{r.dosage} • {r.time} • {r.frequency}</span>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 bg-white border rounded font-semibold">
                          {r.takenToday ? "Taken" : "Mark Taken"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Notifications & Health Feeds */}
                <div className="md:col-span-6 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-slate-900">Live Health Center Notifications</h3>
                    <Bell size={16} className="text-slate-400" />
                  </div>
                  <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                    {notifications.map((note, i) => (
                      <div key={i} className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-600 leading-normal">
                        {note}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Medical History Section */}
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                <h3 className="text-base font-bold text-slate-900">Registered Electronic Medical History</h3>
                <div className="grid sm:grid-cols-3 gap-6">
                  <div>
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-wide block mb-2">Pre-existing Conditions</span>
                    <div className="flex flex-wrap gap-1.5">
                      {profile.medicalHistory.map((h, i) => (
                        <span key={i} className="px-2 py-1 bg-slate-100 text-slate-800 text-xs font-medium rounded-lg">
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-wide block mb-2">Known Clinical Allergies</span>
                    <div className="flex flex-wrap gap-1.5">
                      {profile.allergies.map((a, i) => (
                        <span key={i} className="px-2 py-1 bg-rose-50 text-rose-800 text-xs font-semibold border border-rose-100 rounded-lg">
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-wide block mb-2">Vaccination Trackers</span>
                    <div className="space-y-1.5">
                      {profile.vaccinations.map((v, i) => (
                        <div key={i} className="flex justify-between items-center text-xs text-slate-700">
                          <span className="font-medium">{v.name}</span>
                          <span className="text-[10px] font-mono text-slate-400">{v.date}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: FAMILY MEMBER HEALTHCARE PROFILES */}
          {activeTab === "family_profiles" && (
            <div className="space-y-8 animate-fadeIn">
              {/* Profile Selection & Switcher Banner */}
              <div className={`p-6 rounded-3xl transition-all border ${
                isDarkMode ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-100 text-slate-800"
              }`}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                      Context-Aware Patient Workspace
                    </span>
                    <h3 className="text-xl font-bold tracking-tight">Active Health Profile Context</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xl">
                      Select or switch profiles to book appointments, view billing invoices, schedule vaccine trackers, or inspect medical history specifically for each family member.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs font-semibold text-slate-500">Active:</span>
                    <div className="px-4 py-2 bg-emerald-600 text-white font-extrabold text-xs rounded-xl shadow-md flex items-center gap-2">
                      <User size={14} />
                      <span>{selectedProfileId === "primary" ? name : familyMembers.find(f => f.id === selectedProfileId)?.name}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Profiles Grid */}
              <div className="grid md:grid-cols-4 gap-6">
                {/* Primary Profile Card */}
                <div 
                  onClick={() => {
                    setSelectedProfileId("primary");
                    setNotifications(prev => [`Switched active context to primary profile: ${name}`, ...prev]);
                  }}
                  className={`p-6 rounded-3xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                    selectedProfileId === "primary" 
                      ? "ring-2 ring-emerald-500 bg-emerald-50/10 border-emerald-500" 
                      : (isDarkMode ? "bg-slate-900 border-slate-800 hover:border-slate-700" : "bg-white border-slate-200 hover:border-slate-300")
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xl">👤</span>
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[9px] font-bold uppercase rounded-md tracking-wider">
                        Primary Account
                      </span>
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm">{name}</h4>
                      <p className="text-[11px] text-slate-400 font-mono">Self</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-slate-500">
                      <div>Age: {profile.age}</div>
                      <div>Blood: {profile.bloodGroup}</div>
                    </div>
                  </div>
                  <button className={`w-full py-2 mt-4 text-xs font-bold rounded-xl transition-all ${
                    selectedProfileId === "primary" ? "bg-emerald-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                  }`}>
                    {selectedProfileId === "primary" ? "Selected Context" : "Switch Context"}
                  </button>
                </div>

                {/* Family Members */}
                {familyMembers.map((member) => (
                  <div 
                    key={member.id}
                    onClick={() => {
                      setSelectedProfileId(member.id);
                      setNotifications(prev => [`Switched active context to family profile: ${member.name} (${member.relationship})`, ...prev]);
                    }}
                    className={`p-6 rounded-3xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                      selectedProfileId === member.id 
                        ? "ring-2 ring-emerald-500 bg-emerald-50/10 border-emerald-500" 
                        : (isDarkMode ? "bg-slate-900 border-slate-800 hover:border-slate-700" : "bg-white border-slate-200 hover:border-slate-300")
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xl">
                          {member.relationship === "Spouse" ? "👩" : member.relationship === "Son" ? "👦" : "👵"}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className="px-2 py-0.5 bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 text-[9px] font-bold uppercase rounded-md tracking-wider">
                            {member.relationship}
                          </span>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              if(confirm(`Are you sure you want to remove ${member.name} from family profiles?`)) {
                                setFamilyMembers(prev => prev.filter(f => f.id !== member.id));
                                if(selectedProfileId === member.id) setSelectedProfileId("primary");
                                setNotifications(prev => [`Removed family profile for ${member.name}`, ...prev]);
                              }
                            }}
                            className="p-1 text-slate-400 hover:text-rose-500 rounded transition-colors"
                            title="Remove Profile"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-extrabold text-sm">{member.name}</h4>
                        <p className="text-[11px] text-slate-400 font-mono">{member.phone}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-slate-500">
                        <div>Age: {member.age}</div>
                        <div>Blood: {member.bloodGroup}</div>
                      </div>
                    </div>
                    <button className={`w-full py-2 mt-4 text-xs font-bold rounded-xl transition-all ${
                      selectedProfileId === member.id ? "bg-emerald-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    }`}>
                      {selectedProfileId === member.id ? "Selected Context" : "Switch Context"}
                    </button>
                  </div>
                ))}

                {/* Add Member Quick Card */}
                <a 
                  href="#add-member-form"
                  className={`p-6 rounded-3xl border border-dashed transition-all flex flex-col items-center justify-center text-center space-y-2 cursor-pointer ${
                    isDarkMode ? "border-slate-800 bg-slate-900/30 text-slate-400 hover:border-slate-700" : "border-slate-200 bg-slate-50 hover:border-slate-300"
                  }`}
                >
                  <Plus size={24} className="text-slate-400" />
                  <div>
                    <span className="text-xs font-bold block">Add Family Profile</span>
                    <span className="text-[10px] text-slate-400 leading-normal block">Register child, parent, or spouse</span>
                  </div>
                </a>
              </div>

              {/* Detail Clinical Clipboard for Active Context */}
              <div className="grid md:grid-cols-12 gap-8">
                {/* Active Profile Info */}
                <div className={`md:col-span-8 p-6 sm:p-8 rounded-3xl border space-y-6 ${
                  isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-sm"
                }`}>
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                    <div>
                      <h4 className="text-base font-extrabold">
                        Clipboard: {selectedProfileId === "primary" ? name : familyMembers.find(f => f.id === selectedProfileId)?.name}
                      </h4>
                      <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                        Electronic Health Record (EHR) dossier
                      </p>
                    </div>
                    <span className="px-2 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-mono font-bold rounded-lg border border-emerald-200">
                      Active Profile View
                    </span>
                  </div>

                  {/* EHR Dossier */}
                  {selectedProfileId === "primary" ? (
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Pre-existing Chronic Diseases</span>
                          <div className="flex flex-wrap gap-1.5 mt-1.5">
                            {profile.medicalHistory.map((m, i) => (
                              <span key={i} className="px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-300 text-xs font-semibold rounded-lg border border-emerald-100">
                                {m}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Drug & Food Allergies</span>
                          <div className="flex flex-wrap gap-1.5 mt-1.5">
                            {profile.allergies.map((a, i) => (
                              <span key={i} className="px-2.5 py-1 bg-rose-50 dark:bg-rose-950 text-rose-900 dark:text-rose-300 text-xs font-semibold rounded-lg border border-rose-100">
                                {a}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Current Active Medications</span>
                          <ul className="text-xs space-y-1.5 list-disc pl-4 mt-1.5">
                            <li>Albuterol Rescue Inhaler (As needed)</li>
                            <li>Cetirizine 10mg (Nightly)</li>
                          </ul>
                        </div>
                        <div>
                          <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Completed Immunizations</span>
                          <div className="space-y-2 mt-2">
                            {profile.vaccinations.map((v, i) => (
                              <div key={i} className="flex justify-between items-center text-xs text-slate-600 dark:text-slate-400">
                                <span>{v.name}</span>
                                <span className="font-mono text-[10px] text-slate-400">{v.date}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    (() => {
                      const member = familyMembers.find(f => f.id === selectedProfileId);
                      if (!member) return null;
                      return (
                        <div className="grid sm:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div>
                              <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Pre-existing Chronic Diseases</span>
                              <div className="flex flex-wrap gap-1.5 mt-1.5">
                                {member.medicalHistory.length > 0 ? member.medicalHistory.map((m, i) => (
                                  <span key={i} className="px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950 text-indigo-900 dark:text-indigo-300 text-xs font-semibold rounded-lg border border-indigo-100">
                                    {m}
                                  </span>
                                )) : <span className="text-xs text-slate-400 italic">None logged</span>}
                              </div>
                            </div>
                            <div>
                              <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Drug & Food Allergies</span>
                              <div className="flex flex-wrap gap-1.5 mt-1.5">
                                {member.allergies.length > 0 ? member.allergies.map((a, i) => (
                                  <span key={i} className="px-2.5 py-1 bg-rose-50 dark:bg-rose-950 text-rose-900 dark:text-rose-300 text-xs font-semibold rounded-lg border border-rose-100">
                                    {a}
                                  </span>
                                )) : <span className="text-xs text-slate-400 italic">None logged</span>}
                              </div>
                            </div>
                            <div>
                              <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Insurance Coverage Information</span>
                              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 mt-2">
                                <span className="text-xs font-bold block">{member.insuranceName}</span>
                                <span className="text-[10px] text-slate-400 font-mono block">Policy #: {member.insurancePolicy}</span>
                              </div>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <div>
                              <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Current Prescribed Medications</span>
                              <div className="flex flex-wrap gap-1.5 mt-1.5">
                                {member.medications.length > 0 ? member.medications.map((m, i) => (
                                  <span key={i} className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300 text-xs font-medium rounded-lg">
                                    {m}
                                  </span>
                                )) : <span className="text-xs text-slate-400 italic">None logged</span>}
                              </div>
                            </div>
                            <div>
                              <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Pediatric & Booster Vaccines Tracker</span>
                              <div className="space-y-2 mt-2">
                                {member.vaccinations.length > 0 ? member.vaccinations.map((v, i) => (
                                  <div key={i} className="flex justify-between items-center text-xs text-slate-600 dark:text-slate-400 border-b border-slate-50 dark:border-slate-800 pb-1">
                                    <span className="font-medium text-slate-700 dark:text-slate-300">{v.name}</span>
                                    <span className="font-mono text-[10px] text-slate-400">{v.date}</span>
                                  </div>
                                )) : <span className="text-xs text-slate-400 italic">No immunizations logged</span>}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()
                  )}
                </div>

                {/* Switch Actions Quick Guide */}
                <div className={`md:col-span-4 p-6 rounded-3xl border flex flex-col justify-between ${
                  isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-sm"
                }`}>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Sparkles size={16} className="text-emerald-500 animate-pulse" />
                      <span className="text-xs font-mono font-bold uppercase text-emerald-600 dark:text-emerald-400">Context Directive</span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-500">
                      When a family member context is active, appointment requests are auto-bound under their name. All emergency dispatch reports and medications will resolve to their EHR dossier context automatically.
                    </p>
                    <div className="p-3.5 bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900 rounded-2xl text-[11px] text-slate-600 dark:text-slate-400 leading-normal">
                      <strong>Current View context:</strong><br />
                      {selectedProfileId === "primary" ? `${name} (Self)` : `${familyMembers.find(f => f.id === selectedProfileId)?.name} (${familyMembers.find(f => f.id === selectedProfileId)?.relationship})`}
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveTab("appointments")}
                    className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-emerald-600/10 mt-6"
                  >
                    Book Appointment for this Profile
                  </button>
                </div>
              </div>

              {/* Add New Profile Form Section */}
              <div id="add-member-form" className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
                isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-sm"
              }`}>
                <div className="space-y-1">
                  <h4 className="text-base font-extrabold text-slate-900 dark:text-slate-100">Register New Family Healthcare Profile</h4>
                  <p className="text-xs text-slate-500">Add dependents to manage their clinical summaries, booking systems, and health reminders securely.</p>
                </div>

                <form onSubmit={(e) => {
                  e.preventDefault();
                  if (!newFamName.trim()) {
                    alert("Please enter a name.");
                    return;
                  }
                  const newMember: FamilyMember = {
                    id: `fam-${Date.now()}`,
                    name: newFamName,
                    relationship: newFamRelation,
                    age: Number(newFamAge),
                    gender: newFamGender,
                    bloodGroup: newFamBlood,
                    phone: newFamPhone || "+1 (555) 019-2834",
                    allergies: newFamAllergies ? newFamAllergies.split(",").map(s => s.trim()) : [],
                    medicalHistory: newFamHistory ? newFamHistory.split(",").map(s => s.trim()) : [],
                    medications: newFamMeds ? newFamMeds.split(",").map(s => s.trim()) : [],
                    vaccinations: [],
                    insuranceName: newFamInsuranceName || "Not Provided",
                    insurancePolicy: newFamInsurancePolicy || "N/A"
                  };
                  setFamilyMembers(prev => [...prev, newMember]);
                  // Reset fields
                  setNewFamName("");
                  setNewFamPhone("");
                  setNewFamAllergies("");
                  setNewFamHistory("");
                  setNewFamMeds("");
                  setNewFamInsuranceName("");
                  setNewFamInsurancePolicy("");
                  setNotifications(prev => [`Success: Created family profile for ${newMember.name} (${newMember.relationship})`, ...prev]);
                  // Scroll top
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }} className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-600">Full Name</label>
                    <input 
                      type="text" 
                      value={newFamName}
                      onChange={(e) => setNewFamName(e.target.value)}
                      placeholder="e.g. Mary Doe" 
                      className={`w-full p-2.5 rounded-xl text-xs border ${isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"}`}
                      required 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-600">Relationship</label>
                    <select 
                      value={newFamRelation}
                      onChange={(e) => setNewFamRelation(e.target.value)}
                      className={`w-full p-2.5 rounded-xl text-xs border ${isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"}`}
                    >
                      <option value="Spouse">Spouse</option>
                      <option value="Son">Son</option>
                      <option value="Daughter">Daughter</option>
                      <option value="Mother">Mother</option>
                      <option value="Father">Father</option>
                      <option value="Sibling">Sibling</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-600">Age</label>
                    <input 
                      type="number" 
                      value={newFamAge}
                      onChange={(e) => setNewFamAge(Number(e.target.value))}
                      className={`w-full p-2.5 rounded-xl text-xs border ${isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"}`}
                      required 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-600">Gender</label>
                    <select 
                      value={newFamGender}
                      onChange={(e) => setNewFamGender(e.target.value)}
                      className={`w-full p-2.5 rounded-xl text-xs border ${isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"}`}
                    >
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-600">Blood Group</label>
                    <select 
                      value={newFamBlood}
                      onChange={(e) => setNewFamBlood(e.target.value)}
                      className={`w-full p-2.5 rounded-xl text-xs border ${isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"}`}
                    >
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-600">Emergency Phone</label>
                    <input 
                      type="text" 
                      value={newFamPhone}
                      onChange={(e) => setNewFamPhone(e.target.value)}
                      placeholder="+1 (555) 019-2834"
                      className={`w-full p-2.5 rounded-xl text-xs border ${isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"}`} 
                    />
                  </div>
                  <div className="space-y-1.5 md:col-span-1">
                    <label className="text-xs font-semibold text-slate-600">Clinical Allergies (Comma separated)</label>
                    <input 
                      type="text" 
                      value={newFamAllergies}
                      onChange={(e) => setNewFamAllergies(e.target.value)}
                      placeholder="Sulfa, Peanuts" 
                      className={`w-full p-2.5 rounded-xl text-xs border ${isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"}`} 
                    />
                  </div>
                  <div className="space-y-1.5 md:col-span-1">
                    <label className="text-xs font-semibold text-slate-600">Medical History (Comma separated)</label>
                    <input 
                      type="text" 
                      value={newFamHistory}
                      onChange={(e) => setNewFamHistory(e.target.value)}
                      placeholder="Asthma, Migraine" 
                      className={`w-full p-2.5 rounded-xl text-xs border ${isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"}`} 
                    />
                  </div>
                  <div className="space-y-1.5 md:col-span-1">
                    <label className="text-xs font-semibold text-slate-600">Active Medications (Comma separated)</label>
                    <input 
                      type="text" 
                      value={newFamMeds}
                      onChange={(e) => setNewFamMeds(e.target.value)}
                      placeholder="Metformin, Sumatriptan" 
                      className={`w-full p-2.5 rounded-xl text-xs border ${isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"}`} 
                    />
                  </div>
                  <div className="space-y-1.5 md:col-span-1">
                    <label className="text-xs font-semibold text-slate-600">Insurance Carrier Name</label>
                    <input 
                      type="text" 
                      value={newFamInsuranceName}
                      onChange={(e) => setNewFamInsuranceName(e.target.value)}
                      placeholder="BlueCross Core" 
                      className={`w-full p-2.5 rounded-xl text-xs border ${isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"}`} 
                    />
                  </div>
                  <div className="space-y-1.5 md:col-span-1">
                    <label className="text-xs font-semibold text-slate-600">Insurance Policy Number</label>
                    <input 
                      type="text" 
                      value={newFamInsurancePolicy}
                      onChange={(e) => setNewFamInsurancePolicy(e.target.value)}
                      placeholder="POL-99120" 
                      className={`w-full p-2.5 rounded-xl text-xs border ${isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"}`} 
                    />
                  </div>
                  <div className="flex items-end md:col-span-1">
                    <button 
                      type="submit"
                      className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-all shadow-md cursor-pointer"
                    >
                      Complete Profile Registration
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* TAB: SMART PARKING SLOT AVAILABILITY & SERVICES */}
          {activeTab === "parking_services" && (
            <div className="space-y-8 animate-fadeIn">
              {/* Parking Banner */}
              <div className={`p-6 sm:p-8 rounded-3xl transition-all border ${
                isDarkMode ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-gradient-to-r from-emerald-900 to-indigo-950 border-emerald-800 text-white"
              }`}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400">
                      Real-Time GPS Location Services
                    </span>
                    <h3 className="text-xl font-bold tracking-tight">Smart Hospital Parking & Essential Facilities</h3>
                    <p className="text-xs text-slate-300 max-w-xl">
                      Monitor live parking occupancy, pre-reserve slots to minimize turnaround time, and consult AI routing suggestions to hotels, medical stores, canteens, and transit nodes.
                    </p>
                  </div>
                  <div className="shrink-0">
                    <span className="text-[10px] uppercase font-mono tracking-widest bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-lg font-bold border border-emerald-500/30">
                      Live GPS Sync Active
                    </span>
                  </div>
                </div>
              </div>

              {/* SECTION 1: SMART PARKING */}
              <div className="grid md:grid-cols-12 gap-8">
                {/* Hospital Parking Selector & Stats */}
                <div className={`md:col-span-8 p-6 sm:p-8 rounded-3xl border space-y-6 ${
                  isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-sm"
                }`}>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 dark:border-slate-800 pb-4 gap-4">
                    <div>
                      <h4 className="text-base font-extrabold text-slate-900 dark:text-slate-100">Clinical Facility Parking Hub</h4>
                      <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wide">Select a hospital to inspect real-time bay capacities</p>
                    </div>
                    <select
                      value={selectedParkingHospitalId}
                      onChange={(e) => {
                        setSelectedParkingHospitalId(e.target.value);
                        setUserParkingSlotNumber(null);
                      }}
                      className={`p-2.5 rounded-xl text-xs font-semibold border ${
                        isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"
                      }`}
                    >
                      {hospitals.map(h => (
                        <option key={h.id} value={h.id}>{h.name}</option>
                      ))}
                    </select>
                  </div>

                  {(() => {
                    const park = parkingData.find(p => p.hospitalId === selectedParkingHospitalId);
                    const hosp = hospitals.find(h => h.id === selectedParkingHospitalId);
                    if (!park || !hosp) return null;

                    const avail = park.totalSlots - park.occupiedSlots;
                    const pct = (park.occupiedSlots / park.totalSlots) * 100;
                    
                    // Color Indicator Logic
                    let statBg = "bg-emerald-100 text-emerald-800 border-emerald-200";
                    let statLabel = "Secure - High Availability";
                    let gaugeColor = "bg-emerald-500";
                    if (pct >= 90) {
                      statBg = "bg-rose-100 text-rose-800 border-rose-200 animate-pulse";
                      statLabel = "Critical - Parking Almost Full";
                      gaugeColor = "bg-rose-500";
                    } else if (pct >= 70) {
                      statBg = "bg-amber-100 text-amber-800 border-amber-200";
                      statLabel = "Limited - Filling Fast";
                      gaugeColor = "bg-amber-500";
                    }

                    return (
                      <div className="space-y-6">
                        {/* Parking Stats Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700">
                            <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Total Space</span>
                            <span className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">{park.totalSlots} Bays</span>
                          </div>
                          <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700">
                            <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Occupied Bays</span>
                            <span className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">{park.occupiedSlots} Occupied</span>
                          </div>
                          <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700">
                            <span className="text-[10px] font-mono text-slate-400 block uppercase font-bold">Bays Available</span>
                            <span className={`text-2xl font-extrabold block ${avail < 10 ? 'text-rose-600 animate-pulse' : 'text-emerald-600'}`}>
                              {avail} Free
                            </span>
                          </div>
                        </div>

                        {/* Status Label & Custom Gauge */}
                        <div className="space-y-2">
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-semibold text-slate-700 dark:text-slate-300">Slot Occupancy Gauge</span>
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${statBg}`}>
                              {statLabel}
                            </span>
                          </div>
                          <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden">
                            <div className={`${gaugeColor} h-full transition-all duration-500`} style={{ width: `${pct}%` }}></div>
                          </div>
                          <div className="flex justify-between text-[10px] font-mono text-slate-400">
                            <span>0% Occupied</span>
                            <span>{Math.round(pct)}% Occupied</span>
                            <span>100% Full</span>
                          </div>
                        </div>

                        {/* Walking distance & navigation info */}
                        <div className="p-4 bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900 rounded-2xl flex items-start gap-3">
                          <Navigation className="text-emerald-600 mt-0.5 shrink-0 animate-bounce" size={16} />
                          <div className="text-xs space-y-1">
                            <span className="font-bold text-slate-800 dark:text-emerald-300 block">Walking Proximity to Main Lobby</span>
                            <p className="text-slate-600 dark:text-slate-400 leading-normal">
                              The smart parking lot is located approximately <strong>{park.walkingDistance}</strong> from the main clinic registration entrance. Clear, well-lit pedestrian pathways are marked with clinical guides.
                            </p>
                          </div>
                        </div>

                        {/* Action reservation slot */}
                        <div className="flex flex-col sm:flex-row items-center gap-4 border-t border-slate-100 dark:border-slate-800 pt-6">
                          {userParkingSlotNumber ? (
                            <div className="w-full bg-emerald-600 text-white p-4 rounded-2xl flex items-center justify-between shadow-lg shadow-emerald-600/15">
                              <div className="space-y-0.5">
                                <span className="text-[10px] font-mono text-emerald-200 uppercase tracking-wider block">PRE-RESERVE COMPLETED</span>
                                <span className="text-base font-extrabold block">Bay Registered: Slot P-{userParkingSlotNumber}</span>
                                <span className="text-[10px] text-emerald-100 block">Valid at {hosp.name} • Arrive in {park.walkingDistance.split("(")[0]}</span>
                              </div>
                              <button 
                                onClick={() => {
                                  setUserParkingSlotNumber(null);
                                  setParkingData(prev => prev.map(p => p.hospitalId === selectedParkingHospitalId ? { ...p, occupiedSlots: p.occupiedSlots - 1 } : p));
                                  setNotifications(prev => [`Cancelled parking slot reservation at ${hosp.name}.`, ...prev]);
                                }}
                                className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold transition-all border border-emerald-500"
                              >
                                Cancel Bay
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                if (avail <= 0) {
                                  alert("No parking slots currently available at this facility.");
                                  return;
                                }
                                setIsReservingParking(true);
                                setTimeout(() => {
                                  setIsReservingParking(false);
                                  const assignedSlot = Math.floor(Math.random() * (park.totalSlots - 1)) + 1;
                                  setUserParkingSlotNumber(assignedSlot);
                                  setParkingData(prev => prev.map(p => p.hospitalId === selectedParkingHospitalId ? { ...p, occupiedSlots: p.occupiedSlots + 1 } : p));
                                  setNotifications(prev => [`Success: Reserved Parking Slot P-${assignedSlot} at ${hosp.name}.`, ...prev]);
                                }, 1200);
                              }}
                              disabled={isReservingParking}
                              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                            >
                              {isReservingParking ? (
                                <>
                                  <RefreshCw className="animate-spin" size={14} />
                                  <span>Securing Parking Bay Allocation...</span>
                                </>
                              ) : (
                                <>
                                  <MapPin size={14} />
                                  <span>Pre-Reserve Parking Slot (Secure Bay P-{park.occupiedSlots + 1})</span>
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* AI Parking Demand Prediction Widget */}
                <div className={`md:col-span-4 p-6 rounded-3xl border flex flex-col justify-between ${
                  isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-sm"
                }`}>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Sparkles size={16} className="text-emerald-500 animate-pulse animate-bounce" />
                      <span className="text-xs font-mono font-bold uppercase text-emerald-600 dark:text-emerald-400">AI Predictive Modeling</span>
                    </div>
                    <h4 className="font-extrabold text-sm">Parking Demand Forecast</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Our machine learning system analyzes historical appointment density logs, clinic shifts, and weather patterns to forecast bay pressure.
                    </p>

                    <div className="p-4 bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900 rounded-2xl space-y-3">
                      <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 uppercase font-bold block">
                        Forecasted High-Pressure Windows
                      </span>
                      {(() => {
                        const park = parkingData.find(p => p.hospitalId === selectedParkingHospitalId);
                        return (
                          <div className="space-y-2">
                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal">
                              {park?.peakHoursAlert}
                            </p>
                            <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-500">
                              <TrendingUp size={12} className="text-indigo-500" />
                              <span>Predicted Peak utilization: 92%</span>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-400 leading-normal border-t border-slate-100 dark:border-slate-800 pt-4 mt-4">
                    Clinical AI updates predictive load factors every 15 minutes based on active incoming ambulances and patient registrations.
                  </div>
                </div>
              </div>

              {/* SECTION 2: NEARBY ESSENTIAL SERVICES */}
              <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
                isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-sm"
              }`}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 dark:border-slate-800 pb-4 gap-4">
                  <div>
                    <h4 className="text-base font-extrabold text-slate-900 dark:text-slate-100">Nearby Attendant & Essential Services</h4>
                    <p className="text-xs text-slate-400">Locate pharmacies, hotels, canteens, transit stops and ATMs within proximity to the active hospital</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-slate-500">Filter Category:</span>
                    <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
                      {[
                        { id: "all", label: "All" },
                        { id: "hotel", label: "🏨 Hotels" },
                        { id: "canteen", label: "🍔 Dining" },
                        { id: "pharmacy", label: "💊 24/7 Meds" },
                        { id: "atm", label: "🏦 ATMs" },
                        { id: "transport", label: "🚌 Transit" }
                      ].map(cat => (
                        <button
                          key={cat.id}
                          onClick={() => setSelectedServiceCategory(cat.id)}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                            selectedServiceCategory === cat.id 
                              ? "bg-emerald-600 text-white" 
                              : "text-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700"
                          }`}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* AI Recommendations Box */}
                <div className="p-4 bg-indigo-50/40 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900 rounded-3xl space-y-2">
                  <div className="flex items-center gap-2">
                    <Sparkles size={14} className="text-indigo-600 dark:text-indigo-400 animate-pulse" />
                    <span className="text-xs font-mono font-bold uppercase text-indigo-700 dark:text-indigo-400">AI Local Assistance Assistant</span>
                  </div>
                  {selectedParkingHospitalId === "hospital-1" ? (
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      💡 <strong>Budget Accommodations Advice:</strong> We recommend <em>Budget Stay Rooms (0.5 km)</em> starting at $45/night, rated 4.1. For medicine availability, <em>24/7 Apex Plaza Pharmacy (0.1 km)</em> is fully stocked with seasonal bronchodilator stocks.
                    </p>
                  ) : selectedParkingHospitalId === "hospital-2" ? (
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      💡 <strong>Smart Recommendations:</strong> The <em>Downtown Clinical Lodge</em> (0.3 km) offers high comfort with direct clinical support. For dining, <em>Savory Bites Cafeteria</em> (0.1 km) has allergen-screened low-sodium menus.
                    </p>
                  ) : (
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      💡 <strong>Premium Recommendations:</strong> <em>St. Jude Attendant Sanctuary (0.1 km)</em> is highly rated (4.9⭐) and offers free shuttle services. St. Jude's in-house <em>24/7 Super Pharmacy</em> has active insulin refrigerators and critical drug repositories.
                    </p>
                  )}
                </div>

                {/* Services Grid */}
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {essentialServices
                    .filter(s => s.hospitalId === selectedParkingHospitalId)
                    .filter(s => selectedServiceCategory === "all" || s.category === selectedServiceCategory)
                    .map(serv => (
                      <div 
                        key={serv.id}
                        className={`p-5 rounded-3xl border flex flex-col justify-between space-y-4 hover:border-emerald-500 transition-all ${
                          isDarkMode ? "bg-slate-800 border-slate-700 text-slate-100" : "bg-slate-50 border-slate-100 hover:shadow-md text-slate-800"
                        }`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs uppercase font-mono tracking-wider font-extrabold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                              {serv.category}
                            </span>
                            <div className="flex items-center gap-1 text-xs text-amber-500 font-bold">
                              <span>★</span>
                              <span>{serv.rating}</span>
                            </div>
                          </div>
                          <div>
                            <h5 className="font-bold text-sm">{serv.name}</h5>
                            <span className="text-[10px] text-slate-400 font-mono block">{serv.address}</span>
                          </div>
                          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-100 dark:border-slate-700 text-[10px] font-mono text-slate-500">
                            <div>Dist: {serv.distance}</div>
                            <div>Hours: {serv.hours}</div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {serv.contact !== "None" && (
                            <a 
                              href={`tel:${serv.contact}`}
                              className={`px-3 py-1.5 rounded-xl text-[10px] font-bold border transition-colors ${
                                isDarkMode ? "border-slate-600 hover:bg-slate-700" : "border-slate-200 hover:bg-slate-100"
                              }`}
                            >
                              📞 Call
                            </a>
                          )}
                          <button
                            onClick={() => {
                              alert(`GPS Routing Started: Simulated animated navigation from ${hospitals.find(h => h.id === selectedParkingHospitalId)?.name} lot to ${serv.name} (Distance: ${serv.distance}).`);
                              setNotifications(prev => [`Navigation routing initiated to ${serv.name}`, ...prev]);
                            }}
                            className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[10px] font-bold transition-all text-center"
                          >
                            Get GPS Directions
                          </button>
                          
                          {/* Google Maps mock redirection icon */}
                          <a 
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(serv.name + " " + serv.address)}`}
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="p-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300 rounded-xl transition-all"
                            title="Open Google Maps Directions"
                          >
                            <Compass size={14} />
                          </a>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: MEDICAL BILLING & SECURE ONLINE PAYMENT */}
          {activeTab === "billing_payments" && (
            <div className="space-y-8 animate-fadeIn">
              {/* Billing Header Metrics */}
              <div className="grid md:grid-cols-4 gap-6">
                <div className={`p-6 rounded-3xl border flex flex-col justify-between ${
                  isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-sm"
                }`}>
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-2">Total Invoiced</span>
                  <span className="text-3xl font-extrabold text-slate-900 dark:text-slate-100">
                    ${billingInvoices.reduce((acc, curr) => acc + curr.totalAmount, 0).toFixed(2)}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono mt-1 block">Cumulative historic ledger</span>
                </div>
                <div className={`p-6 rounded-3xl border flex flex-col justify-between ${
                  isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-sm"
                }`}>
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-2">Total Paid</span>
                  <span className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
                    ${billingInvoices.reduce((acc, curr) => acc + curr.paidAmount, 0).toFixed(2)}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono mt-1 block">Verified clearances</span>
                </div>
                <div className={`p-6 rounded-3xl border flex flex-col justify-between ${
                  isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-sm"
                }`}>
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-2">Pending Balance</span>
                  <span className="text-3xl font-extrabold text-rose-600 dark:text-rose-400 animate-pulse">
                    ${billingInvoices.reduce((acc, curr) => acc + (curr.totalAmount - curr.paidAmount), 0).toFixed(2)}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono mt-1 block">Outstanding accounts</span>
                </div>
                <div className={`p-6 rounded-3xl border flex flex-col justify-between ${
                  isDarkMode ? "bg-slate-900 border-slate-800 animate-pulse border-indigo-900/30" : "bg-gradient-to-r from-emerald-900 to-teal-950 border-emerald-800 text-white"
                }`}>
                  <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider block mb-2">Active EHR Context</span>
                  <span className="text-lg font-extrabold text-white truncate block">
                    {selectedProfileId === "primary" ? name : familyMembers.find(f => f.id === selectedProfileId)?.name}
                  </span>
                  <span className="text-[10px] text-emerald-300 font-mono mt-1 block uppercase">Filtering active bills</span>
                </div>
              </div>

              {/* SECTION: BILLS VIEW AND SEARCH */}
              <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
                isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-sm"
              }`}>
                {/* Filters */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between pb-4 border-b border-slate-100 dark:border-slate-800 gap-4">
                  <div className="space-y-1">
                    <h4 className="text-base font-extrabold">Itemized Clinical Invoices Ledger</h4>
                    <p className="text-xs text-slate-400">Search and verify billing summaries by hospital, doctor, or payment status</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-2.5 text-slate-400" size={14} />
                      <input 
                        type="text" 
                        value={billingSearchQuery}
                        onChange={(e) => setBillingSearchQuery(e.target.value)}
                        placeholder="Search hospital / doctor..."
                        className={`pl-8 pr-4 py-2 text-xs rounded-xl border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                          isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"
                        }`}
                      />
                    </div>
                    <select
                      value={billingFilterStatus}
                      onChange={(e: any) => setBillingFilterStatus(e.target.value)}
                      className={`p-2 rounded-xl text-xs font-semibold border ${
                        isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"
                      }`}
                    >
                      <option value="All">All Statuses</option>
                      <option value="Paid">Paid Only</option>
                      <option value="Pending">Pending Only</option>
                      <option value="Partially Paid">Partially Paid</option>
                    </select>
                  </div>
                </div>

                {/* Invoices List Table/Grid */}
                <div className="space-y-4">
                  {billingInvoices
                    .filter(inv => selectedProfileId === "primary" ? inv.patientId === "primary" : inv.patientId === selectedProfileId)
                    .filter(inv => {
                      const query = billingSearchQuery.toLowerCase();
                      const hMatch = inv.hospitalName.toLowerCase().includes(query);
                      const dMatch = inv.doctorName.toLowerCase().includes(query);
                      return hMatch || dMatch;
                    })
                    .filter(inv => billingFilterStatus === "All" || inv.status === billingFilterStatus)
                    .map(inv => {
                      const outstanding = inv.totalAmount - inv.paidAmount;
                      return (
                        <div 
                          key={inv.id}
                          className={`p-6 rounded-3xl border transition-all ${
                            isDarkMode ? "bg-slate-800/40 border-slate-700" : "bg-slate-50/50 border-slate-100 hover:shadow-sm"
                          }`}
                        >
                          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                            <div className="space-y-3 flex-1">
                              {/* Header Row */}
                              <div className="flex items-center gap-3">
                                <span className="px-2.5 py-0.5 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100 text-[10px] font-mono rounded font-bold">
                                  {inv.id}
                                </span>
                                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                                  inv.status === "Paid" ? "bg-emerald-100 text-emerald-800 border-emerald-200" :
                                  inv.status === "Pending" ? "bg-rose-100 text-rose-800 border-rose-200 animate-pulse" :
                                  "bg-amber-100 text-amber-800 border-amber-200"
                                }`}>
                                  {inv.status}
                                </span>
                                <span className="text-[10px] font-mono text-slate-400">{inv.date}</span>
                              </div>

                              {/* Clinical details */}
                              <div>
                                <h5 className="font-extrabold text-sm">{inv.hospitalName}</h5>
                                <p className="text-xs text-slate-500 font-mono">Physician: {inv.doctorName}</p>
                              </div>

                              {/* Itemized Splits */}
                              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 pt-3 border-t border-slate-100 dark:border-slate-700 text-[11px] font-mono text-slate-500">
                                <div>
                                  <span className="block text-[9px] uppercase text-slate-400 font-bold">Consultation</span>
                                  <span>${inv.consultationCost.toFixed(2)}</span>
                                </div>
                                <div>
                                  <span className="block text-[9px] uppercase text-slate-400 font-bold">Lab Fees</span>
                                  <span>${inv.laboratoryCost.toFixed(2)}</span>
                                </div>
                                <div>
                                  <span className="block text-[9px] uppercase text-slate-400 font-bold">Pharmacy</span>
                                  <span>${inv.pharmacyCost.toFixed(2)}</span>
                                </div>
                                <div>
                                  <span className="block text-[9px] uppercase text-slate-400 font-bold">Room Charge</span>
                                  <span>${inv.roomCost.toFixed(2)}</span>
                                </div>
                                <div>
                                  <span className="block text-[9px] uppercase text-slate-400 font-bold">Treatment</span>
                                  <span>${inv.treatmentCost.toFixed(2)}</span>
                                </div>
                              </div>
                            </div>

                            {/* Total Cost Column & Action Buttons */}
                            <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-4 shrink-0 p-4 bg-slate-100/40 dark:bg-slate-800 rounded-2xl border border-slate-200/20 md:w-48">
                              <div className="text-left md:text-right">
                                <span className="text-[10px] font-mono text-slate-400 uppercase block font-bold">Total Invoiced</span>
                                <span className="text-xl font-extrabold text-slate-800 dark:text-white">${inv.totalAmount.toFixed(2)}</span>
                                {outstanding > 0 && (
                                  <span className="text-[10px] text-rose-500 font-mono block mt-0.5">
                                    Outstanding: ${outstanding.toFixed(2)}
                                  </span>
                                )}
                              </div>

                              <div className="flex flex-col gap-1.5 w-full">
                                {outstanding > 0 && (
                                  <button
                                    onClick={() => setSelectedInvoiceForPayment(inv)}
                                    className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[10px] font-bold transition-all shadow-md cursor-pointer text-center"
                                  >
                                    Pay Outstanding Balance
                                  </button>
                                )}
                                <button
                                  onClick={() => {
                                    alert(`Mock Invoice Download Initiated for ID: ${inv.id}. Simulated local generation process successfully written to storage.`);
                                    setNotifications(prev => [`Downloaded invoice statement PDF: ${inv.id}`, ...prev]);
                                  }}
                                  className={`w-full py-1.5 rounded-xl text-[10px] font-bold border transition-colors flex items-center justify-center gap-1 cursor-pointer ${
                                    isDarkMode ? "border-slate-600 hover:bg-slate-700" : "border-slate-200 hover:bg-slate-100"
                                  }`}
                                >
                                  <Download size={11} />
                                  <span>Get PDF Invoice</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                  {billingInvoices.filter(inv => selectedProfileId === "primary" ? inv.patientId === "primary" : inv.patientId === selectedProfileId).length === 0 && (
                    <div className="p-8 text-center text-slate-400 italic">
                      No invoices logged under this family profile context.
                    </div>
                  )}
                </div>
              </div>

              {/* EXPENSE CHARTS & AI ANALYTICS summary */}
              <div className="grid md:grid-cols-12 gap-8">
                {/* SVG Visual Expense Chart */}
                <div className={`md:col-span-8 p-6 sm:p-8 rounded-3xl border space-y-6 ${
                  isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-sm"
                }`}>
                  <div className="space-y-1">
                    <h4 className="text-base font-extrabold">Dynamic Category Expenditure Summary</h4>
                    <p className="text-xs text-slate-400">Total medical costs breakdown mapped by clinical cost center</p>
                  </div>

                  {(() => {
                    const filtered = billingInvoices.filter(inv => selectedProfileId === "primary" ? inv.patientId === "primary" : inv.patientId === selectedProfileId);
                    const consultation = filtered.reduce((acc, curr) => acc + curr.consultationCost, 0);
                    const laboratory = filtered.reduce((acc, curr) => acc + curr.laboratoryCost, 0);
                    const pharmacy = filtered.reduce((acc, curr) => acc + curr.pharmacyCost, 0);
                    const room = filtered.reduce((acc, curr) => acc + curr.roomCost, 0);
                    const treatment = filtered.reduce((acc, curr) => acc + curr.treatmentCost, 0);
                    const total = consultation + laboratory + pharmacy + room + treatment || 1;

                    const categories = [
                      { label: "Consultation", amount: consultation, color: "bg-emerald-500" },
                      { label: "Laboratory", amount: laboratory, color: "bg-indigo-500" },
                      { label: "Pharmacy / Meds", amount: pharmacy, color: "bg-amber-500" },
                      { label: "Room / Bed Charges", amount: room, color: "bg-rose-500" },
                      { label: "Clinical Treatments", amount: treatment, color: "bg-teal-500" }
                    ];

                    return (
                      <div className="space-y-4">
                        {categories.map((cat, idx) => {
                          const pct = (cat.amount / total) * 100;
                          return (
                            <div key={idx} className="space-y-1.5">
                              <div className="flex justify-between items-center text-xs font-mono">
                                <span className="font-semibold text-slate-700 dark:text-slate-300">{cat.label}</span>
                                <span className="text-slate-500">${cat.amount.toFixed(2)} ({Math.round(pct)}%)</span>
                              </div>
                              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                                <div className={`${cat.color} h-full transition-all duration-500`} style={{ width: `${pct}%` }}></div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}
                </div>

                {/* AI Billing Analytics Panel */}
                <div className={`md:col-span-4 p-6 rounded-3xl border flex flex-col justify-between ${
                  isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-sm"
                }`}>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Sparkles size={16} className="text-emerald-500 animate-pulse animate-bounce" />
                      <span className="text-xs font-mono font-bold uppercase text-emerald-600 dark:text-emerald-400">AI Financial Directive</span>
                    </div>
                    <h4 className="font-extrabold text-sm">Monthly Expenditure Insights</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Our financial analyzer evaluates your drug refills, diagnostics, and consult frequencies to recommend optimizations.
                    </p>

                    <div className="p-4 bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900 rounded-2xl text-[11px] text-slate-600 dark:text-slate-400 leading-normal space-y-2">
                      <span className="font-bold text-indigo-700 dark:text-indigo-400 block">Generic Savings Alert</span>
                      <p>
                        Your pharmaceutical expenditure represents <strong>18% higher margin</strong> due to brand prescription choices for thyroid control and pediatric inhalers.
                      </p>
                      <p className="font-semibold mt-1">
                        👉 Swapping to generic formulation substitutes (e.g. Levothyroxine brand equivalent) can optimize your monthly healthcare expense summary by <strong>$42.50 (Save up to 45%!)</strong>.
                      </p>
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-4 mt-4 leading-normal">
                    AI models review bills dynamically against medical insurance databases to verify optimal copay percentages.
                  </div>
                </div>
              </div>

              {/* PAYMENT CHECKOUT DIALOG / DRAWER OVERLAY */}
              {selectedInvoiceForPayment && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
                  <div className={`w-full max-w-lg p-6 sm:p-8 rounded-3xl border space-y-6 shadow-2xl relative ${
                    isDarkMode ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-800"
                  }`}>
                    {/* Close button */}
                    <button 
                      onClick={() => setSelectedInvoiceForPayment(null)}
                      className="absolute right-4 top-4 text-slate-400 hover:text-rose-500 transition-colors"
                    >
                      ✕
                    </button>

                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest font-bold">Secure Gateway Integration</span>
                      <h4 className="text-lg font-extrabold">Payment Checkout Portal</h4>
                      <p className="text-xs text-slate-400">Pay Outstanding Balance for {selectedInvoiceForPayment.id}</p>
                    </div>

                    {/* Invoice Summary */}
                    <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 flex justify-between items-center text-xs">
                      <div>
                        <span className="font-bold block">{selectedInvoiceForPayment.hospitalName}</span>
                        <span className="text-[10px] text-slate-400">Physician: {selectedInvoiceForPayment.doctorName}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 uppercase font-mono block">Amount Outstanding</span>
                        <span className="text-base font-black text-rose-600 dark:text-rose-400">
                          ${(selectedInvoiceForPayment.totalAmount - selectedInvoiceForPayment.paidAmount).toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Secure Checkout Options */}
                    <div className="space-y-3">
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 block">Select Secure Payment Instrument:</span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {[
                          { id: "upi", label: "📱 UPI", icon: Smartphone },
                          { id: "card", label: "💳 Card", icon: CreditCard },
                          { id: "wallet", label: "👛 Wallets", icon: Wallet },
                          { id: "netbanking", label: "🏦 NetBank", icon: Shield }
                        ].map(opt => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setPaymentOption(opt.id as any)}
                            className={`p-3 rounded-xl border text-xs font-bold transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                              paymentOption === opt.id 
                                ? "bg-emerald-600 border-emerald-600 text-white" 
                                : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                            }`}
                          >
                            <opt.icon size={16} />
                            <span>{opt.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Conditional Input Fields */}
                    {paymentOption === "upi" && (
                      <div className="space-y-2 text-xs">
                        <label className="font-semibold text-slate-600 dark:text-slate-400 block">Enter UPI VPA Identifier</label>
                        <input 
                          type="text"
                          value={upiVpa}
                          onChange={(e) => setUpiVpa(e.target.value)}
                          placeholder="e.g. john@okaxis, patient@okhdfc"
                          className={`w-full p-2.5 rounded-xl border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                            isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"
                          }`}
                        />
                        <span className="text-[10px] text-slate-400 block">Instantly validates your secure PSP handle.</span>
                      </div>
                    )}

                    {paymentOption === "card" && (
                      <div className="space-y-3 text-xs">
                        <div className="space-y-1.5">
                          <label className="font-semibold text-slate-600 dark:text-slate-400 block">Cardholder Name</label>
                          <input 
                            type="text" 
                            value={cardHolderVal}
                            onChange={(e) => setCardHolderVal(e.target.value)}
                            placeholder="John Doe" 
                            className={`w-full p-2.5 rounded-xl border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                              isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"
                            }`}
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="font-semibold text-slate-600 dark:text-slate-400 block">Card Number</label>
                          <input 
                            type="text" 
                            value={cardNumberVal}
                            onChange={(e) => setCardNumberVal(e.target.value)}
                            placeholder="4111 2222 3333 4444" 
                            className={`w-full p-2.5 rounded-xl border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                              isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"
                            }`}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="font-semibold text-slate-600 dark:text-slate-400 block">Expiry Date</label>
                            <input 
                              type="text" 
                              value={cardExpiryVal}
                              onChange={(e) => setCardExpiryVal(e.target.value)}
                              placeholder="MM/YY" 
                              className={`w-full p-2.5 rounded-xl border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                                isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"
                              }`}
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="font-semibold text-slate-600 dark:text-slate-400 block">CVV</label>
                            <input 
                              type="password" 
                              value={cardCvvVal}
                              onChange={(e) => setCardCvvVal(e.target.value)}
                              placeholder="***" 
                              className={`w-full p-2.5 rounded-xl border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                                isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"
                              }`}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {paymentOption === "wallet" && (
                      <div className="space-y-2 text-xs">
                        <label className="font-semibold text-slate-600 dark:text-slate-400 block">Select Digital Wallet Provider</label>
                        <select 
                          value={selectedWallet}
                          onChange={(e) => setSelectedWallet(e.target.value)}
                          className={`w-full p-2.5 rounded-xl border ${
                            isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"
                          }`}
                        >
                          <option value="paypal">PayPal</option>
                          <option value="apple">Apple Pay</option>
                          <option value="google">Google Wallet</option>
                          <option value="razorpay">Razorpay Checkout</option>
                        </select>
                      </div>
                    )}

                    {paymentOption === "netbanking" && (
                      <div className="space-y-2 text-xs">
                        <label className="font-semibold text-slate-600 dark:text-slate-400 block">Select Associated Banking Branch</label>
                        <select 
                          className={`w-full p-2.5 rounded-xl border ${
                            isDarkMode ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-200"
                          }`}
                        >
                          <option>JP Morgan Chase Bank</option>
                          <option>Bank of America</option>
                          <option>Wells Fargo</option>
                          <option>HSBC Union</option>
                        </select>
                      </div>
                    )}

                    {/* Submit Secure Transaction */}
                    <div className="flex gap-4 border-t border-slate-100 dark:border-slate-800 pt-6">
                      <button
                        type="button"
                        onClick={() => setSelectedInvoiceForPayment(null)}
                        className={`flex-1 py-3 rounded-xl text-xs font-bold border transition-colors ${
                          isDarkMode ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        Cancel Checkout
                      </button>
                      <button
                        onClick={() => {
                          setIsProcessingPayment(true);
                          setTimeout(() => {
                            setIsProcessingPayment(false);
                            // Update invoice status in state
                            setBillingInvoices(prev => prev.map(inv => inv.id === selectedInvoiceForPayment.id ? { ...inv, status: "Paid", paidAmount: inv.totalAmount } : inv));
                            setNotifications(prev => [`Cleared outstanding balance of $${(selectedInvoiceForPayment.totalAmount - selectedInvoiceForPayment.paidAmount).toFixed(2)} for ${selectedInvoiceForPayment.id}.`, ...prev]);
                            setSelectedInvoiceForPayment(null);
                            alert(`Checkout Complete! Payment processed securely via ${paymentOption.toUpperCase()}. Receipt statement successfully initialized in patient account history.`);
                          }, 1800);
                        }}
                        disabled={isProcessingPayment}
                        className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-all shadow-lg shadow-emerald-600/15 flex items-center justify-center gap-1.5"
                      >
                        {isProcessingPayment ? (
                          <>
                            <RefreshCw className="animate-spin" size={12} />
                            <span>Validating Payment...</span>
                          </>
                        ) : (
                          <>
                            <Shield size={12} className="text-emerald-200" />
                            <span>Transmit Payment</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB: HEALTH CHECKS, FOLLOW-UPS, REMINDERS & CALENDAR */}
          {activeTab === "reminders_calendar" && (
            <MedicalTestReminderSystem
              isDarkMode={isDarkMode}
              profile={profile}
              name={name}
              familyMembers={familyMembers}
              doctors={doctors}
              hospitals={hospitals}
              notifications={notifications}
              setNotifications={setNotifications}
            />
          )}

          {/* TAB 2: SYMPTOM CHECKER */}
          {activeTab === "symptom_checker" && (
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-slate-900">AI Diagnostic Symptom Checker</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Powered by Google Gemini 3.5-flash. Describe what symptoms you are experiencing. Note: AI predictions are decision supports only.
                  </p>
                </div>

                <form onSubmit={checkSymptoms} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-700 block">Describe your physical symptoms in detail</label>
                    <textarea 
                      value={symptoms}
                      onChange={(e) => setSymptoms(e.target.value)}
                      placeholder="E.g. I have a sore throat, runny nose, and body aches for the last two days accompanied by a fever of 101F."
                      rows={4}
                      className="w-full p-4 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-sans"
                    ></textarea>
                  </div>

                  <div className="flex flex-wrap gap-4 items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button 
                        type="button"
                        onClick={() => {
                          setIsRecording(!isRecording);
                          if (!isRecording) {
                            setVoiceText("Coughing fit and mild tightness in chest");
                            setSymptoms("Dry cough, fever, shortness of breath, tight chest feeling.");
                          }
                        }}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${isRecording ? 'bg-red-50 text-red-600 border-red-200 animate-pulse' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'}`}
                      >
                        <Volume2 size={14} />
                        {isRecording ? "🔴 Capturing Speech..." : "Mock Voice Input"}
                      </button>
                      {voiceText && (
                        <span className="text-[10px] text-slate-400 font-mono">Captured: "{voiceText}"</span>
                      )}
                    </div>
                    <button 
                      type="submit"
                      disabled={isCheckingSymptoms}
                      className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs transition-all disabled:opacity-50"
                    >
                      {isCheckingSymptoms ? "Consulting Clinical AI..." : "Check Symptoms"}
                    </button>
                  </div>
                </form>
              </div>

              {/* Symptom checker response visualization */}
              {isCheckingSymptoms && (
                <div className="p-8 bg-white rounded-3xl border border-slate-100 text-center space-y-3">
                  <RefreshCw className="animate-spin text-emerald-600 mx-auto" size={32} />
                  <p className="text-sm font-semibold text-slate-700">Analysing Symptoms with Google Gemini...</p>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto">Evaluating primary disease probabilities, emergency criteria, and recommended clinical providers.</p>
                </div>
              )}

              {symptomResult && (
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                  <div className="flex flex-wrap items-center justify-between border-b border-slate-100 pb-4 gap-4">
                    <div>
                      <h4 className="text-lg font-bold text-slate-900">Clinical AI Analysis Report</h4>
                      <p className="text-[10px] font-mono text-slate-500 uppercase">Interactive diagnostic evaluation</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-600">Severity Risk:</span>
                      <span className={`text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full font-extrabold ${
                        symptomResult.emergencyLevel === 'Critical' ? 'bg-rose-100 text-rose-800 border border-rose-200' :
                        symptomResult.emergencyLevel === 'High' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                        'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      }`}>
                        {symptomResult.emergencyLevel} Level
                      </span>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-12 gap-8">
                    <div className="md:col-span-7 space-y-4">
                      <div>
                        <span className="text-xs font-mono text-slate-400 uppercase block mb-1">Predicted Diseases</span>
                        <div className="flex flex-wrap gap-2">
                          {symptomResult.predictedDiseases?.map((d: string, i: number) => (
                            <span key={i} className="px-3 py-1 bg-emerald-50 text-emerald-900 border border-emerald-100 text-xs font-semibold rounded-xl">
                              {d}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <span className="text-xs font-mono text-slate-400 uppercase block">Anatomical Explanation</span>
                        <p className="text-xs text-slate-600 leading-relaxed">{symptomResult.explanation}</p>
                      </div>

                      <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1.5">
                        <span className="text-xs font-mono text-slate-400 uppercase block">First-Aid Suggestions</span>
                        <p className="text-xs text-slate-700 leading-normal">{symptomResult.firstAid}</p>
                      </div>
                    </div>

                    <div className="md:col-span-5 space-y-6 border-l border-slate-100 pl-6">
                      <div className="space-y-1">
                        <span className="text-xs font-mono text-slate-400 uppercase block">Recommended Specialist</span>
                        <span className="text-sm font-bold text-slate-800 block">{symptomResult.specialist}</span>
                      </div>

                      <div className="space-y-2">
                        <span className="text-xs font-mono text-slate-400 uppercase block">Referred Clinical Nodes</span>
                        <div className="space-y-2">
                          {symptomResult.recommendedHospitals?.map((h: string, i: number) => (
                            <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                              <MapPin size={12} className="text-indigo-600" />
                              <span className="font-semibold">{h}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: REPORT ANALYZER */}
          {activeTab === "report_analyzer" && (
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-slate-900">AI Medical Report Analyzer</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Paste clinical report text values or drop simulated diagnostic PDF panels to check range deviations.
                  </p>
                </div>

                <div className="grid md:grid-cols-12 gap-8">
                  {/* File upload simulator */}
                  <div className="md:col-span-5 p-6 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center text-center space-y-4 hover:border-emerald-400 transition-all">
                    <div className="p-4 bg-slate-50 text-slate-400 rounded-full">
                      <Upload size={32} />
                    </div>
                    <div>
                      <span className="text-sm font-bold text-slate-800 block">Upload Lab Report</span>
                      <span className="text-xs text-slate-400 block mt-1">Accepts PDF, JPG, PNG up to 10MB</span>
                    </div>
                    <label className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-xl cursor-pointer transition-colors">
                      Select Lab File
                      <input 
                        type="file" 
                        accept="image/*,application/pdf" 
                        onChange={handleDropFile} 
                        className="hidden" 
                      />
                    </label>
                    {uploadedFiles.length > 0 && (
                      <span className="text-[10px] font-mono text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded">
                        ✓ {uploadedFiles[0].name} loaded
                      </span>
                    )}
                  </div>

                  {/* Manual Data input Form */}
                  <form onSubmit={analyzeMedicalReport} className="md:col-span-7 space-y-4 flex flex-col justify-between">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-slate-700 block">Paste report summary text or parameters</label>
                      <textarea 
                        value={reportInput}
                        onChange={(e) => setReportInput(e.target.value)}
                        placeholder="E.g. Complete Blood Count (CBC): WBC 6.5, RBC 4.2, Hemoglobin 10.8 (L), Hematocrit 33.2 (L), Platelets 220."
                        rows={4}
                        className="w-full p-4 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      ></textarea>
                    </div>

                    <button 
                      type="submit"
                      disabled={isAnalyzingReport}
                      className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs transition-all disabled:opacity-50"
                    >
                      {isAnalyzingReport ? "Analyzing Values with Gemini AI..." : "Analyze Lab Metrics"}
                    </button>
                  </form>
                </div>
              </div>

              {isAnalyzingReport && (
                <div className="p-8 bg-white rounded-3xl border border-slate-100 text-center space-y-3">
                  <RefreshCw className="animate-spin text-emerald-600 mx-auto" size={32} />
                  <p className="text-sm font-semibold text-slate-700">Extracting Range Variations...</p>
                </div>
              )}

              {reportResult && (
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-8">
                  <div className="border-b border-slate-100 pb-4">
                    <h4 className="text-lg font-bold text-slate-900">Lab Analysis Breakdown</h4>
                    <p className="text-xs text-slate-500 mt-1">{reportResult.summary}</p>
                  </div>

                  {/* Range deviations table */}
                  <div className="space-y-4">
                    <h5 className="text-xs font-mono text-slate-400 uppercase tracking-wide">Range Deviation Diagnostics</h5>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-slate-100 text-slate-400 uppercase font-mono">
                            <th className="pb-2">Parameter</th>
                            <th className="pb-2">Report Value</th>
                            <th className="pb-2">Deviation</th>
                            <th className="pb-2">Reference Standard</th>
                            <th className="pb-2">Clinical Explanation</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {reportResult.abnormalValues?.map((item: any, i: number) => (
                            <tr key={i} className="hover:bg-slate-50/50">
                              <td className="py-3 font-semibold text-slate-800">{item.parameter}</td>
                              <td className="py-3 text-slate-600 font-mono">{item.value}</td>
                              <td className="py-3">
                                <span className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                                  item.status === 'High' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                                }`}>
                                  {item.status}
                                </span>
                              </td>
                              <td className="py-3 text-slate-400 font-mono">{item.reference}</td>
                              <td className="py-3 text-slate-500 max-w-xs">{item.explanation}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-8 border-t border-slate-100 pt-6">
                    <div>
                      <span className="text-xs font-mono text-slate-400 uppercase block mb-2">Identified Risks</span>
                      <div className="space-y-1.5">
                        {reportResult.diseaseRisks?.map((risk: string, i: number) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-rose-700">
                            <AlertCircle size={14} className="shrink-0" />
                            <span className="font-semibold">{risk}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-xs font-mono text-slate-400 uppercase block mb-2">Personalized Recommendations</span>
                      <ul className="space-y-2 text-xs text-slate-600 list-disc pl-4">
                        {reportResult.recommendations?.map((rec: string, i: number) => (
                          <li key={i}>{rec}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: SMART HOSPITALS */}
          {activeTab === "hospitals" && (
            <div className="space-y-8">
              {/* Aggregated Real-time Capacity Statistics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">Monitored Nodes</span>
                  <span className="text-xl font-extrabold text-slate-800">{hospitals.length} Federal Centers</span>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">Total Available Beds</span>
                  <span className="text-xl font-extrabold text-emerald-600">
                    {hospitals.reduce((sum, h) => sum + h.availableBeds, 0)} Units
                  </span>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">Active ICU Capacity</span>
                  <span className="text-xl font-extrabold text-indigo-600">
                    {hospitals.reduce((sum, h) => sum + h.icuBeds, 0)} Vacant
                  </span>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-1">
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">Oxygen Inventory</span>
                  <span className="text-xl font-extrabold text-blue-600">
                    {hospitals.reduce((sum, h) => sum + h.oxygenCylinders, 0)} Cylinders
                  </span>
                </div>
              </div>

              {/* Advanced Search & Resource Filter Bar */}
              <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-slate-900">Federal Smart Hospital Recommendation Engine</h3>
                    <p className="text-xs text-slate-500">
                      Query real-time resources, reserve clinical stock, and inspect local practitioner registries.
                    </p>
                  </div>
                  <div className="relative w-full md:w-80">
                    <Search className="absolute left-3.5 top-3 text-slate-400" size={16} />
                    <input 
                      type="text"
                      placeholder="Search by center name or city..."
                      value={hospitalSearchQuery}
                      onChange={(e) => setHospitalSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50"
                    />
                  </div>
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap gap-2 pt-1 border-t border-slate-50">
                  <span className="text-[10px] font-mono text-slate-400 uppercase flex items-center mr-2">Quick Filters:</span>
                  {[
                    { id: "all", label: "All Nodes" },
                    { id: "beds", label: "Abundant Beds (>20)" },
                    { id: "icu", label: "Available ICU" },
                    { id: "oxygen", label: "Oxygen Manifold Secure (>50)" },
                    { id: "ambulance", label: "Ambulance Station Ready" }
                  ].map(pill => (
                    <button
                      key={pill.id}
                      onClick={() => setHospitalFilterType(pill.id as any)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                        hospitalFilterType === pill.id 
                          ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm' 
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Hospital Cards Directory Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {hospitals.filter(h => {
                  const matchesSearch = h.name.toLowerCase().includes(hospitalSearchQuery.toLowerCase()) || 
                                        h.city.toLowerCase().includes(hospitalSearchQuery.toLowerCase());
                  if (hospitalFilterType === "icu") return matchesSearch && h.icuBeds > 0;
                  if (hospitalFilterType === "oxygen") return matchesSearch && h.oxygenCylinders > 50;
                  if (hospitalFilterType === "beds") return matchesSearch && h.availableBeds > 20;
                  if (hospitalFilterType === "ambulance") return matchesSearch && h.ambulanceStatus === "available";
                  return matchesSearch;
                }).map((h) => {
                  const matchingDocsCount = doctors.filter(d => d.hospitalId === h.id).length;
                  return (
                    <div key={h.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-5 flex flex-col justify-between hover:border-emerald-300 transition-all duration-300">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="space-y-0.5">
                            <span className="px-2 py-0.5 bg-slate-100 text-slate-700 text-[9px] font-mono font-bold rounded uppercase">
                              {h.id}
                            </span>
                            <h4 className="font-extrabold text-slate-900 text-sm leading-snug mt-1">{h.name}</h4>
                            <span className="text-[10px] text-slate-400 block font-medium">{h.city} • {h.distance}</span>
                          </div>
                          <span className="text-xs font-mono px-2 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-lg font-bold shrink-0">
                            {h.rating} ★
                          </span>
                        </div>

                        {/* Bed and Oxygen Mini Stats */}
                        <div className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-b border-slate-50 py-3.5">
                          <div>
                            <span className="text-[9px] text-slate-400 uppercase block font-mono">General Beds</span>
                            <span className="text-xs font-extrabold text-slate-800">{h.availableBeds} Available</span>
                            <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1.5 overflow-hidden">
                              <div className="bg-emerald-500 h-full" style={{ width: `${Math.min(100, (h.availableBeds/100)*100)}%` }}></div>
                            </div>
                          </div>
                          <div>
                            <span className="text-[9px] text-slate-400 uppercase block font-mono">ICU Beds</span>
                            <span className="text-xs font-extrabold text-slate-800">{h.icuBeds} Vacant</span>
                            <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1.5 overflow-hidden">
                              <div className="bg-indigo-500 h-full" style={{ width: `${Math.min(100, (h.icuBeds/30)*100)}%` }}></div>
                            </div>
                          </div>
                          <div>
                            <span className="text-[9px] text-slate-400 uppercase block font-mono">Oxygen reserve</span>
                            <span className="text-xs font-extrabold text-blue-600">{h.oxygenCylinders} Cylinders</span>
                          </div>
                          <div>
                            <span className="text-[9px] text-slate-400 uppercase block font-mono">Ambulance status</span>
                            <span className={`text-xs font-bold flex items-center gap-1 ${
                              h.ambulanceStatus === 'available' ? 'text-emerald-600' : 'text-slate-400'
                            }`}>
                              <span className={`h-1.5 w-1.5 rounded-full ${h.ambulanceStatus === 'available' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`}></span>
                              {h.ambulanceStatus === 'available' ? 'Ready to Dispatch' : 'Busy'}
                            </span>
                          </div>
                        </div>

                        {/* Live Triage Queue Wait Info */}
                        <div className="flex items-center justify-between text-xs pt-1">
                          <div className="flex items-center gap-1.5 text-rose-600 font-semibold">
                            <Clock size={13} />
                            <span>Queue Wait Time: ~{h.waitingTime}m</span>
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono font-medium">
                            {matchingDocsCount} Specialists Registered
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-50">
                        <button 
                          onClick={() => {
                            setSelectedDetailHospital(h);
                            setActiveHospitalTab("overview");
                          }}
                          className="py-2 px-3 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold rounded-xl text-xs border border-slate-200 transition-colors flex items-center justify-center gap-1.5"
                        >
                          Options & Services
                        </button>
                        <button 
                          onClick={() => {
                            setActiveTab("appointments");
                            setSelectedHospitalId(h.id);
                            const firstDoc = doctors.find(d => d.hospitalId === h.id);
                            if (firstDoc) {
                              setSelectedDoctorId(firstDoc.id);
                            } else {
                              setSelectedDoctorId("");
                            }
                          }}
                          className="py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs transition-colors shadow-sm"
                        >
                          Book consultation
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* HOSPITAL INTERACTIVE OPTIONS & SERVICES MODAL */}
              {selectedDetailHospital && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
                  <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 w-full max-w-4xl max-h-[85vh] overflow-hidden flex flex-col font-sans animate-in fade-in-50 zoom-in-95 duration-200">
                    {/* Header */}
                    <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 bg-emerald-500 text-white text-[9px] font-mono font-bold rounded uppercase">
                            Federal Node {selectedDetailHospital.id}
                          </span>
                          <span className="text-amber-400 text-xs font-mono font-bold flex items-center gap-1">
                            ★ {selectedDetailHospital.rating} Rating
                          </span>
                        </div>
                        <h3 className="text-lg font-bold leading-tight">{selectedDetailHospital.name}</h3>
                        <p className="text-xs text-slate-300 font-mono">
                          {selectedDetailHospital.city} • GPS Telemetry: X: {(selectedDetailHospital.id === 'hospital-1' ? 30 : selectedDetailHospital.id === 'hospital-2' ? 70 : 80)}%, Y: {(selectedDetailHospital.id === 'hospital-1' ? 40 : selectedDetailHospital.id === 'hospital-2' ? 55 : 25)}%
                        </p>
                      </div>
                      <button 
                        onClick={() => setSelectedDetailHospital(null)}
                        className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-full transition-colors font-bold text-xs"
                      >
                        ✕ Close
                      </button>
                    </div>

                    {/* Sub-Navigation Tabs */}
                    <div className="bg-slate-50 border-b border-slate-100 px-6 flex overflow-x-auto gap-2 py-2 shrink-0">
                      {[
                        { id: "overview", label: "📊 Node Overview & AI Forecasts" },
                        { id: "doctors", label: "👨‍⚕️ Specialists Directory" },
                        { id: "pharmacy", label: "💊 Pharmacy & Stocks" },
                        { id: "blood", label: "🩸 Blood Bank Reserves" },
                        { id: "route", label: "🗺 Animated GPS Route" }
                      ].map(tab => (
                        <button
                          key={tab.id}
                          onClick={() => setActiveHospitalTab(tab.id as any)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                            activeHospitalTab === tab.id 
                              ? 'bg-slate-900 text-white' 
                              : 'text-slate-600 hover:bg-slate-200/60'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    {/* Modal Content Scroll Area */}
                    <div className="p-6 overflow-y-auto space-y-6 flex-1">
                      
                      {/* OVERVIEW TAB */}
                      {activeHospitalTab === "overview" && (
                        <div className="space-y-6">
                          <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-4">
                              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                                Current Node Resource Allocation
                              </h4>
                              <div className="space-y-3.5">
                                <div className="space-y-1.5">
                                  <div className="flex justify-between text-xs">
                                    <span className="font-semibold text-slate-700">General Clinical Beds</span>
                                    <span className="font-mono text-slate-500">{selectedDetailHospital.availableBeds} / 100 Available</span>
                                  </div>
                                  <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                                    <div className="bg-emerald-500 h-full transition-all" style={{ width: `${selectedDetailHospital.availableBeds}%` }}></div>
                                  </div>
                                </div>

                                <div className="space-y-1.5">
                                  <div className="flex justify-between text-xs">
                                    <span className="font-semibold text-slate-700">Vacant ICU Trauma Units</span>
                                    <span className="font-mono text-slate-500">{selectedDetailHospital.icuBeds} / 30 Free</span>
                                  </div>
                                  <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                                    <div className="bg-indigo-500 h-full transition-all" style={{ width: `${(selectedDetailHospital.icuBeds / 30) * 100}%` }}></div>
                                  </div>
                                </div>

                                <div className="space-y-1.5">
                                  <div className="flex justify-between text-xs">
                                    <span className="font-semibold text-slate-700">Compressed Oxygen Cylinders</span>
                                    <span className="font-mono text-slate-500">{selectedDetailHospital.oxygenCylinders} units secure</span>
                                  </div>
                                  <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                                    <div className="bg-blue-500 h-full transition-all" style={{ width: `${Math.min(100, (selectedDetailHospital.oxygenCylinders / 350) * 100)}%` }}></div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* AI Predictions & Queue Optimizer */}
                            <div className="bg-emerald-50/50 p-5 rounded-2xl border border-emerald-100 space-y-4">
                              <div className="flex items-center gap-2">
                                <Sparkles className="text-emerald-700 animate-pulse" size={16} />
                                <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-800 font-bold">
                                  AI Command predictive Forecasts
                                </h4>
                              </div>
                              <div className="space-y-3 text-xs text-emerald-950">
                                <div className="p-3 bg-white/80 rounded-xl border border-emerald-100">
                                  <span className="font-bold text-slate-800 block">AI Queue Waiting Optimization</span>
                                  <p className="text-slate-600 mt-1">
                                    Current triage workload predicts a wait time of <span className="text-rose-600 font-bold">~{selectedDetailHospital.waitingTime} mins</span>. Suggest entering via Northwest gate for rapid assessment.
                                  </p>
                                </div>
                                <div className="p-3 bg-white/80 rounded-xl border border-emerald-100">
                                  <span className="font-bold text-slate-800 block">AI Bed Occupancy Prediction (Next 72h)</span>
                                  <p className="text-slate-600 mt-1">
                                    Occupancy index is predicted to remain stable. Safety threshold is <strong>optimal (Green Zone)</strong>.
                                  </p>
                                </div>
                                <div className="p-3 bg-white/80 rounded-xl border border-emerald-100">
                                  <span className="font-bold text-slate-800 block">AI Oxygen & Blood Bank Demand Forecasting</span>
                                  <p className="text-slate-600 mt-1">
                                    Replenishment cycles indicate sufficient volumes. Stockout probability is less than 1.5% for current week.
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* SPECIALISTS DIRECTORY */}
                      {activeHospitalTab === "doctors" && (
                        <div className="space-y-4">
                          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                            Registered Clinicians Assigned to {selectedDetailHospital.name}
                          </h4>
                          <div className="grid sm:grid-cols-2 gap-4">
                            {doctors.filter(d => d.hospitalId === selectedDetailHospital.id).map(doc => (
                              <div key={doc.id} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-between gap-4 hover:border-emerald-300 transition-all">
                                <div className="space-y-1">
                                  <span className="text-[10px] font-mono text-indigo-500 font-bold block">{doc.department}</span>
                                  <h5 className="font-extrabold text-slate-800 text-xs">{doc.name}</h5>
                                  <p className="text-[10px] text-slate-500">Specialty: {doc.specialty}</p>
                                </div>
                                <div className="text-right space-y-2">
                                  <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider block text-center ${
                                    doc.availability === 'Available' ? 'bg-emerald-100 text-emerald-800' :
                                    doc.availability === 'In Surgery' ? 'bg-indigo-100 text-indigo-800 animate-pulse' :
                                    'bg-amber-100 text-amber-800'
                                  }`}>
                                    {doc.availability}
                                  </span>
                                  <button
                                    onClick={() => {
                                      setSelectedDetailHospital(null);
                                      setActiveTab("appointments");
                                      setSelectedHospitalId(selectedDetailHospital.id);
                                      setSelectedDoctorId(doc.id);
                                    }}
                                    className="px-2 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-[10px] font-bold transition-colors"
                                  >
                                    Book
                                  </button>
                                </div>
                              </div>
                            ))}
                            {doctors.filter(d => d.hospitalId === selectedDetailHospital.id).length === 0 && (
                              <p className="text-xs text-slate-400 font-medium col-span-2 text-center py-6">
                                No registered clinical practitioners found for this node.
                              </p>
                            )}
                          </div>
                        </div>
                      )}

                      {/* PHARMACY TAB (with live inventory search & reservation options) */}
                      {activeHospitalTab === "pharmacy" && (
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                              On-Site Pharmaceutical Formulary & Reserves
                            </h4>
                            <span className="text-[10px] font-mono bg-emerald-50 text-emerald-700 border border-emerald-100 px-2 py-0.5 rounded font-bold">
                              Real-Time Inventory Link Secure
                            </span>
                          </div>
                          
                          <div className="overflow-hidden border border-slate-100 rounded-2xl bg-white shadow-sm">
                            <table className="w-full text-left text-xs border-collapse">
                              <thead>
                                <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 font-mono uppercase text-[10px]">
                                  <th className="p-4">Therapeutic Name</th>
                                  <th className="p-4">Bio-Generic Alternative</th>
                                  <th className="p-4">Unit Cost</th>
                                  <th className="p-4 text-center">Available Stock</th>
                                  <th className="p-4 text-center">Action Ticket</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-50">
                                {selectedDetailHospital.medicines?.map((med, index) => {
                                  const reservationKey = `${selectedDetailHospital.id}-${med.name}`;
                                  const isReserved = reservedMedicinesLog.includes(reservationKey);
                                  const displayStock = isReserved ? med.stock - 1 : med.stock;

                                  return (
                                    <tr key={index} className="hover:bg-slate-50/50">
                                      <td className="p-4 font-bold text-slate-800">{med.name}</td>
                                      <td className="p-4 text-slate-500 font-mono italic">{med.genericAlternative}</td>
                                      <td className="p-4 text-slate-700 font-mono font-bold">${med.price.toFixed(2)}</td>
                                      <td className="p-4 text-center">
                                        <span className={`px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold ${
                                          displayStock > 50 ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'
                                        }`}>
                                          {displayStock} Units
                                        </span>
                                      </td>
                                      <td className="p-4 text-center">
                                        {isReserved ? (
                                          <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200">
                                            ✓ Reserved
                                          </span>
                                        ) : (
                                          <button
                                            onClick={() => {
                                              setReservedMedicinesLog(prev => [...prev, reservationKey]);
                                              setNotifications(prev => [
                                                `Success: Digital Reservation ticket created for ${med.name} at ${selectedDetailHospital.name}. Dispensation code: HG-${Date.now().toString().slice(-4)}`,
                                                ...prev
                                              ]);
                                            }}
                                            className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold rounded-lg transition-colors"
                                          >
                                            Reserve Unit
                                          </button>
                                        )}
                                      </td>
                                    </tr>
                                  );
                                })}
                                {!selectedDetailHospital.medicines || selectedDetailHospital.medicines.length === 0 && (
                                  <tr>
                                    <td colSpan={5} className="p-4 text-center text-slate-400 font-medium">
                                      No formulary stocks reported.
                                    </td>
                                  </tr>
                                )}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}

                      {/* BLOOD BANK RESERVES */}
                      {activeHospitalTab === "blood" && (
                        <div className="space-y-4">
                          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                            Clinical Whole Blood & Plasma Repositories (O, A, B, AB +/-)
                          </h4>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {Object.entries(selectedDetailHospital.bloodBank).map(([group, qty]) => {
                              const bloodQty = qty as number;
                              return (
                                <div key={group} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center justify-between hover:border-rose-300 transition-all">
                                  <div className="space-y-1">
                                    <span className="text-[10px] font-mono text-rose-500 uppercase font-bold block">Type</span>
                                    <span className="text-xl font-extrabold text-slate-800">{group}</span>
                                  </div>
                                  <div className="text-right">
                                    <span className="text-xs font-bold text-slate-800 block">{bloodQty} Units</span>
                                    <span className={`text-[9px] font-mono font-bold rounded px-1.5 py-0.5 ${
                                      bloodQty > 10 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800 animate-pulse'
                                    }`}>
                                      {bloodQty > 10 ? 'Secure' : 'Low Stock'}
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* GPS ROUTING ANIMATED TAB */}
                      {activeHospitalTab === "route" && (
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
                              National Emergency Navigation Route Link
                            </h4>
                            <span className="text-[10px] font-mono text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 animate-pulse">
                              GPS Active • 1Hz Frequency
                            </span>
                          </div>

                          {/* Beautiful Animated SVG map layout */}
                          <div className="relative border border-slate-100 rounded-3xl bg-slate-950 overflow-hidden p-4 h-[240px] flex items-center justify-center shadow-inner">
                            {/* Grid background representing sectors */}
                            <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-30"></div>
                            
                            <svg className="w-full h-full absolute inset-0 z-10" xmlns="http://www.w3.org/2000/svg">
                              {/* Glowing Route line */}
                              <path 
                                d={selectedDetailHospital.id === 'hospital-1' 
                                  ? "M 50,180 Q 150,150 250,90 T 350,70" 
                                  : selectedDetailHospital.id === 'hospital-2' 
                                  ? "M 50,180 Q 200,200 280,140 T 380,100" 
                                  : "M 50,180 Q 180,100 290,120 T 400,60"
                                } 
                                fill="none" 
                                stroke="#10b981" 
                                strokeWidth="3" 
                                strokeDasharray="6, 6" 
                                className="animate-[dash_20s_linear_infinite]"
                                style={{ strokeDashoffset: 100 }}
                              />
                              
                              {/* Starting User location dot */}
                              <circle cx="50" cy="180" r="7" fill="#3b82f6" className="animate-ping" />
                              <circle cx="50" cy="180" r="5" fill="#2563eb" />

                              {/* Hospital target dot */}
                              <circle cx={selectedDetailHospital.id === 'hospital-1' ? "350" : selectedDetailHospital.id === 'hospital-2' ? "380" : "400"} cy={selectedDetailHospital.id === 'hospital-1' ? "70" : selectedDetailHospital.id === 'hospital-2' ? "100" : "60"} r="9" fill="#ef4444" className="animate-pulse" />
                              
                              {/* Animated vehicle along the route */}
                              <circle cx="200" cy="130" r="6" fill="#10b981" className="animate-bounce">
                                <animateMotion 
                                  path={selectedDetailHospital.id === 'hospital-1' 
                                    ? "M 50,180 Q 150,150 250,90 T 350,70" 
                                    : selectedDetailHospital.id === 'hospital-2' 
                                    ? "M 50,180 Q 200,200 280,140 T 380,100" 
                                    : "M 50,180 Q 180,100 290,120 T 400,60"
                                  }
                                  dur="8s" 
                                  repeatCount="indefinite" 
                                />
                              </circle>
                            </svg>

                            <div className="absolute top-4 left-4 z-20 bg-slate-900/90 border border-slate-800 text-slate-100 p-3 rounded-2xl space-y-1 text-[10px] font-mono leading-relaxed">
                              <span className="text-emerald-400 font-bold block uppercase tracking-wider">Navigation telemetry</span>
                              <span>Target Node: {selectedDetailHospital.name}</span>
                              <span className="block">Linear distance: {selectedDetailHospital.distance}</span>
                              <span className="block">ETA: {(selectedDetailHospital.waitingTime * 0.4).toFixed(1)} mins</span>
                            </div>

                            <div className="absolute bottom-4 right-4 z-20 bg-slate-900/90 border border-slate-800 text-slate-100 p-3 rounded-2xl text-[10px] font-mono">
                              <span className="text-indigo-400 font-bold block">Status Checklist</span>
                              <span>✓ Handshake Established</span>
                              <span className="block">✓ Server link is secure</span>
                            </div>
                          </div>
                        </div>
                      )}

                    </div>

                    {/* Footer */}
                    <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between shrink-0">
                      <div className="text-xs text-slate-500 font-medium">
                        Need an in-person diagnostic slot? Pre-populate booking fields with this node's practitioner.
                      </div>
                      <button
                        onClick={() => {
                          setSelectedDetailHospital(null);
                          setActiveTab("appointments");
                          setSelectedHospitalId(selectedDetailHospital.id);
                          const firstDoc = doctors.find(d => d.hospitalId === selectedDetailHospital.id);
                          setSelectedDoctorId(firstDoc?.id || "");
                        }}
                        className="py-2.5 px-5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-colors shadow-sm"
                      >
                        Book at Node
                      </button>
                    </div>

                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 5: APPOINTMENT BOOKING */}
          {activeTab === "appointments" && (
            <div className="space-y-8">
              <div className="grid md:grid-cols-12 gap-8">
                {/* Booking Form */}
                <div className="md:col-span-5 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                  <h3 className="text-base font-bold text-slate-900">Request Doctor Appointment</h3>
                  <form onSubmit={handleBookAppointment} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 block">Select Hospital Node</label>
                      <select 
                        value={selectedHospitalId}
                        onChange={(e) => {
                          const hospId = e.target.value;
                          setSelectedHospitalId(hospId);
                          const docsAtHosp = doctors.filter(d => d.hospitalId === hospId);
                          setSelectedDoctorId(docsAtHosp[0]?.id || "");
                        }}
                        className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                        required
                      >
                        {hospitals.map(h => (
                          <option key={h.id} value={h.id}>{h.name} ({h.city})</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 block">Select Available Practitioner</label>
                      <select 
                        value={selectedDoctorId}
                        onChange={(e) => setSelectedDoctorId(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                        required
                      >
                        {doctors.filter(d => d.hospitalId === selectedHospitalId).map(d => (
                          <option key={d.id} value={d.id}>
                            {d.name} ({d.specialty}) — {d.availability}
                          </option>
                        ))}
                        {doctors.filter(d => d.hospitalId === selectedHospitalId).length === 0 && (
                          <option value="">No practitioners registered at this node</option>
                        )}
                      </select>
                    </div>

                    {/* Show selected doctor's details */}
                    {(() => {
                      const selectedDoc = doctors.find(d => d.id === selectedDoctorId);
                      if (!selectedDoc) return null;
                      return (
                        <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl space-y-1 text-left">
                          <span className="text-[10px] uppercase font-mono text-indigo-400 block font-bold">Practitioner Verification</span>
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-bold text-slate-700">{selectedDoc.name}</span>
                            <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wide ${
                              selectedDoc.availability === 'Available' ? 'bg-emerald-100 text-emerald-800' :
                              selectedDoc.availability === 'In Surgery' ? 'bg-indigo-100 text-indigo-800 animate-pulse' :
                              'bg-amber-100 text-amber-800'
                            }`}>
                              {selectedDoc.availability}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-500 leading-normal">
                            Specialty: <span className="font-medium text-slate-700">{selectedDoc.specialty}</span> | Dept: <span className="font-medium text-slate-700">{selectedDoc.department}</span>
                          </p>
                        </div>
                      );
                    })()}

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700 block">Date</label>
                        <input 
                          type="date" 
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                          required
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700 block">Preferred Time</label>
                        <input 
                          type="time" 
                          value={bookingTime}
                          onChange={(e) => setBookingTime(e.target.value)}
                          className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                          required
                        />
                      </div>
                    </div>

                    <button 
                      type="submit"
                      disabled={!selectedDoctorId}
                      className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-semibold rounded-xl text-xs transition-colors mt-2 shadow-md shadow-emerald-100"
                    >
                      Book Appointment Slot
                    </button>
                  </form>
                </div>

                {/* Booking History */}
                <div className="md:col-span-7 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                  <h3 className="text-base font-bold text-slate-900">Your Appointment Registry</h3>
                  <div className="space-y-3 flex-grow overflow-y-auto max-h-[450px]">
                    {appointments.map((apt) => (
                      <div key={apt.id} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-between gap-4 font-sans">
                        <div>
                          <span className="text-xs font-bold text-slate-800 block">{apt.doctorName}</span>
                          <span className="text-[10px] text-slate-500 font-medium block">{apt.specialty} • {apt.date} at {apt.time}</span>
                          <span className="text-[9px] font-mono text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded mt-1 inline-block font-semibold">
                            {apt.hospitalName}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wide ${
                            apt.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' :
                            apt.status === 'cancelled' ? 'bg-rose-100 text-rose-800' :
                            'bg-amber-100 text-amber-800'
                          }`}>
                            {apt.status}
                          </span>
                        </div>
                      </div>
                    ))}
                    {appointments.length === 0 && (
                      <div className="p-6 text-center text-slate-400 text-xs font-medium">
                        No appointment requests filed yet.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: BLOOD BANK & MEDICINE STOCKS */}
          {activeTab === "blood_medicine" && (
            <div className="space-y-8">
              {/* Blood bank search */}
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-900">National Blood Bank Registry Search</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">Search critical live red blood unit stocks by blood group and sector.</p>
                </div>

                <div className="grid sm:grid-cols-3 gap-4 items-end">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 block">Select Blood Group</label>
                    <select 
                      value={bloodSearchGroup} 
                      onChange={(e) => setBloodSearchGroup(e.target.value)}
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
                    <label className="text-xs font-semibold text-slate-700 block">City Zone</label>
                    <input 
                      type="text" 
                      value={bloodSearchCity} 
                      onChange={(e) => setBloodSearchCity(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-xs" 
                    />
                  </div>

                  <button 
                    onClick={searchBloodBanks}
                    className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs transition-colors"
                  >
                    Query Blood Units
                  </button>
                </div>

                {bloodResults.length > 0 && (
                  <div className="border-t border-slate-50 pt-4 space-y-3">
                    <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wide">Query Results</h4>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {bloodResults.map((b, i) => (
                        <div key={i} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
                          <div>
                            <span className="text-xs font-bold text-slate-800 block">{b.hospitalName}</span>
                            <span className="text-[10px] text-slate-400 block">{b.city}</span>
                          </div>
                          <span className="text-sm font-extrabold text-indigo-600">{b.units} Units Available</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Medicine check & reservation */}
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-900">Hospital Pharmacy Medicine Stock Registry</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">Search critical therapeutics and reserve dosages for pick-up.</p>
                </div>

                <div className="flex gap-4">
                  <input 
                    type="text" 
                    value={medicineSearchName}
                    onChange={(e) => setMedicineSearchName(e.target.value)}
                    placeholder="E.g. Amoxicillin, Paracetamol..."
                    className="flex-1 p-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none"
                  />
                  <button 
                    onClick={searchMedicineStock}
                    className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs transition-colors shrink-0"
                  >
                    Check Stocks
                  </button>
                </div>

                {medicineResults.length > 0 && (
                  <div className="border-t border-slate-50 pt-4 space-y-3">
                    <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wide font-semibold">Live Availability</h4>
                    <div className="space-y-3">
                      {medicineResults.map((med, i) => (
                        <div key={i} className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between flex-wrap gap-4">
                          <div>
                            <span className="text-xs font-bold text-slate-800 block">{med.medicineName}</span>
                            <span className="text-[10px] text-slate-400 block">{med.hospitalName}</span>
                            {med.generic && (
                              <span className="text-[9px] font-mono bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded font-bold mt-1 inline-block">
                                Generic: {med.generic}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <span className="text-xs font-bold text-indigo-600 block">${med.price.toFixed(2)}</span>
                              <span className="text-[10px] text-slate-400 block font-mono">{med.stock} in stock</span>
                            </div>
                            <button 
                              onClick={() => {
                                setReservedMedicines(prev => [...prev, med.medicineName]);
                                setNotifications(prev => [`Success: Reserved 1 unit of ${med.medicineName} at ${med.hospitalName}.`, ...prev]);
                              }}
                              disabled={reservedMedicines.includes(med.medicineName)}
                              className="py-1.5 px-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-100 disabled:text-emerald-800 text-white font-semibold rounded-lg text-xs transition-colors"
                            >
                              {reservedMedicines.includes(med.medicineName) ? "Reserved" : "Reserve Dose"}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "biometric_env_sync" && (
            <div className="space-y-8 animate-fade-in">
              {/* Header block */}
              <div className="bg-gradient-to-r from-emerald-900 to-indigo-950 p-6 rounded-2xl text-white shadow-xl flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] uppercase font-mono tracking-widest bg-emerald-500/20 text-emerald-300 px-2 py-1 rounded font-bold border border-emerald-500/30">
                      AI Synchronization Engine
                    </span>
                    <span className="text-[10px] uppercase font-mono tracking-widest bg-indigo-500/20 text-indigo-300 px-2 py-1 rounded font-bold border border-indigo-500/30">
                      IoT Environmental Sync
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight">AI Biometric & Environmental Health Sync</h3>
                  <p className="text-sm text-emerald-100 max-w-2xl mt-1">
                    Simulate and study how micro-climate changes, air pollutants, and seasonal allergens synchronize with your body's biometric vitals to generate dynamic clinical directives.
                  </p>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <div className="bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10 text-right">
                    <span className="text-[10px] text-emerald-300 font-mono block font-semibold uppercase">Engine Status</span>
                    <span className="text-xs font-mono font-bold flex items-center justify-end gap-1.5 mt-0.5">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
                      ACTIVE SYNC
                    </span>
                  </div>
                  <button 
                    onClick={() => performSyncAnalysis()}
                    disabled={isSyncing}
                    className="p-3 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl text-xs transition-colors shadow-lg shadow-emerald-500/20 flex items-center gap-2 disabled:bg-emerald-800"
                  >
                    <RefreshCw size={16} className={isSyncing ? "animate-spin" : ""} />
                    Sync Now
                  </button>
                </div>
              </div>

              {/* Climate Simulator Scenario Selector */}
              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-50 pb-3">
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                    <Compass size={14} className="text-indigo-600" />
                    Simulate Environmental Climate Scenarios
                  </h4>
                  <span className="text-[10px] text-slate-400 font-mono">Select a scenario to trigger rapid AI adaptive rules</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <button 
                    onClick={() => applyPreset("normal")}
                    className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between h-20 ${envPreset === 'normal' ? 'border-emerald-600 bg-emerald-50/50 shadow-md' : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50'}`}
                  >
                    <span className="text-xs font-bold text-slate-800 block">Spring Day (Normal)</span>
                    <span className="text-[10px] text-slate-400 font-mono">24°C • AQI 42 • Low Pollen</span>
                  </button>
                  <button 
                    onClick={() => applyPreset("heatwave")}
                    className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between h-20 ${envPreset === 'heatwave' ? 'border-amber-600 bg-amber-50/50 shadow-md' : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50'}`}
                  >
                    <span className="text-xs font-bold text-amber-900 block">Smoggy Heatwave</span>
                    <span className="text-[10px] text-amber-600 font-mono">39°C • AQI 165 • High Pollen</span>
                  </button>
                  <button 
                    onClick={() => applyPreset("freezing")}
                    className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between h-20 ${envPreset === 'freezing' ? 'border-indigo-600 bg-indigo-50/50 shadow-md' : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50'}`}
                  >
                    <span className="text-xs font-bold text-indigo-950 block">Cold Pollen Front</span>
                    <span className="text-[10px] text-indigo-600/70 font-mono">4°C • Wind 28 • High Pollen</span>
                  </button>
                  <button 
                    onClick={() => applyPreset("duststorm")}
                    className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between h-20 ${envPreset === 'duststorm' ? 'border-rose-600 bg-rose-50/50 shadow-md' : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50'}`}
                  >
                    <span className="text-xs font-bold text-rose-900 block">Desert Dust Storm</span>
                    <span className="text-[10px] text-rose-600 font-mono">37°C • AQI 198 • Dust Extreme</span>
                  </button>
                </div>
              </div>

              {/* TWO COLUMN GRID FOR INPUTS & INSIGHTS */}
              <div className="grid lg:grid-cols-12 gap-8">
                
                {/* COLUMN 1: SENSORS & BIOMETRICS (lg:col-span-5) */}
                <div className="lg:col-span-5 space-y-6">
                  
                  {/* Wearable Device Connection Status */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-50 pb-3">
                      <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                        <Activity size={14} className="text-emerald-600" />
                        Simulated Wearable Device
                      </h4>
                      <div className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                        <span className="text-[9px] text-slate-400 font-mono">CONNECTED</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-2">
                      {(["apple", "garmin", "fitbit", "samsung", "google", "amazfit"] as const).map((w) => (
                        <button
                          key={w}
                          onClick={() => setSelectedWearable(w)}
                          className={`p-2 rounded-xl text-center border font-semibold text-[11px] capitalize transition-all ${selectedWearable === w ? 'bg-emerald-600 border-emerald-600 text-white shadow-md shadow-emerald-600/15' : 'bg-slate-50 border-slate-100 text-slate-600 hover:bg-slate-100'}`}
                        >
                          {w === "apple" ? " Watch" : w === "google" ? "Google Fit" : w}
                        </button>
                      ))}
                    </div>

                    <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
                      <div className="space-y-0.5">
                        <span className="text-xs font-bold text-slate-800 block">Continuous Cloud Sync</span>
                        <span className="text-[9px] text-slate-400 block font-mono">Auto-sync with biometric cloud records every 10s</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={isWearableSynced} 
                          onChange={(e) => setIsWearableSynced(e.target.checked)}
                          className="sr-only peer" 
                        />
                        <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
                      </label>
                    </div>
                  </div>

                  {/* Active Wearable Biometrics overriding sliders */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-5">
                    <div className="flex items-center justify-between border-b border-slate-50 pb-2">
                      <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                        <Heart size={14} className="text-rose-600 animate-pulse" />
                        Biometric Vital Overrides
                      </h4>
                      <button 
                        onClick={() => {
                          setBiometrics({
                            heartRate: 72,
                            restingHeartRate: 62,
                            bloodPressureSystolic: 120,
                            bloodPressureDiastolic: 80,
                            spo2: 98,
                            bodyTemperature: 37.0,
                            respiratoryRate: 16,
                            sleepDuration: 7.5,
                            stressLevel: 32,
                            dailySteps: 8420,
                            caloriesBurned: 2150,
                            exerciseDuration: 40
                          });
                          performSyncAnalysis({
                            heartRate: 72,
                            restingHeartRate: 62,
                            bloodPressureSystolic: 120,
                            bloodPressureDiastolic: 80,
                            spo2: 98,
                            bodyTemperature: 37.0,
                            respiratoryRate: 16,
                            sleepDuration: 7.5,
                            stressLevel: 32,
                            dailySteps: 8420,
                            caloriesBurned: 2150,
                            exerciseDuration: 40
                          });
                        }}
                        className="text-[10px] text-indigo-600 font-semibold hover:underline"
                      >
                        Reset Vitals
                      </button>
                    </div>

                    <div className="space-y-4">
                      {/* Heart rate */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="font-bold text-slate-700">Heart Rate</span>
                          <span className="font-mono text-slate-600 font-bold">{biometrics.heartRate} bpm</span>
                        </div>
                        <input 
                          type="range" min="40" max="180" 
                          value={biometrics.heartRate} 
                          onChange={(e) => {
                            const val = parseInt(e.target.value);
                            setBiometrics(prev => ({ ...prev, heartRate: val }));
                          }}
                          onMouseUp={() => performSyncAnalysis()}
                          className="w-full accent-rose-500 h-1 bg-slate-100 rounded-lg cursor-pointer"
                        />
                      </div>

                      {/* SpO2 */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="font-bold text-slate-700">Blood Oxygen (SpO₂)</span>
                          <span className={`font-mono font-bold ${biometrics.spo2 < 95 ? "text-rose-600" : "text-emerald-600"}`}>{biometrics.spo2}%</span>
                        </div>
                        <input 
                          type="range" min="80" max="100" 
                          value={biometrics.spo2} 
                          onChange={(e) => {
                            const val = parseInt(e.target.value);
                            setBiometrics(prev => ({ ...prev, spo2: val }));
                          }}
                          onMouseUp={() => performSyncAnalysis()}
                          className="w-full accent-emerald-500 h-1 bg-slate-100 rounded-lg cursor-pointer"
                        />
                        {biometrics.spo2 < 90 && (
                          <span className="text-[10px] text-rose-600 font-mono font-bold block animate-pulse">🚨 Critical: Blood oxygen level too low! Emergency guidelines loaded.</span>
                        )}
                      </div>

                      {/* Stress Level */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="font-bold text-slate-700">Stress Level</span>
                          <span className="font-mono text-slate-600 font-bold">{biometrics.stressLevel} / 100</span>
                        </div>
                        <input 
                          type="range" min="0" max="100" 
                          value={biometrics.stressLevel} 
                          onChange={(e) => {
                            const val = parseInt(e.target.value);
                            setBiometrics(prev => ({ ...prev, stressLevel: val }));
                          }}
                          onMouseUp={() => performSyncAnalysis()}
                          className="w-full accent-amber-500 h-1 bg-slate-100 rounded-lg cursor-pointer"
                        />
                      </div>

                      {/* Body Temp */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="font-bold text-slate-700">Body Temperature</span>
                          <span className="font-mono text-slate-600 font-bold">{biometrics.bodyTemperature.toFixed(1)}°C</span>
                        </div>
                        <input 
                          type="range" min="35.0" max="41.0" step="0.1"
                          value={biometrics.bodyTemperature} 
                          onChange={(e) => {
                            const val = parseFloat(e.target.value);
                            setBiometrics(prev => ({ ...prev, bodyTemperature: val }));
                          }}
                          onMouseUp={() => performSyncAnalysis()}
                          className="w-full accent-red-500 h-1 bg-slate-100 rounded-lg cursor-pointer"
                        />
                      </div>

                      {/* Blood pressure */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs">
                            <span className="font-semibold text-slate-600">BP Systolic</span>
                            <span className="font-mono font-bold text-slate-700">{biometrics.bloodPressureSystolic}</span>
                          </div>
                          <input 
                            type="range" min="90" max="180" 
                            value={biometrics.bloodPressureSystolic} 
                            onChange={(e) => {
                              const val = parseInt(e.target.value);
                              setBiometrics(prev => ({ ...prev, bloodPressureSystolic: val }));
                            }}
                            onMouseUp={() => performSyncAnalysis()}
                            className="w-full accent-indigo-500 h-1 bg-slate-100 rounded-lg cursor-pointer"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs">
                            <span className="font-semibold text-slate-600">BP Diastolic</span>
                            <span className="font-mono font-bold text-slate-700">{biometrics.bloodPressureDiastolic}</span>
                          </div>
                          <input 
                            type="range" min="60" max="110" 
                            value={biometrics.bloodPressureDiastolic} 
                            onChange={(e) => {
                              const val = parseInt(e.target.value);
                              setBiometrics(prev => ({ ...prev, bloodPressureDiastolic: val }));
                            }}
                            onMouseUp={() => performSyncAnalysis()}
                            className="w-full accent-indigo-500 h-1 bg-slate-100 rounded-lg cursor-pointer"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-1">
                        <div className="space-y-1">
                          <span className="text-[10px] text-slate-400 block font-mono">DAILY STEPS</span>
                          <span className="text-sm font-extrabold text-slate-800">{biometrics.dailySteps.toLocaleString()}</span>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] text-slate-400 block font-mono">CALORIES BURNED</span>
                          <span className="text-sm font-extrabold text-slate-800">{biometrics.caloriesBurned} kcal</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* IoT Weather & Environmental Sensors */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-5">
                    <div className="flex items-center justify-between border-b border-slate-50 pb-2">
                      <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                        <Sun size={14} className="text-indigo-600" />
                        Simulated IoT Sensor Array
                      </h4>
                      <span className="text-[9px] text-indigo-600 font-mono font-bold bg-indigo-50 px-1.5 py-0.5 rounded">LOCAL STATION</span>
                    </div>

                    <div className="space-y-4">
                      {/* Weather descriptor */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-400 block font-mono">WEATHER CONDITION</label>
                          <select 
                            value={environment.weather}
                            onChange={(e) => {
                              const val = e.target.value;
                              setEnvironment(prev => ({ ...prev, weather: val }));
                              performSyncAnalysis(biometrics, { ...environment, weather: val });
                            }}
                            className="w-full text-xs font-semibold p-2 bg-slate-50 border border-slate-100 rounded-lg focus:outline-none"
                          >
                            <option value="Sunny / Clear">Sunny / Clear</option>
                            <option value="Hazy / Smoggy">Hazy / Smoggy</option>
                            <option value="Heavy Rain / Storm">Heavy Rain / Storm</option>
                            <option value="Cold / Freezing">Cold / Freezing</option>
                            <option value="Dust Storm / Windy">Dust Storm / Windy</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-400 block font-mono">OUTDOOR TEMP</label>
                          <div className="flex items-center gap-1.5 p-2 bg-slate-50 border border-slate-100 rounded-lg">
                            <Thermometer size={14} className="text-slate-500" />
                            <span className="text-xs font-bold text-slate-800">{environment.temperature}°C</span>
                          </div>
                        </div>
                      </div>

                      {/* AQI Slider */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="font-bold text-slate-700">Air Quality Index (AQI)</span>
                          <span className={`font-mono font-bold ${environment.aqi > 100 ? "text-rose-600" : "text-emerald-600"}`}>{environment.aqi}</span>
                        </div>
                        <input 
                          type="range" min="0" max="300" 
                          value={environment.aqi} 
                          onChange={(e) => {
                            const val = parseInt(e.target.value);
                            setEnvironment(prev => ({ 
                              ...prev, 
                              aqi: val,
                              pm25: Math.round(val * 0.8),
                              pm10: Math.round(val * 1.3)
                            }));
                          }}
                          onMouseUp={() => performSyncAnalysis()}
                          className="w-full accent-indigo-500 h-1 bg-slate-100 rounded-lg cursor-pointer"
                        />
                      </div>

                      {/* Pollen and Dust Dropdowns */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-400 block font-mono">POLLEN COUNT</label>
                          <select 
                            value={environment.pollenLevel}
                            onChange={(e) => {
                              const val = e.target.value as any;
                              setEnvironment(prev => ({ ...prev, pollenLevel: val }));
                              performSyncAnalysis(biometrics, { ...environment, pollenLevel: val });
                            }}
                            className="w-full text-xs font-bold p-2 bg-slate-50 border border-slate-100 rounded-lg focus:outline-none"
                          >
                            <option value="Low">Low</option>
                            <option value="Moderate">Moderate</option>
                            <option value="High">High</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-400 block font-mono">DUST / PM LEVEL</label>
                          <select 
                            value={environment.dustLevel}
                            onChange={(e) => {
                              const val = e.target.value as any;
                              setEnvironment(prev => ({ ...prev, dustLevel: val }));
                              performSyncAnalysis(biometrics, { ...environment, dustLevel: val });
                            }}
                            className="w-full text-xs font-bold p-2 bg-slate-50 border border-slate-100 rounded-lg focus:outline-none"
                          >
                            <option value="Low">Low</option>
                            <option value="Moderate">Moderate</option>
                            <option value="High">High</option>
                          </select>
                        </div>
                      </div>

                      {/* UV and Humidity */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-semibold text-slate-500">UV Index</span>
                            <span className="font-mono font-bold text-slate-700">{environment.uvIndex}</span>
                          </div>
                          <input 
                            type="range" min="0" max="12" 
                            value={environment.uvIndex} 
                            onChange={(e) => {
                              const val = parseInt(e.target.value);
                              setEnvironment(prev => ({ ...prev, uvIndex: val }));
                            }}
                            onMouseUp={() => performSyncAnalysis()}
                            className="w-full accent-amber-500 h-1 bg-slate-100 rounded-lg cursor-pointer"
                          />
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-semibold text-slate-500">Humidity (%)</span>
                            <span className="font-mono font-bold text-slate-700">{environment.humidity}%</span>
                          </div>
                          <input 
                            type="range" min="0" max="100" 
                            value={environment.humidity} 
                            onChange={(e) => {
                              const val = parseInt(e.target.value);
                              setEnvironment(prev => ({ ...prev, humidity: val }));
                            }}
                            onMouseUp={() => performSyncAnalysis()}
                            className="w-full accent-indigo-400 h-1 bg-slate-100 rounded-lg cursor-pointer"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* COLUMN 2: REAL-TIME AI INTERACTIVE INSIGHTS (lg:col-span-7) */}
                <div className="lg:col-span-7 space-y-6">
                  
                  {/* CRITICAL CONDITIONAL SOS RESCUE BADGE */}
                  {(biometrics.spo2 < 90 || biometrics.heartRate > 130) && (
                    <div className="bg-gradient-to-br from-rose-950 to-red-900 border-2 border-rose-600 p-6 rounded-2xl text-white shadow-xl space-y-4 animate-pulse">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-rose-600 rounded-xl">
                          <AlertTriangle size={24} className="text-white animate-bounce" />
                        </div>
                        <div>
                          <h4 className="text-sm font-extrabold uppercase tracking-wider text-rose-300 font-mono">🚨 EXTREME PHYSIOLOGICAL DANGER DETECTED</h4>
                          <span className="text-[10px] text-white/70 block">
                            Vitals: SpO₂ {biometrics.spo2}% | HR {biometrics.heartRate} bpm
                          </span>
                        </div>
                      </div>

                      <div className="p-4 bg-white/5 border border-white/10 rounded-xl space-y-3 text-xs">
                        <p className="font-bold text-rose-200">Emergency Directive & First Aid Protocol:</p>
                        <ul className="list-disc pl-4 space-y-1 text-slate-100">
                          <li><strong>Seek Immediate Rest:</strong> Stop all forms of physical activity. Sit upright.</li>
                          <li><strong>Inhaler & Oxygen:</strong> If you carry a reliever inhaler, administer 2 puffs immediately.</li>
                          <li><strong>High allergen density:</strong> High environmental pollutants are exacerbating respiratory distress. Move to a closed, air-conditioned room.</li>
                        </ul>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-3 pt-2">
                        <button 
                          onClick={triggerSOS}
                          className="py-2.5 px-4 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-2 shadow-lg shadow-rose-600/30"
                        >
                          <Navigation size={14} />
                          Dispatch Ambulance Now
                        </button>
                        <div className="p-2 bg-white/10 rounded-xl text-center flex flex-col justify-center">
                          <span className="text-[9px] uppercase font-mono text-slate-300">Nearest Center</span>
                          <span className="text-xs font-extrabold text-white">Metro Wellness General (1.2 km)</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Dynamic circular health score widget */}
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                      {/* SVG Gauge */}
                      <div className="relative shrink-0 flex items-center justify-center">
                        <svg className="w-32 h-32 transform -rotate-90">
                          <circle cx="64" cy="64" r="50" stroke="#f1f5f9" strokeWidth="8" fill="transparent" />
                          <circle 
                            cx="64" cy="64" r="50" 
                            stroke={getScoreColor(data.healthScore)} 
                            strokeWidth="8" fill="transparent"
                            strokeDasharray={2 * Math.PI * 50}
                            strokeDashoffset={2 * Math.PI * 50 * (1 - data.healthScore / 100)}
                            className="transition-all duration-1000 ease-out" 
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-3xl font-extrabold tracking-tight text-slate-800">{data.healthScore}</span>
                          <span className="text-[9px] uppercase font-mono tracking-widest text-slate-400 font-semibold">SYNTHESIS</span>
                        </div>
                      </div>

                      {/* Meta information */}
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Overall Health Score</span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border ${getSeverityBg(data.healthStatus)}`}>
                            {data.healthStatus}
                          </span>
                        </div>
                        <h4 className="text-lg font-bold text-slate-800">Adaptive Safety Synthesis</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          Your physical biometrics are synchronized with real-time seasonal allergies ({environment.pollenLevel} pollen), PM pollutants ({environment.aqi} AQI), and thermal indices ({environment.temperature}°C). Your risk profile is dynamically calculated below.
                        </p>
                      </div>
                    </div>

                    {/* Alerts list */}
                    {data.alerts && data.alerts.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-slate-50 space-y-2">
                        <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">ACTIVE CLINICAL ALERTS</span>
                        <div className="space-y-1.5">
                          {data.alerts.map((alert: string, i: number) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-slate-600 bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                              <AlertCircle size={14} className="text-indigo-600 shrink-0 mt-0.5" />
                              <span>{alert}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* AI Health Risk Predictions */}
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                    <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                      AI Health Risk Predictions
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {data.risks.map((risk: any, i: number) => (
                        <div key={i} className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-bold text-slate-700">{risk.name}</span>
                            <span className={`px-1.5 py-0.5 text-[9px] font-mono font-bold rounded uppercase border ${getSeverityBg(risk.severity)}`}>
                              {risk.score}% - {risk.severity}
                            </span>
                          </div>
                          
                          {/* Progress bar */}
                          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                            <div 
                              className="h-full rounded-full transition-all duration-1000 ease-out"
                              style={{ 
                                width: `${risk.score}%`,
                                backgroundColor: getScoreColor(100 - risk.score) // high risk -> red (low score on safety)
                              }}
                            ></div>
                          </div>
                          <p className="text-[11px] text-slate-500 leading-snug">{risk.advice}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Workout Planner & Activity Directive */}
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-50 pb-3">
                      <div className="flex items-center gap-2">
                        <Flame size={16} className="text-amber-500" />
                        <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                          Personalized Workout Planner
                        </h4>
                      </div>
                      <span className="text-[10px] text-emerald-600 font-mono font-bold">AI Recommended</span>
                    </div>

                    <div className="space-y-4">
                      <div className="bg-emerald-50/50 border border-emerald-100 p-4 rounded-xl space-y-2">
                        <span className="text-[10px] font-mono font-bold text-emerald-800 uppercase tracking-wider block">RECOMMENDED ACTIVITY</span>
                        <div className="text-sm font-extrabold text-emerald-950">{data.workout.recommendation}</div>
                        <p className="text-xs text-emerald-900 leading-relaxed">{data.workout.recoveryTips}</p>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                          <span className="text-[9px] text-slate-400 font-mono uppercase block">Target Duration</span>
                          <span className="text-xs font-bold text-slate-800">{data.workout.duration} mins</span>
                        </div>
                        <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                          <span className="text-[9px] text-slate-400 font-mono uppercase block">Calories Burn Goal</span>
                          <span className="text-xs font-bold text-slate-800">{data.workout.targetCalories} kcal</span>
                        </div>
                        <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl col-span-2 sm:col-span-1">
                          <span className="text-[9px] text-slate-400 font-mono uppercase block">Water Intake Goal</span>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <Droplets size={12} className="text-indigo-500" />
                            <span className="text-xs font-extrabold text-indigo-700">{data.workout.waterGoal} ml</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Smart Medication & Environmental Protective Items */}
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                    <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                      Environmental Protective Measures
                    </h4>
                    <div className="space-y-2">
                      {data.reminders.map((rem: string, i: number) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-100 rounded-xl">
                          <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
                            <Check size={14} className="font-extrabold" />
                          </div>
                          <span className="text-xs text-slate-700 font-semibold">{rem}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Dynamic clinical instructions by comorbid history */}
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                    <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                      Clinical Directives by Health History
                    </h4>
                    <div className="space-y-3">
                      {profile.medicalHistory.includes("Asthma") && data.recommendations.asthma && (
                        <div className="p-4 border-l-4 border-emerald-500 bg-emerald-50/20 rounded-r-xl space-y-1">
                          <span className="text-[10px] font-mono font-bold text-emerald-800 uppercase block">Asthma Adaptation</span>
                          <p className="text-xs text-slate-600 leading-relaxed">{data.recommendations.asthma}</p>
                        </div>
                      )}
                      {profile.medicalHistory.includes("Heart Disease") && data.recommendations.heart && (
                        <div className="p-4 border-l-4 border-rose-500 bg-rose-50/20 rounded-r-xl space-y-1">
                          <span className="text-[10px] font-mono font-bold text-rose-800 uppercase block">Cardiovascular Directive</span>
                          <p className="text-xs text-slate-600 leading-relaxed">{data.recommendations.heart}</p>
                        </div>
                      )}
                      {profile.medicalHistory.includes("Hypertension") && data.recommendations.hypertension && (
                        <div className="p-4 border-l-4 border-indigo-500 bg-indigo-50/20 rounded-r-xl space-y-1">
                          <span className="text-[10px] font-mono font-bold text-indigo-800 uppercase block">Hypertension Directive</span>
                          <p className="text-xs text-slate-600 leading-relaxed">{data.recommendations.hypertension}</p>
                        </div>
                      )}
                      {profile.medicalHistory.includes("Diabetes") && data.recommendations.diabetes && (
                        <div className="p-4 border-l-4 border-amber-500 bg-amber-50/20 rounded-r-xl space-y-1">
                          <span className="text-[10px] font-mono font-bold text-amber-800 uppercase block">Diabetes Directive</span>
                          <p className="text-xs text-slate-600 leading-relaxed">{data.recommendations.diabetes}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* CONTEXT-AWARE CHATBOT CONTAINER */}
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-md space-y-5">
                <div className="flex items-center justify-between border-b border-slate-50 pb-3">
                  <div className="flex items-center gap-2">
                    <Sparkles size={18} className="text-indigo-600 animate-pulse" />
                    <h4 className="text-sm font-bold text-slate-800">
                      Context-Aware AI Sync Assistant
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">Context: Vitals + Environmental Sensors synced</span>
                </div>

                {/* Suggestions triggers */}
                <div className="space-y-2">
                  <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block">Quick Inquiries</span>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Can I go for a walk in this weather?",
                      "How does today's pollen count affect my asthma?",
                      "Are there hydration precautions for these conditions?",
                      "Suggest a 3-day breathing workout routine."
                    ].map((s, i) => (
                      <button
                        key={i}
                        onClick={() => sendSyncChatMessage(undefined, s)}
                        disabled={isSyncChatLoading}
                        className="py-1.5 px-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold rounded-lg text-xs transition-colors border border-indigo-100/50 disabled:bg-slate-100 disabled:text-slate-400"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Chat window */}
                <div className="border border-slate-100 rounded-xl p-4 h-72 overflow-y-auto bg-slate-50/50 space-y-4">
                  {syncChatMessages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-xl p-3.5 rounded-2xl text-xs leading-relaxed shadow-sm ${msg.sender === "user" ? "bg-emerald-600 text-white" : "bg-white border border-slate-100 text-slate-700"}`}>
                        <div className="font-bold font-mono text-[9px] text-white/70 uppercase mb-1 flex items-center gap-1">
                          {msg.sender === "user" ? <User size={10} /> : <Sparkles size={10} />}
                          {msg.sender === "user" ? "Patient" : "HealthGuard AI"}
                        </div>
                        <p>{msg.text}</p>
                      </div>
                    </div>
                  ))}
                  {isSyncChatLoading && (
                    <div className="flex justify-start">
                      <div className="max-w-xs p-3.5 rounded-2xl text-xs bg-white border border-slate-100 text-slate-400 flex items-center gap-2">
                        <RefreshCw size={12} className="animate-spin text-indigo-600" />
                        AI is syncing latest biometric telemetry...
                      </div>
                    </div>
                  )}
                </div>

                {/* Chat entry form */}
                <form onSubmit={sendSyncChatMessage} className="flex gap-2.5">
                  <input
                    type="text"
                    value={syncChatInput}
                    onChange={(e) => setSyncChatInput(e.target.value)}
                    placeholder="Ask about weather safety, vitals risk, customized breathing advice..."
                    className="flex-1 p-3 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-600 bg-white"
                  />
                  <button
                    type="submit"
                    disabled={isSyncChatLoading || !syncChatInput.trim()}
                    className="py-3 px-5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-100 text-white font-bold rounded-xl text-xs transition-all shadow-md shadow-indigo-600/15"
                  >
                    Send Telemetry
                  </button>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
