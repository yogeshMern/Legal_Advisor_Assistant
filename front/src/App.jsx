import { Routes, Route } from "react-router-dom";
import Chat from "./components/Chat";
import Header from "./components/Header";
import Report from "./components/Report";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Chat />} />
        <Route path="/report" element={<Report />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
