import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Chatbot from "../chatbot/Chatbot";

// Every page renders its own header and footer (PageShell, TestShell or AuthLayout).
// The layout only decides where the Aura chat button appears.
const HIDE_CHATBOT = ["/test", "/perma-test", "/iq-test", "/eq-test"];

const Layout = () => {
  const { pathname } = useLocation();
  const showChatbot = !HIDE_CHATBOT.includes(pathname);

  return (
    <>
      <Outlet />
      {showChatbot && <Chatbot />}
    </>
  );
};

export default Layout;
