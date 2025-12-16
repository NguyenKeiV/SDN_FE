import React from "react";
import { Card, Button, Badge } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const QuizCard = ({ quiz, onEdit, onDelete }) => {
  const navigate = useNavigate();
  const { isAdmin } = useSelector((state) => state.auth);

  const handleTakeQuiz = () => {
    navigate(`/quiz/${quiz._id}`);
  };

  return (
    <Card className="h-100 shadow-sm">
      <Card.Body>
        <Card.Title>{quiz.title}</Card.Title>
        <Card.Text>{quiz.description}</Card.Text>
        <div className="mb-3">
          <Badge bg="info">{quiz.questions?.length || 0} Questions</Badge>
        </div>
        <div className="d-flex gap-2">
          <Button
            variant="primary"
            onClick={handleTakeQuiz}
            className="flex-grow-1"
          >
            Take Quiz
          </Button>

          {isAdmin && (
            <>
              <Button variant="warning" onClick={() => onEdit(quiz)}>
                Edit
              </Button>
              <Button variant="danger" onClick={() => onDelete(quiz._id)}>
                Delete
              </Button>
            </>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};

export default QuizCard;
