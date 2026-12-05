import React, { createContext, useContext, useReducer } from "react";
import { eqService } from "../services/eqService";

const isAnswered = (v) => v !== undefined && v !== null && v !== "";

// Initial state
const initialState = {
  questions: [],
  currentQuestion: 0,
  answers: {},
  result: null,
  userResults: [],
  isLoading: false,
  error: null,
  testInProgress: false,
};

// Action types
const EQActionTypes = {
  SET_LOADING: "SET_LOADING",
  SET_QUESTIONS: "SET_QUESTIONS",
  SET_ANSWER: "SET_ANSWER",
  SET_CURRENT_QUESTION: "SET_CURRENT_QUESTION",
  SET_RESULT: "SET_RESULT",
  SET_USER_RESULTS: "SET_USER_RESULTS",
  SET_ERROR: "SET_ERROR",
  CLEAR_ERROR: "CLEAR_ERROR",
  START_TEST: "START_TEST",
  RESET_TEST: "RESET_TEST",
};

// EQ reducer
const eqReducer = (state, action) => {
  switch (action.type) {
    case EQActionTypes.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload,
      };
    case EQActionTypes.SET_QUESTIONS:
      return {
        ...state,
        questions: action.payload,
        isLoading: false,
        error: null,
      };
    case EQActionTypes.SET_ANSWER:
      return {
        ...state,
        answers: {
          ...state.answers,
          [action.payload.questionId]: action.payload.answer,
        },
      };
    case EQActionTypes.SET_CURRENT_QUESTION:
      return {
        ...state,
        currentQuestion: action.payload,
      };
    case EQActionTypes.SET_RESULT:
      return {
        ...state,
        result: action.payload,
        testInProgress: false,
        isLoading: false,
        error: null,
      };
    case EQActionTypes.SET_USER_RESULTS:
      return {
        ...state,
        userResults: action.payload,
        isLoading: false,
        error: null,
      };
    case EQActionTypes.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        isLoading: false,
      };
    case EQActionTypes.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };
    case EQActionTypes.START_TEST:
      return {
        ...state,
        testInProgress: true,
        currentQuestion: 0,
        answers: {},
        result: null,
      };
    case EQActionTypes.RESET_TEST:
      return {
        ...state,
        currentQuestion: 0,
        answers: {},
        result: null,
        testInProgress: false,
        error: null,
      };
    default:
      return state;
  }
};

// Create context
const EQContext = createContext();

// EQ provider component
export const EQProvider = ({ children }) => {
  const [state, dispatch] = useReducer(eqReducer, initialState);

  // Fetch questions
  const fetchQuestions = async () => {
    try {
      dispatch({ type: EQActionTypes.SET_LOADING, payload: true });
      dispatch({ type: EQActionTypes.CLEAR_ERROR });

      const response = await eqService.getQuestions();

      if (response.success) {
        dispatch({
          type: EQActionTypes.SET_QUESTIONS,
          payload: response.data,
        });
        return { success: true };
      } else {
        dispatch({
          type: EQActionTypes.SET_ERROR,
          payload: response.message,
        });
        return { success: false, message: response.message };
      }
    } catch (error) {
      const errorMessage = error.message || "Failed to fetch questions";
      dispatch({
        type: EQActionTypes.SET_ERROR,
        payload: errorMessage,
      });
      return { success: false, message: errorMessage };
    }
  };

  // Start test
  const startTest = async () => {
    dispatch({ type: EQActionTypes.START_TEST });
    return await fetchQuestions();
  };

  // Set answer for a question
  const setAnswer = (questionId, answer) => {
    dispatch({
      type: EQActionTypes.SET_ANSWER,
      payload: { questionId, answer },
    });
  };

  // Navigate to next question
  const nextQuestion = () => {
    if (state.currentQuestion < state.questions.length - 1) {
      dispatch({
        type: EQActionTypes.SET_CURRENT_QUESTION,
        payload: state.currentQuestion + 1,
      });
    }
  };

  // Navigate to previous question
  const previousQuestion = () => {
    if (state.currentQuestion > 0) {
      dispatch({
        type: EQActionTypes.SET_CURRENT_QUESTION,
        payload: state.currentQuestion - 1,
      });
    }
  };

  const submitTest = async () => {
    try {
      dispatch({ type: EQActionTypes.SET_LOADING, payload: true });
      dispatch({ type: EQActionTypes.CLEAR_ERROR });

      // Send answers in question order: the server scores them by position.
      const answersArray = state.questions.map((q) => ({
        questionId: q._id,
        answer: state.answers[q._id],
      }));

      const response = await eqService.submitTest(answersArray);

      if (response && response.success) {
        dispatch({
          type: EQActionTypes.SET_RESULT,
          payload: response.result,
        });
        return { success: true, result: response.result };
      } else {
        const errorMessage = response?.message || "Unknown error occurred";
        console.error("EQContext: Submit failed:", errorMessage);
        dispatch({
          type: EQActionTypes.SET_ERROR,
          payload: errorMessage,
        });
        return { success: false, message: errorMessage };
      }
    } catch (error) {
      console.error("EQContext: Submit error:", error);
      const errorMessage = error.message || "Failed to submit test";
      dispatch({
        type: EQActionTypes.SET_ERROR,
        payload: errorMessage,
      });
      return { success: false, message: errorMessage };
    }
  };

  const submitTestGuest = async (sessionId) => {
    try {
      dispatch({ type: EQActionTypes.SET_LOADING, payload: true });
      dispatch({ type: EQActionTypes.CLEAR_ERROR });

      // Send answers in question order: the server scores them by position.
      const answersArray = state.questions.map((q) => ({
        questionId: q._id,
        answer: state.answers[q._id],
      }));

      const response = await eqService.submitTestGuest(
        answersArray,
        sessionId
      );

      if (response.success) {
        dispatch({
          type: EQActionTypes.SET_RESULT,
          payload: response.result,
        });
        return { success: true, result: response.result };
      } else {
        dispatch({
          type: EQActionTypes.SET_ERROR,
          payload: response.message,
        });
        return { success: false, message: response.message };
      }
    } catch (error) {
      const errorMessage = error.message || "Failed to submit test";
      dispatch({
        type: EQActionTypes.SET_ERROR,
        payload: errorMessage,
      });
      return { success: false, message: errorMessage };
    }
  };

  const claimTemporaryResult = async (sessionId) => {
    try {
      dispatch({ type: EQActionTypes.SET_LOADING, payload: true });
      dispatch({ type: EQActionTypes.CLEAR_ERROR });

      const response = await eqService.claimResult(sessionId);

      if (response.success) {
        dispatch({
          type: EQActionTypes.SET_RESULT,
          payload: response.result,
        });
        return { success: true, result: response.result };
      } else {
        dispatch({
          type: EQActionTypes.SET_ERROR,
          payload: response.message,
        });
        return { success: false, message: response.message };
      }
    } catch (error) {
      const errorMessage = error.message || "Failed to claim result";
      dispatch({
        type: EQActionTypes.SET_ERROR,
        payload: errorMessage,
      });
      return { success: false, message: errorMessage };
    }
  };

  const fetchUserResults = async () => {
    try {
      dispatch({ type: EQActionTypes.SET_LOADING, payload: true });
      dispatch({ type: EQActionTypes.CLEAR_ERROR });

      const response = await eqService.getUserResults();

      if (response.success) {
        dispatch({
          type: EQActionTypes.SET_USER_RESULTS,
          payload: response.data,
        });
        return { success: true };
      } else {
        dispatch({
          type: EQActionTypes.SET_ERROR,
          payload: response.message,
        });
        return { success: false, message: response.message };
      }
    } catch (error) {
      const errorMessage = error.message || "Failed to fetch user results";
      dispatch({
        type: EQActionTypes.SET_ERROR,
        payload: errorMessage,
      });
      return { success: false, message: errorMessage };
    }
  };

  // Reset test
  const resetTest = () => {
    dispatch({ type: EQActionTypes.RESET_TEST });
  };

  // Clear error
  const clearError = () => {
    dispatch({ type: EQActionTypes.CLEAR_ERROR });
  };

  // Check if test is complete
  const isTestComplete = () => {
    // Count only real answers (0 is valid; cleared answers are undefined, null or "").
    const answered = state.questions.filter((q) => isAnswered(state.answers[q._id])).length;
    return state.questions.length > 0 && answered === state.questions.length;
  };

  // Get progress percentage
  const getProgress = () => {
    if (state.questions.length === 0) return 0;
    return Math.round(
      (state.questions.filter((q) => isAnswered(state.answers[q._id])).length / state.questions.length) * 100
    );
  };

  const value = {
    ...state,
    fetchQuestions,
    startTest,
    setAnswer,
    nextQuestion,
    previousQuestion,
    submitTest,
    submitTestGuest,
    claimTemporaryResult,
    fetchUserResults,
    resetTest,
    clearError,
    isTestComplete,
    getProgress,
  };

  return (
    <EQContext.Provider value={value}>{children}</EQContext.Provider>
  );
};

// Custom hook to use EQ context
export const useEQ = () => {
  const context = useContext(EQContext);
  if (!context) {
    throw new Error("useEQ must be used within a EQProvider");
  }
  return context;
};
