import { Link, useLocation } from "react-router-dom";
import "../components/styles.css";

function About() {
  const { state } = useLocation();

  return (
    <>
      <div className="head">
        <div className="nav">
          <Link to="/">Main</Link>
          <Link to="/home">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <h1>About</h1>
      </div>

      <p className="page-text">
        Department : <b>{state?.course || "CSE"}</b>
      </p>
    </>
  );
}

export default About;
