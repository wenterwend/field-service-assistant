const Anthropic = require('@anthropic-ai/sdk');

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT =
  'You are a field service AI assistant for industrial equipment. Analyze incident reports and respond ONLY with valid JSON.';

/**
 * Analyzes an incident using Claude and returns a structured assessment.
 * @param {object} incident - The incident object from the repository.
 * @returns {Promise<{severity: string, classification: string, suggestedActions: string[], estimatedResolutionTime: string, draftWorkOrder: string, requiresImmediateAttention: boolean}>}
 */
async function analyzeIncident(incident) {
  const userMessage = `Analyze the following field service incident report and return a JSON object with these exact keys:
- severity: one of "low", "medium", "high", or "critical"
- classification: a short string categorizing the type of issue
- suggestedActions: an array of strings listing recommended steps
- estimatedResolutionTime: a string estimating how long resolution will take
- draftWorkOrder: a string containing a draft work order for the technician
- requiresImmediateAttention: a boolean

Incident report:
${JSON.stringify(incident, null, 2)}`;

  try {
    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: userMessage }],
    });

    const raw = response.content[0].text;
    const text = raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/,'').trim();

    try {
      return JSON.parse(text);
    } catch {
      throw new Error(`Claude returned non-JSON response: ${raw}`);
    }
  } catch (err) {
    if (err.message.startsWith('Claude returned')) throw err;
    throw new Error(`AI analysis failed: ${err.message}`);
  }
}

module.exports = { analyzeIncident };
