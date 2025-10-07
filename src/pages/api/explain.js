
export default async function handler(req,res){
  if (req.method !== 'POST') return res.status(405).end()
  const { prompt } = req.body
  if (!prompt) return res.status(400).json({ error: 'prompt required' })

  // Mock response if no API key set (works offline)
  if (!process.env.OPENAI_API_KEY){
    return res.status(200).json({ text: 'Plants make food using sunlight. They take water and CO2, convert into sugar and release oxygen. Example: green leaves use sunlight to make energy.' })
  }

  try{
    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type':'application/json', 'Authorization': `Bearer ${process.env.OPENAI_API_KEY}` },
      body: JSON.stringify({ model: 'gpt-4o-mini', messages:[{role:'system', content: 'Explain simply for Class 8 student'}, {role:'user', content: prompt}], max_tokens:400 })
    })
    const data = await resp.json()
    const text = data?.choices?.[0]?.message?.content || 'No reply'
    res.status(200).json({ text })
  }catch(err){
    console.error(err)
    res.status(500).json({ error: 'AI error' })
  }
}
