import React, { useEffect, useState } from "react";
import {
  Container,
  Card,
  Form,
  Button,
  Alert,
  ProgressBar,
} from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchQuizById, clearCurrentQuiz } from "../redux/slices/quizSlice";
import LoadingSpinner from "../components/LoadingSpinner";

const QuizTaking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentQuiz, loading, error } = useSelector((state) => state.quiz);

  const [answers, setAnswers] = useState({});
  const [currentQuestion, setCurrentQuestion] = useState(0);

  useEffect(() => {
    dispatch(fetchQuizById(id));

    return () => {
      dispatch(clearCurrentQuiz());
    };
  }, [dispatch, id]);

  const handleAnswerChange = (questionId, answerIndex) => {
    setAnswers({
      ...answers,
      [questionId]: answerIndex,
    });
  };

  const handleNext = () => {
    if (currentQuestion < currentQuiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    // Calculate score
    let score = 0;
    currentQuiz.questions.forEach((question) => {
      if (answers[question._id] === question.correctAnswerIndex) {
        score++;
      }
    });

    // Navigate to result page with answers and score
    navigate("/result", {
      state: {
        quiz: currentQuiz,
        answers,
        score,
        total: currentQuiz.questions.length,
      },
    });
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <Alert variant="danger">{error}</Alert>;
  if (
    !currentQuiz ||
    !currentQuiz.questions ||
    currentQuiz.questions.length === 0
  ) {
    return (
      <Alert variant="warning">No questions available in this quiz.</Alert>
    );
  }

  const question = currentQuiz.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / currentQuiz.questions.length) * 100;
  const allAnswered = currentQuiz.questions.every(
    (q) => answers[q._id] !== undefined
  );

  return (
    <Container>
      <Card className="shadow">
        <Card.Header className="bg-primary text-white">
          <h3 className="mb-0">{currentQuiz.title}</h3>
          <small>{currentQuiz.description}</small>
        </Card.Header>
        <Card.Body>
          <div className="mb-3">
            <div className="d-flex justify-content-between mb-2">
              <span>
                Question {currentQuestion + 1} of {currentQuiz.questions.length}
              </span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <ProgressBar now={progress} variant="primary" />
          </div>

          <h5 className="mb-4">{question.text}</h5>

          <Form>
            {question.options.map((option, index) => (
              <Form.Check
                key={index}
                type="radio"
                id={`option-${index}`}
                name={`question-${question._id}`}
                label={`${String.fromCharCode(65 + index)}. ${option}`}
                checked={answers[question._id] === index}
                onChange={() => handleAnswerChange(question._id, index)}
                className="mb-3 p-3 border rounded"
              />
            ))}
          </Form>

          <div className="d-flex justify-content-between mt-4">
            <Button
              variant="secondary"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
            >
              Previous
            </Button>

            {currentQuestion < currentQuiz.questions.length - 1 ? (
              <Button variant="primary" onClick={handleNext}>
                Next
              </Button>
            ) : (
              <Button
                variant="success"
                onClick={handleSubmit}
                disabled={!allAnswered}
              >
                Submit Quiz
              </Button>
            )}
          </div>

          {!allAnswered &&
            currentQuestion === currentQuiz.questions.length - 1 && (
              <Alert variant="warning" className="mt-3">
                Please answer all questions before submitting.
              </Alert>
            )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default QuizTaking;
