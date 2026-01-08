import { Link, useLocation } from "react-router-dom";
import "../components/styles.css";

function Home() {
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
        <h1>Home</h1>
      </div>

      <p className="page-text">
        Course Selected : <b>{state?.course || "Not Passed"}</b>
      </p>
    </>
  );
}

export default Home;
