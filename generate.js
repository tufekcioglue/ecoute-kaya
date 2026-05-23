export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const { videoTitle, videoCat } = req.body;
  if (!videoTitle) return res.status(400).json({ error: 'Missing videoTitle' });

  const prompt = `You are an expert French language teacher creating a listening comprehension exercise for Kaya, a 10th-grade student (B2-C1 level) at St. Joseph French School in Istanbul.

The student is watching a TV5 Monde video titled: "${videoTitle}" (topic: ${videoCat}).

Generate a comprehension exercise based on what a typical TV5 Monde report on this topic would cover.

Respond ONLY with valid JSON, no markdown, no extra text:
{
  "exerciseTitle": "Titre de l'exercice en français",
  "questions": [
    {"question": "Question en français","options": ["A","B","C","D"],"correct": 0,"explanation": "Explication courte en français"},
    {"question": "Deuxième question","options": ["A","B","C","D"],"correct": 2,"explanation": "Explication"},
    {"question": "Troisième question","options": ["A","B","C","D"],"correct": 1,"explanation": "Explication"},
    {"question": "Quatrième question","options": ["A","B","C","D"],"correct": 3,"explanation": "Explication"}
  ],
  "keyVocab": [
    {"word": "mot clé","definition": "définition courte"},
    {"word": "expression","definition": "sens"},
    {"word": "terme","definition": "définition"},
    {"word": "mot","definition": "définition"}
  ]
}
All text in French. Questions must be B2-C1 level: inference, nuance, vocabulary in context, speaker's intent.`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      return res.status(response.status).json({ error: err.error?.message || 'API error' });
    }

    const data = await response.json();
    const raw = data.content.map(b => b.text || '').join('');
    const clean = raw.replace(/```json|```/g, '').trim();
    const exercise = JSON.parse(clean);
    return res.status(200).json(exercise);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
