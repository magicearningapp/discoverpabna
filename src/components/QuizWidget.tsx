import { useState, useEffect } from "react";
import { QUIZ_QUESTIONS } from "../data";
import { toBanglaDigits } from "./Header";
import { Award, CheckCircle, XCircle, RotateCcw, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { QuizQuestion } from "../types";

export default function QuizWidget() {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  // Load a shuffled subset of 5 questions on mount and on restart
  const loadNewRound = () => {
    const shuffled = [...QUIZ_QUESTIONS].sort(() => Math.random() - 0.5);
    setQuestions(shuffled.slice(0, 5));
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setShowResults(false);
  };

  useEffect(() => {
    loadNewRound();
  }, []);

  const currentQuestion = questions[currentIndex];

  const handleAnswerSelect = (option: string | number) => {
    if (isAnswered || !currentQuestion) return;
    setSelectedAnswer(option);
    setIsAnswered(true);

    const isCorrect = option.toString().trim() === currentQuestion.answer.toString().trim();
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setShowResults(true);
    }
  };

  if (questions.length === 0 || !currentQuestion) {
    return (
      <div className="w-full bg-white border-3 border-[#1A1A1A] p-6 shadow-[5px_5px_0px_0px_rgba(26,26,26,1)] flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#B38F4D]"></div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white border-3 border-[#1A1A1A] p-6 shadow-[5px_5px_0px_0px_rgba(26,26,26,1)] transition-all hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[6px_6px_0px_0px_rgba(26,26,26,1)]">
      <div className="flex items-center justify-between border-b-2 border-dashed border-gray-200 pb-3 mb-4">
        <h3 className="font-heading text-lg font-black text-[#1A1A1A] flex items-center gap-2">
          🏆 পাবনার ঐতিহ্য ও সাধারণ জ্ঞান কুইজ
        </h3>
        <span className="font-mono text-[10px] font-bold uppercase bg-[#B38F4D]/10 text-[#B38F4D] px-2.5 py-1 border border-[#B38F4D]/30">
          কুইজ মাস্টার ২.০
        </span>
      </div>

      <AnimatePresence mode="wait">
        {!showResults ? (
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col"
          >
            {/* Progress Bar */}
            <div className="w-full flex justify-between items-center text-xs text-gray-500 mb-4 font-sans">
              <span>প্রশ্ন: {toBanglaDigits(currentIndex + 1)} / {toBanglaDigits(questions.length)}</span>
              <span className="font-bold text-[#B38F4D]">স্কোর: {toBanglaDigits(score)}</span>
            </div>
            <div className="w-full bg-gray-100 h-1.5 mb-5 border border-gray-200">
              <div
                className="bg-[#B38F4D] h-full transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              ></div>
            </div>

            {/* Question Text */}
            <p className="font-heading text-[15px] font-black text-[#1A1A1A] leading-relaxed mb-5">
              প্রশ্ন {toBanglaDigits(currentIndex + 1)}: {currentQuestion.question}
            </p>

            {/* Options List */}
            <div className="grid grid-cols-1 gap-3">
              {currentQuestion.options.map((option, idx) => {
                const optStr = option.toString();
                const isSelected = selectedAnswer?.toString() === optStr;
                const isCorrectAnswer = currentQuestion.answer.toString() === optStr;

                let buttonClass = "w-full text-left p-3.5 border-2 border-[#1A1A1A] font-bold text-xs sm:text-sm bg-[#FAF8F5] transition-all hover:bg-white";
                if (isAnswered) {
                  if (isCorrectAnswer) {
                    buttonClass = "w-full text-left p-3.5 border-2 border-[#10B981] font-bold text-xs sm:text-sm bg-[#ECFDF5] text-[#065F46] shadow-[2px_2px_0px_0px_#10B981]";
                  } else if (isSelected) {
                    buttonClass = "w-full text-left p-3.5 border-2 border-[#EF4444] font-bold text-xs sm:text-sm bg-[#FEF2F2] text-[#991B1B] shadow-[2px_2px_0px_0px_#EF4444]";
                  } else {
                    buttonClass = "w-full text-left p-3.5 border-2 border-gray-300 font-medium text-xs sm:text-sm bg-gray-50 text-gray-400 cursor-not-allowed";
                  }
                } else {
                  buttonClass += " hover:shadow-[3px_3px_0px_0px_rgba(26,26,26,1)] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0";
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleAnswerSelect(option)}
                    disabled={isAnswered}
                    className={buttonClass}
                  >
                    <div className="flex justify-between items-center">
                      <span>{option}</span>
                      {isAnswered && isCorrectAnswer && <CheckCircle className="w-4 h-4 text-[#10B981] flex-shrink-0" />}
                      {isAnswered && isSelected && !isCorrectAnswer && <XCircle className="w-4 h-4 text-[#EF4444] flex-shrink-0" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Explainer / Feedback */}
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className={`mt-5 p-4 border-2 ${
                  selectedAnswer?.toString() === currentQuestion.answer.toString()
                    ? "border-[#10B981] bg-[#F0FDF4] text-[#166534]"
                    : "border-[#EF4444] bg-[#FEF2F2] text-[#991B1B]"
                } text-xs leading-relaxed`}
              >
                <p className="font-bold flex items-center gap-1.5 mb-1 text-[13px]">
                  {selectedAnswer?.toString() === currentQuestion.answer.toString() ? (
                    <>✓ সঠিক উত্তর!</>
                  ) : (
                    <>✗ ভুল উত্তর! সঠিক উত্তর: <strong className="underline">{currentQuestion.answer}</strong></>
                  )}
                </p>
                <p className="font-sans text-gray-700 font-medium mt-1.5">{currentQuestion.explainer}</p>

                <button
                  onClick={handleNext}
                  className="mt-4 w-full flex items-center justify-center gap-1.5 bg-[#1A1A1A] hover:bg-gray-800 text-white font-bold py-2.5 px-4 text-xs tracking-wider uppercase transition-all shadow-[2px_2px_0px_0px_#B38F4D]"
                >
                  {currentIndex + 1 < questions.length ? (
                    <>পরবর্তী প্রশ্ন <ChevronRight className="w-4 h-4" /></>
                  ) : (
                    <>ফলাফল দেখুন <Award className="w-4 h-4" /></>
                  )}
                </button>
              </motion.div>
            )}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-6"
          >
            <Award className="w-14 h-14 text-[#B38F4D] mx-auto mb-3 animate-bounce" />
            <h4 className="font-heading text-lg font-black text-[#1A1A1A] mb-1">অভিনন্দন!</h4>
            <p className="text-sm text-gray-600 mb-4 font-medium">আপনি কুইজের একটি রাউন্ড সম্পন্ন করেছেন।</p>

            <div className="bg-[#FAF8F5] border-2 border-[#1A1A1A] p-4 max-w-[200px] mx-auto mb-6 shadow-[3px_3px_0px_0px_rgba(26,26,26,1)]">
              <span className="text-[10px] font-bold text-[#B38F4D] uppercase tracking-wider block mb-0.5">আপনার স্কোর</span>
              <span className="text-3xl font-black font-mono text-[#1A1A1A]">
                {toBanglaDigits(score)} / {toBanglaDigits(questions.length)}
              </span>
            </div>

            <p className="text-xs text-gray-500 font-sans px-4 mb-6 leading-relaxed">
              পাবনার ইতিহাস, ঐতিহ্য, স্থাপনা ও কৃষ্টির জ্ঞান অর্জন করতে এই কুইজ অত্যন্ত সহায়ক। প্রতি রাউন্ডে আপনি নতুন নতুন ৫টি প্রশ্ন পাবেন!
            </p>

            <button
              onClick={loadNewRound}
              className="flex items-center justify-center gap-2 bg-[#1A1A1A] hover:bg-gray-800 text-white font-bold py-3 px-6 text-xs uppercase tracking-wider mx-auto transition-all shadow-[3px_3px_0px_0px_rgba(26,26,26,1)] hover:shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] hover:-translate-y-0.5"
            >
              <RotateCcw className="w-4 h-4" /> নতুন রাউন্ড খেলুন
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
