import { create } from "zustand";
const questions = [
  {
    id: 1,
    question: "Which hook is used for side effects in React?",
    options: ["useState", "useEffect", "useMemo", "useContext"],
    answer: "useEffect",
  },
  {
    id: 2,
    question: "What does Tailwind CSS primarily use for styling?",
    options: ["CSS Modules", "Inline Styles", "Utility Classes", "SASS"],
    answer: "Utility Classes",
  },
  {
    id: 3,
    question: "What is the purpose of useState hook in React?",
    options: [
      "To manage side effects",
      "To manage state in functional components",
      "To optimize performance",
      "To handle routing",
    ],
    answer: "To manage state in functional components",
  },
  {
    id: 4,
    question: "Which of the following is used for state management in React?",
    options: ["Redux", "Zustand", "Context API", "All of the above"],
    answer: "All of the above",
  },
  {
    id: 5,
    question: "What is the virtual DOM in React?",
    options: [
      "A fake database",
      "A lightweight representation of the real DOM",
      "A CSS framework",
      "A routing library",
    ],
    answer: "A lightweight representation of the real DOM",
  },
  {
    id: 6,
    question: "How do you pass data from parent to child in React?",
    options: ["State", "Props", "Context", "Local Storage"],
    answer: "Props",
  },
  {
    id: 7,
    question: "What does the useContext hook do?",
    options: [
      "Manages form state",
      "Accesses context values without prop drilling",
      "Optimizes renders",
      "Fetches data from APIs",
    ],
    answer: "Accesses context values without prop drilling",
  },
  {
    id: 8,
    question: "Which React hook is used for performance optimization?",
    options: ["useEffect", "useMemo", "useCallback", "Both useMemo and useCallback"],
    answer: "Both useMemo and useCallback",
  },
];


const useQuizStore = create((set) => ({
  questions,
  currentQuestionIndex: 0,
  score: 0,
  isFinished: false,
  selectedAnswer: null,
  selectAnswer: (answer) => set({ selectedAnswer: answer }),
  nextQuestion: () =>
    set((state) => {
      const isCorrect =
        state.selectedAnswer ===
        state.questions[state.currentQuestionIndex].answer;
      const nextIndex = state.currentQuestionIndex + 1;
      const finished = nextIndex >= state.questions.length;
      return {
        score: isCorrect ? state.score + 1 : state.score,
        currentQuestionIndex: finished ? state.currentQuestionIndex : nextIndex,
        isFinished: finished,
        selectedAnswer: null,
      };
    }),
  resetQuiz: () =>
    set({
      currentQuestionIndex: 0,
      score: 0,
      isFinished: false,
      selectedAnswer: null,
    }),
}));
export default useQuizStore;
