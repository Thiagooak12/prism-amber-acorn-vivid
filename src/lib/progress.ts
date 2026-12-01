import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type Answer = { choice: number; correct: boolean };

type ProgressState = {
  read: string[];
  answers: Record<string, Answer>;
  plan: string[];
  drafts: Record<string, string>;
  last?: { materia: string; aula: string };
  markRead: (id: string) => void;
  unmarkRead: (id: string) => void;
  answer: (id: string, choice: number, correct: boolean) => void;
  clearAnswer: (id: string) => void;
  togglePlan: (id: string) => void;
  setDraft: (id: string, text: string) => void;
  setLast: (materia: string, aula: string) => void;
  reset: () => void;
};

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      read: [],
      answers: {},
      plan: [],
      drafts: {},
      last: undefined,
      markRead: (id) =>
        set({ read: get().read.includes(id) ? get().read : [...get().read, id] }),
      unmarkRead: (id) => set({ read: get().read.filter((item) => item !== id) }),
      answer: (id, choice, correct) =>
        set({ answers: { ...get().answers, [id]: { choice, correct } } }),
      clearAnswer: (id) => {
        const next = { ...get().answers };
        delete next[id];
        set({ answers: next });
      },
      togglePlan: (id) => {
        const plan = get().plan;
        set({
          plan: plan.includes(id) ? plan.filter((item) => item !== id) : [...plan, id],
        });
      },
      setDraft: (id, text) => set({ drafts: { ...get().drafts, [id]: text } }),
      setLast: (materia, aula) => set({ last: { materia, aula } }),
      reset: () => set({ read: [], answers: {}, plan: [], drafts: {}, last: undefined }),
    }),
    {
      name: "apostila-202-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);

export function lessonKey(materia: string, aula: string) {
  return `${materia}/${aula}`;
}
