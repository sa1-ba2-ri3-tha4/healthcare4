import { Hospital, Ambulance, DiseaseHotspot, PharmacyInventoryItem, HospitalRequest, GovernmentReport, UserAccount, UserRole, Doctor } from "./types";

export const INITIAL_USERS: UserAccount[] = [
  {
    id: "user-patient-1",
    email: "patient@healthguard.com",
    role: UserRole.PATIENT,
    name: "John Doe",
    avatar: "👤",
    password: "password123",
    profile: {
      id: "patient-1",
      age: 34,
      gender: "Male",
      bloodGroup: "O+",
      phone: "+1 (555) 019-2834",
      medicalHistory: ["Mild Asthma", "Seasonal Dust Allergy"],
      allergies: ["Penicillin", "Peanuts"],
      vaccinations: [
        { name: "COVID-19 Booster", date: "2025-11-12" },
        { name: "Influenza Vaccine", date: "2025-10-05" },
        { name: "Tetanus Shot", date: "2024-03-22" }
      ],
      aiScore: 84
    }
  },
  {
    id: "user-hospital-1",
    email: "hospital@healthguard.com",
    role: UserRole.HOSPITAL,
    name: "Metro Wellness General",
    avatar: "🏥",
    password: "password123"
  },
  {
    id: "user-pharmacy-1",
    email: "pharmacy@healthguard.com",
    role: UserRole.PHARMACY,
    name: "Apex Central Pharma",
    avatar: "💊",
    password: "password123"
  },
  {
    id: "user-doctor-1",
    email: "doctor@healthguard.com",
    role: UserRole.DOCTOR,
    name: "Dr. Robert Miller",
    avatar: "👨‍⚕️",
    password: "password123",
    profile: {
      id: "doc-1",
      name: "Dr. Robert Miller",
      specialty: "General Physician",
      availability: "Available",
      department: "General Medicine",
      hospitalId: "hospital-1"
    }
  },
  {
    id: "user-doctor-2",
    email: "clara@healthguard.com",
    role: UserRole.DOCTOR,
    name: "Dr. Clara Oswald",
    avatar: "👩‍⚕️",
    password: "password123",
    profile: {
      id: "doc-2",
      name: "Dr. Clara Oswald",
      specialty: "Cardiologist",
      availability: "In Surgery",
      department: "Cardiology",
      hospitalId: "hospital-1"
    }
  },
  {
    id: "user-doctor-3",
    email: "susan@healthguard.com",
    role: UserRole.DOCTOR,
    name: "Dr. Susan Foreman",
    avatar: "👩‍⚕️",
    password: "password123",
    profile: {
      id: "doc-3",
      name: "Dr. Susan Foreman",
      specialty: "Pulmonologist",
      availability: "On Leave",
      department: "Pulmonology",
      hospitalId: "hospital-1"
    }
  },
  {
    id: "user-doctor-4",
    email: "martha@healthguard.com",
    role: UserRole.DOCTOR,
    name: "Dr. Martha Jones",
    avatar: "👩‍⚕️",
    password: "password123",
    profile: {
      id: "doc-4",
      name: "Dr. Martha Jones",
      specialty: "Pediatrician",
      availability: "Available",
      department: "Pediatrics",
      hospitalId: "hospital-2"
    }
  },
  {
    id: "user-doctor-5",
    email: "donna@healthguard.com",
    role: UserRole.DOCTOR,
    name: "Dr. Donna Noble",
    avatar: "👩‍⚕️",
    password: "password123",
    profile: {
      id: "doc-5",
      name: "Dr. Donna Noble",
      specialty: "Dermatologist",
      availability: "Available",
      department: "Dermatology",
      hospitalId: "hospital-2"
    }
  },
  {
    id: "user-doctor-6",
    email: "amy@healthguard.com",
    role: UserRole.DOCTOR,
    name: "Dr. Amy Pond",
    avatar: "👩‍⚕️",
    password: "password123",
    profile: {
      id: "doc-6",
      name: "Dr. Amy Pond",
      specialty: "Neurologist",
      availability: "Busy",
      department: "Neurology",
      hospitalId: "hospital-2"
    }
  },
  {
    id: "user-doctor-7",
    email: "sarah@healthguard.com",
    role: UserRole.DOCTOR,
    name: "Dr. Sarah Jane",
    avatar: "👩‍⚕️",
    password: "password123",
    profile: {
      id: "doc-7",
      name: "Dr. Sarah Jane",
      specialty: "Cardiologist",
      availability: "Available",
      department: "Cardiology",
      hospitalId: "hospital-3"
    }
  },
  {
    id: "user-doctor-8",
    email: "rory@healthguard.com",
    role: UserRole.DOCTOR,
    name: "Dr. Rory Williams",
    avatar: "👨‍⚕️",
    password: "password123",
    profile: {
      id: "doc-8",
      name: "Dr. Rory Williams",
      specialty: "General Physician",
      availability: "Available",
      department: "General Medicine",
      hospitalId: "hospital-3"
    }
  },
  {
    id: "user-doctor-9",
    email: "river@healthguard.com",
    role: UserRole.DOCTOR,
    name: "Dr. River Song",
    avatar: "👩‍⚕️",
    password: "password123",
    profile: {
      id: "doc-9",
      name: "Dr. River Song",
      specialty: "Neurologist",
      availability: "In Surgery",
      department: "Neurology",
      hospitalId: "hospital-3"
    }
  },
  {
    id: "user-government-1",
    email: "gov@healthguard.com",
    role: UserRole.GOVERNMENT,
    name: "National Health Department",
    avatar: "🏛",
    password: "password123"
  }
];

export const INITIAL_HOSPITALS: Hospital[] = [
  {
    id: "hospital-1",
    name: "Metro Wellness General Hospital",
    city: "Metro City Central",
    distance: "0.8 km",
    waitingTime: 12,
    availableBeds: 45,
    icuBeds: 8,
    oxygenCylinders: 120,
    rating: 4.8,
    bloodBank: { "O+": 24, "O-": 6, "A+": 18, "A-": 4, "B+": 15, "B-": 3, "AB+": 9, "AB-": 2 },
    medicines: [
      { name: "Amoxicillin 500mg", stock: 150, price: 12.50, genericAlternative: "Amoxil 500" },
      { name: "Paracetamol 650mg", stock: 400, price: 3.20, genericAlternative: "Crocin 650" },
      { name: "Ibuprofen 400mg", stock: 80, price: 5.40, genericAlternative: "Advil 400" },
      { name: "Metformin 500mg", stock: 200, price: 8.90, genericAlternative: "Glucophage 500" }
    ],
    ambulanceStatus: "available"
  },
  {
    id: "hospital-2",
    name: "City Central Clinical Center",
    city: "Metro City Downtown",
    distance: "2.4 km",
    waitingTime: 28,
    availableBeds: 18,
    icuBeds: 3,
    oxygenCylinders: 45,
    rating: 4.2,
    bloodBank: { "O+": 12, "O-": 2, "A+": 8, "A-": 1, "B+": 9, "B-": 0, "AB+": 5, "AB-": 1 },
    medicines: [
      { name: "Amoxicillin 500mg", stock: 45, price: 13.10, genericAlternative: "Amoxil 500" },
      { name: "Paracetamol 650mg", stock: 120, price: 3.50, genericAlternative: "Crocin 650" },
      { name: "Atorvastatin 20mg", stock: 110, price: 18.50, genericAlternative: "Lipitor 20" }
    ],
    ambulanceStatus: "available"
  },
  {
    id: "hospital-3",
    name: "St. Jude Heart & Emergency Institute",
    city: "Metro City North",
    distance: "4.1 km",
    waitingTime: 6,
    availableBeds: 92,
    icuBeds: 24,
    oxygenCylinders: 310,
    rating: 4.9,
    bloodBank: { "O+": 54, "O-": 12, "A+": 35, "A-": 8, "B+": 29, "B-": 6, "AB+": 16, "AB-": 4 },
    medicines: [
      { name: "Amoxicillin 500mg", stock: 350, price: 11.80, genericAlternative: "Amoxil 500" },
      { name: "Paracetamol 650mg", stock: 800, price: 2.90, genericAlternative: "Crocin 650" },
      { name: "Ibuprofen 400mg", stock: 240, price: 4.80, genericAlternative: "Advil 400" },
      { name: "Insulin Glargine 100 U/mL", stock: 95, price: 45.00, genericAlternative: "Lantus SoloStar" }
    ],
    ambulanceStatus: "all_busy"
  }
];

export const INITIAL_AMBULANCES: Ambulance[] = [
  {
    id: "amb-1",
    driverName: "Marcus Vance",
    phone: "+1 (555) 911-4021",
    status: "available",
    eta: "4 mins",
    liveLocation: "5th Avenue Intersection",
    hospitalId: "hospital-1"
  },
  {
    id: "amb-2",
    driverName: "Sarah Jenkins",
    phone: "+1 (555) 911-4022",
    status: "busy",
    eta: "14 mins",
    liveLocation: "Expressway Exit 14",
    hospitalId: "hospital-1"
  },
  {
    id: "amb-3",
    driverName: "David Croft",
    phone: "+1 (555) 911-4033",
    status: "available",
    eta: "7 mins",
    liveLocation: "Northway Boulevard",
    hospitalId: "hospital-3"
  }
];

export const INITIAL_HOTSPOTS: DiseaseHotspot[] = [
  { id: "hot-1", district: "Downtown Sector B", disease: "Dengue", severity: "High", casesCount: 142, coordinates: { x: 30, y: 40 } },
  { id: "hot-2", district: "Waterfront Slums", disease: "COVID-19", severity: "Critical", casesCount: 388, coordinates: { x: 75, y: 30 } },
  { id: "hot-3", district: "East Industrial Girdle", disease: "Cholera", severity: "High", casesCount: 64, coordinates: { x: 45, y: 65 } },
  { id: "hot-4", district: "Northern Heights", disease: "Viral Fever", severity: "Medium", casesCount: 115, coordinates: { x: 60, y: 15 } },
  { id: "hot-5", district: "Westside Suburbs", disease: "Malaria", severity: "Medium", casesCount: 48, coordinates: { x: 20, y: 55 } }
];

export const INITIAL_PHARMACY_INVENTORY: PharmacyInventoryItem[] = [
  { id: "med-1", name: "Amoxicillin 500mg", batchNumber: "AMX-2026-09A", quantity: 1850, expiry: "2027-09-15", manufacturer: "GlaxoSmithKline", price: 9.50, minAlertLevel: 200 },
  { id: "med-2", name: "Paracetamol 650mg", batchNumber: "PCM-2026-12C", quantity: 4500, expiry: "2028-06-30", manufacturer: "Cipla Healthcare", price: 1.80, minAlertLevel: 500 },
  { id: "med-3", name: "Ibuprofen 400mg", batchNumber: "IBU-2026-11B", quantity: 95, expiry: "2027-03-20", manufacturer: "Pfizer Inc.", price: 4.20, minAlertLevel: 150 }, // Low stock!
  { id: "med-4", name: "Metformin 500mg", batchNumber: "MET-2026-05F", quantity: 1200, expiry: "2028-01-10", manufacturer: "Merck KGaA", price: 6.70, minAlertLevel: 100 },
  { id: "med-5", name: "Atorvastatin 20mg", batchNumber: "ATV-2026-02H", quantity: 650, expiry: "2027-11-05", manufacturer: "Pfizer Inc.", price: 14.50, minAlertLevel: 75 },
  { id: "med-6", name: "Cetirizine 10mg", batchNumber: "CET-2026-01K", quantity: 80, expiry: "2026-09-01", manufacturer: "Sandoz Group", price: 2.10, minAlertLevel: 100 }, // Low Stock & expiring!
  { id: "med-7", name: "Albuterol Inhaler", batchNumber: "ALB-2026-07Y", quantity: 240, expiry: "2027-12-18", manufacturer: "Teve Pharmaceuticals", price: 28.00, minAlertLevel: 50 }
];

export const INITIAL_HOSPITAL_REQUESTS: HospitalRequest[] = [
  { id: "req-1", hospitalName: "Metro Wellness General Hospital", medicineName: "Amoxicillin 500mg", quantity: 100, date: "2026-07-05", status: "delivered" },
  { id: "req-2", hospitalName: "City Central Clinical Center", medicineName: "Atorvastatin 20mg", quantity: 50, date: "2026-07-06", status: "dispatched" },
  { id: "req-3", hospitalName: "St. Jude Heart & Emergency Institute", medicineName: "Ibuprofen 400mg", quantity: 200, date: "2026-07-07", status: "pending" }
];

export const INITIAL_REPORTS: GovernmentReport[] = [
  {
    id: "rep-1",
    title: "Q2 National Respiratory & Influenza Surge Audit",
    date: "2026-06-20",
    scope: "National",
    type: "Epidemiological Surveillance",
    summary: "Comprehensive monitoring across 300 clinical centres showed a 22% spike in viral respiratory admissions. Supply pipelines for Amoxicillin and acetaminophen are flagged for priority restocking ahead of late summer peak humidity."
  },
  {
    id: "rep-2",
    title: "District 4 Water Supply & Vector-Borne Threat Review",
    date: "2026-07-02",
    scope: "District 4 (Waterfront Zone)",
    type: "Monthly Outbreak Analysis",
    summary: "Identified 4 localized clusters of Dengue breeding zones corresponding to stagnant pooled water in Waterfront slums. Vector fogging and distribution of rapid diagnostic kits recommended immediately."
  },
  {
    id: "rep-3",
    title: "National Liquid Oxygen Logistics and Reserve Study",
    date: "2026-05-14",
    scope: "National",
    type: "Oxygen Logistics Audit",
    summary: "Audited mechanical and cylinder manifolds. Overall pressure reserves stand at 84% capacity. St. Jude Heart Center represents high ICU load risk and requires backup manifold upgrades."
  }
];

export const INITIAL_DOCTORS: Doctor[] = [
  // Hospital 1: Metro Wellness General Hospital
  { id: "doc-1", name: "Dr. Robert Miller", specialty: "General Physician", availability: "Available", department: "General Medicine", hospitalId: "hospital-1", email: "doctor@healthguard.com" },
  { id: "doc-2", name: "Dr. Clara Oswald", specialty: "Cardiologist", availability: "In Surgery", department: "Cardiology", hospitalId: "hospital-1", email: "doctor@healthguard.com" },
  { id: "doc-3", name: "Dr. Susan Foreman", specialty: "Pulmonologist", availability: "On Leave", department: "Pulmonology", hospitalId: "hospital-1", email: "doctor@healthguard.com" },
  
  // Hospital 2: City Central Clinical Center
  { id: "doc-4", name: "Dr. Martha Jones", specialty: "Pediatrician", availability: "Available", department: "Pediatrics", hospitalId: "hospital-2", email: "martha@healthguard.com" },
  { id: "doc-5", name: "Dr. Donna Noble", specialty: "Dermatologist", availability: "Available", department: "Dermatology", hospitalId: "hospital-2", email: "donna@healthguard.com" },
  { id: "doc-6", name: "Dr. Amy Pond", specialty: "Neurologist", availability: "Busy", department: "Neurology", hospitalId: "hospital-2", email: "amy@healthguard.com" },

  // Hospital 3: St. Jude Heart & Emergency Institute
  { id: "doc-7", name: "Dr. Sarah Jane", specialty: "Cardiologist", availability: "Available", department: "Cardiology", hospitalId: "hospital-3", email: "sarah@healthguard.com" },
  { id: "doc-8", name: "Dr. Rory Williams", specialty: "General Physician", availability: "Available", department: "General Medicine", hospitalId: "hospital-3", email: "rory@healthguard.com" },
  { id: "doc-9", name: "Dr. River Song", specialty: "Neurologist", availability: "In Surgery", department: "Neurology", hospitalId: "hospital-3", email: "river@healthguard.com" }
];

