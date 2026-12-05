import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { MBTIProvider } from "./context/MBTIContext";
import { PERMAProvider } from "./context/PERMAContext";
import { IQProvider } from "./context/IQContext";
import { EQProvider } from "./context/EQContext";
import Layout from "./components/layout/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./components/Home";
import AboutOverview from "./components/about/AboutOverview";
import AboutMbti from "./components/about/AboutMbti";
import AboutPerma from "./components/about/AboutPerma";
import AboutIq from "./components/about/AboutIq";
import AboutEq from "./components/about/AboutEq";
import Login from "./components/Authentication/Login";
import Signup from "./components/Authentication/Signup";
import ForgotPassword from "./components/Authentication/ForgotPassword";
import UpdatePassword from "./components/Authentication/UpdatePassword";
import OAuthCallback from "./components/Authentication/OAuthCallback";
import VerifyEmail from "./components/Authentication/VerifyEmail";
import MBTITest from "./components/MBTI_Test/MBTITest";
import ResultPage from "./components/results/ResultPage";
import PERMATest from "./components/PERMA_Test/PERMATest";
import IQTest from "./components/IQ_Test/IQTest";
import Dashboard from "./components/Dashboard/Dashboard";
import ScrollToTop from "./components/common/ScrollToTop";
import Error from "./components/Error";
import Contact from "./components/pages/Contact";
import EQTest from "./components/EQ_Test/EQTest";
import Faq from "./components/pages/Faq";

function App() {
  return (
    <AuthProvider>
      <MBTIProvider>
        <PERMAProvider>
          <IQProvider>
            <EQProvider>
            <BrowserRouter>
              <ScrollToTop />
              <Routes>
                <Route path="/" element={<Layout />}>
                  <Route index element={<Home />} />
                  <Route path="about" element={<AboutOverview />} />
                  <Route path="contact" element={<Contact />} />
                  <Route path="faq" element={<Faq />} />
                  <Route path="about/perma" element={<AboutPerma />} />
                  <Route path="about/mbti" element={<AboutMbti />} />
                  <Route path="about/eq" element={<AboutEq />} />
                  <Route path="about/iq" element={<AboutIq />} />
                  <Route path="test" element={<MBTITest />} />
                  <Route path="result" element={<ResultPage test="mbti" />} />
                  <Route path="result/:resultId" element={<ResultPage test="mbti" />} />
                  <Route path="perma-test" element={<PERMATest />} />
                  <Route path="perma-result" element={<ResultPage test="perma" />} />
                  <Route path="perma-result/:resultId" element={<ResultPage test="perma" />} />
                  <Route path="iq-test" element={<IQTest />} />
                  <Route path="iq-result" element={<ResultPage test="iq" />} />
                  <Route path="iq-result/:resultId" element={<ResultPage test="iq" />} />
                  <Route path="eq-test" element={<EQTest />} />
                  <Route path="eq-result" element={<ResultPage test="eq" />} />
                  <Route path="eq-result/:resultId" element={<ResultPage test="eq" />} />
                  <Route
                    path="dashboard"
                    element={
                      <ProtectedRoute>
                        <Dashboard />
                      </ProtectedRoute>
                    }
                  />
                </Route>
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/update-password" element={<UpdatePassword />} />
                <Route path="/reset-password" element={<UpdatePassword />} />
                <Route path="/auth/success" element={<OAuthCallback />} />
                <Route path="/verify-email" element={<VerifyEmail />} />
                <Route path="*" element={<Error />} />
              </Routes>
            </BrowserRouter>
            </EQProvider>
          </IQProvider>
        </PERMAProvider>
      </MBTIProvider>
    </AuthProvider>
  );
}

export default App;
