import { topicsData } from './data';

const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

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
6. Use emojis sparingly (🌱, ♻️, 🌍) to keep it friendly
`;

  return context;
};

export const askOpenAI = async (userQuestion) => {
  if (!OPENAI_API_KEY || OPENAI_API_KEY === 'your_api_key_here') {
    return null; // Will use static fallback
  }

  try {
    const context = buildContext();

    console.log('Making API request to OpenAI...');
    
    const response = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: context
          },
          {
            role: 'user',
            content: userQuestion
          }
        ],
        max_tokens: 500,
        temperature: 0.7
      })
    });

    console.log('Response status:', response.status);

    if (!response.ok) {
      console.log('OpenAI API failed');
      return null; // Will use static fallback
    }

    const data = await response.json();
    console.log('OpenAI API Response received successfully');
    
    const aiResponse = data.choices[0].message.content;

    // Extract relevant sources
    const sources = [];
    topicsData.forEach(topic => {
      if (aiResponse.toLowerCase().includes(topic.title.toLowerCase().substring(0, 15))) {
        sources.push(topic.title);
      }
    });

    return {
      text: aiResponse,
      sources: sources.slice(0, 3),
      error: false
    };

  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    return null; // Will use static fallback
  }
};
