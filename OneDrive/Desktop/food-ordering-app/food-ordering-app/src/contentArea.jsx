import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";

function Form1() {
  const nevigate1 = useNavigate();
  return (
    <form className="login" action="submit">
      <input type="text" placeholder="username" />
      <input type="password" placeholder="password" />
      <button type="button" onClick={() => nevigate1("/page1")}>
        login
      </button>
    </form>
  );
}

function Form2() {
  const nevigate2 = useNavigate();
  return (
    <form className="signup" action="submit">
      <input type="text" placeholder="Enter your name" />
      <input type="text" placeholder="mobile number" />
      <input type="password" placeholder="Create your password" />
      <button type="button">signup</button>
    </form>
  );
}
export default function ContentArea() {
  return (
    <div className="ContentArea">
      <Form1 />
      <Form2 />
    </div>
  );
}
