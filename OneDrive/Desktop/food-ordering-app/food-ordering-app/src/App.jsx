import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import ContentArea from "./contentArea.jsx";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Page1 from "./page1.jsx";

//importing css
import "./App.css";
import "./index.css";
import "./Header.css";
import "./contentArea.css";
import "./Footer.css";

function Home() {
  return (
    <div>
      <Header />,
      <ContentArea />,
      <Footer />
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/page1" element={<Page1 />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
