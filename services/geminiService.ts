import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ChannelAnalysis, ContentCritique, ScriptData } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Schema only used for generateScriptFromTopic now, as analyzeChannel uses Tools
const scriptSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    hook: { type: Type.STRING },
    body: { type: Type.STRING },
    cta: { type: Type.STRING },
    hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
    viralScore: { type: Type.NUMBER },
  },
  required: ['title', 'hook', 'body', 'cta', 'hashtags', 'viralScore']
};

export const analyzeChannel = async (url: string, type: 'channel' | 'video'): Promise<ChannelAnalysis> => {
  if (!apiKey) {
    console.warn("API Key missing, returning mock data");
    return mockAnalysis(url);
  }

  try {
    // When using Tools (Google Search), we cannot use responseSchema/MimeType.
    // We must prompt for JSON explicitly and parse it.
    const prompt = `
    Role: You are a brutal, high-retention YouTube Shorts algorithm expert.
    
    Task: Analyze the YouTube URL: "${url}" (Type: ${type}).
    
    INSTRUCTIONS:
    1. USE GOOGLE SEARCH to find the *actual* channel name, niche, subscriber count, and details of the specific video(s) from the provided URL. Do NOT hallucinate. If the URL is invalid or not found, try to search for the channel name if discernable, or fallback to a general critique of that potential niche.
    2. If type is 'channel':
       - Identify real niche and subscriber count.
       - Analyze 3 REAL recent videos found via search.
    3. If type is 'video':
       - Analyze the SPECIFIC video found via search (Title, Description).
    
    4. For each video analyzed:
       - ROAST it. Be brutal. Why did it fail? (Boring hook? Bad lighting?)
       - Critique the Title -> Provide a Viral Alternative.
       - Critique the Description -> Provide a SEO Optimized Alternative.
       - Provide a completely new, high-retention SCRIPT for this concept.
       - Define specific Visual/Audio settings.

    OUTPUT FORMAT:
    You must return a valid JSON object. Do not include markdown formatting (like \`\`\`json). Return ONLY the JSON string.
    
    JSON Structure:
    {
      "channelName": "string",
      "niche": "string",
      "subscriberCount": "string",
      "globalMistakes": ["string"],
      "critiques": [
        {
          "id": "1",
          "originalContext": "string (The actual title of the video you found)",
          "roast": "string",
          "titleCritique": "string",
          "newTitle": "string",
          "descriptionCritique": "string",
          "newDescription": "string",
          "hashtags": ["string"],
          "newScript": "string",
          "visualSettings": "string"
        }
      ]
    }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        tools: [{googleSearch: {}}], // Enable search to fix hallucinations
        temperature: 0.7,
      }
    });

    let jsonString = response.text || "{}";
    
    // Clean potential markdown code blocks if the model ignores the "no markdown" rule
    jsonString = jsonString.replace(/```json/g, '').replace(/```/g, '').trim();
    
    let analysis: ChannelAnalysis;
    try {
      analysis = JSON.parse(jsonString) as ChannelAnalysis;
    } catch (parseError) {
      console.error("Failed to parse Gemini JSON:", jsonString);
      throw new Error("Invalid JSON response from AI");
    }

    // Extract grounding sources if available
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (groundingChunks) {
      analysis.sources = groundingChunks
        .map((chunk: any) => chunk.web?.uri)
        .filter((uri: string) => uri);
    }

    return analysis;

  } catch (error: any) {
    if (error?.status === 'PERMISSION_DENIED' || error?.message?.includes('403')) {
      console.warn("Gemini API Permission Denied. Falling back to mock data.");
    } else {
      console.error("Gemini Analysis Error:", error);
    }
    return mockAnalysis(url);
  }
};

export const generateScriptFromTopic = async (topic: string): Promise<ScriptData> => {
  if (!apiKey) {
    console.warn("API Key missing, returning mock script");
    return mockScriptData(topic);
  }

  try {
    const prompt = `Generate a viral short-form video script for the topic: "${topic}".
    The script should be optimized for high retention on YouTube Shorts or TikTok.
    Include:
    - A catchy Title
    - A strong Hook (first 3 seconds)
    - The Body content (fast paced, value driven)
    - A clear Call to Action (CTA)
    - 3-5 relevant Hashtags
    - A predicted Viral Score (0-100) based on current trends
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: scriptSchema,
        temperature: 0.8,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    return JSON.parse(text) as ScriptData;
  } catch (error: any) {
    if (error?.status === 'PERMISSION_DENIED' || error?.message?.includes('403')) {
      console.warn("Gemini API Permission Denied. Falling back to mock data.");
    } else {
      console.error("Gemini Script Generation Error:", error);
    }
    return mockScriptData(topic);
  }
};

const mockAnalysis = (url: string): ChannelAnalysis => ({
  channelName: "Tech Explorer (Mock)",
  niche: "Consumer Tech",
  subscriberCount: "125K",
  globalMistakes: [
    "Your thumbnails look like 2015 clipart.",
    "You spend 10 seconds introducing yourself. Nobody cares.",
    "Audio quality sounds like you're recording in a bathroom."
  ],
  critiques: [
    {
      id: "1",
      originalContext: "Video: 'My thoughts on the new iPhone 15'",
      roast: "This is painfully boring. You're sitting in a dark room rambling for 45 seconds before showing the phone. The title is generic garbage that nobody clicks.",
      titleCritique: "Too passive. 'My thoughts' isn't a hook.",
      newTitle: "Why I Returned the iPhone 15 (Don't Buy Yet)",
      descriptionCritique: "You just listed specs. Boring.",
      newDescription: "The iPhone 15 has a fatal flaw that Apple isn't telling you. Here is why I sent mine back. #iPhone15 #TechReview",
      hashtags: ["#Apple", "#TechFail", "#Review", "#iPhone15"],
      newScript: "HOOK: (Holding box) I just returned this, and you should too. \nBODY: Everyone is talking about the camera, but look at the battery drain test. (Cut to graph). It's 20% worse than the 14. \nCTA: Save your money and subscribe for real reviews.",
      visualSettings: "Fast cuts every 2 seconds. High contrast lighting. Show the phone, not your face."
    },
    {
      id: "2",
      originalContext: "Video: 'How to use ChatGPT for coding'",
      roast: "You sound like a robot reading a manual. There is no energy. You are showing a static screen recording of code text. Viewers scrolled away at 0:03.",
      titleCritique: "Tutorial titles are dead. Result titles are king.",
      newTitle: "I Built a $10k App in 5 Minutes (No Coding)",
      descriptionCritique: "Empty description.",
      newDescription: "Watch me build a SaaS from scratch using only ChatGPT. The prompts are in the comments!",
      hashtags: ["#Coding", "#ChatGPT", "#SaaS", "#IndieHacker"],
      newScript: "HOOK: Watch me turn this blank file into a $10k app in 60 seconds. \nBODY: (Speed ramp typing) Step 1, paste this prompt. Step 2, run the script. Boom. Working payment gateway. \nCTA: Comment 'Prompt' and I'll send you the code.",
      visualSettings: "Zoom into code blocks. Use sound effects for typing. Background music: Phonk/High energy."
    },
    {
      id: "3",
      originalContext: "Video: 'Top 5 AI Tools'",
      roast: "List videos are fine, but you picked tools everyone already knows. 'Midjourney' isn't a secret anymore. You are providing zero unique value.",
      titleCritique: "Generic listicle format.",
      newTitle: "5 Illegal AI Tools You Need to Know",
      descriptionCritique: "Just a list of links.",
      newDescription: "These AI tools feel illegal to use. #5 will change your workflow forever.",
      hashtags: ["#AI", "#Productivity", "#Tools", "#Hacks"],
      newScript: "HOOK: These 5 AI tools feel illegal to know. \nBODY: Number 1: The tool that clones your voice. Number 2: The tool that does your homework. (Rapid fire demos). \nCTA: Which one was your favorite? Comment below.",
      visualSettings: "Green screen effect with tool interfaces. Big text overlays for tool names."
    }
  ]
});

const mockScriptData = (topic: string): ScriptData => ({
  title: `Viral Truth about ${topic}`,
  hook: "You are using this completely wrong, and it's costing you.",
  body: `Everyone thinks ${topic} is complicated, but here is the secret. It actually comes down to one simple setting. Watch this...`,
  cta: "Subscribe for more hidden hacks!",
  hashtags: ["#Viral", "#Trending", "#fyp"],
  viralScore: 88
});