// lib/ai.ts
// Centralized AI helpers using a0.dev LLM API
// Expo-compatible, no native modules required

export type DiagnoseInput = {
  description: string;
  tags?: string[];
  vehicleType?: "Motorcycle" | "Car" | "EV";
};

export type DiagnoseResult = {
  probableCauses: { title: string; confidence: number; checks: string[] }[];
  suggestedTags: string[];
  severity: "low" | "medium" | "high";
  nextSteps: string[];
};

export type ModerationLabel =
  | "spam"
  | "safe"
  | "nsfw"
  | "toxic"
  | "off_topic"
  | "unknown";

const LLM_URL = "https://api.a0.dev/ai/llm";

async function llmStructured<T>(
  system: string,
  user: string,
  schema: object
): Promise<T> {
  const res = await globalThis.fetch(LLM_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      schema,
    }),
  });
  if (!res.ok) throw new Error("AI request failed");
  const json = await res.json();
  // Prefer structured schema_data if present; fallback to parsing completion
  const data = (json && json.schema_data) as T | undefined;
  if (data) return data;
  // naive fallback
  return JSON.parse(json.completion) as T;
}

export async function diagnoseIssue(
  input: DiagnoseInput
): Promise<DiagnoseResult> {
  const schema = {
    type: "object",
    properties: {
      probableCauses: {
        type: "array",
        items: {
          type: "object",
          properties: {
            title: { type: "string" },
            confidence: { type: "number" },
            checks: { type: "array", items: { type: "string" } },
          },
          required: ["title", "confidence", "checks"],
        },
      },
      suggestedTags: { type: "array", items: { type: "string" } },
      severity: { type: "string", enum: ["low", "medium", "high"] },
      nextSteps: { type: "array", items: { type: "string" } },
    },
    required: ["probableCauses", "suggestedTags", "severity", "nextSteps"],
    additionalProperties: false,
  } as const;

  const user = `Vehicle: ${input.vehicleType || "Unknown"}\nKnown tags: ${(
    input.tags || []
  ).join(", ")}\nIssue description: ${input.description}`;
  return await llmStructured<DiagnoseResult>(
    "You are a certified automotive technician. Provide concise diagnostics for the described issue. Return JSON only.",
    user,
    schema as unknown as object
  );
}

export async function translate(
  text: string,
  targetLang: string = "en"
): Promise<string> {
  const schema = {
    type: "object",
    properties: { out: { type: "string" } },
    required: ["out"],
  } as const;
  const data = await llmStructured<{ out: string }>(
    `Translate the user text into ${targetLang}. Keep technical terms accurate. JSON only with { out }.`,
    text,
    schema as unknown as object
  );
  return data.out;
}

export async function moderate(
  text: string
): Promise<{ label: ModerationLabel; reasons: string[] }> {
  const schema = {
    type: "object",
    properties: {
      label: {
        type: "string",
        enum: ["spam", "safe", "nsfw", "toxic", "off_topic", "unknown"],
      },
      reasons: { type: "array", items: { type: "string" } },
    },
    required: ["label", "reasons"],
  } as const;
  return await llmStructured(
    "Classify the content for community safety and spam. Prefer safe if unsure. Return JSON.",
    text,
    schema as unknown as object
  );
}

export async function recommendForUser(context: {
  recentTitles: string[];
  interests: string[];
}): Promise<{ topics: string[]; people: string[] }> {
  const schema = {
    type: "object",
    properties: {
      topics: { type: "array", items: { type: "string" } },
      people: { type: "array", items: { type: "string" } },
    },
    required: ["topics", "people"],
  } as const;
  const user = `Recent titles: ${context.recentTitles.join(
    " | "
  )}\nInterests: ${context.interests.join(", ")}`;
  return await llmStructured(
    "Recommend automotive topics and expert profiles to follow. Return concise JSON.",
    user,
    schema as unknown as object
  );
}

export async function explainObdCode(
  code: string,
  vehicleType: "Motorcycle" | "Car" | "EV" = "Car"
): Promise<{
  title: string;
  description: string;
  commonCauses: string[];
  severity: "low" | "medium" | "high";
  recommendedActions: string[];
}> {
  const schema = {
    type: "object",
    properties: {
      title: { type: "string" },
      description: { type: "string" },
      commonCauses: { type: "array", items: { type: "string" } },
      severity: { type: "string", enum: ["low", "medium", "high"] },
      recommendedActions: { type: "array", items: { type: "string" } },
    },
    required: [
      "title",
      "description",
      "commonCauses",
      "severity",
      "recommendedActions",
    ],
  } as const;
  const user = `Vehicle: ${vehicleType}. OBD-II code: ${code}. Provide concise explanation for enthusiasts with actionable steps.`;
  return await llmStructured(
    "You are an automotive diagnostics expert. Explain the OBD code clearly and practically. Return JSON only.",
    user,
    schema as unknown as object
  );
}

// --- New helpers for Create Post enhancements ---
export async function analyzeMedia(
  urls: string[]
): Promise<{ suggestedTags: string[]; parts: string[] }> {
  const schema = {
    type: "object",
    properties: {
      suggestedTags: { type: "array", items: { type: "string" } },
      parts: { type: "array", items: { type: "string" } },
    },
    required: ["suggestedTags", "parts"],
  } as const;
  const user = `Analyze these media URLs and infer automotive parts and tags. URLs: ${urls.join(
    ", "
  )}`;
  return await llmStructured(
    "You are a vision assistant. Infer likely parts and tags from the images/videos provided. Return JSON only.",
    user,
    schema as unknown as object
  );
}

export async function qualityScore(input: {
  title: string;
  body: string;
  tags: string[];
}): Promise<{ score: number; reasons: string[]; suggestions: string[] }> {
  const schema = {
    type: "object",
    properties: {
      score: { type: "number" },
      reasons: { type: "array", items: { type: "string" } },
      suggestions: { type: "array", items: { type: "string" } },
    },
    required: ["score", "reasons", "suggestions"],
  } as const;
  const user = `Evaluate post quality from 0-100 for clarity and completeness. Title: ${
    input.title
  }\nBody: ${input.body}\nTags: ${input.tags.join(", ")}`;
  return await llmStructured(
    "Score the quality of a technical post. Higher is better. Provide short reasons and concrete improvement suggestions. JSON only.",
    user,
    schema as unknown as object
  );
}

export async function similarPosts(input: {
  title: string;
  body: string;
  tags: string[];
}): Promise<{ titles: string[] }> {
  const schema = {
    type: "object",
    properties: { titles: { type: "array", items: { type: "string" } } },
    required: ["titles"],
  } as const;
  const user = `Suggest similar post titles to avoid duplicates. Title: ${
    input.title
  }\nBody: ${input.body}\nTags: ${input.tags.join(", ")}`;
  return await llmStructured(
    "Return 5 similar post titles users might have already asked about. JSON only.",
    user,
    schema as unknown as object
  );
}

export async function suggestTemplates(
  category: string
): Promise<{ templates: { title: string; body: string }[] }> {
  const schema = {
    type: "object",
    properties: {
      templates: {
        type: "array",
        items: {
          type: "object",
          properties: { title: { type: "string" }, body: { type: "string" } },
          required: ["title", "body"],
        },
      },
    },
    required: ["templates"],
  } as const;
  const user = `Category: ${category}. Provide useful templates for a new post. Include placeholders like <vehicle>, <symptom>, <what_tried>.`;
  return await llmStructured(
    "Return 3 succinct post templates tailored to the given category. JSON only.",
    user,
    schema as unknown as object
  );
}

// --- New helpers for Messaging ---
export async function translateMessage(
  text: string,
  targetLang: string
): Promise<{ translated: string }> {
  const schema = {
    type: "object",
    properties: { translated: { type: "string" } },
    required: ["translated"],
  } as const;
  return await llmStructured(
    `Translate to ${targetLang}. Keep technical terms intact. JSON only with { translated }.`,
    text,
    schema as unknown as object
  );
}

export async function smartReplies(context: {
  lastMessages: string[];
  language?: string;
}): Promise<{ suggestions: string[] }> {
  const schema = {
    type: "object",
    properties: { suggestions: { type: "array", items: { type: "string" } } },
    required: ["suggestions"],
  } as const;
  const user = `Language: ${
    context.language || "en"
  }\nRecent: ${context.lastMessages.join(" | ")}`;
  return await llmStructured(
    "Propose 3 short helpful smart replies for a technical chat. JSON only.",
    user,
    schema as unknown as object
  );
}

export async function summarizeConversation(
  messages: { from: string; text: string }[]
): Promise<{ summary: string }> {
  const schema = {
    type: "object",
    properties: { summary: { type: "string" } },
    required: ["summary"],
  } as const;
  const user = messages.map((m) => `${m.from}: ${m.text}`).join("\n");
  return await llmStructured(
    "Summarize the conversation focusing on the core problem and attempted solutions. JSON only.",
    user,
    schema as unknown as object
  );
}

export async function highlightSolutions(
  messages: { from: string; text: string }[]
): Promise<{ highlights: string[] }> {
  const schema = {
    type: "object",
    properties: { highlights: { type: "array", items: { type: "string" } } },
    required: ["highlights"],
  } as const;
  const user = messages.map((m) => `${m.from}: ${m.text}`).join("\n");
  return await llmStructured(
    "Extract the key solution steps or suggestions from the conversation. JSON only.",
    user,
    schema as unknown as object
  );
}
