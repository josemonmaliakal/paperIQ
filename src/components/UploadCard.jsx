export default function UploadCard() {
  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body text-center p-5">
        <h5>Upload a PDF</h5>
        <p className="text-muted">Drag & drop your file here</p>
        <input type="file" className="form-control mb-3" />
        <button className="btn btn-dark">Upload</button>
      </div>
    </div>
  );
}