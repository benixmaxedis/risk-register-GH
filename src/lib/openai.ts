import OpenAI from 'openai'

const STORAGE_KEY = 'gemlife-openai-key'

export function getApiKey(): string {
  return localStorage.getItem(STORAGE_KEY) ?? import.meta.env.VITE_OPENAI_API_KEY ?? ''
}

export function setApiKey(key: string): void {
  localStorage.setItem(STORAGE_KEY, key)
}

export function getOpenAIClient(): OpenAI | null {
  const apiKey = getApiKey()
  if (!apiKey) return null
  return new OpenAI({ apiKey, dangerouslyAllowBrowser: true })
}

export async function generateRiskSuggestions(
  prompt: string
): Promise<{
  title: string
  description: string
  causes: string[]
  consequences: string[]
  consequenceCategory: string
  inherentConsequenceRating: string
  inherentLikelihoodRating: string
} | null> {
  const client = getOpenAIClient()
  if (!client) return null

  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: `You are a risk management expert helping to create entries for a strategic risk register.
Given a risk scenario description, generate a structured risk entry.

Respond with JSON only, using this exact structure:
{
  "title": "Brief risk title",
  "description": "Clear description of the risk event",
  "causes": ["cause 1", "cause 2", ...],
  "consequences": ["consequence 1", "consequence 2", ...],
  "consequenceCategory": "one of: Finance, Work Health & Safety, Information Technology, Legal & Regulatory, LLC Project Delivery, Reputation, Service Disruption, People & Culture, Environment",
  "inherentConsequenceRating": "one of: Insignificant, Minor, Moderate, Major, Catastrophic",
  "inherentLikelihoodRating": "one of: Rare, Unlikely, Possible, Likely, Almost Certain"
}

Provide realistic, detailed entries appropriate for a property development/retirement living company (GemLife).`,
      },
      { role: 'user', content: prompt },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.7,
  })

  const content = response.choices[0]?.message?.content
  if (!content) return null
  return JSON.parse(content)
}

export async function generateMitigationSuggestions(
  riskTitle: string,
  riskDescription: string,
  existingControls: string[]
): Promise<{
  suggestedControls: string[]
  suggestedActions: string[]
  rationale: string
} | null> {
  const client = getOpenAIClient()
  if (!client) return null

  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: `You are a risk management expert. Given a risk and its existing controls, suggest additional mitigation strategies.

Respond with JSON only:
{
  "suggestedControls": ["control 1", "control 2", ...],
  "suggestedActions": ["action 1", "action 2", ...],
  "rationale": "Brief explanation of the mitigation strategy"
}

Provide practical, implementable suggestions for a property development/retirement living company.`,
      },
      {
        role: 'user',
        content: `Risk: ${riskTitle}\n\nDescription: ${riskDescription}\n\nExisting Controls:\n${existingControls.map((c, i) => `${i + 1}. ${c}`).join('\n')}`,
      },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.7,
  })

  const content = response.choices[0]?.message?.content
  if (!content) return null
  return JSON.parse(content)
}
