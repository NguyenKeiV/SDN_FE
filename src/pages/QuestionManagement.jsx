import React, { useEffect, useState } from "react";
import {
  Container,
  Table,
  Button,
  Modal,
  Form,
  Alert,
  Badge,
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchQuestions,
  createQuestion,
  updateQuestion,
  deleteQuestion,
} from "../redux/slices/questionSlice";
import LoadingSpinner from "../components/LoadingSpinner";

const QuestionManagement = () => {
  const dispatch = useDispatch();
  const { questions, loading, error } = useSelector((state) => state.question);

  const [showModal, setShowModal] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [formData, setFormData] = useState({
    text: "",
    options: ["", "", "", ""],
    keywords: "",
    correctAnswerIndex: 0,
  });

  useEffect(() => {
    dispatch(fetchQuestions());
  }, [dispatch]);

  const handleShowModal = (question = null) => {
    if (question) {
      setEditingQuestion(question);
      setFormData({
        text: question.text,
        options: question.options,
        keywords: question.keywords?.join(", ") || "",
        correctAnswerIndex: question.correctAnswerIndex,
      });
    } else {
      setEditingQuestion(null);
      setFormData({
        text: "",
        options: ["", "", "", ""],
        keywords: "",
        correctAnswerIndex: 0,
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingQuestion(null);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData({
      ...formData,
      options: newOptions,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const questionData = {
      text: formData.text,
      options: formData.options.filter((opt) => opt.trim() !== ""),
      keywords: formData.keywords
        .split(",")
        .map((k) => k.trim())
        .filter((k) => k !== ""),
      correctAnswerIndex: parseInt(formData.correctAnswerIndex),
    };

    if (editingQuestion) {
      await dispatch(
        updateQuestion({ id: editingQuestion._id, data: questionData })
      );
    } else {
      await dispatch(createQuestion(questionData));
    }

    handleCloseModal();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this question?")) {
      await dispatch(deleteQuestion(id));
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <Container fluid>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Question Management</h2>
        <Button variant="primary" onClick={() => handleShowModal()}>
          Create New Question
        </Button>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      <Table striped bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th style={{ width: "5%" }}>#</th>
            <th style={{ width: "30%" }}>Question Text</th>
            <th style={{ width: "25%" }}>Options</th>
            <th style={{ width: "10%" }}>Correct Answer</th>
            <th style={{ width: "15%" }}>Keywords</th>
            <th style={{ width: "15%" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {questions.map((question, index) => (
            <tr key={question._id}>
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
                  {String.fromCharCode(65 + question.correctAnswerIndex)}
                </Badge>
              </td>
              <td>
                {question.keywords?.map((keyword, i) => (
                  <Badge key={i} bg="info" className="me-1">
                    {keyword}
                  </Badge>
                ))}
              </td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  className="me-2"
                  onClick={() => handleShowModal(question)}
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(question._id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Create/Edit Modal */}
      <Modal show={showModal} onHide={handleCloseModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {editingQuestion ? "Edit Question" : "Create New Question"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Question Text</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="text"
                value={formData.text}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Options</Form.Label>
              {[0, 1, 2, 3].map((index) => (
                <div key={index} className="mb-2">
                  <Form.Control
                    type="text"
                    placeholder={`Option ${String.fromCharCode(65 + index)}`}
                    value={formData.options[index]}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    required
                  />
                </div>
              ))}
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Correct Answer</Form.Label>
              <Form.Select
                name="correctAnswerIndex"
                value={formData.correctAnswerIndex}
                onChange={handleChange}
                required
              >
                <option value={0}>
                  A - {formData.options[0] || "Option A"}
                </option>
                <option value={1}>
                  B - {formData.options[1] || "Option B"}
                </option>
                <option value={2}>
                  C - {formData.options[2] || "Option C"}
                </option>
                <option value={3}>
                  D - {formData.options[3] || "Option D"}
                </option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Keywords (comma-separated)</Form.Label>
              <Form.Control
                type="text"
                name="keywords"
                value={formData.keywords}
                onChange={handleChange}
                placeholder="e.g., geography, capital, europe"
              />
            </Form.Group>

            <div className="d-flex justify-content-end gap-2">
              <Button variant="secondary" onClick={handleCloseModal}>
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                {editingQuestion ? "Update" : "Create"}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default QuestionManagement;
