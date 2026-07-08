import React, { useState, useEffect } from "react";
import { Shield, ArrowLeft, Mail, Lock, User, PlusCircle, LogIn, Heart, Activity, Inbox, Star, Trash2, Send, Search, Menu, Check, ExternalLink, MailOpen, RefreshCw, AlertTriangle, ChevronLeft } from "lucide-react";
import { UserRole, UserAccount, Hospital, Ambulance, DiseaseHotspot, PharmacyInventoryItem, HospitalRequest, GovernmentReport, Doctor, Appointment } from "./types";
import { INITIAL_USERS, INITIAL_HOSPITALS, INITIAL_AMBULANCES, INITIAL_HOTSPOTS, INITIAL_PHARMACY_INVENTORY, INITIAL_HOSPITAL_REQUESTS, INITIAL_REPORTS, INITIAL_DOCTORS } from "./data";

import LandingPage from "./components/LandingPage";
import PatientPortal from "./components/PatientPortal";
import HospitalPortal from "./components/HospitalPortal";
import PharmacyPortal from "./components/PharmacyPortal";
import GovernmentPortal from "./components/GovernmentPortal";
import DoctorPortal from "./components/DoctorPortal";

export default function App() {
  // Global Database States (with local storage synchronization for robust hackathon state)
  const [hospitals, setHospitals] = useState<Hospital[]>(() => {
    const saved = localStorage.getItem("hg_hospitals");
    return saved ? JSON.parse(saved) : INITIAL_HOSPITALS;
  });

  const [ambulances, setAmbulances] = useState<Ambulance[]>(() => {
    const saved = localStorage.getItem("hg_ambulances");
    return saved ? JSON.parse(saved) : INITIAL_AMBULANCES;
  });

  const [hotspots, setHotspots] = useState<DiseaseHotspot[]>(() => {
    const saved = localStorage.getItem("hg_hotspots");
    return saved ? JSON.parse(saved) : INITIAL_HOTSPOTS;
  });

  const [pharmacyInventory, setPharmacyInventory] = useState<PharmacyInventoryItem[]>(() => {
    const saved = localStorage.getItem("hg_pharmacyInventory");
    return saved ? JSON.parse(saved) : INITIAL_PHARMACY_INVENTORY;
  });

  const [hospitalRequests, setHospitalRequests] = useState<HospitalRequest[]>(() => {
    const saved = localStorage.getItem("hg_hospitalRequests");
    return saved ? JSON.parse(saved) : INITIAL_HOSPITAL_REQUESTS;
  });

  const [govReports, setGovReports] = useState<GovernmentReport[]>(() => {
    const saved = localStorage.getItem("hg_govReports");
    return saved ? JSON.parse(saved) : INITIAL_REPORTS;
  });

  const [users, setUsers] = useState<UserAccount[]>(() => {
    const saved = localStorage.getItem("hg_users");
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [doctors, setDoctors] = useState<Doctor[]>(() => {
    const saved = localStorage.getItem("hg_doctors");
    return saved ? JSON.parse(saved) : INITIAL_DOCTORS;
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem("hg_appointments");
    return saved ? JSON.parse(saved) : [
      { id: "apt-1", patientId: "pat-1", patientName: "John Doe", doctorName: "Dr. Robert Miller", specialty: "General Physician", date: "2026-07-07", time: "14:00", status: "confirmed", hospitalId: "hospital-1", hospitalName: "Metro Wellness General Hospital" },
      { id: "apt-2", patientId: "pat-1", patientName: "John Doe", doctorName: "Dr. Clara Oswald", specialty: "Cardiologist", date: "2026-07-15", time: "10:30", status: "pending", hospitalId: "hospital-1", hospitalName: "Metro Wellness General Hospital" },
      { id: "apt-3", patientId: "pat-1", patientName: "John Doe", doctorName: "Dr. Susan Foreman", specialty: "Pulmonologist", date: "2026-07-08", time: "11:15", status: "pending", hospitalId: "hospital-1", hospitalName: "Metro Wellness General Hospital" },
      { id: "apt-4", patientId: "pat-3", patientName: "Tommy Shelby", doctorName: "Dr. Martha Jones", specialty: "Pediatrician", date: "2026-07-07", time: "09:00", status: "confirmed", hospitalId: "hospital-2", hospitalName: "City Central Clinical Center" },
      { id: "apt-5", patientId: "pat-4", patientName: "Mary Watson", doctorName: "Dr. Donna Noble", specialty: "Dermatologist", date: "2026-07-06", time: "15:30", status: "completed", hospitalId: "hospital-2", hospitalName: "City Central Clinical Center" },
      { id: "apt-6", patientId: "pat-5", patientName: "Sherlock Holmes", doctorName: "Dr. Amy Pond", specialty: "Neurologist", date: "2026-07-07", time: "13:00", status: "confirmed", hospitalId: "hospital-2", hospitalName: "City Central Clinical Center" },
      { id: "apt-7", patientId: "pat-2", patientName: "Clara Oswald", doctorName: "Dr. Sarah Jane", specialty: "Cardiologist", date: "2026-07-09", time: "16:00", status: "pending", hospitalId: "hospital-3", hospitalName: "St. Jude Heart & Emergency Institute" },
      { id: "apt-8", patientId: "pat-1", patientName: "John Doe", doctorName: "Dr. Rory Williams", specialty: "General Physician", date: "2026-07-08", time: "10:00", status: "confirmed", hospitalId: "hospital-3", hospitalName: "St. Jude Heart & Emergency Institute" },
      { id: "apt-9", patientId: "pat-6", patientName: "Melody Pond", doctorName: "Dr. River Song", specialty: "Neurologist", date: "2026-07-10", time: "11:30", status: "confirmed", hospitalId: "hospital-3", hospitalName: "St. Jude Heart & Emergency Institute" }
    ];
  });

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem("hg_hospitals", JSON.stringify(hospitals));
  }, [hospitals]);

  useEffect(() => {
    localStorage.setItem("hg_ambulances", JSON.stringify(ambulances));
  }, [ambulances]);

  useEffect(() => {
    localStorage.setItem("hg_hotspots", JSON.stringify(hotspots));
  }, [hotspots]);

  useEffect(() => {
    localStorage.setItem("hg_pharmacyInventory", JSON.stringify(pharmacyInventory));
  }, [pharmacyInventory]);

  useEffect(() => {
    localStorage.setItem("hg_hospitalRequests", JSON.stringify(hospitalRequests));
  }, [hospitalRequests]);

  useEffect(() => {
    localStorage.setItem("hg_govReports", JSON.stringify(govReports));
  }, [govReports]);

  useEffect(() => {
    localStorage.setItem("hg_users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("hg_doctors", JSON.stringify(doctors));
  }, [doctors]);

  useEffect(() => {
    localStorage.setItem("hg_appointments", JSON.stringify(appointments));
  }, [appointments]);

  // Auth/Session State
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    const saved = localStorage.getItem("hg_currentUser");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("hg_currentUser", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("hg_currentUser");
    }
  }, [currentUser]);

  // View state: 'landing' | 'auth'
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");

  // Pending verification state for the Gmail Access security flow
  const [pendingGmailVerificationUser, setPendingGmailVerificationUser] = useState<UserAccount | null>(null);
  const [selectedGmailId, setSelectedGmailId] = useState<string | null>(null);
  const [gmailSearchQuery, setGmailSearchQuery] = useState("");

  // Doctor profile selection and forgot password recovery states
  const [profilesToSelect, setProfilesToSelect] = useState<{ user: UserAccount; profiles: Doctor[] } | null>(null);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState("");
  const [forgotPasswordStep, setForgotPasswordStep] = useState<'email' | 'verify' | 'newPassword' | 'success'>('email');
  const [forgotPasswordUser, setForgotPasswordUser] = useState<UserAccount | null>(null);
  const [forgotPasswordCode, setForgotPasswordCode] = useState("");
  const [forgotPasswordInputCode, setForgotPasswordInputCode] = useState("");
  const [forgotPasswordNewPass, setForgotPasswordNewPass] = useState("");
  const [forgotPasswordConfirmPass, setForgotPasswordConfirmPass] = useState("");
  const [forgotPasswordError, setForgotPasswordError] = useState("");

  // States to require clinical email & password validation during simulated Gmail "Approve" step
  const [verifyGmailEmail, setVerifyGmailEmail] = useState("");
  const [verifyGmailPassword, setVerifyGmailPassword] = useState("");
  const [verifyGmailError, setVerifyGmailError] = useState("");

  useEffect(() => {
    if (pendingGmailVerificationUser) {
      setVerifyGmailEmail(pendingGmailVerificationUser.email || "");
      setVerifyGmailPassword("");
      setVerifyGmailError("");
    }
  }, [pendingGmailVerificationUser]);

  // Login credentials state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [doctorSpecialty, setDoctorSpecialty] = useState("General Physician");
  const [doctorDepartment, setDoctorDepartment] = useState("General Medicine");
  const [authError, setAuthError] = useState("");

  const handleSelectRole = (role: UserRole) => {
    setSelectedRole(role);
    setAuthError("");
    setEmail("");
    setPassword("");
    setName("");
    setDoctorSpecialty("General Physician");
    setDoctorDepartment("General Medicine");
    setAuthMode("login");
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");

    if (authMode === "login") {
      // Direct email lookup in users list
      const matchedUser = users.find(
        u => u.email.toLowerCase() === email.toLowerCase() && u.role === selectedRole
      );

      if (matchedUser) {
        // Validate password (if user account has a password, e.g. for doctor role or any role we set passwords)
        if (matchedUser.password && matchedUser.password !== password) {
          setAuthError("Incorrect password. Please verify your credentials and try again.");
          return;
        }

        if (selectedRole === UserRole.DOCTOR) {
          // Find doctor profiles associated with this email
          const matchingDoctors = doctors.filter(
            d => d.email && d.email.toLowerCase() === email.toLowerCase()
          );

          if (matchingDoctors.length > 1) {
            // Show the profile selection screen/state
            setProfilesToSelect({ user: matchedUser, profiles: matchingDoctors });
          } else if (matchingDoctors.length === 1) {
            // Exactly one doctor profile. Directly set as selected profile and proceed to Gmail verification
            const updatedUser = { ...matchedUser, profile: matchingDoctors[0] };
            setPendingGmailVerificationUser(updatedUser);
            setSelectedGmailId(null);
          } else {
            // Fallback to the doctor's default profile (the one stored in matchedUser.profile) or create one
            const updatedUser = { ...matchedUser };
            setPendingGmailVerificationUser(updatedUser);
            setSelectedGmailId(null);
          }
        } else {
          setCurrentUser(matchedUser);
        }
      } else {
        setAuthError("Invalid email address or role mismatch. Please try again or register.");
      }
    } else {
      // Register custom user account
      if (!name.trim() || !email.trim()) {
        setAuthError("All fields are required.");
        return;
      }

      const emailExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
      if (emailExists) {
        setAuthError("Email already registered in system.");
        return;
      }

      const generatedProfile = selectedRole === UserRole.PATIENT ? {
        id: `pat-${Date.now().toString().slice(-4)}`,
        age: 30,
        gender: "Other",
        bloodGroup: "O+",
        phone: "+1 (555) 000-0000",
        medicalHistory: [],
        allergies: [],
        vaccinations: [],
        aiScore: 90
      } : selectedRole === UserRole.DOCTOR ? {
        id: `doc-${Date.now().toString().slice(-4)}`,
        name: name.startsWith("Dr.") ? name : `Dr. ${name}`,
        specialty: doctorSpecialty,
        availability: "Available" as const,
        department: doctorDepartment,
        hospitalId: "hospital-1",
        email: email
      } : undefined;

      const newAccount: UserAccount = {
        id: `custom-usr-${Date.now()}`,
        email,
        role: selectedRole!,
        name: selectedRole === UserRole.DOCTOR && !name.startsWith("Dr.") ? `Dr. ${name}` : name,
        password: password || "password123",
        profile: generatedProfile
      };

      if (selectedRole === UserRole.DOCTOR && generatedProfile) {
        const newDoc: Doctor = {
          id: generatedProfile.id,
          name: generatedProfile.name,
          specialty: generatedProfile.specialty,
          availability: generatedProfile.availability,
          department: generatedProfile.department,
          hospitalId: generatedProfile.hospitalId,
          email: email
        };
        setDoctors(prev => {
          if (!prev.some(d => d.id === newDoc.id)) {
            return [...prev, newDoc];
          }
          return prev;
        });
      }

      setUsers(prev => [...prev, newAccount]);
      if (selectedRole === UserRole.DOCTOR) {
        setPendingGmailVerificationUser(newAccount);
        setSelectedGmailId(null);
      } else {
        setCurrentUser(newAccount);
      }
    }
  };

  // One-click Sandbox bypass selector
  const handleDemoBypass = () => {
    const demoUser = INITIAL_USERS.find(u => u.role === selectedRole);
    if (demoUser) {
      if (selectedRole === UserRole.DOCTOR) {
        setPendingGmailVerificationUser(demoUser);
        setSelectedGmailId(null);
      } else {
        setCurrentUser(demoUser);
      }
    }
  };

  const handleDoctorDemoBypass = (docEmail: string) => {
    const matched = users.find(u => u.email.toLowerCase() === docEmail.toLowerCase() && u.role === UserRole.DOCTOR) ||
                    INITIAL_USERS.find(u => u.email.toLowerCase() === docEmail.toLowerCase() && u.role === UserRole.DOCTOR);
    if (matched) {
      // Find doctor profiles associated with this email
      const matchingDoctors = doctors.filter(
        d => d.email && d.email.toLowerCase() === docEmail.toLowerCase()
      );

      if (matchingDoctors.length > 1) {
        // Show the profile selection screen/state
        setProfilesToSelect({ user: matched, profiles: matchingDoctors });
      } else if (matchingDoctors.length === 1) {
        const updatedUser = { ...matched, profile: matchingDoctors[0] };
        setPendingGmailVerificationUser(updatedUser);
        setSelectedGmailId(null);
      } else {
        setPendingGmailVerificationUser(matched);
        setSelectedGmailId(null);
      }
    }
  };

  const handleLogOut = () => {
    setCurrentUser(null);
    setSelectedRole(null);
    setPendingGmailVerificationUser(null);
    setSelectedGmailId(null);
    setProfilesToSelect(null);
    setShowForgotPassword(false);
  };

  // Render Gmail Simulator first if verification is pending for a Doctor
  if (pendingGmailVerificationUser) {
    const doctorName = pendingGmailVerificationUser.profile?.name || pendingGmailVerificationUser.name;
    const doctorEmail = pendingGmailVerificationUser.email;
    const initialChar = doctorName.replace("Dr. ", "").charAt(0).toUpperCase();

    const mockEmails = [
      {
        id: "healthguard-auth",
        sender: "HealthGuard Core Security",
        senderEmail: "auth@healthguard.gov",
        subject: `⚠️ ACTION REQUIRED: Verify clinical gateway session for ${doctorName}`,
        body: "A secure clinical access request was detected from this browser session. Click here to authorize or cancel...",
        time: "Just now",
        unread: true,
        category: "primary"
      },
      {
        id: "hospital-memo",
        sender: "Metro Wellness Admin",
        senderEmail: "admin@metrowellness.org",
        subject: "RE: Critical ICU Oxygen Manifold Allocation updates",
        body: "Dear Department Heads, please review the revised cylinder levels and emergency fallback reserves for this weekend...",
        time: "10:24 AM",
        unread: false,
        category: "primary"
      },
      {
        id: "government-alert",
        sender: "National Epidemic Watch",
        senderEmail: "alerts@nationalregistry.gov",
        subject: "Dengue & Influenza Hotspot Surveillance Report (Week 27)",
        body: "Public Health Notification: Increased wastewater viral load concentrations detected in Sector 4. Advise patients...",
        time: "Yesterday",
        unread: false,
        category: "primary"
      },
      {
        id: "workspace-welcome",
        sender: "Google Workspace",
        senderEmail: "workspace-noreply@google.com",
        subject: "Get started with your clinical Workspace account",
        body: "Welcome to Google Workspace! Learn how to customize your inbox, schedule appointments, and secure your files...",
        time: "3 days ago",
        unread: false,
        category: "promotions"
      }
    ];

    const filteredEmails = mockEmails.filter(email => {
      const matchSearch = gmailSearchQuery
        ? email.sender.toLowerCase().includes(gmailSearchQuery.toLowerCase()) ||
          email.subject.toLowerCase().includes(gmailSearchQuery.toLowerCase()) ||
          email.body.toLowerCase().includes(gmailSearchQuery.toLowerCase())
        : true;
      return matchSearch;
    });

    const activeEmail = mockEmails.find(e => e.id === selectedGmailId);

    return (
      <div className="min-h-screen bg-[#f6f8fc] text-[#1f1f1f] flex flex-col font-sans antialiased selection:bg-blue-100">
        {/* Top Header */}
        <header className="h-16 px-4 flex items-center justify-between border-b border-[#e0e0e0] bg-white">
          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-[#f1f3f4] rounded-full transition-colors text-[#5f6368]">
              <Menu size={20} />
            </button>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-red-600 rounded-lg flex items-center justify-center text-white font-black text-lg shadow-sm shadow-red-200">
                M
              </div>
              <span className="font-sans font-bold text-xl text-[#5f6368] tracking-tight">Gmail</span>
              <span className="text-[10px] font-mono bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-100 font-bold uppercase tracking-wider">
                Simulated Sandbox Workspace
              </span>
            </div>
          </div>

          {/* Search bar */}
          <div className="flex-1 max-w-2xl mx-8 hidden md:block">
            <div className="relative flex items-center bg-[#f1f3f4] focus-within:bg-white focus-within:shadow-md rounded-full transition-all border border-transparent focus-within:border-slate-200">
              <Search className="absolute left-4 text-[#5f6368]" size={18} />
              <input
                type="text"
                placeholder="Search mail..."
                value={gmailSearchQuery}
                onChange={(e) => setGmailSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-2.5 bg-transparent rounded-full text-sm focus:outline-none placeholder-[#5f6368]"
              />
              {gmailSearchQuery && (
                <button 
                  onClick={() => setGmailSearchQuery("")}
                  className="absolute right-4 text-xs font-mono font-bold text-slate-400 hover:text-slate-600"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Right actions and Profile */}
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <span className="block text-xs font-bold text-[#1f1f1f]">{doctorName}</span>
              <span className="block text-[10px] text-[#5f6368] font-mono">{doctorEmail}</span>
            </div>
            <div className="h-10 w-10 bg-indigo-600 text-white font-extrabold rounded-full flex items-center justify-center text-sm shadow-sm">
              {initialChar}
            </div>
          </div>
        </header>

        {/* Workspace Columns */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Navigation Rail */}
          <aside className="w-64 bg-white border-r border-[#e0e0e0] p-3 hidden lg:flex flex-col justify-between">
            <div className="space-y-6">
              {/* Compose button */}
              <button 
                onClick={() => alert("Simulated Sandbox Environment: Outgoing mail composition is managed by the security server.")}
                className="px-6 py-4 bg-[#c2e7ff] hover:bg-[#b3dcfa] text-[#001d35] font-bold text-sm rounded-2xl transition-all flex items-center gap-3 shadow-md shadow-blue-100/50 cursor-pointer w-full justify-center"
              >
                <PlusCircle size={18} />
                <span>Compose</span>
              </button>

              <nav className="space-y-1">
                <button
                  onClick={() => setSelectedGmailId(null)}
                  className={`w-full flex items-center justify-between px-4 py-2 rounded-full text-xs font-semibold transition-colors ${!selectedGmailId ? "bg-[#e8f0fe] text-[#1a73e8]" : "text-[#5f6368] hover:bg-[#f1f3f4]"}`}
                >
                  <div className="flex items-center gap-3">
                    <Inbox size={16} />
                    <span>Inbox</span>
                  </div>
                  {!selectedGmailId && (
                    <span className="text-[10px] font-bold bg-[#1a73e8] text-white px-1.5 py-0.5 rounded-full">
                      1
                    </span>
                  )}
                </button>
                <button 
                  disabled
                  className="w-full flex items-center gap-3 px-4 py-2 rounded-full text-xs text-slate-300 cursor-not-allowed text-left"
                >
                  <Star size={16} />
                  <span>Starred</span>
                </button>
                <button 
                  disabled
                  className="w-full flex items-center gap-3 px-4 py-2 rounded-full text-xs text-slate-300 cursor-not-allowed text-left"
                >
                  <Send size={16} />
                  <span>Sent</span>
                </button>
                <button 
                  disabled
                  className="w-full flex items-center gap-3 px-4 py-2 rounded-full text-xs text-slate-300 cursor-not-allowed text-left"
                >
                  <Trash2 size={16} />
                  <span>Trash</span>
                </button>
              </nav>
            </div>

            {/* Back button to clinical portal login */}
            <div className="pt-4 border-t border-slate-100">
              <button 
                onClick={() => setPendingGmailVerificationUser(null)}
                className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1 cursor-pointer"
              >
                <ArrowLeft size={13} />
                <span>Back to Login</span>
              </button>
            </div>
          </aside>

          {/* Main Inbox / Detail View */}
          <main className="flex-1 bg-white flex flex-col overflow-y-auto">
            {!selectedGmailId ? (
              // INBOX LIST VIEW
              <div className="flex-1 flex flex-col">
                {/* Inbox Toolbelt */}
                <div className="px-4 py-3 border-b border-[#f1f3f4] flex items-center justify-between text-slate-600 bg-slate-50/50">
                  <div className="flex items-center gap-4">
                    <input type="checkbox" className="rounded" defaultChecked={false} disabled />
                    <button 
                      onClick={() => {
                        alert("Checking server secure queue... Inbox up to date.");
                      }}
                      className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors"
                      title="Refresh"
                    >
                      <RefreshCw size={14} />
                    </button>
                  </div>
                  <span className="text-[11px] font-mono">1-4 of 4 messages</span>
                </div>

                {/* Email Table list */}
                <div className="flex-grow divide-y divide-[#f1f3f4]">
                  {filteredEmails.map((email) => (
                    <div
                      key={email.id}
                      onClick={() => setSelectedGmailId(email.id)}
                      className={`px-4 py-3 flex items-center gap-4 cursor-pointer hover:shadow-xs transition-all ${email.unread ? "bg-[#f2f6fc] font-bold" : "bg-white text-slate-600"}`}
                    >
                      {/* Checkbox & Star spacer */}
                      <div className="flex items-center gap-3 shrink-0">
                        <input type="checkbox" className="rounded border-slate-300" onClick={(e) => e.stopPropagation()} />
                        <Star size={14} className="text-slate-300 hover:text-amber-400" />
                      </div>

                      {/* Sender */}
                      <div className="w-48 shrink-0 truncate text-xs">
                        <span className={email.unread ? "text-slate-900 font-extrabold" : "text-slate-700"}>
                          {email.sender}
                        </span>
                      </div>

                      {/* Subject + Body snippet */}
                      <div className="flex-1 min-w-0 flex items-center gap-2 text-xs">
                        {email.unread && (
                          <span className="px-1.5 py-0.5 bg-red-100 text-red-700 font-mono text-[9px] rounded-sm font-extrabold shrink-0 uppercase tracking-wide">
                            Security
                          </span>
                        )}
                        <span className="truncate text-slate-900 font-semibold">{email.subject}</span>
                        <span className="text-slate-400 text-[11px] truncate font-normal"> - {email.body}</span>
                      </div>

                      {/* Time */}
                      <div className="w-20 shrink-0 text-right text-[10px] font-mono text-slate-400">
                        {email.time}
                      </div>
                    </div>
                  ))}

                  {filteredEmails.length === 0 && (
                    <div className="p-12 text-center text-slate-400 text-xs font-mono">
                      No emails match your search query.
                    </div>
                  )}
                </div>
              </div>
            ) : (
              // EMAIL READER DETAILED VIEW
              <div className="p-6 space-y-6">
                {/* Email Action bar */}
                <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
                  <button
                    onClick={() => setSelectedGmailId(null)}
                    className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600 flex items-center gap-1.5 text-xs font-bold"
                  >
                    <ChevronLeft size={16} />
                    <span>Back to Inbox</span>
                  </button>
                  <div className="h-4 w-px bg-slate-200"></div>
                  <button
                    onClick={() => {
                      alert("Trash action bypassed in security demo.");
                    }}
                    className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-rose-600 transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                {/* Email Headers */}
                <div className="space-y-3">
                  <h2 className="text-lg font-extrabold text-[#1f1f1f] tracking-tight">
                    {activeEmail?.subject}
                  </h2>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-red-100 text-red-700 rounded-full flex items-center justify-center font-bold text-sm">
                        H
                      </div>
                      <div>
                        <div className="text-xs font-extrabold text-slate-800">
                          {activeEmail?.sender} <span className="font-mono text-slate-400 font-normal">&lt;{activeEmail?.senderEmail}&gt;</span>
                        </div>
                        <div className="text-[10px] text-slate-500 font-mono">
                          to me ({doctorEmail})
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">
                      {activeEmail?.time} (Just now)
                    </span>
                  </div>
                </div>

                {/* Email Body template based on which email was clicked */}
                <div className="py-4 border-t border-slate-50">
                  {activeEmail?.id === "healthguard-auth" ? (
                    // HIGH-FIDELITY OFFICIAL HEALTHGUARD SECURITY AUTHORIZATION
                    <div className="max-w-xl mx-auto bg-slate-50 rounded-3xl border border-slate-200/60 p-6 sm:p-8 space-y-6 shadow-sm">
                      {/* Logo header */}
                      <div className="flex items-center justify-between border-b border-slate-200/50 pb-4">
                        <div className="flex items-center gap-2">
                          <div className="p-2 bg-emerald-600 text-white rounded-xl">
                            <Shield size={20} className="animate-pulse" />
                          </div>
                          <div>
                            <span className="font-sans font-extrabold text-sm text-slate-800 tracking-tight block">HealthGuard Registry</span>
                            <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block">Core Security Gateway</span>
                          </div>
                        </div>
                        <span className="px-2 py-0.5 bg-rose-100 text-rose-700 text-[8px] font-mono font-bold uppercase rounded border border-rose-200">
                          Level-5 Clearance
                        </span>
                      </div>

                      {/* Content */}
                      <div className="space-y-4 text-slate-700 text-xs sm:text-sm leading-relaxed">
                        <p className="font-bold text-slate-900">
                          Dear {doctorName},
                        </p>
                        <p>
                          Our security dispatch registry intercepted an active request to log into the **HealthGuard Clinical Suite** under your clinical profile credentials.
                        </p>
                        <p className="p-3 bg-blue-50 border border-blue-100 text-blue-800 text-xs rounded-xl font-medium">
                          🔔 <strong>Browser Session Context:</strong> Localhost Dev / Cloud Sandbox Ingress. Connection verified stable and encrypted with RSA-2048 keys.
                        </p>
                        <p>
                          To grant complete access to active patient dashboards, biometrics streaming channels, and predictive digital prescription records, please authorize this browser session immediately:
                        </p>
                      </div>

                      {/* Secure Credential Verification Form */}
                      <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-sm text-left">
                        <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                          <Lock className="text-emerald-600" size={16} />
                          <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">
                            Clinical Credential Verification
                          </span>
                        </div>

                        <div className="space-y-3">
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-600 block">Verify Registered Clinical Email</label>
                            <div className="relative">
                              <Mail className="absolute left-3 top-2.5 text-slate-400" size={14} />
                              <input 
                                type="email" 
                                value={verifyGmailEmail}
                                onChange={(e) => setVerifyGmailEmail(e.target.value)}
                                placeholder="clinician@healthguard.gov"
                                className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50"
                                required
                              />
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-600 block">Enter Clinician Access Passphrase</label>
                            <div className="relative">
                              <Lock className="absolute left-3 top-2.5 text-slate-400" size={14} />
                              <input 
                                type="password" 
                                value={verifyGmailPassword}
                                onChange={(e) => setVerifyGmailPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                required
                              />
                            </div>
                          </div>

                          {verifyGmailError && (
                            <span className="text-[10px] text-rose-600 font-bold block leading-normal bg-rose-50 border border-rose-100 p-2 rounded-lg">
                              ⚠ {verifyGmailError}
                            </span>
                          )}

                          <button
                            onClick={() => {
                              setVerifyGmailError("");
                              const inputEmail = verifyGmailEmail.trim().toLowerCase();
                              const inputPassword = verifyGmailPassword;

                              if (!inputEmail || !inputPassword) {
                                setVerifyGmailError("Please provide both your clinical email and password.");
                                return;
                              }

                              const expectedEmail = pendingGmailVerificationUser.email.toLowerCase();
                              const matchedUser = users.find(u => u.email.toLowerCase() === expectedEmail && u.role === UserRole.DOCTOR) ||
                                                  INITIAL_USERS.find(u => u.email.toLowerCase() === expectedEmail && u.role === UserRole.DOCTOR);

                              if (!matchedUser) {
                                setVerifyGmailError("Account profile could not be retrieved from the clinical security directory.");
                                return;
                              }

                              if (inputEmail !== expectedEmail) {
                                setVerifyGmailError("Email address does not match this clinical verification request.");
                                return;
                              }

                              const expectedPassword = matchedUser.password || "password123";
                              if (inputPassword !== expectedPassword) {
                                setVerifyGmailError("Incorrect passphrase. Please verify your registered credentials.");
                                return;
                              }

                              // Successfully authenticate!
                              setCurrentUser(pendingGmailVerificationUser);
                              setPendingGmailVerificationUser(null);
                              setSelectedGmailId(null);
                              setVerifyGmailPassword("");
                              alert(`Security Authorization verified for ${doctorName}! Access granted to National Registry Dashboard.`);
                            }}
                            className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl transition-all shadow-md shadow-emerald-500/10 cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <Shield size={14} />
                            <span>Verify Identity & Launch Portal ➔</span>
                          </button>
                        </div>
                      </div>

                      {/* Fallback code form */}
                      <div className="pt-4 border-t border-slate-200/50 space-y-3">
                        <div className="flex justify-between items-center flex-wrap gap-2 text-left">
                          <div>
                            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">Single Sign-On SSO Passcode</span>
                            <span className="font-mono text-xs text-slate-600 block">Use this backup authentication token inside your login form.</span>
                          </div>
                          <div className="px-3 py-1.5 bg-slate-100 rounded-lg border border-slate-200 font-mono font-black text-xs text-slate-800">
                            HG-98421
                          </div>
                        </div>

                        {/* Interactive Verification Fallback Box */}
                        <div className="p-3 bg-white rounded-xl border border-slate-200/80 flex gap-2">
                          <input 
                            id="sso-code-input"
                            type="text"
                            placeholder="Enter security code (HG-98421)..."
                            className="flex-1 px-3 py-1.5 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
                          />
                          <button
                            onClick={() => {
                              const inputEl = document.getElementById("sso-code-input") as HTMLInputElement;
                              if (inputEl?.value.trim().toUpperCase() === "HG-98421") {
                                if (!verifyGmailPassword) {
                                  alert("Please enter your clinician access passphrase in the form above first to authenticate this backup SSO code.");
                                  return;
                                }
                                
                                const expectedEmail = pendingGmailVerificationUser.email.toLowerCase();
                                const matchedUser = users.find(u => u.email.toLowerCase() === expectedEmail && u.role === UserRole.DOCTOR) ||
                                                    INITIAL_USERS.find(u => u.email.toLowerCase() === expectedEmail && u.role === UserRole.DOCTOR);
                                const expectedPassword = matchedUser?.password || "password123";

                                if (verifyGmailPassword !== expectedPassword) {
                                  alert("Incorrect passphrase entered in the main form! Please check your credentials.");
                                  return;
                                }

                                setCurrentUser(pendingGmailVerificationUser);
                                setPendingGmailVerificationUser(null);
                                setSelectedGmailId(null);
                                setVerifyGmailPassword("");
                                alert(`Security SSO Passcode verified for ${doctorName}! Access granted to National Registry Dashboard.`);
                              } else {
                                alert("Invalid SSO code entered! Please check the passcode and try again.");
                              }
                            }}
                            className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold rounded-lg transition-colors cursor-pointer"
                          >
                            Verify Code
                          </button>
                        </div>
                      </div>

                      {/* Safety Footer */}
                      <p className="text-[10px] text-slate-400 leading-normal text-center">
                        Securely generated by HealthGuard Government Identity and Access Services (GIAS). If you did not initiate this authorization, immediately revoke this session threat.
                      </p>
                    </div>
                  ) : (
                    // DUMMY EMAIL TEXT
                    <div className="text-slate-700 text-xs sm:text-sm max-w-xl mx-auto space-y-4 font-sans leading-relaxed">
                      <p>{activeEmail?.body}</p>
                      <p className="text-slate-400 pt-12 border-t border-slate-100 text-xs">
                        This is a simulated email in the sandbox medical dashboard environment.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    );
  }

  // Render Role Dashboard
  if (currentUser) {
    switch (currentUser.role) {
      case UserRole.PATIENT:
        return (
          <PatientPortal 
            profile={currentUser.profile || INITIAL_USERS[0].profile}
            name={currentUser.name}
            hospitals={hospitals}
            ambulances={ambulances}
            onLogOut={handleLogOut}
            doctors={doctors}
            appointments={appointments}
            onUpdateAppointments={setAppointments}
          />
        );
      case UserRole.HOSPITAL:
        return (
          <HospitalPortal 
            hospitals={hospitals}
            ambulances={ambulances}
            onLogOut={handleLogOut}
            onUpdateHospital={(updated) => {
              setHospitals(prev => prev.map(h => h.id === updated.id ? updated : h));
            }}
            doctors={doctors}
            onUpdateDoctors={setDoctors}
            appointments={appointments}
            onUpdateAppointments={setAppointments}
          />
        );
      case UserRole.PHARMACY:
        return (
          <PharmacyPortal 
            inventory={pharmacyInventory}
            requests={hospitalRequests}
            onLogOut={handleLogOut}
            onUpdateInventory={setPharmacyInventory}
            onUpdateRequests={setHospitalRequests}
          />
        );
      case UserRole.DOCTOR:
        const defaultDoctor = doctors[0] || { id: "doc-1", name: "Dr. Robert Miller", specialty: "General Physician", availability: "Available", department: "General Medicine", hospitalId: "hospital-1" };
        return (
          <DoctorPortal 
            doctorProfile={currentUser.profile || defaultDoctor}
            hospitals={hospitals}
            appointments={appointments}
            onUpdateAppointments={setAppointments}
            onLogOut={handleLogOut}
          />
        );
      case UserRole.GOVERNMENT:
        return (
          <GovernmentPortal 
            hospitals={hospitals}
            hotspots={hotspots}
            reports={govReports}
            onLogOut={handleLogOut}
            onUpdateHotspots={setHotspots}
            onUpdateReports={setGovReports}
          />
        );
      default:
        return <LandingPage onSelectRole={handleSelectRole} />;
    }
  }

  // Render Auth Screen
  if (selectedRole !== null) {
    // 1. Profile Selection Screen for Doctors with multiple profiles
    if (selectedRole === UserRole.DOCTOR && profilesToSelect) {
      const { user, profiles } = profilesToSelect;
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
          <div className="w-full max-w-md bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
            {/* Header */}
            <div className="p-6 bg-cyan-950 text-cyan-300 space-y-1 text-center relative">
              <button 
                onClick={() => setProfilesToSelect(null)}
                className="absolute top-6 left-6 text-white hover:opacity-80 transition-opacity"
              >
                <ArrowLeft size={20} />
              </button>
              <Shield size={36} className="mx-auto text-white mb-2 animate-pulse" />
              <h3 className="text-lg font-bold text-white tracking-tight">Select Doctor Profile</h3>
              <p className="text-xs opacity-90 leading-normal max-w-xs mx-auto">
                Multiple clinical profiles are associated with your account email <span className="font-mono font-bold text-white">{user.email}</span>.
              </p>
            </div>

            {/* List of profiles */}
            <div className="p-6 space-y-6">
              <p className="text-xs text-slate-500 leading-normal">
                Please choose the profile you wish to log into for this clinical session:
              </p>

              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {profiles.map((doc) => {
                  const hospitalName = hospitals.find(h => h.id === doc.hospitalId)?.name || "Metro Wellness Hospital";
                  return (
                    <button
                      key={doc.id}
                      onClick={() => {
                        // Associate chosen profile and move to Gmail Verification
                        const updatedUser = { ...user, name: doc.name, profile: doc };
                        setPendingGmailVerificationUser(updatedUser);
                        setSelectedGmailId(null);
                        setProfilesToSelect(null);
                      }}
                      className="w-full text-left p-4 bg-slate-50 hover:bg-cyan-50 border border-slate-100 hover:border-cyan-200 rounded-2xl transition-all flex items-start gap-3 group cursor-pointer"
                    >
                      <div className="w-10 h-10 bg-cyan-100 text-cyan-800 font-bold rounded-xl flex items-center justify-center text-lg shrink-0 group-hover:scale-105 transition-transform">
                        👨‍⚕️
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-sans font-bold text-xs text-slate-900 group-hover:text-cyan-800 transition-colors truncate">
                            {doc.name}
                          </span>
                          <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full ${
                            doc.availability === 'Available' ? 'bg-emerald-100 text-emerald-800' :
                            doc.availability === 'Busy' ? 'bg-amber-100 text-amber-800' :
                            doc.availability === 'In Surgery' ? 'bg-rose-100 text-rose-800' : 'bg-slate-100 text-slate-800'
                          }`}>
                            {doc.availability}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-600 block mt-0.5 font-medium">
                          {doc.specialty} — {doc.department}
                        </span>
                        <span className="text-[10px] text-slate-400 block font-mono mt-0.5 truncate">
                          🏢 {hospitalName}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-between">
                <button
                  onClick={() => setProfilesToSelect(null)}
                  className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 2. Secure Forgot Password Screen for Doctors
    if (selectedRole === UserRole.DOCTOR && showForgotPassword) {
      const roleMeta = {
        title: "Secure Password Recovery",
        desc: "Verifying credentials with the clinical security directory.",
        color: "bg-cyan-950 text-cyan-300"
      };

      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
          <div className="w-full max-w-md bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
            {/* Header */}
            <div className={`p-6 ${roleMeta.color} space-y-1 relative`}>
              <button 
                onClick={() => {
                  setShowForgotPassword(false);
                  setForgotPasswordError("");
                }}
                className="absolute top-6 left-6 text-white hover:opacity-80 transition-opacity"
              >
                <ArrowLeft size={20} />
              </button>
              <div className="text-center">
                <Lock size={36} className="mx-auto text-white mb-2 animate-pulse" />
                <h3 className="text-lg font-bold text-white tracking-tight">{roleMeta.title}</h3>
                <p className="text-xs opacity-90 leading-normal max-w-xs mx-auto">{roleMeta.desc}</p>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {forgotPasswordStep === 'email' && (
                <form onSubmit={(e) => {
                  e.preventDefault();
                  setForgotPasswordError("");
                  const targetEmail = forgotPasswordEmail.trim().toLowerCase();
                  const matchedUser = users.find(u => u.email.toLowerCase() === targetEmail && u.role === UserRole.DOCTOR);
                  if (matchedUser) {
                    setForgotPasswordUser(matchedUser);
                    // Generate code
                    const generatedCode = Math.floor(100000 + Math.random() * 900000).toString();
                    setForgotPasswordCode(generatedCode);
                    setForgotPasswordStep('verify');
                  } else {
                    setForgotPasswordError("This email address is not registered as a doctor in our directory.");
                  }
                }} className="space-y-4">
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Enter your registered clinical email to receive a secure recovery verification code:
                  </p>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 block">Registered Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 text-slate-400" size={16} />
                      <input 
                        type="email" 
                        value={forgotPasswordEmail}
                        onChange={(e) => setForgotPasswordEmail(e.target.value)}
                        placeholder="doctor@healthguard.com"
                        className="w-full pl-10 pr-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required
                      />
                    </div>
                  </div>

                  {forgotPasswordError && (
                    <span className="text-[10px] text-rose-600 font-bold block">
                      ⚠ {forgotPasswordError}
                    </span>
                  )}

                  <button 
                    type="submit"
                    className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-xs transition-colors cursor-pointer"
                  >
                    Request Verification Code
                  </button>
                </form>
              )}

              {forgotPasswordStep === 'verify' && (
                <div className="space-y-4">
                  {/* Simulated SMS/Email Gateway message banner */}
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl space-y-2">
                    <div className="flex items-center gap-2 text-amber-800 font-bold text-xs">
                      <span>📡 SECURITY GATEWAY INTERCEPT</span>
                    </div>
                    <p className="text-[11px] text-amber-700 leading-relaxed font-mono">
                      [MOCK SMS TRANSMISSION SUCCESS]
                      <br />
                      To: {forgotPasswordUser?.name}
                      <br />
                      Recovery Passcode: <span className="font-extrabold text-slate-900 bg-amber-100 px-2 py-0.5 rounded border border-amber-300">{forgotPasswordCode}</span>
                    </p>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed">
                    A security verification code has been dispatched to your profile's registered endpoint. Please input the code below to proceed:
                  </p>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 block">Verification Code</label>
                    <input 
                      type="text" 
                      value={forgotPasswordInputCode}
                      onChange={(e) => setForgotPasswordInputCode(e.target.value)}
                      placeholder="Enter code..."
                      className="w-full px-4 py-2.5 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono text-center tracking-widest text-lg font-bold"
                      maxLength={6}
                      required
                    />
                  </div>

                  {forgotPasswordError && (
                    <span className="text-[10px] text-rose-600 font-bold block">
                      ⚠ {forgotPasswordError}
                    </span>
                  )}

                  <button 
                    onClick={() => {
                      if (forgotPasswordInputCode.trim() === forgotPasswordCode) {
                        setForgotPasswordError("");
                        setForgotPasswordStep('newPassword');
                      } else {
                        setForgotPasswordError("Incorrect verification code. Please check the intercept logs.");
                      }
                    }}
                    className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-xs transition-colors cursor-pointer"
                  >
                    Verify Code
                  </button>
                </div>
              )}

              {forgotPasswordStep === 'newPassword' && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Establish a secure new passphrase for your HealthGuard clinician account:
                  </p>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 block">New Passphrase</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 text-slate-400" size={16} />
                      <input 
                        type="password" 
                        value={forgotPasswordNewPass}
                        onChange={(e) => setForgotPasswordNewPass(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 block">Confirm Passphrase</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 text-slate-400" size={16} />
                      <input 
                        type="password" 
                        value={forgotPasswordConfirmPass}
                        onChange={(e) => setForgotPasswordConfirmPass(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required
                      />
                    </div>
                  </div>

                  {forgotPasswordError && (
                    <span className="text-[10px] text-rose-600 font-bold block">
                      ⚠ {forgotPasswordError}
                    </span>
                  )}

                  <button 
                    onClick={() => {
                      setForgotPasswordError("");
                      if (!forgotPasswordNewPass || !forgotPasswordConfirmPass) {
                        setForgotPasswordError("Please fill in both password fields.");
                        return;
                      }
                      if (forgotPasswordNewPass !== forgotPasswordConfirmPass) {
                        setForgotPasswordError("Passwords do not match.");
                        return;
                      }
                      if (forgotPasswordNewPass.length < 6) {
                        setForgotPasswordError("Password must be at least 6 characters.");
                        return;
                      }

                      // Successfully update the user's password in state
                      setUsers(prevUsers => {
                        return prevUsers.map(u => {
                          if (u.email.toLowerCase() === forgotPasswordEmail.trim().toLowerCase() && u.role === UserRole.DOCTOR) {
                            return { ...u, password: forgotPasswordNewPass };
                          }
                          return u;
                        });
                      });

                      // Set email/password fields in main screen so they are filled in
                      setEmail(forgotPasswordEmail);
                      setPassword(forgotPasswordNewPass);
                      setForgotPasswordStep('success');
                    }}
                    className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-xs transition-colors cursor-pointer"
                  >
                    Update & Save Passphrase
                  </button>
                </div>
              )}

              {forgotPasswordStep === 'success' && (
                <div className="space-y-4 text-center">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto text-lg font-black">
                    ✓
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">Passphrase Updated Successfully</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Your new clinician access passphrase is live on the HealthGuard directory. You may now sign in using your updated credentials.
                  </p>
                  <button 
                    onClick={() => {
                      setShowForgotPassword(false);
                      setForgotPasswordError("");
                    }}
                    className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs transition-colors cursor-pointer"
                  >
                    Return to Sign In
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    const roleMeta = {
      [UserRole.PATIENT]: { title: "Patient Gateway", desc: "Access symptom checkers and clinical report evaluators.", color: "bg-emerald-950 text-emerald-300" },
      [UserRole.DOCTOR]: { title: "Doctor Gateway", desc: "Access assigned patients, edit clinical notes and digital prescriptions.", color: "bg-cyan-950 text-cyan-300" },
      [UserRole.HOSPITAL]: { title: "Hospital Command Hub", desc: "Manage clinic triage registries and Oxygen manifolds.", color: "bg-indigo-950 text-indigo-300" },
      [UserRole.PHARMACY]: { title: "Pharmacy Supply Portal", desc: "Control therapeutic batch inventories and restocking.", color: "bg-amber-950 text-amber-300" },
      [UserRole.GOVERNMENT]: { title: "Public Health Command", desc: "Review state outbreak heat maps and metrics.", color: "bg-rose-950 text-rose-300" },
    }[selectedRole];

    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
        <div className="w-full max-w-md bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
          {/* Header */}
          <div className={`p-6 ${roleMeta.color} space-y-1 relative`}>
            <button 
              onClick={() => setSelectedRole(null)}
              className="absolute top-6 left-6 text-white hover:opacity-80 transition-opacity"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="text-center">
              <Shield size={36} className="mx-auto text-white mb-2" />
              <h3 className="text-lg font-bold text-white tracking-tight">{roleMeta.title}</h3>
              <p className="text-xs opacity-90 leading-normal max-w-xs mx-auto">{roleMeta.desc}</p>
            </div>
          </div>

          {/* Form */}
          <div className="p-6 space-y-6">
            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authMode === "register" && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 block">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 text-slate-400" size={16} />
                      <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full pl-10 pr-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required
                      />
                    </div>
                  </div>

                  {selectedRole === UserRole.DOCTOR && (
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700 block">Specialty</label>
                        <select
                          value={doctorSpecialty}
                          onChange={(e) => {
                            setDoctorSpecialty(e.target.value);
                            const specialtyToDept: Record<string, string> = {
                              "Cardiologist": "Cardiology",
                              "Pulmonologist": "Pulmonology",
                              "Pediatrician": "Pediatrics",
                              "Dermatologist": "Dermatology",
                              "Neurologist": "Neurology",
                              "General Physician": "General Medicine"
                            };
                            if (specialtyToDept[e.target.value]) {
                              setDoctorDepartment(specialtyToDept[e.target.value]);
                            }
                          }}
                          className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                        >
                          <option value="General Physician">General Physician</option>
                          <option value="Cardiologist">Cardiologist</option>
                          <option value="Pulmonologist">Pulmonologist</option>
                          <option value="Pediatrician">Pediatrician</option>
                          <option value="Dermatologist">Dermatologist</option>
                          <option value="Neurologist">Neurologist</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-700 block">Department</label>
                        <input 
                          type="text"
                          value={doctorDepartment}
                          onChange={(e) => setDoctorDepartment(e.target.value)}
                          placeholder="E.g. General Medicine"
                          className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          required
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">Secure Identity Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 text-slate-400" size={16} />
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="E.g. user@healthguard.com"
                    className="w-full pl-10 pr-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-semibold text-slate-700 block">Access Passphrase</label>
                  {selectedRole === UserRole.DOCTOR && authMode === 'login' && (
                    <button
                      type="button"
                      onClick={() => {
                        setShowForgotPassword(true);
                        setForgotPasswordStep('email');
                        setForgotPasswordEmail(email);
                        setForgotPasswordError("");
                      }}
                      className="text-[10px] text-indigo-600 font-bold hover:underline cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 text-slate-400" size={16} />
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>
              </div>

              {authError && (
                <span className="text-[10px] text-rose-600 font-bold leading-normal block">
                  ⚠ {authError}
                </span>
              )}

              <button 
                type="submit"
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-xs transition-colors flex items-center justify-center gap-2"
              >
                {authMode === 'login' ? <LogIn size={14} /> : <PlusCircle size={14} />}
                {authMode === 'login' ? "Secure Sign In" : "Register Credentials"}
              </button>
            </form>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-slate-100"></div>
              <span className="flex-shrink mx-4 text-[10px] text-slate-400 font-mono uppercase tracking-wider">or Sandbox Testing</span>
              <div className="flex-grow border-t border-slate-100"></div>
            </div>

            {/* Sandbox Developer Bypass Button */}
            {selectedRole === UserRole.DOCTOR ? (
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block text-center">
                  Quick-Select Doctor Profile (All Accounts Supported)
                </label>
                <div className="relative">
                  <select 
                    onChange={(e) => {
                      if (e.target.value) {
                        handleDoctorDemoBypass(e.target.value);
                      }
                    }}
                    defaultValue=""
                    className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-slate-700 font-semibold text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all cursor-pointer shadow-sm"
                  >
                    <option value="" disabled>-- Click to select & log in as doctor --</option>
                    {doctors.map(doc => {
                      const matchedUser = users.find(u => u.name === doc.name && u.role === UserRole.DOCTOR);
                      const emailAddress = matchedUser?.email || `${doc.name.toLowerCase().replace("dr. ", "").replace(/[^a-z0-9]/g, "")}@healthguard.com`;
                      return (
                        <option key={doc.id} value={emailAddress}>
                          {doc.name} — {doc.specialty} ({doc.department})
                        </option>
                      );
                    })}
                  </select>
                </div>
              </div>
            ) : (
              <button 
                onClick={handleDemoBypass}
                className="w-full py-3 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 text-indigo-700 font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-2 shadow-sm shadow-indigo-50"
              >
                <Activity size={14} className="animate-pulse" />
                Sandbox One-Click Demo Bypass
              </button>
            )}

            <div className="text-center">
              <button 
                onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
                className="text-xs text-indigo-600 font-semibold hover:underline"
              >
                {authMode === 'login' ? "Create a clinical role profile" : "Already have a clinical profile? Sign In"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default: Landing Page
  return <LandingPage onSelectRole={handleSelectRole} />;
}
