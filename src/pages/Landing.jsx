export default function Landing() {
  return (
    <div className="text-center py-5">
      <div className="container">
        <h1 className="display-4 fw-bold">
          Turn PDFs into Insights
        </h1>
        <p className="lead text-muted mt-3">
          paperIQ analyzes documents and generates summaries,
          insights, and answers to your questions.
        </p>

        <a href="/dashboard" className="btn btn-dark btn-lg mt-4">
          Try paperIQ
        </a>
      </div>
    </div>
  );
}