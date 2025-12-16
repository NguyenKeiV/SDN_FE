import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as quizService from "../../services/quizService";

// Async thunks
export const fetchQuizzes = createAsyncThunk(
  "quiz/fetchQuizzes",
  async (_, { rejectWithValue }) => {
    try {
      const response = await quizService.getAllQuizzes();
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch quizzes"
      );
    }
  }
);

export const fetchQuizById = createAsyncThunk(
  "quiz/fetchQuizById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await quizService.getQuizById(id);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch quiz"
      );
    }
  }
);

export const createQuiz = createAsyncThunk(
  "quiz/createQuiz",
  async (quizData, { rejectWithValue }) => {
    try {
      const response = await quizService.createQuiz(quizData);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create quiz"
      );
    }
  }
);

export const updateQuiz = createAsyncThunk(
  "quiz/updateQuiz",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await quizService.updateQuiz(id, data);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update quiz"
      );
    }
  }
);

export const deleteQuiz = createAsyncThunk(
  "quiz/deleteQuiz",
  async (id, { rejectWithValue }) => {
    try {
      await quizService.deleteQuiz(id);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete quiz"
      );
    }
  }
);

// ⭐ NEW: Add questions to quiz
export const addQuestionsToQuiz = createAsyncThunk(
  "quiz/addQuestionsToQuiz",
  async ({ quizId, questionIds }, { rejectWithValue }) => {
    try {
      const response = await quizService.addQuestionsToQuiz(
        quizId,
        questionIds
      );
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to add questions to quiz"
      );
    }
  }
);

const initialState = {
  quizzes: [],
  currentQuiz: null,
  loading: false,
  error: null,
};

const quizSlice = createSlice({
  name: "quiz",
  initialState,
  reducers: {
    clearCurrentQuiz: (state) => {
      state.currentQuiz = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all quizzes
      .addCase(fetchQuizzes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchQuizzes.fulfilled, (state, action) => {
        state.loading = false;
        state.quizzes = action.payload;
      })
      .addCase(fetchQuizzes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch quiz by ID
      .addCase(fetchQuizById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchQuizById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentQuiz = action.payload;
      })
      .addCase(fetchQuizById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Create quiz
      .addCase(createQuiz.fulfilled, (state, action) => {
        state.quizzes.push(action.payload);
      })
      // Update quiz
      .addCase(updateQuiz.fulfilled, (state, action) => {
        const index = state.quizzes.findIndex(
          (q) => q._id === action.payload._id
        );
        if (index !== -1) {
          state.quizzes[index] = action.payload;
        }
      })
      // Delete quiz
      .addCase(deleteQuiz.fulfilled, (state, action) => {
        state.quizzes = state.quizzes.filter((q) => q._id !== action.payload);
      })
      // ⭐ Add questions to quiz
      .addCase(addQuestionsToQuiz.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addQuestionsToQuiz.fulfilled, (state, action) => {
        state.loading = false;
        // Update quiz in quizzes array
        const index = state.quizzes.findIndex(
          (q) => q._id === action.payload._id
        );
        if (index !== -1) {
          state.quizzes[index] = action.payload;
        }
        // Update currentQuiz if it's the same quiz
        if (state.currentQuiz?._id === action.payload._id) {
          state.currentQuiz = action.payload;
        }
      })
      .addCase(addQuestionsToQuiz.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCurrentQuiz, clearError } = quizSlice.actions;
export default quizSlice.reducer;
