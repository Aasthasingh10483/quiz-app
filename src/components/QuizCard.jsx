import useQuizStore from "../store/quiz";

export default function QuizCard() {
  const {
    questions,
    currentQuestionIndex,
    score,
    isFinished,
    selectedAnswer,
    selectAnswer,
    nextQuestion,
    resetQuiz,
  } = useQuizStore();

  if (isFinished) {
    return (
      <div className="quiz-card">
        <div className="results-container">
          <h2 className="results-title">Quiz Completed!</h2>
          <div className="score-display">
            <p className="score-text">Your Score</p>
            <p className="score-number">
              {score} out of {questions.length}
            </p>
            <p className="score-percentage">
              ({Math.round((score / questions.length) * 100)}%)
            </p>
          </div>

          {score >= questions.length * 0.7 ? (
            <div className="success-message">
              🎉 Great job! You passed the quiz!
            </div>
          ) : (
            <div className="fail-message">
              📚 Keep learning! Try again to improve your score.
            </div>
          )}

          <button className="reset-button" onClick={resetQuiz}>
            Retake Quiz
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const isAnswered = selectedAnswer !== null;

  return (
    <div className="quiz-card">
      <div className="quiz-header">
        <h1 className="quiz-title">Quiz Challenge</h1>
        <div className="progress-info">
          <span className="question-counter">
            Question {currentQuestionIndex + 1} of {questions.length}
          </span>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
              }}
            ></div>
          </div>
        </div>
      </div>

      <div className="quiz-content">
        <h2 className="question-text">{currentQuestion.question}</h2>

        <div className="options-container">
          {currentQuestion.options.map((option) => (
            <button
              key={option}
              className={`option-button ${
                selectedAnswer === option ? "selected" : ""
              } ${
                isAnswered &&
                option === currentQuestion.answer &&
                selectedAnswer === option
                  ? "correct"
                  : ""
              } ${
                isAnswered &&
                option !== currentQuestion.answer &&
                selectedAnswer === option
                  ? "incorrect"
                  : ""
              } ${
                isAnswered &&
                option === currentQuestion.answer &&
                selectedAnswer !== option
                  ? "show-correct"
                  : ""
              }`}
              onClick={() => {
                if (!isAnswered) {
                  selectAnswer(option);
                }
              }}
              disabled={isAnswered}
            >
              <span className="option-text">{option}</span>
              {isAnswered && option === currentQuestion.answer && (
                <span className="correct-icon">✓</span>
              )}
              {isAnswered &&
                option === selectedAnswer &&
                option !== currentQuestion.answer && (
                  <span className="incorrect-icon">✗</span>
                )}
            </button>
          ))}
        </div>

        <div className="quiz-footer">
          <div className="score-badge">
            Score: <span className="score-value">{score}</span>
          </div>
          <button
            className="next-button"
            onClick={nextQuestion}
            disabled={!isAnswered}
          >
            {currentQuestionIndex === questions.length - 1
              ? "Finish"
              : "Next Question"}
            →
          </button>
        </div>
      </div>
    </div>
  );
}
