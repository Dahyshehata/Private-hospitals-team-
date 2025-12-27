
import { GoogleGenAI, Type } from "@google/genai";
import { SearchResult, Facility } from "../types";
import { NATIONAL_ESTIMATES } from "../constants";

// Corrected API client initialization: must use named parameter and process.env.API_KEY directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function searchMedicalFacilities(
  governorate: string, 
  keyword: string = "",
  userLocation?: { lat: number; lng: number }
): Promise<SearchResult> {
  // 1. Get stats and basic info using gemini-3-flash-preview for structured output
  const statsPrompt = `
    Analyze private healthcare in ${governorate}, Egypt. 
    Estimate the specific number of private hospitals and private medical centers currently operating in ${governorate}.
    The national totals for ALL OF EGYPT are approximately ${NATIONAL_ESTIMATES.hospitals} private hospitals and ${NATIONAL_ESTIMATES.centers} private medical centers.
    Ensure your estimate for ${governorate} is a realistic portion of these national totals (e.g., Cairo/Giza will have higher Gemini numbers, smaller governorates lower).
    Also, provide a short, professional 2-sentence description of the private healthcare landscape in this specific governorate.
    Return JSON format only.
  `;

  const statsResponse = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: statsPrompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          hospitalsCount: { type: Type.INTEGER },
          centersCount: { type: Type.INTEGER },
          description: { type: Type.STRING }
        },
        required: ["hospitalsCount", "centersCount", "description"]
      }
    }
  });

  const statsData = JSON.parse(statsResponse.text || "{}");

  // 2. Use gemini-2.5-flash with Google Maps tool to find real places
  const mapPrompt = `Find the top 8 major private hospitals and medical centers in ${governorate}, Egypt${keyword ? ` matching keyword "${keyword}"` : ""}. 
  Include their specific services, addresses, and approximate ratings. Ensure they are actual, well-known private facilities.`;
  
  const mapResponse = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: mapPrompt,
    config: {
      tools: [{ googleMaps: {} }],
      toolConfig: {
        retrievalConfig: {
          latLng: userLocation ? { latitude: userLocation.lat, longitude: userLocation.lng } : undefined
        }
      }
    }
  });

  // Extract URIs and info from grounding metadata
  const groundingChunks = mapResponse.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  
  // 3. Structure the found facilities
  const structurePrompt = `
    Based on this information: "${mapResponse.text}", list the facilities as a JSON array.
    Each object must have: id (unique), name, type (hospital or medical_center), address, services (array), rating (number 0-5), hours, location (lat, lng).
  `;

  const structureResponse = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: structurePrompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            name: { type: Type.STRING },
            type: { type: Type.STRING },
            address: { type: Type.STRING },
            services: { type: Type.ARRAY, items: { type: Type.STRING } },
            rating: { type: Type.NUMBER },
            hours: { type: Type.STRING },
            location: {
              type: Type.OBJECT,
              properties: {
                lat: { type: Type.NUMBER },
                lng: { type: Type.NUMBER }
              }
            }
          }
        }
      }
    }
  });

  const structuredFacilities = JSON.parse(structureResponse.text || "[]");

  // Add map URLs from grounding if available
  const finalFacilities = structuredFacilities.map((f: any, index: number) => ({
    ...f,
    mapUrl: groundingChunks[index]?.maps?.uri || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(f.name + " " + f.address)}`
  }));

  return {
    stats: {
      hospitalsCount: statsData.hospitalsCount,
      centersCount: statsData.centersCount,
      hospitalPercentage: (statsData.hospitalsCount / NATIONAL_ESTIMATES.hospitals) * 100,
      centerPercentage: (statsData.centersCount / NATIONAL_ESTIMATES.centers) * 100,
      totalHospitalsInEgypt: NATIONAL_ESTIMATES.hospitals,
      totalCentersInEgypt: NATIONAL_ESTIMATES.centers
    },
    facilities: finalFacilities,
    description: statsData.description
  };
}
