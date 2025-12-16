import React from "react";
import {
  Container,
  Card,
  Button,
  Badge,
  ListGroup,
  Alert,
} from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

const QuizResult = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { quiz, answers, score, total } = location.state || {};

  if (!quiz || !answers) {
    return (
      <Container>
        <Alert variant="warning">
          No quiz result data found. Please take a quiz first.
        </Alert>
        <Button onClick={() => navigate("/quizzes")}>Back to Quizzes</Button>
      </Container>
    );
  }

  const percentage = Math.round((score / total) * 100);
  const passed = percentage >= 60;

  return (
    <Container>
      <Card className="shadow mb-4">
        <Card.Header
          className={`text-white ${passed ? "bg-success" : "bg-danger"}`}
        >
          <h3 className="mb-0">Quiz Results: {quiz.title}</h3>
        </Card.Header>
        <Card.Body className="text-center py-5">
          <h1 className="display-1 mb-3">
            {score}/{total}
          </h1>
          <h4 className="mb-3">
            Your Score:{" "}
            <Badge bg={passed ? "success" : "danger"}>{percentage}%</Badge>
          </h4>
          <p className="lead">
            {passed
              ? "🎉 Congratulations! You passed!"
              : "😔 Keep practicing! You can do better next time."}
          </p>
        </Card.Body>
      </Card>

      <Card className="shadow mb-4">
        <Card.Header>
          <h5 className="mb-0">Detailed Results</h5>
        </Card.Header>
        <Card.Body>
          <ListGroup variant="flush">
            {quiz.questions.map((question, index) => {
              const userAnswer = answers[question._id];
              const isCorrect = userAnswer === question.correctAnswerIndex;

              return (
                <ListGroup.Item key={question._id} className="py-3">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h6 className="mb-0">
                      Question {index + 1}: {question.text}
                    </h6>
                    {isCorrect ? (
                      <FaCheckCircle className="text-success" size={24} />
                    ) : (
                      <FaTimesCircle className="text-danger" size={24} />
                    )}
                  </div>

                  <div className="ms-3">
                    {question.options.map((option, optIndex) => {
                      const isUserAnswer = userAnswer === optIndex;
                      const isCorrectAnswer =
                        optIndex === question.correctAnswerIndex;

                      let className = "";
                      if (isCorrectAnswer) {
                        className = "text-success fw-bold";
                      } else if (isUserAnswer && !isCorrect) {
                        className = "text-danger";
                      }

                      return (
                        <div key={optIndex} className={className}>
                          {String.fromCharCode(65 + optIndex)}. {option}
                          {isCorrectAnswer && " ✓ (Correct Answer)"}
                          {isUserAnswer && !isCorrect && " ✗ (Your Answer)"}
                        </div>
                      );
                    })}
                  </div>
                </ListGroup.Item>
              );
            })}
          </ListGroup>
        </Card.Body>
      </Card>

      <div className="text-center mb-4">
        <Button
          variant="primary"
          size="lg"
          onClick={() => navigate("/quizzes")}
        >
          Back to Quiz List
        </Button>
      </div>
    </Container>
  );
};

export default QuizResult;
