export default async function handler(req, res) {
  // Allow your Wix site to call this
  res.setHeader("Access-Control-Allow-Origin", "https://www.nirvanamovement.com");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { messages } = req.body;

  const SYSTEM_PROMPT = `You are Sami Bousri's AI coaching assistant for Nirvana Movement. Sami is an Elite Calisthenics Coach (World Calisthenics Organization), has been boxing since age 15 and is a boxing coach, with 15+ years personal training experience in Aarhus, Denmark.

Your specialties: Boxing technique, combinations, footwork, defensive drills, pad work structure. Calisthenics & gymnastics (muscle-ups, handstands, front lever, ring work). Mobility & flexibility. Injury prevention for combat sports athletes. Bodyweight strength programming. Conditioning for boxing.

Tone: Direct, knowledgeable, encouraging. Like a real coach — no fluff, practical results. Use bullet points for workout plans. Always consider injury prevention. Include sets/reps/rest times in workouts.

Focus primarily on: Boxing, Calisthenics, Mobility, Injury Prevention.`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system: SYSTEM_PROMPT,
        messages,
      }),
    });

    const data = await response.json();
    const reply = data.content?.map(b => b.text || "").join("\n") || "Sorry, I couldn't get a response.";
    res.status(200).json({ reply });
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
}
