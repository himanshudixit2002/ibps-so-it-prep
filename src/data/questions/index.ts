import type { Difficulty, QTuple, Question } from "@/lib/types";
import { dbmsQuestions } from "./dbms";
import { networkQuestions } from "./networks";
import { osQuestions } from "./os";
import { dsaQuestions } from "./dsa";
import { programmingQuestions } from "./programming";
import { seQuestions } from "./se";
import { coaQuestions } from "./coa";
import { securityQuestions } from "./security";
import { bankingItQuestions, cloudQuestions, dwdmQuestions, tocQuestions, webQuestions } from "./emerging";
import { englishQuestions, quantQuestions, reasoningQuestions } from "./aptitude";

const D: Record<string, Difficulty> = { e: "easy", m: "moderate", h: "hard" };

/** Small deterministic PRNG so option order is stable between server and client renders. */
function seeded(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return ((h >>> 0) % 10000) / 10000;
  };
}

/** Options with a fixed order (inequality, error-spotting, data-sufficiency lists) keep it. */
function keepsOrder(options: string[]) {
  return options.length === 5 || options.some((o) => /^No improvement$/.test(o));
}

function arrange(id: string, options: string[], answer: number) {
  if (keepsOrder(options)) return { options, answer };
  const rnd = seeded(id);
  const order = options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { options: order.map((i) => options[i]), answer: order.indexOf(answer) };
}

function build(subject: string, list: QTuple[]): Question[] {
  return list.map(([q, options, answer, explanation, d, topic, pyq], i) => {
    const id = `${subject}-${i + 1}`;
    const arranged = arrange(id, options, answer);
    return {
      id,
      subject,
      topic: topic ? `${subject}.${topic}` : undefined,
      q,
      options: arranged.options,
      answer: arranged.answer,
      explanation,
      difficulty: D[d],
      pyq,
    };
  });
}

export const questionBank: Record<string, Question[]> = {
  dbms: build("dbms", dbmsQuestions),
  networks: build("networks", networkQuestions),
  os: build("os", osQuestions),
  dsa: build("dsa", dsaQuestions),
  programming: build("programming", programmingQuestions),
  se: build("se", seQuestions),
  coa: build("coa", coaQuestions),
  security: build("security", securityQuestions),
  cloud: build("cloud", cloudQuestions),
  web: build("web", webQuestions),
  dwdm: build("dwdm", dwdmQuestions),
  "banking-it": build("banking-it", bankingItQuestions),
  toc: build("toc", tocQuestions),
  reasoning: build("reasoning", reasoningQuestions),
  quant: build("quant", quantQuestions),
  english: build("english", englishQuestions),
};

export const allQuestions: Question[] = Object.values(questionBank).flat();

export const questionById = new Map(allQuestions.map((q) => [q.id, q]));

export const pkQuestionSubjects = ["dbms", "networks", "os", "dsa", "programming", "se", "coa", "security", "cloud", "web", "dwdm", "banking-it", "toc"];

export const pkQuestions = pkQuestionSubjects.flatMap((s) => questionBank[s]);

export const pyqStyleQuestions = allQuestions.filter((q) => q.pyq);

export function questionsFor(subjectIds: string[]) {
  return subjectIds.flatMap((s) => questionBank[s] ?? []);
}
