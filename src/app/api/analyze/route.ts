import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const schema = {
  type: Type.OBJECT,
  properties: {
    threat_analyst: {
      type: Type.OBJECT,
      properties: {
        phishing_probability: { type: Type.INTEGER },
        suspicious_language: { type: Type.ARRAY, items: { type: Type.STRING } },
        scam_intent: { type: Type.STRING }
      },
      required: ["phishing_probability", "suspicious_language", "scam_intent"]
    },
    domain_intel: {
      type: Type.OBJECT,
      properties: {
        fake_domains: { type: Type.ARRAY, items: { type: Type.STRING } },
        obfuscation_tactics: { type: Type.ARRAY, items: { type: Type.STRING } }
      },
      required: ["fake_domains", "obfuscation_tactics"]
    },
    social_engineering: {
      type: Type.OBJECT,
      properties: {
        tactics_detected: { type: Type.ARRAY, items: { type: Type.STRING } },
        urgency_level: { type: Type.STRING }
      },
      required: ["tactics_detected", "urgency_level"]
    },
    incident_report: {
      type: Type.OBJECT,
      properties: {
        threat_summary: { type: Type.STRING },
        severity: { type: Type.STRING, enum: ["Low", "Medium", "High", "Critical"] },
        attack_vector: { type: Type.STRING },
        indicators_of_compromise: { type: Type.ARRAY, items: { type: Type.STRING } }
      },
      required: ["threat_summary", "severity", "attack_vector", "indicators_of_compromise"]
    },
    recovery_advisor: {
      type: Type.OBJECT,
      properties: {
        mitigation_steps: { type: Type.ARRAY, items: { type: Type.STRING } }
      },
      required: ["mitigation_steps"]
    },
    visual_anomalies: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          label: { type: Type.STRING, description: "E.g., Fake Logo, Suspicious URL, Phishing Text" },
          box_2d: { 
            type: Type.ARRAY, 
            items: { type: Type.INTEGER },
            description: "Bounding box coordinates [ymin, xmin, ymax, xmax] scaled 0-1000"
          }
        },
        required: ["label", "box_2d"]
      }
    }
  },
  required: [
    "threat_analyst", 
    "domain_intel", 
    "social_engineering", 
    "incident_report", 
    "recovery_advisor", 
    "visual_anomalies"
  ]
};

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const text = formData.get("text") as string;
    const image = formData.get("image") as File | null;

    // SIMULATED MOCK MODE FOR HACKATHON DEMO IF NO API KEY IS SET
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "your_gemini_api_key_here") {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 2500));

      const mockData = {
        threat_analyst: {
          phishing_probability: 92,
          suspicious_language: ["account has been suspended", "frozen within 24 hours"],
          scam_intent: "Credential harvesting via urgency manipulation."
        },
        domain_intel: {
          fake_domains: ["secure-auth-update-login.com"],
          obfuscation_tactics: ["Typosquatting", "Hyphenated deceptive domain"]
        },
        social_engineering: {
          tactics_detected: ["Urgency", "Fear/Intimidation", "Authority Impersonation"],
          urgency_level: "High"
        },
        incident_report: {
          threat_summary: "High-risk credential harvesting attempt simulating a banking alert. The payload uses high urgency to force the user into clicking a deceptive link.",
          severity: "Critical",
          attack_vector: "SMS/Email Phishing Link",
          indicators_of_compromise: ["secure-auth-update-login.com", "Threat actor IP (simulated)"]
        },
        recovery_advisor: {
          mitigation_steps: [
            "Do not click the link or provide any credentials.",
            "Report the sender to your IT security team or carrier.",
            "If credentials were entered, reset your password immediately.",
            "Enable Multi-Factor Authentication (MFA)."
          ]
        },
        visual_anomalies: image ? [
          { label: "Fake Logo", box_2d: [100, 200, 300, 400] },
          { label: "Suspicious Input Field", box_2d: [500, 300, 600, 700] }
        ] : []
      };
      
      return NextResponse.json(mockData);
    }

    let contents = [];

    if (text) {
      contents.push({ text: `Analyze the following payload for cybersecurity threats:\n\n${text}` });
    }

    if (image) {
      const arrayBuffer = await image.arrayBuffer();
      const base64 = Buffer.from(arrayBuffer).toString('base64');
      contents.push({
        inlineData: {
          data: base64,
          mimeType: image.type,
        }
      });
      contents.push({ text: "Analyze the attached screenshot. Perform OCR and detect any fake branding, suspicious URLs, or phishing tactics. Provide visual_anomalies bounding boxes (scaled 0-1000) for suspicious UI elements." });
    }

    if (contents.length === 0) {
      return NextResponse.json({ error: "No input provided" }, { status: 400 });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: contents,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        systemInstruction: "You are SentinelAI, a multi-agent SOC system. Analyze the provided text and/or screenshot as 5 distinct agents: Threat Analyst, Domain Intel, Social Engineering, Incident Report, and Recovery Advisor. Also perform digital forensics on the image to locate visual anomalies (bounding boxes [ymin, xmin, ymax, xmax] scaled to 0-1000).",
      }
    });

    const data = JSON.parse(response.text || "{}");
    return NextResponse.json(data);

  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
