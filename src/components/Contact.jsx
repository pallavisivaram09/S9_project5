import { Link, useLocation } from "react-router-dom";
import "../components/contact.css";
import profile from "../assets/Lucky.jpg";

function Contact() {
  const { state } = useLocation();

  return (
    <>
      <div className="head">
        <nav className="nav">
          <Link to="/">Main</Link>
          <Link to="/home">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <h1>Contact</h1>
      </div>

      <div className="contact-container">
        <div className="contact-card">

          <div className="photo-section">
            <img src={profile} alt="Profile" />
            <p className="badge">{state?.course || "CSE"}</p>
          </div>

          <div className="info-section">
            <p><span>Name:</span> Pallavi</p>
            <p><span>ID:</span> 2500031014</p>
            <p><span>Phone:</span> 9295458775</p>
            <p><span>Email:</span> pallavi@gmail.com</p>
            <p><span>College:</span> KL University</p>
          </div>

          <div className="message-card">
            <h2>Quick Message</h2>
            <input placeholder="Name" />
            <input placeholder="Email" />
            <textarea placeholder="Message" />
            <button>Send</button>
          </div>

        </div>
      </div>
    </>
  );
}

export default Contact;
