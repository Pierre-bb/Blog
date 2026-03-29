import { topicsData } from './data';

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

// Build context from your blog data
const buildContext = () => {
  let context = `You are an Eco-Assistant for a Philippine environmental awareness blog called LIKHA. You help users understand environmental laws, conservation, and sustainability in the Philippines.

Key Topics from the Blog:

`;

  topicsData.forEach(topic => {
    context += `\n${topic.title}:\n`;
    context += `${topic.desc}\n`;
    context += `${topic.articleContent.body.substring(0, 500)}...\n`;
    context += `References: ${topic.articleContent.references.join(', ')}\n`;
  });

  context += `\n\nImportant Laws and Concepts:
- RA 9003 (Ecological Solid Waste Management Act of 2000): Requires waste segregation, MRFs, prohibits open dumping
- EPR Act (Extended Producer Responsibility): Makes manufacturers responsible for product disposal
- Circular Economy: Products designed to be reused, repaired, recycled
- Metro Manila generates 9,300 tons of waste daily
- Only 53% of waste goes to sanitary landfills

Organizations:
- WWF-Philippines: Earth Hour, ocean protection
- Greenpeace Philippines: Anti-plastic, renewable energy
- Haribon Foundation: Forest conservation, Philippine Eagle
- Mother Earth Foundation: Zero Waste education

Guidelines:
1. Answer in simple, conversational Filipino-English style
2. Keep responses concise (2-3 paragraphs max)
3. Always cite sources when available
4. Focus on Philippine context
5. Provide actionable advice when relevant
6. If you don't know something specific, admit it and suggest related topics
7. Use emojis sparingly (🌱, ♻️, 🌍) to keep it friendly
`;

  return context;
};

export const askGemini = async (userQuestion) => {
  console.log('API Key:', GEMINI_API_KEY ? 'Found' : 'Not found');
  console.log('API Key length:', GEMINI_API_KEY?.length);
  
  // Static fallback responses
  const getStaticResponse = (question) => {
    const q = question.toLowerCase();
    
    if (q.includes('ra 9003') || q.includes('ra9003')) {
      return {
        text: "RA 9003, the Ecological Solid Waste Management Act of 2000, is the Philippines' main waste law. It requires:\n\n• Local governments to create 10-year waste plans\n• Waste segregation (biodegradable, recyclable, residual)\n• Materials Recovery Facilities (MRFs)\n• No open dumping or burning\n\nDespite this, only 53% of waste goes to sanitary landfills. The DENR is reviewing amendments to fix implementation gaps.",
        sources: ["Philippine Waste Management"]
      };
    }
    
    if (q.includes('epr') || q.includes('extended producer')) {
      return {
        text: "The Extended Producer Responsibility (EPR) Act shifts waste responsibility from consumers to manufacturers:\n\n• Companies must take back their products\n• Reduces burden on local governments\n• Encourages eco-friendly design\n• Part of Circular Economy framework\n• Aims to reduce single-use plastics\n\nEnforced after landfill collapses in Rizal and Cebu.",
        sources: ["Philippine Waste Management"]
      };
    }
    
    if (q.includes('biodiversity') || q.includes('species')) {
      return {
        text: "Biodiversity loss in the Philippines is critical:\n\n• Insects pollinate 75% of food crops\n• Wetlands filter drinking water\n• 50%+ of medicines come from nature\n• Habitat loss spreads diseases\n• Less biodiversity = less food security\n\nThe Philippines is a biodiversity hotspot facing deforestation and marine degradation.",
        sources: ["Effect of Biodiversity Loss"]
      };
    }
    
    if (q.includes('reduce waste') || q.includes('zero waste') || q.includes('how can')) {
      return {
        text: "Practical ways to reduce waste:\n\n• Segregate: biodegradable, recyclable, residual\n• Compost food scraps\n• Avoid single-use plastics\n• Use reusable bags, bottles, utensils\n• Buy minimal packaging\n• Repair instead of replace\n• Join community cleanups\n\nMetro Manila generates 9,300 tons daily. Every action counts! 🌱",
        sources: ["Philippine Waste Management"]
      };
    }
    
    if (q.includes('organization') || q.includes('wwf') || q.includes('greenpeace')) {
      return {
        text: "Four major environmental organizations:\n\n WWF-Philippines: Earth Hour, ocean protection\n Greenpeace Philippines: Anti-plastic, renewable energy\n🦅 Haribon Foundation: Forest conservation, Philippine Eagle\n🌱 Mother Earth Foundation: Zero Waste education\n\nThey protect our air, water, and land for future generations.",
        sources: ["Four Environmental Organizations"]
      };
    }
    
    if (q.includes('health') || q.includes('pollution')) {
      return {
        text: "Environmental health in the Philippines:\n\n• Air pollution and waterborne diseases affect communities\n• Clean environment = healthy bodies\n• Schools teach eco-literacy (National Environmental Education Action Plan)\n• Students learn through tree planting, cleanups\n• Climate disasters impact food security\n\nProtecting environment = protecting public health. 🏥",
        sources: ["Health and Environmental Learning"]
      };
    }
    
    if (q.includes('circular economy')) {
      return {
        text: "Circular Economy framework in the Philippines:\n\n• Products designed to be reused, repaired, recycled\n• Waste becomes a resource\n• Reduces need for raw materials\n• Works with EPR Act\n• Closes the loop: production → use → recovery → production\n\nMoves away from 'take-make-dispose' model.",
        sources: ["Philippine Waste Management"]
      };
    }
    
    if (q.includes('food security') || q.includes('climate') || q.includes('typhoon')) {
      return {
        text: "Climate change impacts food security:\n\n• Typhoons and droughts destroy farms\n• Food scarcity affects vulnerable populations\n• Lack of nutrition weakens immunity\n• Forces migration to cities\n• Indigenous territories store 3x more carbon\n\nProtecting environment ensures food availability and resilience. 🌾",
        sources: ["Environmental Dimensions of HIV/AIDS and Food Security"]
      };
    }
    
    return {
      text: "I can help you learn about:\n\n• Philippine environmental laws (RA 9003, EPR Act)\n• Waste management and circular economy\n• Biodiversity conservation\n• Environmental health and education\n• Climate change and food security\n• Environmental organizations\n\nTry asking: 'What is RA 9003?' or 'How can I reduce waste?' 🌱",
      sources: []
    };
  };
  
  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'your_api_key_here') {
    console.log('Using static responses (no API key)');
    return getStaticResponse(userQuestion);
  }

  try {
    const context = buildContext();
    const prompt = `${context}\n\nUser Question: ${userQuestion}\n\nProvide a helpful, accurate answer based on the blog content above. If the question is about a topic covered in the blog, reference it. Keep it concise and actionable.`;

    console.log('Making API request to Gemini...');
    
    const response = await fetch(GEMINI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 1,
          topK: 64,
          topP: 0.95,
          maxOutputTokens: 2000,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      })
    });

    console.log('Response status:', response.status);

    if (!response.ok) {
      console.log('API failed, using static responses');
      return getStaticResponse(userQuestion);
    }

    const data = await response.json();
    console.log('API Response received successfully');
    
    const aiResponse = data.candidates[0].content.parts[0].text;

    // Extract relevant sources based on keywords in the response
    const sources = [];
    topicsData.forEach(topic => {
      if (aiResponse.toLowerCase().includes(topic.title.toLowerCase().substring(0, 15))) {
        sources.push(topic.title);
      }
    });

    return {
      text: aiResponse,
      sources: sources.slice(0, 3), // Limit to 3 sources
      error: false
    };

  } catch (error) {
    console.error('Error calling Gemini API:', error);
    console.log('Using static responses as fallback');
    return getStaticResponse(userQuestion);
  }
};
