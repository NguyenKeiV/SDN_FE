import React, { useEffect, useState } from "react";
import {
  Container,
  Card,
  Table,
  Button,
  Form,
  Alert,
  Badge,
} from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchQuizById,
  addQuestionsToQuiz,
  clearError,
} from "../redux/slices/quizSlice";
import { fetchQuestions } from "../redux/slices/questionSlice";
import LoadingSpinner from "../components/LoadingSpinner";

const AddQuestionsToQuiz = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    currentQuiz,
    loading: quizLoading,
    error,
  } = useSelector((state) => state.quiz);
  const { questions, loading: questionLoading } = useSelector(
    (state) => state.question
  );

  const [selectedQuestions, setSelectedQuestions] = useState([]);
  const [availableQuestions, setAvailableQuestions] = useState([]);

  useEffect(() => {
    dispatch(fetchQuizById(id));
    dispatch(fetchQuestions());
  }, [dispatch, id]);

  useEffect(() => {
    if (currentQuiz && questions.length > 0) {
      // Get existing question IDs in the quiz
      const existingQuestionIds =
        currentQuiz.questions?.map((q) =>
          typeof q === "object" ? q._id : q
        ) || [];

      // Filter out questions that are already in the quiz
      const available = questions.filter(
        (q) => !existingQuestionIds.includes(q._id)
      );

      setAvailableQuestions(available);
    }
  }, [currentQuiz, questions]);

  const handleCheckboxChange = (questionId) => {
    setSelectedQuestions((prev) => {
      if (prev.includes(questionId)) {
        return prev.filter((id) => id !== questionId);
      } else {
        return [...prev, questionId];
      }
    });
  };

  const handleSelectAll = () => {
    if (selectedQuestions.length === availableQuestions.length) {
      setSelectedQuestions([]);
    } else {
      setSelectedQuestions(availableQuestions.map((q) => q._id));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (selectedQuestions.length === 0) {
      alert("Please select at least one question");
      return;
    }

    try {
      await dispatch(
        addQuestionsToQuiz({
          quizId: id,
          questionIds: selectedQuestions,
        })
      ).unwrap();

      alert("Questions added successfully!");
      navigate("/admin/quizzes");
    } catch (err) {
      console.error("Failed to add questions:", err);
    }
  };

  if (quizLoading || questionLoading) return <LoadingSpinner />;

  if (!currentQuiz) {
    return (
      <Container>
        <Alert variant="warning">Quiz not found</Alert>
        <Button onClick={() => navigate("/admin/quizzes")}>
          Back to Quiz Management
        </Button>
      </Container>
    );
  }

  return (
    <Container fluid>
      <Card className="shadow mb-4">
        <Card.Header className="bg-primary text-white">
          <h4 className="mb-0">Add Questions to Quiz: {currentQuiz.title}</h4>
          <small>{currentQuiz.description}</small>
        </Card.Header>
        <Card.Body>
          <div className="mb-3">
            <Badge bg="info">
              Current Questions: {currentQuiz.questions?.length || 0}
            </Badge>
            <Badge bg="secondary" className="ms-2">
              Available Questions: {availableQuestions.length}
            </Badge>
            <Badge bg="success" className="ms-2">
              Selected: {selectedQuestions.length}
            </Badge>
          </div>
        </Card.Body>
      </Card>

      {error && (
        <Alert
          variant="danger"
          dismissible
          onClose={() => dispatch(clearError())}
        >
          {error}
        </Alert>
      )}

      {availableQuestions.length === 0 ? (
        <Alert variant="info">
          No available questions to add. All existing questions are already in
          this quiz.
        </Alert>
      ) : (
        <Form onSubmit={handleSubmit}>
          <Card className="shadow">
            <Card.Header className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Select Questions to Add</h5>
              <Button
                variant="outline-primary"
                size="sm"
                onClick={handleSelectAll}
              >
                {selectedQuestions.length === availableQuestions.length
                  ? "Deselect All"
                  : "Select All"}
              </Button>
            </Card.Header>
            <Card.Body>
              <Table striped bordered hover responsive>
                <thead className="table-dark">
                  <tr>
                    <th style={{ width: "5%" }}>
                      <Form.Check
                        type="checkbox"
                        checked={
                          selectedQuestions.length ===
                            availableQuestions.length &&
                          availableQuestions.length > 0
                        }
                        onChange={handleSelectAll}
                      />
                    </th>
                    <th style={{ width: "5%" }}>#</th>
                    <th style={{ width: "35%" }}>Question Text</th>
                    <th style={{ width: "30%" }}>Options</th>
                    <th style={{ width: "10%" }}>Correct Answer</th>
                    <th style={{ width: "15%" }}>Keywords</th>
                  </tr>
                </thead>
                <tbody>
                  {availableQuestions.map((question, index) => (
                    <tr key={question._id}>
                      <td>
                        <Form.Check
                          type="checkbox"
                          checked={selectedQuestions.includes(question._id)}
                          onChange={() => handleCheckboxChange(question._id)}
                        />
                      </td>
                      <td>{index + 1}</td>
                      <td>{question.text}</td>
                      <td>
                        {question.options.map((opt, i) => (
                          <div key={i}>
                            {String.fromCharCode(65 + i)}. {opt}
                          </div>
                        ))}
                      </td>
                      <td className="text-center">
                        <Badge bg="success">
                          {String.fromCharCode(
                            65 + question.correctAnswerIndex
                          )}
                        </Badge>
                      </td>
                      <td>
                        {question.keywords?.map((keyword, i) => (
                          <Badge key={i} bg="info" className="me-1">
                            {keyword}
                          </Badge>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
            <Card.Footer className="d-flex justify-content-between">
              <Button
                variant="secondary"
                onClick={() => navigate("/admin/quizzes")}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                type="submit"
                disabled={selectedQuestions.length === 0}
              >
                Add {selectedQuestions.length} Question
                {selectedQuestions.length !== 1 ? "s" : ""} to Quiz
              </Button>
            </Card.Footer>
          </Card>
        </Form>
      )}
    </Container>
  );
};

export default AddQuestionsToQuiz;
