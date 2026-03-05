import UploadCard from "../components/UploadCard";
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="container py-5">
      <h2 className="mb-4">Your Documents</h2>

      <UploadCard />

      <div className="card shadow-sm">
        <div className="card-body">
          <h5>Recent Documents</h5>

          <ul className="list-group mt-3">
            <li className="list-group-item d-flex justify-content-between">
              sample_report.pdf

              <Link to="/document/1" className="btn btn-sm btn-outline-dark">
                View
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}