import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json({ limit: '10mb' }));

const PORT = 3000;

// Lazy initialize Gemini client
let ai: GoogleGenAI | null = null;
function getGemini() {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not defined. AI features will fallback to smart rule-based mock responses.");
      return null;
    }
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return ai;
}

// AI Analysis Endpoint
app.post("/api/gemini/analyze", async (req, res) => {
  const { type, payload } = req.body;
  const gemini = getGemini();

  if (!gemini) {
    return res.json(getFallbackResponse(type, payload));
  }

  try {
    let prompt = "";
    if (type === 'symptom_checker') {
      prompt = `You are an expert medical AI diagnostic assistant. Analyze these symptoms: "${payload.symptoms}". 
Voice Input provided: "${payload.voiceText || 'None'}". 
Analyze them and return a JSON object with:
{
  "predictedDiseases": ["disease 1", "disease 2"],
  "explanation": "Detailed explanation...",
  "specialist": "Specialist category (e.g., Cardiologist, Dermatologist)",
  "firstAid": "First aid recommendations...",
  "emergencyLevel": "Low" | "Moderate" | "High" | "Critical",
  "recommendedHospitals": ["Hospital A", "Hospital B"]
}
Only return this JSON object. No other text, no markdown formatting blocks. Just the raw JSON.`;
    } else if (type === 'report_analyzer') {
      prompt = `You are an expert AI Medical Lab Report Analyzer. Analyze this medical report data/text: "${payload.reportText}".
Identify abnormal values, disease risks, general health summary, and doctor recommendation.
Return a JSON object with:
{
  "summary": "General summary of the report...",
  "abnormalValues": [
    {"parameter": "Hemoglobin", "value": "10 g/dL", "status": "Low", "reference": "12-16 g/dL", "explanation": "Indicates mild anemia."}
  ],
  "diseaseRisks": ["Risk A", "Risk B"],
  "recommendations": ["Recommendation 1", "Recommendation 2"]
}
Only return this JSON object. No other text, no markdown. Just raw JSON.`;
    } else if (type === 'prediction') {
      prompt = `You are a healthcare predictive analytics AI. Perform dynamic prediction for: "${payload.predictionType}" (e.g., medicine shortage, oxygen demand, blood demand, bed occupancy, waiting time, disease outbreak) with parameters: ${JSON.stringify(payload.params)}.
Return a JSON object with:
{
  "title": "Prediction Title",
  "prediction": "The core forecast/prediction...",
  "confidence": "92%",
  "factors": ["Factor 1", "Factor 2"],
  "recommendations": ["Step 1", "Step 2"],
  "forecastData": [{"label": "Week 1", "value": 45}, {"label": "Week 2", "value": 60}]
}
Only return this JSON object. No other text, no markdown. Just raw JSON.`;
    } else if (type === 'biometric_env_sync') {
      prompt = `You are an expert AI Biometric & Environmental Health Syncing Assistant. Combine the patient's biometric data, pre-existing medical history, allergies, and the current real-time environmental conditions to generate personalized preventive health recommendations, health risks, and workout modifications.

Patient Profile:
${JSON.stringify(payload.patientProfile)}

Patient Biometrics (from wearable):
${JSON.stringify(payload.biometrics)}

Environmental Conditions:
${JSON.stringify(payload.environment)}

Based on these inputs, analyze the patient's state and return a single, beautifully detailed JSON object with this EXACT structure (No markdown, no backticks, no wrapping other than the JSON itself):
{
  "healthScore": 85,
  "healthScoreExplanation": "Your biometrics and environment are well aligned...",
  "recommendations": [
    {
      "condition": "Asthma",
      "trigger": "High AQI & Pollen detected",
      "tips": [
        "Recommend avoiding outdoor exercise due to PM2.5 levels.",
        "Suggest indoor breathing exercises.",
        "Carry your inhaler."
      ],
      "severity": "High"
    }
  ],
  "workoutPlanner": {
    "activity": "Indoor Yoga & Stretching",
    "duration": 45,
    "caloriesTarget": 350,
    "waterIntakeGoal": 2500,
    "recoveryTips": [
      "Incorporate light foam rolling to reduce muscle tightness.",
      "Rehydrate with electrolyte-rich water."
    ]
  },
  "medicationReminders": [
    {
      "name": "Carry Inhaler",
      "reason": "Pollen count is High today",
      "action": "Ensure inhaler is in your bag before stepping outside."
    }
  ],
  "riskPredictions": [
    {
      "riskName": "Asthma Attack Risk",
      "score": 75,
      "severity": "High",
      "prevention": "Stay indoors, run an air purifier, and avoid high-exertion activities."
    }
  ],
  "notifications": [
    "AQI Alert: Current Air Quality is Unhealthy (152). Consider indoor activities.",
    "Pollen Alert: High grass pollen counts detected today."
  ]
}
Only return this JSON object. No other text, no markdown. Just raw JSON.`;
    } else if (type === 'chat') {
      prompt = `You are a friendly, expert healthcare assistant chatbot. Answer the user's healthcare query: "${payload.message}". Keep it professional, empathetic, and clear.
Context:
The user is viewing their "Personal Health Environment Monitor".
Current Patient Profile: ${JSON.stringify(payload.patientProfile || {})}
Current Wearable Biometrics: ${JSON.stringify(payload.biometrics || {})}
Current Environmental Conditions: ${JSON.stringify(payload.environment || {})}
Last AI Sync Results: ${JSON.stringify(payload.syncData || {})}

Return a JSON object with:
{
  "reply": "Empathic, helpful response...",
  "followUps": ["Question 1?", "Question 2?"]
}
Only return this JSON object. No other text, no markdown. Just raw JSON.`;
    } else if (type === 'medical_reminders_ai') {
      prompt = `You are an expert AI preventive medicine advisor. Analyze this patient profile and generate customized medical screening and diagnostic test recommendations.

Patient Profile:
Name: ${payload.name}
Age: ${payload.age}
Gender: ${payload.gender}
Medical History: ${JSON.stringify(payload.medicalHistory || [])}
Allergies: ${JSON.stringify(payload.allergies || [])}

Generate a JSON object containing a list of customized preventive test recommendations based on the patient's age, gender, and clinical risks (e.g., if diabetic, suggest HbA1c, eye examination, kidney tests; if senior, bone density; if female aged 30+, Pap smear, etc.).

Return a JSON object with this EXACT structure (no other text, no markdown block wrappers, just the raw JSON):
{
  "healthPriorityScore": 82,
  "recommendations": [
    {
      "testName": "HbA1c Blood Glucose Test",
      "type": "Routine",
      "frequency": "Every 3 months",
      "priorityScore": 95,
      "importanceExplanation": "Critical to monitor long-term blood sugar levels for Type 2 Diabetes to avoid cardiovascular and renal complications.",
      "notes": "Fast for 8-12 hours before draw."
    }
  ]
}
Only return this JSON object. No other text, no markdown. Just raw JSON.`;
    } else {
      return res.status(400).json({ error: "Invalid type" });
    }

    const response = await gemini.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    const text = response.text || "{}";
    let cleanedText = text.trim();
    if (cleanedText.startsWith("```json")) {
      cleanedText = cleanedText.substring(7, cleanedText.length - 3).trim();
    } else if (cleanedText.startsWith("```")) {
      cleanedText = cleanedText.substring(3, cleanedText.length - 3).trim();
    }

    const parsed = JSON.parse(cleanedText);
    res.json(parsed);
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.json(getFallbackResponse(type, payload));
  }
});

// Fallback Mock Response Engine
function getFallbackResponse(type: string, payload: any) {
  if (type === 'symptom_checker') {
    const symptoms = (payload.symptoms || "").toLowerCase();
    if (symptoms.includes("cough") || symptoms.includes("fever") || symptoms.includes("throat")) {
      return {
        predictedDiseases: ["Acute Viral Upper Respiratory Infection (Common Cold)", "Influenza (Flu)"],
        explanation: "Symptoms indicate an infection of the upper respiratory tract. Given the fever and sore throat, the influenza virus is a strong possibility, though seasonal cold viruses are also common.",
        specialist: "General Physician / Pulmonologist",
        firstAid: "Stay well-hydrated, rest extensively, take acetaminophen/ibuprofen for fever reduction, and use warm saline water gargles for throat relief.",
        emergencyLevel: "Moderate",
        recommendedHospitals: ["City Central Hospital", "Metro Wellness Clinic"]
      };
    } else if (symptoms.includes("chest") || symptoms.includes("pain") || symptoms.includes("breath")) {
      return {
        predictedDiseases: ["Angina Pectoris", "Myocardial Infarction (Potential Cardiac Event)"],
        explanation: "Chest pressure or pain radiating to the left arm or neck, especially accompanied by shortness of breath, presents a high risk of an acute cardiac event and must be treated as an emergency.",
        specialist: "Interventional Cardiologist",
        firstAid: "Sit down and rest immediately. Take aspirin if recommended by a doctor. DO NOT exert physical energy. Seek immediate medical emergency activation.",
        emergencyLevel: "Critical",
        recommendedHospitals: ["St. Jude Heart Institute", "National Emergency Hospital"]
      };
    } else {
      return {
        predictedDiseases: ["General Fatigue / Mild Viral Syndrome", "Environmental Allergies"],
        explanation: "Your described symptoms are broad and mild, likely associated with body fatigue, low hydration, or seasonal allergens.",
        specialist: "Primary Care Physician",
        firstAid: "Increase daily water intake to 3L, maintain a balanced diet with vitamins, and monitor temperature or new symptoms.",
        emergencyLevel: "Low",
        recommendedHospitals: ["Community Care Clinic", "Grace General Hospital"]
      };
    }
  } else if (type === 'report_analyzer') {
    return {
      summary: "The analyzed blood panel indicates mild iron-deficiency anemia and slightly elevated cholesterol, but otherwise displays healthy renal, liver, and thyroid function indicators.",
      abnormalValues: [
        { parameter: "Hemoglobin", value: "10.8 g/dL", status: "Low", reference: "12.0 - 15.5 g/dL", explanation: "Low levels suggest lower oxygen-carrying capacity, typical of iron deficiency or fatigue." },
        { parameter: "Total Cholesterol", value: "225 mg/dL", status: "High", reference: "< 200 mg/dL", explanation: "Slightly elevated levels can raise long-term cardiovascular risks if left unmanaged." }
      ],
      diseaseRisks: ["Iron Deficiency Anemia (Moderate)", "Mild Hyperlipidemia (Low Risk)"],
      recommendations: [
        "Incorporate iron-rich foods (spinach, red meat, lentils) and Vitamin C to improve absorption.",
        "Reduce saturated trans fats and introduce 30 minutes of daily cardio exercise.",
        "Schedule a follow-up CBC (Complete Blood Count) in 6-8 weeks."
      ]
    };
  } else if (type === 'prediction') {
    const predType = payload.predictionType;
    if (predType === 'medicine') {
      return {
        title: "Medicine Inventory Shortage Forecast",
        prediction: "High shortage risk detected for Amoxicillin 500mg and Paracetamol 650mg over the next 14 days due to a seasonal 35% surge in respiratory flu cases.",
        confidence: "89%",
        factors: ["Seasonal temperature drop (+25% hospital admissions)", "Supplier delivery lead time delay of 4 days"],
        recommendations: ["Pre-order 250 units from alternate supplier Zenith Pharma", "Set automatic alert levels to 50 units"],
        forecastData: [
          { label: "Day 1", value: 120 },
          { label: "Day 4", value: 90 },
          { label: "Day 8", value: 55 },
          { label: "Day 12", value: 25 },
          { label: "Day 14", value: 8 }
        ]
      };
    } else if (predType === 'oxygen') {
      return {
        title: "Oxygen Cylinder Demand Prediction",
        prediction: "Stable oxygen consumption forecast with a minor 10% peak expected on Friday night during emergency admission hours.",
        confidence: "94%",
        factors: ["ICU occupancy stable at 75%", "Average emergency respiratory admissions steady at 4 per night"],
        recommendations: ["Ensure backup manifold is primed and pressurized", "Schedule regular refilling on Thursday afternoon"],
        forecastData: [
          { label: "Mon", value: 40 },
          { label: "Tue", value: 42 },
          { label: "Wed", value: 45 },
          { label: "Thu", value: 48 },
          { label: "Fri", value: 55 },
          { label: "Sat", value: 47 },
          { label: "Sun", value: 41 }
        ]
      };
    } else if (predType === 'blood') {
      return {
        title: "Blood Bank O+ and A- Demand Forecast",
        prediction: "Critical shortage of O-Negative (universal donor) blood units expected. Demand will exceed stock by 6 units due to upcoming scheduled orthopedic surgeries.",
        confidence: "91%",
        factors: ["2 major scheduled cardiovascular bypass surgeries", "Recent decline in walk-in blood donors by 15%"],
        recommendations: ["Launch an immediate community blood donation drive", "Request 5 units of O- from the State Blood Registry"],
        forecastData: [
          { label: "Day 1", value: 15 },
          { label: "Day 2", value: 12 },
          { label: "Day 3", value: 8 },
          { label: "Day 4", value: 4 },
          { label: "Day 5", value: 1 }
        ]
      };
    } else if (predType === 'outbreak') {
      return {
        title: "AI Outbreak Hotspot Prediction",
        prediction: "Dengue outbreak alert level elevated to MEDIUM in District 4 (Waterfront zone) for the upcoming 30 days due to heavy rainfall (+120mm) and high humidity.",
        confidence: "87%",
        factors: ["Mosquito larvae index increased by 40%", "Local temperature stable at stagnant warm 28°C"],
        recommendations: ["Initiate government larvicide spraying in Zone B", "Issue public health mosquito net advisories"],
        forecastData: [
          { label: "Week 1", value: 12 },
          { label: "Week 2", value: 24 },
          { label: "Week 3", value: 48 },
          { label: "Week 4", value: 85 }
        ]
      };
    } else if (predType === 'bed_occupancy') {
      return {
        title: "Bed Occupancy Prediction",
        prediction: "Bed occupancy is predicted to peak at 88% on Friday due to scheduled elective procedures and expected weekend triage inflows.",
        confidence: "92%",
        factors: ["Scheduled surgeries in orthopedics", "Typical weekend emergency triage profiles"],
        recommendations: ["Expedite eligible discharges by Thursday noon", "Defer non-urgent physical admissions"],
        forecastData: [
          { label: "Mon", value: 65 },
          { label: "Tue", value: 70 },
          { label: "Wed", value: 72 },
          { label: "Thu", value: 78 },
          { label: "Fri", value: 88 },
          { label: "Sat", value: 85 },
          { label: "Sun", value: 74 }
        ]
      };
    } else {
      return {
        title: "General Healthcare Metric Prediction",
        prediction: "Bed occupancy and queue waiting times are expected to stay balanced, with standard peak periods on Monday mornings.",
        confidence: "90%",
        factors: ["Consistent staffing rosters", "Normal referral inflows"],
        recommendations: ["Optimize shifts for peak hours (09:00 - 12:00)"],
        forecastData: [
          { label: "Mon", value: 75 },
          { label: "Tue", value: 65 },
          { label: "Wed", value: 60 },
          { label: "Thu", value: 62 },
          { label: "Fri", value: 68 }
        ]
      };
    }
  } else if (type === 'biometric_env_sync') {
    const biometrics = payload.biometrics || {};
    const environment = payload.environment || {};
    const patientProfile = payload.patientProfile || {};
    const history = patientProfile.medicalHistory || [];

    const hr = Number(biometrics.heartRate) || 72;
    const rhr = Number(biometrics.restingHeartRate) || 60;
    const bpSystolic = Number(biometrics.bloodPressureSystolic) || 120;
    const bpDiastolic = Number(biometrics.bloodPressureDiastolic) || 80;
    const spo2 = Number(biometrics.spo2) || 98;
    const temp = Number(biometrics.bodyTemperature) || 37.0;
    const sleep = Number(biometrics.sleepDuration) || 7.5;
    const stress = Number(biometrics.stressLevel) || 35;
    const steps = Number(biometrics.dailySteps) || 8000;
    const calories = Number(biometrics.caloriesBurned) || 2000;
    const exercise = Number(biometrics.exerciseDuration) || 30;

    const weather = environment.weather || "Clear";
    const envTemp = Number(environment.temperature) || 24;
    const humidity = Number(environment.humidity) || 50;
    const aqi = Number(environment.aqi) || 45;
    const uv = Number(environment.uvIndex) || 2;
    const pm25 = Number(environment.pm25) || 12;
    const pm10 = Number(environment.pm10) || 20;
    const pollen = environment.pollenLevel || "Low";
    const dust = environment.dustLevel || "Low";
    const rain = Number(environment.rainForecast) || 10;
    const wind = Number(environment.windSpeed) || 15;

    // Detect triggers
    const hasAsthma = history.some((h: string) => h.toLowerCase().includes("asthma") || h.toLowerCase().includes("allergy"));
    const hasHeartDisease = history.some((h: string) => h.toLowerCase().includes("heart") || h.toLowerCase().includes("cardiac") || h.toLowerCase().includes("cardio"));
    const hasDiabetes = history.some((h: string) => h.toLowerCase().includes("diabet") || h.toLowerCase().includes("blood sugar"));
    const hasHypertension = history.some((h: string) => h.toLowerCase().includes("hypertens") || h.toLowerCase().includes("blood pressure"));

    const recommendations: any[] = [];
    const riskPredictions: any[] = [];
    const notifications: string[] = [];
    const medicationReminders: any[] = [];

    // Base score is 100
    let healthScore = 100;

    // Deduct for poor environmental factors
    if (aqi > 50) {
      healthScore -= Math.min(30, Math.floor((aqi - 50) * 0.15));
    }
    if (envTemp > 35) {
      healthScore -= Math.min(15, Math.floor((envTemp - 35) * 2));
    } else if (envTemp < 5) {
      healthScore -= Math.min(15, Math.floor((5 - envTemp) * 2));
    }
    if (uv > 6) {
      healthScore -= Math.floor((uv - 6) * 1.5);
    }
    if (pollen === "High") healthScore -= 10;
    if (dust === "High") healthScore -= 10;

    // Deduct for abnormal biometrics
    if (spo2 < 95) {
      healthScore -= (95 - spo2) * 8;
    }
    if (hr > 100) {
      healthScore -= Math.min(20, Math.floor((hr - 100) * 0.5));
    } else if (hr < 50) {
      healthScore -= Math.min(15, Math.floor((50 - hr) * 0.8));
    }
    if (bpSystolic > 130) {
      healthScore -= Math.min(15, Math.floor((bpSystolic - 130) * 0.4));
    }
    if (stress > 60) {
      healthScore -= Math.floor((stress - 60) * 0.4);
    }
    if (sleep < 6) {
      healthScore -= Math.floor((6 - sleep) * 4);
    }

    healthScore = Math.max(10, Math.min(100, healthScore));

    // Dynamic Notifications
    if (aqi > 150) {
      notifications.push("🚨 CRITICAL AQI: Air quality is unhealthy (" + aqi + "). Wear an N95 mask outdoors.");
    } else if (aqi > 100) {
      notifications.push("⚠️ WARNING AQI: Moderate/Unhealthy air quality (" + aqi + "). Avoid strenuous outdoor exercises.");
    }
    if (pollen === "High") {
      notifications.push("🌸 HIGH POLLEN ALERT: Tree and grass pollen are elevated. Carry allergy medication.");
    }
    if (envTemp > 38) {
      notifications.push("🔥 HEATWAVE WARNING: Ambient temperature is extremely high (" + envTemp + "°C). Hydrate immediately.");
    } else if (envTemp < 0) {
      notifications.push("❄️ FREEZING WEATHER ALERT: Temperatures are below freezing (" + envTemp + "°C). Dress in layers.");
    }
    if (uv > 7) {
      notifications.push("☀️ HIGH UV ALERT: UV Index is " + uv + ". High risk of skin damage; use SPF 50+ sunscreen.");
    }
    if (rain > 70) {
      notifications.push("🌧️ HEAVY RAIN EXPECTED: High rain probability (" + rain + "%). Wear waterproof clothing.");
    }

    // Dynamic Asthma Rules
    if (hasAsthma || pollen === "High" || aqi > 100 || dust === "High") {
      const severity = aqi > 150 || (pollen === "High" && hasAsthma) ? "High" : "Moderate";
      const asthmaTips = [];
      if (aqi > 100) {
        asthmaTips.push("Avoid outdoor cardiovascular exercises like running; substitute with indoor light activities.");
      }
      if (pollen === "High") {
        asthmaTips.push("Pollen levels are high. Keep windows closed and use an air purifier with a HEPA filter.");
      }
      asthmaTips.push("Carry your rescue inhaler at all times today.");
      asthmaTips.push("Perform indoor diaphragmatic or alternate-nostril breathing exercises for lung conditioning.");
      recommendations.push({
        condition: "Asthma & Respiratory Sync",
        trigger: "Ambient AQI (" + aqi + ") and Pollen (" + pollen + ") levels are elevated.",
        tips: asthmaTips,
        severity: severity
      });

      riskPredictions.push({
        riskName: "Asthma Flare-up Risk",
        score: Math.min(95, Math.max(20, (aqi * 0.4) + (pollen === "High" ? 30 : 5) + (hasAsthma ? 25 : 0))),
        severity: severity,
        prevention: "Stay indoors, run a room air purifier, and avoid high-exertion cardio outdoors."
      });

      if (pollen === "High" || hasAsthma) {
        medicationReminders.push({
          name: "Carry Rescue Inhaler",
          reason: "Environmental Pollen is " + pollen + " & AQI is " + aqi,
          action: "Put inhaler in your pocket/bag before leaving the house."
        });
      }
    }

    // Dynamic Heart Disease Rules
    if (hasHeartDisease || envTemp > 35 || hr > 100) {
      const isCritical = envTemp > 38 && hr > 105;
      const severity = isCritical ? "Critical" : (envTemp > 35 || hr > 95 ? "High" : "Moderate");
      const heartTips = [];
      if (envTemp > 35) {
        heartTips.push("Extreme temperature (" + envTemp + "°C) increases cardiac strain. Reduce all physical activity.");
        heartTips.push("Ensure you consume cool liquids with electrolytes to maintain proper blood pressure.");
      }
      if (hr > 100) {
        heartTips.push("Your active heart rate is elevated. Sit down, rest in a cool area, and practice slow box breathing.");
      }
      heartTips.push("Advise avoiding direct sunlight during peak hours (10:00 - 16:00).");
      recommendations.push({
        condition: "Cardiovascular Health Sync",
        trigger: "Heat index (" + envTemp + "°C) and Elevated Heart Rate (" + hr + " bpm) detected.",
        tips: heartTips,
        severity: severity
      });

      riskPredictions.push({
        riskName: "Cardiac Strain Risk",
        score: Math.min(95, Math.max(15, (envTemp * 1.5) + (hr * 0.3) + (hasHeartDisease ? 30 : 0))),
        severity: severity,
        prevention: "Avoid direct solar exposure, rest in air-conditioned environments, and monitor heart rate metrics."
      });
    }

    // Dynamic Diabetes Rules
    if (hasDiabetes || envTemp > 35 || sleep < 5) {
      const severity = (envTemp > 38 || sleep < 5) && hasDiabetes ? "High" : "Moderate";
      const diabetesTips = [
        "Monitor blood glucose more frequently today, as dehydration and heat stress alter insulin sensitivity.",
        "Maintain water intake of at least 3.5L to prevent blood concentration and hyperglycemia.",
        "Stick to regular protein and complex-carb meal timings to avoid sudden glucose crashes."
      ];
      recommendations.push({
        condition: "Metabolic & Diabetes Sync",
        trigger: "Thermal stress (" + envTemp + "°C) and poor sleep duration (" + sleep + "h) detected.",
        tips: diabetesTips,
        severity: severity
      });

      riskPredictions.push({
        riskName: "Dehydration & Glucose Instability Risk",
        score: Math.min(90, Math.max(10, (envTemp * 1.2) + (sleep < 6 ? 20 : 0) + (hasDiabetes ? 25 : 0))),
        severity: severity,
        prevention: "Drink 250ml water every 45 mins, avoid carbonated sugary drinks, and take light, shaded walks."
      });
    }

    // Dynamic Hypertension Rules
    if (hasHypertension || stress > 65 || bpSystolic > 135) {
      const severity = bpSystolic > 140 || stress > 75 ? "High" : "Moderate";
      const hyperTips = [
        "Incorporate 10-15 minutes of slow guided meditation or guided mindfulness exercises.",
        "Avoid high-intensity weightlifting or sprinting; replace with a light indoor zone 1 walk.",
        "Check and log blood pressure readings twice today (morning and evening)."
      ];
      recommendations.push({
        condition: "Hypertension & Stress Sync",
        trigger: "Elevated Stress (" + stress + "/100) or Blood Pressure (" + bpSystolic + "/" + bpDiastolic + " mmHg).",
        tips: hyperTips,
        severity: severity
      });

      riskPredictions.push({
        riskName: "Hypertensive Crisis / Stress Overload Risk",
        score: Math.min(95, Math.max(20, (stress * 0.6) + (bpSystolic - 100) + (hasHypertension ? 20 : 0))),
        severity: severity,
        prevention: "Engage in progressive muscle relaxation, drink chamomile tea, and limit caffeine/sodium today."
      });
    }

    // Default general risk if nothing is high
    if (riskPredictions.length === 0) {
      riskPredictions.push({
        riskName: "Dehydration Risk",
        score: envTemp > 30 ? 45 : 15,
        severity: envTemp > 30 ? "Moderate" : "Low",
        prevention: "Maintain steady hydration and avoid prolonged sun exposure."
      });
    }

    // Dynamic Workout Planner
    let workoutActivity = "Outdoor Running or Jogging";
    let workoutDuration = 45;
    let workoutCalories = 350;
    let waterGoal = 2500;
    const workoutRecovery = [
      "Stretch major muscle groups post-exercise for 10 minutes.",
      "Rehydrate with mineral-rich pure water."
    ];

    if (aqi > 150 || envTemp > 35 || pollen === "High" || dust === "High") {
      workoutActivity = "Indoor Yoga & Isometric Stretching";
      workoutDuration = 30;
      workoutCalories = 180;
      waterGoal = 3200;
      workoutRecovery.unshift("Incorporate light indoor breathing exercises to maintain lung capacity under high-pollen days.");
      workoutRecovery.push("Take cool showers to regulate core body temperature.");
    } else if (aqi > 100 || envTemp > 30 || stress > 70) {
      workoutActivity = "Light Indoor Cardio & Walking";
      workoutDuration = 35;
      workoutCalories = 220;
      waterGoal = 2800;
      workoutRecovery.unshift("Maintain heart rate below 110 bpm to avoid stress overload.");
    }

    // Default medication reminders depending on weather
    if (uv > 6) {
      medicationReminders.push({
        name: "Apply Sunscreen SPF 50+",
        reason: "UV Index is extremely high (" + uv + ") today",
        action: "Apply sunscreen 15 minutes before leaving and reapply every 2 hours."
      });
    }
    if (envTemp > 33) {
      medicationReminders.push({
        name: "Drink 3.5L Electrolyte Water",
        reason: "Extreme heat (" + envTemp + "°C) increases fluid drainage",
        action: "Carry a reusable insulated flask filled with electrolyte solution."
      });
    }
    if (envTemp < 8) {
      medicationReminders.push({
        name: "Wear Thermal Clothing",
        reason: "Ambient temperature is freezing (" + envTemp + "°C)",
        action: "Wear layered wool/thermal apparel to protect joints."
      });
    }
    if (aqi > 120) {
      medicationReminders.push({
        name: "Wear N95 Filter Mask",
        reason: "AQI is elevated (" + aqi + ") and dangerous for respiration",
        action: "Equip a fitted particle-filtering respirator while outdoors."
      });
    }
    if (rain > 60) {
      medicationReminders.push({
        name: "Carry Waterproof Gear & Medication",
        reason: "Rain expected (" + rain + "% probability)",
        action: "Pack medications in waterproof pouches and bring an umbrella."
      });
    }

    // Ensure at least one medication reminder
    if (medicationReminders.length === 0) {
      medicationReminders.push({
        name: "Routine Vitamin Supplement",
        reason: "General daily wellness optimization",
        action: "Take your daily multivitamin with breakfast."
      });
    }

    return {
      healthScore: healthScore,
      healthScoreExplanation: "Your overall sync score is " + healthScore + "%. This index represents how well your body's vital signs are aligned with the local environment (" + weather + " weather, " + envTemp + "°C, AQI " + aqi + "). " + (healthScore > 80 ? "You are in a healthy, safe zone. Perfect day for your recommended activities!" : "Some environmental triggers require minor adaptations. Check the advice below."),
      recommendations: recommendations,
      workoutPlanner: {
        activity: workoutActivity,
        duration: workoutDuration,
        caloriesTarget: workoutCalories,
        waterIntakeGoal: waterGoal,
        recoveryTips: workoutRecovery
      },
      medicationReminders: medicationReminders,
      riskPredictions: riskPredictions,
      notifications: notifications
    };
  } else if (type === 'chat') {
    const msg = (payload.message || "").toLowerCase();
    const sync = payload.syncData || {};
    const biometrics = payload.biometrics || {};
    const env = payload.environment || {};

    let reply = "";
    if (msg.includes("walk") || msg.includes("exercise") || msg.includes("outside") || msg.includes("outdoor")) {
      if (env.aqi > 120) {
        reply = "Looking at today's environmental sync, the Air Quality Index (AQI) is quite poor (" + env.aqi + "). I recommend replacing outdoor exercise with indoor activities like yoga or home stretching. If you must go outside, please wear an N95 mask and avoid high-exertion cardio.";
      } else if (env.temperature > 35) {
        reply = "It's extremely hot today (" + env.temperature + "°C). Outdoor exercises should be avoided to prevent heat stroke or rapid dehydration. I recommend sticking to indoor light workouts, staying in air-conditioned spaces, and drinking plenty of electrolyte water.";
      } else if (env.pollenLevel === "High") {
        reply = "With high pollen levels today, outdoor activities can trigger your allergies or asthma. It's best to stay indoors, keep windows closed, and focus on indoor workouts. If you do go outside, make sure to carry your rescue inhaler!";
      } else {
        reply = "Yes, today's conditions are excellent for an outdoor walk! The AQI is " + (env.aqi || 45) + " and temperature is " + (env.temperature || 24) + "°C. Enjoy your workout and stay hydrated!";
      }
    } else if (msg.includes("asthma") || msg.includes("breathing") || msg.includes("inhaler")) {
      reply = "Given your medical profile and today's ambient environment, we recommend keeping your HEPA filter air purifier running indoors. Your current simulated SpO2 is " + (biometrics.spo2 || 98) + "%. Always make sure you have your rescue inhaler packed and handy before leaving the house today.";
    } else if (msg.includes("aqi") || msg.includes("air quality") || msg.includes("pollution")) {
      reply = "Today's Air Quality Index (AQI) is " + (env.aqi || 45) + " (" + (env.aqi > 100 ? "Unhealthy" : "Healthy") + "). PM2.5 is around " + (env.pm25 || 12) + " µg/m³. This presents a " + (env.aqi > 100 ? "moderate to high" : "very low") + " risk to your respiratory system. It's advised to " + (env.aqi > 100 ? "wear a face mask and stay indoors." : "breathe easily and enjoy the day!");
    } else if (msg.includes("precaution") || msg.includes("should i do") || msg.includes("recommendation")) {
      reply = "Based on your data, your main priorities today are: 1. Follow the '" + (sync.workoutPlanner?.activity || "Indoor Yoga") + "' workout plan. 2. Meet your hydration goal of " + (sync.workoutPlanner?.waterIntakeGoal || 2500) + "ml. 3. Monitor your vital metrics, specifically your resting heart rate (" + (biometrics.restingHeartRate || 60) + " bpm). Check the medication reminders card for full precautions!";
    } else {
      reply = "I've synchronized your wearable biometrics (Heart Rate: " + (biometrics.heartRate || 72) + " bpm, SpO2: " + (biometrics.spo2 || 98) + "%) with the environmental health conditions (AQI: " + (env.aqi || 45) + ", Temp: " + (env.temperature || 24) + "°C). Your current Personal Health Score is " + (sync.healthScore || 85) + "%. Is there a specific health risk, medication reminder, or exercise concern you'd like me to explain?";
    }

    return {
      reply: reply,
      followUps: [
        "Is today's AQI dangerous for me?",
        "Why did my workout recommendation change?",
        "What are my health risk scores today?"
      ]
    };
  } else if (type === 'medical_reminders_ai') {
    const age = Number(payload.age) || 35;
    const gender = (payload.gender || "Female").toLowerCase();
    const history = (payload.medicalHistory || []).map((h: string) => h.toLowerCase());

    const recs: any[] = [];
    let score = 50;

    // Routine checkups
    recs.push({
      testName: "Annual Full-Body Health Checkup",
      type: "Routine",
      frequency: "Every 12 months",
      priorityScore: 65,
      importanceExplanation: "Recommended for general tracking of cardiovascular, metabolic, liver, and kidney health baselines.",
      notes: "Requires 10-12 hours fasting."
    });

    if (history.some((h: string) => h.includes("diabet") || h.includes("blood sugar"))) {
      recs.push({
        testName: "HbA1c Blood Glucose Test",
        type: "Urgent",
        frequency: "Every 3 months",
        priorityScore: 95,
        importanceExplanation: "Overdue by 45 days. Crucial to determine average glucose control and verify medication efficacy.",
        notes: "No fasting required."
      });
      recs.push({
        testName: "Eye Fundus Examination (Retinopathy Screening)",
        type: "Routine",
        frequency: "Every 12 months",
        priorityScore: 75,
        importanceExplanation: "Diabetes can cause silent progressive damage to the retina. Annual eye exams prevent diabetic blindness.",
        notes: "Requires pupil dilation."
      });
      score += 25;
    }

    if (history.some((h: string) => h.includes("asthma") || h.includes("lung") || h.includes("pulmon"))) {
      recs.push({
        testName: "Pulmonary Function Test (Spirometry)",
        type: "Doctor Prescribed",
        frequency: "Every 6 months",
        priorityScore: 80,
        importanceExplanation: "Essential to track lung capacity and airways inflammation for your diagnosed Asthma.",
        notes: "Avoid using bronchodilator inhalers 4-6 hours prior."
      });
      score += 15;
    }

    if (history.some((h: string) => h.includes("thyroid") || h.includes("hypothyroid"))) {
      recs.push({
        testName: "Thyroid Profile (TSH, Free T3, Free T4)",
        type: "Doctor Prescribed",
        frequency: "Every 6 months",
        priorityScore: 85,
        importanceExplanation: "Directly monitors thyroid hormone levels to titrate Levothyroxine tablet dosage.",
        notes: "Take blood draw in the morning before medication."
      });
      score += 15;
    }

    if (history.some((h: string) => h.includes("hypertension") || h.includes("blood pressure") || h.includes("heart"))) {
      recs.push({
        testName: "Lipid Profile (Cholesterol Panel)",
        type: "Routine",
        frequency: "Every 6-12 months",
        priorityScore: 82,
        importanceExplanation: "Tracks LDL, HDL, and triglycerides to evaluate atherosclerotic cardiac risk factors.",
        notes: "Requires 12 hours fasting."
      });
      recs.push({
        testName: "Kidney Function Test (KFT)",
        type: "Routine",
        frequency: "Every 6 months",
        priorityScore: 78,
        importanceExplanation: "Long-term hypertension can cause renal vascular damage. Critical to track Serum Creatinine and GFR.",
        notes: "No fasting required."
      });
      score += 20;
    }

    if (gender === "female") {
      if (age >= 21 && age < 65) {
        recs.push({
          testName: "Pap Smear Screening",
          type: "Routine",
          frequency: "Every 3 years",
          priorityScore: 70,
          importanceExplanation: "Essential cervical cells cytology to detect precancerous changes and prevent cervical cancer.",
          notes: "Schedule 10-20 days after the first day of menses."
        });
      }
      if (age >= 40) {
        recs.push({
          testName: "Mammogram Screening",
          type: "Routine",
          frequency: "Every 1-2 years",
          priorityScore: 75,
          importanceExplanation: "Standard radiological screening for early detection of breast cancers, reducing mortality risks.",
          notes: "Avoid applying deodorants or powders on day of test."
        });
        score += 10;
      }
    }

    if (age >= 65) {
      recs.push({
        testName: "Bone Density Scan (DEXA)",
        type: "AI Recommended",
        frequency: "Every 2 years",
        priorityScore: 70,
        importanceExplanation: "Ages 65 and older have increased bone resorption risks. Identifies osteopenia or osteoporosis early.",
        notes: "Avoid calcium supplements 24 hours prior."
      });
      recs.push({
        testName: "Cardiac Echo & ECG",
        type: "Routine",
        frequency: "Every 12 months",
        priorityScore: 72,
        importanceExplanation: "Assess general cardiac muscular structure, ejection fraction, and electrical rhythm baselines.",
        notes: "Rest quietly before the test."
      });
      score += 15;
    }

    return {
      healthPriorityScore: Math.min(99, score),
      recommendations: recs
    };
  } else {
    return {
      reply: "Based on the symptoms or query provided, it's always recommended to consult with a certified medical professional. To assist you further, would you like me to recommend nearby clinics specializing in these concerns or help with first aid steps?",
      followUps: ["What are the warning signs of a severe allergic reaction?", "Can you list nearby cardiologists?"]
    };
  }
}

// Vite static middleware and routing setup as required by Express+Vite instructions
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
