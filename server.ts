import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// List of high-end salons in Bangalore representing the UI screens
const SALONS_DATA = [
  {
    id: "aura-luxury",
    name: "Aura Luxury Spa & Salon",
    location: "Indiranagar",
    address: "Indiranagar, 12th Main",
    distance: "1.2 km",
    rating: 4.9,
    reviewsCount: 184,
    priceRange: "$$$",
    priceLevel: 3,
    services: ["Hair Styling", "Skincare", "Bridal", "Spa"],
    tags: ["Keratin Treatment", "Balayage", "Facials", "Haircut"],
    badge: "Bridal Expert",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFoZr8G5aTqiD-4kFdfVk5eoNSxsaMY3N8xyVg6kpkH9w1dAsBHI-1qo9lHc0n6ITjVOxuMOHjyCSbfjGx-5hB7z0Y_uNrwAfGhR9cc2Ipgr5kH-t-c0RM-LAZnPGoTImWFSYNyFjNmSEIFWAoYKdgqYlZd0ibhjPHtVk13gSL-fB9DFuOK1DB4idipEys54jh7Gel4E0HYPps-ZzfM5f5xYSHUFr3gpfZqaSJBOqNYCR5TPHHehf39WbPSPkMrT5msbywG23sVGM",
    description: "A luxury modern salon in Indiranagar featuring high-end minimalist furniture, warm ambient lighting, and rose gold accents."
  },
  {
    id: "vogue-studio",
    name: "Vogue Studio Indiranagar",
    location: "Indiranagar",
    address: "Indiranagar, 12th Main",
    distance: "1.5 km",
    rating: 4.9,
    reviewsCount: 95,
    priceRange: "$$",
    priceLevel: 2,
    services: ["Hair Styling", "Skincare", "Grooming"],
    tags: ["Haircut", "Styling", "Coloring"],
    badge: "",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_8tD1xe76fA5LsFR3VLMZl0j9AYmDUY_G1i_5bi27Oq7YFAKgP9-QJQvSnXiZ6OCV7loW3KB0vkrS_nTk98ongwzBzen1kP2_ySjzXuEFIHC7OAsXQCmDM5ucYMV9h-kpmlGgSIF1k_hU9-toZsJVH8IBzdd5VcZjATHrC9iVwmEk6NQ9P-ZeOveubzVMDcWMj7c6exKpB1nFPZP5ExOtVC35MqsMTaSP8kYxERiObUYLwEBmpDsRczNQ9qsmV2ZsnNrWcp2hWRQ",
    description: "Modern high-end salon interior in Indiranagar featuring sleek styling stations and large circular mirrors."
  },
  {
    id: "vogue-koramangala",
    name: "Vogue Studio Koramangala",
    location: "Koramangala",
    address: "Koramangala, 5th Block",
    distance: "3.5 km",
    rating: 4.7,
    reviewsCount: 142,
    priceRange: "$$",
    priceLevel: 2,
    services: ["Hair Styling", "Skincare", "Grooming"],
    tags: ["Men's Grooming", "Styling", "Haircut", "Facial"],
    badge: "",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAxNB1tKj-8T_yvkzr9EPiKCu3sgO3cCT46p7soOxB6sBILsqxIEXo5R_sIdn9h3tFMFr3jPJW8mGzsPzcm9p7fz2nWDGQDiPmvc1CwX9pBtHEuW7rLvp7uCGMRwPX5VfToGFYzwsazpMCHAxzganMSehMdirAKqvnrXYw77RtwI3PfVWNiTMffmnco2GvOhdRam1Qrxh3iPM0C4eigulVRBK9Pjv_Lpy2WoPn0zhA0RbGVmA61YB_TnnUxEQXerKFgLUN0bl7CKlI",
    description: "An ultra-modern, minimalist hair studio in Koramangala featuring sleek white marble surfaces and primary purple LED accent lighting."
  },
  {
    id: "enigma-spa",
    name: "Enigma Spa Koramangala",
    location: "Koramangala",
    address: "Koramangala, 4th Block",
    distance: "2.8 km",
    rating: 4.7,
    reviewsCount: 110,
    priceRange: "$$",
    priceLevel: 2,
    services: ["Massage", "Spa", "Skincare"],
    tags: ["Massage", "Facial", "Aromatherapy"],
    badge: "",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCe3tDfwEsJnv_M2-ts_oPkGBW2Uvy3AvZPJLhJnn-h9DqD-RcI79QdotXhaED37u4UviznkBE333H_FTHq3Dc6JOaliigxYtAhaqVW1bGAekQ5KieYqPNSnHojVcWn02iwntws0KlvfPSkEsT9w7ZRnPf0JL8qyYFeksXYIA3m9OZehyrPbv9HVIMKi-uXgd0-9XeaxUsSHn6L6X4q9TYUlv5-m-9AnthLXUT1ODmzqUq9_hNOfuzwOhNi8-tXpO1UJzSR7sfj8Bc",
    description: "Peaceful and zen spa interior in Koramangala, featuring warm wood accents, soft mood lighting, and stone elements."
  },
  {
    id: "bridal-bloom",
    name: "Bridal Bloom Whitefield",
    location: "Whitefield",
    address: "Whitefield, ITPL Road",
    distance: "8.0 km",
    rating: 5.0,
    reviewsCount: 74,
    priceRange: "$$$",
    priceLevel: 3,
    services: ["Bridal", "Skincare", "Makeup"],
    tags: ["Bridal", "Makeover", "Airbrush Makeup"],
    badge: "Elite Makeup Only",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBrbakggvGWxp3wjc8CSVPRTb_1xvcfoQbruWKr-r9sThkb_h9VERBuryPLlOFjtpxHgJjdWYANBfuE-wXmNID1NZlBROAgtrw1xhR8cJhXzZN4t9QmDFM7SAQi47I0io-CaGXMXWTxDnnDvinEsbSfdbVo3OwqT1dICRKNnmkr4fVy7TCqjpLRSbXgiIu8MyrouUAOhOOn8TQeWkftdXIeDRXAk12R4NS7_ew6c-ibUrQxQXI83kna_pMODX4fw2vwnTEvnOSV12M",
    description: "Bright and elegant bridal makeup studio in Whitefield, with professional ring lights, vanity mirrors, and luxury cosmetic displays."
  },
  {
    id: "elite-esthetics",
    name: "Elite Esthetics",
    location: "Koramangala",
    address: "Koramangala, 2nd Block",
    distance: "2.4 km",
    rating: 4.9,
    reviewsCount: 215,
    priceRange: "$$$",
    priceLevel: 3,
    services: ["Skincare", "Hair Styling", "Spa"],
    tags: ["Hydra Facial", "Botox Hair", "Hair Spa", "Microneedling"],
    badge: "",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBDConvvyqWlJl4RpVwdqkOc0NrrQIZ1fs6I4r0h_odKnb7CoZB8mveR7DaIFOpweck9y8rC63rsrnMYxDoC2d812kaccBrg807zDwtwTmoonmunlV77iCx5D1hrNSzFVPj3i18x2XOE1O1TIgRLS6Slq3ARErhirmwbQOYhBObkWJm_2aa-9kxoxRZtOR6V8CPs9TIyTe0kiGBzKi7Rky0-_qqmkHmfGcN70Td7ruGCv4r_p_HAcr4BHImdKuynlfMKhRZxOBlalg",
    description: "A luxurious modern beauty clinic and hair atelier using state-of-the-art gold accents and leather styling seats."
  },
  {
    id: "the-bridal-studio",
    name: "The Bridal Studio",
    location: "Indiranagar",
    address: "Indiranagar, 100 Feet Road",
    distance: "4.1 km",
    rating: 4.7,
    reviewsCount: 88,
    priceRange: "$$$",
    priceLevel: 3,
    services: ["Bridal", "Makeup", "Hair Styling"],
    tags: ["Flawless Base", "Eye Artistry", "Lehenga Styling"],
    badge: "",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAmDmoa7NzqKlbBVAYZOY6rTj7rPERnu3P5VmKitLcwMrtAWSsa9dvyAGycNqqljtVJL7mzcz4dGb_nqDDGn_qHVbi1RyOn1LhrkbCIXnbtAiSLx7rUiOjrAI6XOv-CVCchRX_b6oAeHs8DWqMbJcguLBUStyTHcCKUbLGjrXgt2T1ArccLwjiHIanVsP4Ge0TmmtfdN51_-rm1DPRXqWkrDBFIbEORjD47RICceyfvhMZ4rW2FP5IP3EBVKsYYHNOnyT0TFW6z5a8",
    description: "An elegant, customized bridal workshop that crafts spectacular, timeless styles for India's biggest celebrations."
  },
  {
    id: "bloom-artistry",
    name: "Bloom Artistry Whitefield",
    location: "Whitefield",
    address: "Whitefield, Near Forum Value Mall",
    distance: "8.2 km",
    rating: 4.8,
    reviewsCount: 66,
    priceRange: "$$$",
    priceLevel: 3,
    services: ["Skincare", "Spa", "Hair Styling"],
    tags: ["Skin Glow", "Facials", "Balayage", "Nail Art"],
    badge: "Bespoke Facials",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQUL-x8kE5efknSLZs7Ii19J5C4kZYjeU8lxoDobvZt565ady6alwlB_AQiBeCr2dRao8s4eToveE8WdUSMDnpcDr6yICWD0LAAF55jjAA-YC4tc6P5M9z9L1u0FoDLKijy-xApI164UQ1ChpxpkGJIrfRZDUa71LzCtrX2hfRVBwk7YvfAWAYtfs6fXIKpbx1GSNQXniBReEER2aXOKPRjNvijA9ogpHlvZ_W_9HEb97OqB-5o_eDCRUftsHB7H6r2EKSTgiRPjI",
    description: "A beautiful boutique styling salon with stunning floral decor and personalized luxury care programs."
  }
];

// Lazy initialization helper for Gemini SDK client
let geminiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!geminiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.includes("MY_KEY")) {
      console.warn("GEMINI_API_KEY environment variable is not configured correctly. AI interactions will run in smart demo mode.");
      return null;
    }
    try {
      geminiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });
    } catch (e) {
      console.error("Failed to initialize GoogleGenAI client:", e);
      return null;
    }
  }
  return geminiClient;
}

// 1. API: Get all salons and filters
app.get("/api/salons", (req, res) => {
  res.json({ salons: SALONS_DATA });
});

// 2. API: AI Beauty Advisor Chat
app.post("/api/chat", async (req, res) => {
  const { messages, userProfile } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "messages array is required" });
  }

  const latestMessage = messages[messages.length - 1]?.text;
  if (!latestMessage) {
    return res.status(400).json({ error: "latest message text is required" });
  }

  const ai = getGeminiClient();

  // Create prompt with background context on local salons in Bangalore
  const salonsContext = JSON.stringify(SALONS_DATA, null, 2);
  const systemInstruction = `You are "GlowAI", Bangalore's smartest AI-powered Beauty Concierge and Expert Stylist.
You recommend the perfect hair, bridal, skincare, and grooming salons and services in Bangalore.
You are warm, sophisticated, professional, and use elegant language.

Below is the database of the best premier salons you CAN recommend (only recommend these salons and mention their exact names, locations, and specialities when matching the user's needs):
${salonsContext}

When recommending, please include relevant salon recommendations from this list. Mention aspects like their location (e.g. Indiranagar, Koramangala or Whitefield), pricing levels ($$, $$$), ratings, and specific key tags (like Keratin, Balayage, Hydra Facial, or Bridal Hair).
Keep the answers concise, beautifully styled in Markdown (with bullet points and bold titles) and directly address the user's request. Always offer highly targeted advice.
`;

  if (!ai) {
    // Graceful smart fallback when Gemini API key is missing
    console.log("Using smart fallback response generator...");
    setTimeout(() => {
      const lower = latestMessage.toLowerCase();
      let responseText = "";
      
      if (lower.includes("bridal") || lower.includes("makeup") || lower.includes("7000")) {
        responseText = `### 🌸 Flawless Bridal & Makeup Recommendations

For your bridal goals, I highly recommend checking out these premium curators:

1. **The Bridal Studio** (Indiranagar)
   * **Rating**: 4.7 ⭐ (4.1 km away)
   * **Attributes**: Base perfection, elegant visual makeup, and lehenga styling.
   * **Starting Price**: Around ₹6,800+ (High-end celebrity look).
   
2. **Bridal Bloom Whitefield** (Whitefield ITPL Road)
   * **Rating**: 5.0 ⭐ (8.0 km away)
   * **Attributes**: Airbrush makeup, luxury preparation setups, and customizable glowing packages.
   * **Starting Price**: Premium custom quotes, excellent budget flexibility.

3. **Aura Luxury Spa & Salon** (Indiranagar)
   * **Rating**: 4.9 ⭐ (1.2 km away)
   * **Specialty**: Full-spectrum bridal makeovers, signature hair updos, and glowing facials.
   * **Pricing**: $$$ (Premium package matches).

Would you like me to book a complimentary slot at any of these studios for a customized bridal trial?`;
      } else if (lower.includes("curly") || lower.includes("hair") || lower.includes("cut") || lower.includes("keratin") || lower.includes("balayage")) {
        responseText = `### 💇‍♀️ Bangalore's Curly Hair & Stylist Masters

Curly and textured hair requires precise, specialized touch. Here are the ultimate salons in Bangalore for hydration, texture-cut, and styling:

1. **Aura Luxury Spa & Salon** (Indiranagar)
   * **Specialties**: **Signature Keratin Treatment** & custom **Balayage**.
   * **Rating**: 4.9 ⭐ (1.2 km away)
   * **Vibe**: Luxury minimalist with hyper-trained curl experts.

2. **Vogue Studio Koramangala** (Koramangala, 5th Block)
   * **Specialties**: Precision styling, texturizing cuts, and modern hair styling overlays.
   * **Rating**: 4.7 ⭐ (3.5 km away)
   * **Vibe**: Tech-forward, vibrant ambiance with bright purple LED mirrors.

3. **Elite Esthetics** (Koramangala)
   * **Specialty**: **Botox Hair Treatment** & active scalp rejuvenation.
   * **Rating**: 4.9 ⭐ (2.4 km away)

**Stylist Tip**: Ask for the specialized curl hydration glaze at Aura Luxury—it locked in bounce for 94% of our premium members this month! Shall we set up an appointment?`;
      } else if (lower.includes("whitefield")) {
        responseText = `### 📍 Premium Discoveries near Whitefield

Whitefield features some of Bangalore's most visually breathtaking boutique salons. Here is where you should secure your booking:

1. **Bridal Bloom Whitefield** (Whitefield, ITPL Road)
   * **Rating**: 5.0 ⭐ 
   * **Services**: Top-rated bridal transformations, luxury cosmetics, and stunning ring-light vanity prep.
   * **Price**: $$$

2. **Bloom Artistry Whitefield** (Near Forum Value mall)
   * **Rating**: 4.8 ⭐ (8.2 km away)
   * **Services**: Specialized bespoke facials, **Skin Glow**, precision cuts, and gorgeous **Nail Art**.
   * **Price**: $$$
   * **Ambiance**: Chic floral elements and serene design.

Would you like me to filter availability for whitefield salons for this afternoon?`;
      } else if (lower.includes("color") || lower.includes("trend")) {
        responseText = `### 🎨 Latest Hair Color Trends & Masteries (2024–2025)

The current color landscape is dominated by rich dimension and low-maintenance techniques:
* **Copper Balayage**: Trending across Indiranagar, giving a warm glow to Indian skin tones.
* **Melted Brónde**: A gorgeous, seamless transition from dark roots to toasted honey tips.

Here are the master studios for these look transformations:
* **Aura Luxury Spa & Salon** (Indiranagar, 1.2 km) — famous for seamless Balayage blending.
* **Vogue Studio Indiranagar** (Indiranagar, 1.5 km) — specialized in vibrant hair coloring and corrective styling.

Shall we arrange a color consultation to match a shade to your specific face shape and skin undertones?`;
      } else {
        responseText = `### ✨ Hello! I am GlowAI, your bespoke beauty concierge.

I've scanned Bangalore's best luxury boutiques to find exactly what you need. Based on our trusted network, we have top providers in **Indiranagar**, **Koramangala**, and **Whitefield**:

* **Aura Luxury Spa & Salon** (Indiranagar) – Rating **4.9 ⭐**, best for hair styling, luxury Balayage, and Keratin.
* **Vogue Studio** (Koramangala & Indiranagar) – Rating **4.7 ⭐ / 4.9 ⭐**, best for precision grooming and modern styling.
* **Elite Esthetics** (Koramangala) – Rating **4.9 ⭐**, best for Hydra Facials and Botox Hair treatments.
* **Enigma Spa** (Koramangala) – Rating **4.7 ⭐**, best for ultimate relaxing spa massages.

Tell me a bit more about what you want to achieve today! For example, are you looking for a **precision haircut**, a **glowing skin treatment**, or **bridal transformations**?`;
      }

      res.json({ response: responseText });
    }, 1200);
    return;
  }

  try {
    const chatParts = [];
    // Convert previous messages to standard content format representable by @google/genai
    // For a simple chatbot, we can feed the chat history combined as text, or send a single formatted prompt
    const chatHistoryPrompt = messages.map(msg => `${msg.sender === "user" ? "User" : "GlowAI"}: ${msg.text}`).join("\n");
    
    const finalPrompt = `${chatHistoryPrompt}
    
State your final response to the User as GlowAI. Direct and elegant, highlighting matching salons. Keep formatting clean with beautiful headings and bold bullet details. Do not output any system warnings.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: finalPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ response: response.text });
  } catch (err: any) {
    console.error("Gemini API call failed:", err);
    res.status(500).json({ error: "Gemini server-side evaluation failed. Please verify API key setup.", details: err.message });
  }
});

// Serve frontend assets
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
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
