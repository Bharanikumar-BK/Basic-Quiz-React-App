  import { useState } from "react";
  import reactLogo from "./assets/react.svg";
  import viteLogo from "/vite.svg";
  import "./App.css";
  import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
  import Home from "./Pages/Home";
  import Quiz from "./Pages/Quiz";
  import Result from "./Pages/Result";

  function App() {
    const [user, setUser] = useState("");
    const [score, setScore] = useState(0)

    return (
      <BrowserRouter>
        <Routes>
          <Route path="/home" element={<Home user = {user} setUser={setUser}/>} />
          <Route path="/quiz" element={<Quiz user = {user} setScore={setScore}/>} />
          <Route path="/result" element={<Result user = {user} score={score}/>}/>

          <Route path="*" element={<Navigate to="/home" />} />
        </Routes>
      </BrowserRouter>
    );
  }

  export default App;
