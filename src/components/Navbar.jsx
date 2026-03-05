import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-light bg-white shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          paperIQ
        </Link>
        <Link className="btn btn-dark" to="/dashboard">
          Dashboard
        </Link>
      </div>
    </nav>
  );
}