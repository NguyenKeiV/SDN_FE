import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Provider } from "react-redux";
import store from "./redux/store";

// Components
import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";
import AdminRoute from "./components/AdminRoute";

// Pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import QuizList from "./pages/QuizList";
import QuizTaking from "./pages/QuizTaking";
import QuizResult from "./pages/QuizResult";
import QuestionManagement from "./pages/QuestionManagement";
import QuizManagement from "./pages/QuizManagement";
import AddQuestionsToQuiz from "./pages/AddQuestionsToQuiz";

// Styles
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="App">
          <Navbar />
          <div className="py-4">
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              {/* Protected Routes */}
              <Route
                path="/quizzes"
                element={
                  <PrivateRoute>
                    <QuizList />
                  </PrivateRoute>
                }
              />
              <Route
                path="/quiz/:id"
                element={
                  <PrivateRoute>
                    <QuizTaking />
                  </PrivateRoute>
                }
              />
              <Route
                path="/result"
                element={
                  <PrivateRoute>
                    <QuizResult />
                  </PrivateRoute>
                }
              />

              {/* Admin Routes */}
              <Route
                path="/admin/questions"
                element={
                  <AdminRoute>
                    <QuestionManagement />
                  </AdminRoute>
                }
              />
              <Route
                path="/admin/quizzes"
                element={
                  <AdminRoute>
                    <QuizManagement />
                  </AdminRoute>
                }
              />
              {/* ⭐ NEW: Add Questions to Quiz Route */}
              <Route
                path="/admin/quizzes/:id/add-questions"
                element={
                  <AdminRoute>
                    <AddQuestionsToQuiz />
                  </AdminRoute>
                }
              />

              {/* Default Route */}
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </div>
        </div>
      </Router>
    </Provider>
  );
}

export default App;
