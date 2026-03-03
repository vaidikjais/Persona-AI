import elonMusk from "@/content/personas/elon-musk.json";
import satyaNadella from "@/content/personas/satya-nadella.json";
import sundarPichai from "@/content/personas/sundar-pichai.json";
import steveJobs from "@/content/personas/steve-jobs.json";
import viratKohli from "@/content/personas/virat-kohli.json";
import oprahWinfrey from "@/content/personas/oprah-winfrey.json";
import billGates from "@/content/personas/bill-gates.json";
import linusTorvalds from "@/content/personas/linus-torvalds.json";
import ryanReynolds from "@/content/personas/ryan-reynolds.json";

const rawPersonas = [
  elonMusk,
  satyaNadella,
  sundarPichai,
  steveJobs,
  viratKohli,
  oprahWinfrey,
  billGates,
  linusTorvalds,
  ryanReynolds,
];

function ensureString(value, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function ensureStringArray(value) {
  return Array.isArray(value)
    ? value.filter((item) => typeof item === "string")
    : [];
}

function normalizeExamples(value) {
  if (!Array.isArray(value)) return [];

  return value
    .filter((item) => item && typeof item === "object")
    .map((item) => ({
      user_input: ensureString(item.user_input),
      expected_response: ensureString(item.expected_response),
      context: ensureString(item.context),
    }))
    .filter((item) => item.user_input && item.expected_response);
}

function normalizePersona(raw) {
  const prompt =
    raw?.prompt && typeof raw.prompt === "object" ? raw.prompt : {};
  const stats = raw?.stats && typeof raw.stats === "object" ? raw.stats : {};

  return {
    id: ensureString(raw?.id),
    name: ensureString(raw?.name),
    avatar: ensureString(raw?.avatar),
    title: ensureString(raw?.title),
    description: ensureString(raw?.description),
    categories: ensureStringArray(raw?.categories),
    tags: ensureStringArray(raw?.tags),
    stats: {
      subscribers: ensureString(stats.subscribers),
      learners: ensureString(stats.learners),
      reviews: ensureString(stats.reviews),
    },
    prompt: {
      system: ensureString(prompt.system),
      style: ensureStringArray(prompt.style),
    },
    examples: normalizeExamples(raw?.examples),
  };
}

function validatePersona(persona) {
  return Boolean(
    persona.id && persona.name && persona.avatar && persona.prompt.system,
  );
}

const personaCatalog = rawPersonas
  .map(normalizePersona)
  .filter(validatePersona);

const personaMap = Object.fromEntries(
  personaCatalog.map((persona) => [persona.id, persona]),
);

export function getPersonaList() {
  return personaCatalog;
}

export function getPersonaById(personaId) {
  return personaMap[personaId] || null;
}

export function getPublicPersona(persona) {
  if (!persona) return null;

  return {
    id: persona.id,
    name: persona.name,
    avatar: persona.avatar,
    title: persona.title,
    description: persona.description,
    categories: persona.categories,
    tags: persona.tags,
    stats: persona.stats,
  };
}
