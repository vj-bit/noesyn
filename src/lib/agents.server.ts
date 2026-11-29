import { generateResponse, GatewayError } from "@lovable.dev/ai-gateway";

export type AgentStep = { agent: string; role: string; output: string };
export type Deliberation =
  | { ok: true; steps: AgentStep[]; decision: string; confidence: number; risks: string[] }
  | { ok: false; error: string };

const schema = {
  type: "object",
  additionalProperties: false,
  required: ["steps", "decision", "confidence", "risks"],
  properties: {
    steps: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["agent", "role", "output"],
        properties: { agent: { type: "string" }, role: { type: "string" }, output: { type: "string" } },
      },
    },
    decision: { type: "string" },
    confidence: { type: "number" },
    risks: { type: "array", items: { type: "string" } },
  },
};

const instructions = `You simulate a team of autonomous AI agents deliberating on a real-world decision for an organisation or public system.
Produce exactly 5 steps in order, from these agents: Planner (breaks the goal down), Analyst (evidence, numbers, trade-offs), Domain Copilot (sector-specific expertise; name the sector in role), Critic (challenges assumptions, ethics, bias, equity), Synthesizer (reconciles views).
Each output is 2-4 concise sentences. Then give a final recommended decision (2-3 sentences), a confidence between 0 and 1, and 2-4 key risks. Keep a human-in-the-loop stance.
Assume the setting may be India or any other country: account for local language, affordability, last-mile delivery and public-system constraints, and prefer solutions that can be proven locally and then scaled elsewhere.`;

export async function runAgentMesh(question: string, language = "English"): Promise<Deliberation> {
  try {
    const res = await generateResponse({
      model: "openai/gpt-6.1-terra",
      instructions: `${instructions}\nWrite every agent output, the decision and the risks in ${language}, in simple everyday words suitable for being read aloud. Keep agent names in English.`,
      input: question,
      text: { format: { type: "json_schema", name: "deliberation", schema, strict: true } },
    });
    let text = "";
    for (const item of res.output ?? []) {
      if (item.type === "message") {
        for (const c of item.content) if (c.type === "output_text") text += c.text;
      }
    }
    const parsed = JSON.parse(text) as Omit<Extract<Deliberation, { ok: true }>, "ok">;
    return { ok: true, ...parsed };
  } catch (e) {
    console.error("agent mesh failed", e);
    if (e instanceof GatewayError && e.httpStatus === 429) return { ok: false, error: "The agents are busy right now. Please try again in a minute." };
    if (e instanceof GatewayError && e.httpStatus === 402) return { ok: false, error: "AI credits have run out for this workspace." };
    return { ok: false, error: "The agents couldn't finish this time. Please try again." };
  }
}
