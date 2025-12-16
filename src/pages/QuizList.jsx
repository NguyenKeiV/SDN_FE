import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Alert,
  Button,
  Modal,
  Form,
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchQuizzes,
  createQuiz,
  updateQuiz,
  deleteQuiz,
} from "../redux/slices/quizSlice";
import QuizCard from "../components/QuizCard";
import LoadingSpinner from "../components/LoadingSpinner";

const QuizList = () => {
  const dispatch = useDispatch();
  const { quizzes, loading, error } = useSelector((state) => state.quiz);
  const { isAdmin } = useSelector((state) => state.auth);

  const [showModal, setShowModal] = useState(false);
  const [editingQuiz, setEditingQuiz] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  useEffect(() => {
    dispatch(fetchQuizzes());
  }, [dispatch]);

  const handleShowModal = (quiz = null) => {
    if (quiz) {
      setEditingQuiz(quiz);
      setFormData({
        title: quiz.title,
        description: quiz.description,
      });
    } else {
      setEditingQuiz(null);
      setFormData({ title: "", description: "" });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingQuiz(null);
    setFormData({ title: "", description: "" });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingQuiz) {
      await dispatch(updateQuiz({ id: editingQuiz._id, data: formData }));
    } else {
      await dispatch(createQuiz(formData));
    }

    handleCloseModal();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this quiz?")) {
      await dispatch(deleteQuiz(id));
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <Container>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Available Quizzes</h2>
        {isAdmin && (
          <Button variant="primary" onClick={() => handleShowModal()}>
            Create New Quiz
          </Button>
        )}
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      {quizzes.length === 0 ? (
        <Alert variant="info">No quizzes available yet.</Alert>
      ) : (
        <Row>
          {quizzes.map((quiz) => (
            <Col key={quiz._id} md={6} lg={4} className="mb-4">
              <QuizCard
                quiz={quiz}
                onEdit={handleShowModal}
                onDelete={handleDelete}
              />
            </Col>
          ))}
        </Row>
      )}

      {/* Create/Edit Modal */}
      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>
            {editingQuiz ? "Edit Quiz" : "Create New Quiz"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <div className="d-flex justify-content-end gap-2">
              <Button variant="secondary" onClick={handleCloseModal}>
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                {editingQuiz ? "Update" : "Create"}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default QuizList;
