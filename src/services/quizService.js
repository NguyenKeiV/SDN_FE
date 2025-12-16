import api from "./api";

// Get all quizzes
export const getAllQuizzes = async () => {
  const response = await api.get("/quizzes");
  return response.data;
};

// Get quiz by ID
export const getQuizById = async (id) => {
  const response = await api.get(`/quizzes/${id}`);
  return response.data;
};

// Create new quiz
export const createQuiz = async (quizData) => {
  const response = await api.post("/quizzes", quizData);
  return response.data;
};

// Update quiz
export const updateQuiz = async (id, quizData) => {
  const response = await api.put(`/quizzes/${id}`, quizData);
  return response.data;
};

// Delete quiz
export const deleteQuiz = async (id) => {
  const response = await api.delete(`/quizzes/${id}`);
  return response.data;
};

// ⭐ NEW: Add existing questions to quiz
export const addQuestionsToQuiz = async (quizId, questionIds) => {
  const response = await api.post(
    `/quizzes/${quizId}/add-questions`,
    questionIds
  );
  return response.data;
};
