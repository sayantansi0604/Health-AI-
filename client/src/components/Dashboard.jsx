import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// Backend API URL
// Local development: http://localhost:8000
// Production: value from VITE_API_URL
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

function Dashboard({ activeTab }) {
  // Query & AI Response State
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // PDF Upload State
  const [pdfFile, setPdfFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState("");

  // Reset states whenever active tab changes
  useEffect(() => {
    setQuery("");
    setResponse("");
    setError("");
    setPdfFile(null);
    setUploadStatus("");
  }, [activeTab]);

  // ==========================================
  // HANDLE AI TEXT QUERIES
  // ==========================================

  const handleAskAI = async (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    setLoading(true);
    setError("");
    setResponse("");

    try {
      const res = await fetch(`${API_URL}/ask`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          query: query,
          mode: activeTab,
        }),
      });

      if (!res.ok) {
        throw new Error(`Server returned status: ${res.status}`);
      }

      const data = await res.json();

      setResponse(data.ai_answer);
    } catch (err) {
      console.error("Fetch error:", err);

      setError(
        "Failed to connect to the AI server. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // HANDLE PDF FILE UPLOAD
  // ==========================================

  const handleFileUpload = async (e) => {
    e.preventDefault();

    if (!pdfFile) return;

    setUploading(true);
    setError("");
    setUploadStatus("");
    setResponse("");

    const formData = new FormData();

    formData.append("file", pdfFile);

    try {
      const res = await fetch(`${API_URL}/upload-pdf`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error(`Upload failed with status: ${res.status}`);
      }

      const data = await res.json();

      setUploadStatus(
        data.message || "PDF uploaded and processed successfully!"
      );

      if (data.summary) {
        setResponse(data.summary);
      }
    } catch (err) {
      console.error("Upload error:", err);

      setError(
        "Failed to upload the PDF. Please check your connection and try again."
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 md:p-8">

      {/* ========================================== */}
      {/* MEDICAL REPORT ANALYZER */}
      {/* ========================================== */}

      {activeTab === "report-analyzer" && (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Header */}
          <div className="border-b border-slate-100 bg-gradient-to-r from-white to-emerald-50/40 px-6 py-6 md:px-8">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-2xl shadow-sm">
                📄
              </div>

              <div>
                <h2 className="text-xl font-bold tracking-tight text-slate-800 md:text-2xl">
                  Medical Report Analyzer
                </h2>

                <p className="mt-1 text-sm leading-relaxed text-slate-500">
                  Upload a patient PDF or laboratory report for AI-powered
                  clinical summarization and document analysis.
                </p>
              </div>

            </div>

          </div>

          {/* Upload Area */}
          <div className="p-6 md:p-8">

            <form onSubmit={handleFileUpload}>

              <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/70 p-8 transition-colors hover:border-emerald-300 hover:bg-emerald-50/30 md:p-12">

                <div className="flex flex-col items-center text-center">

                  {/* Folder Icon */}
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-4xl shadow-sm ring-1 ring-slate-100">
                    📁
                  </div>

                  <h3 className="text-base font-semibold text-slate-700">
                    Select a patient PDF report
                  </h3>

                  <p className="mt-2 max-w-md text-sm text-slate-500">
                    Upload a medical report or laboratory document in PDF
                    format for automated analysis.
                  </p>

                  {/* File Input */}
                  <div className="mt-6 w-full max-w-md">

                    <input
                      type="file"
                      accept=".pdf"
                      onChange={(e) =>
                        setPdfFile(e.target.files?.[0] || null)
                      }
                      className="
                        block
                        w-full
                        cursor-pointer
                        rounded-xl
                        border
                        border-slate-200
                        bg-white
                        text-sm
                        text-slate-500
                        shadow-sm
                        file:mr-4
                        file:border-0
                        file:bg-emerald-50
                        file:px-5
                        file:py-3
                        file:text-sm
                        file:font-semibold
                        file:text-emerald-700
                        hover:file:bg-emerald-100
                        focus:outline-none
                      "
                    />

                  </div>

                  {/* Selected File */}
                  {pdfFile && (
                    <div className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-2 text-sm text-emerald-700">

                      <span>✓</span>

                      <span className="max-w-xs truncate font-medium">
                        {pdfFile.name}
                      </span>

                    </div>
                  )}

                </div>

              </div>

              {/* Submit Button */}
              <div className="mt-6 flex items-center gap-4">

                <button
                  type="submit"
                  disabled={uploading || !pdfFile}
                  className="
                    inline-flex
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-emerald-600
                    px-6
                    py-3
                    text-sm
                    font-semibold
                    text-white
                    shadow-sm
                    transition-all
                    hover:bg-emerald-700
                    hover:shadow-md
                    active:scale-[0.98]
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                  "
                >
                  {uploading ? (
                    <>
                      <span className="animate-pulse">⏳</span>
                      Processing Report...
                    </>
                  ) : (
                    <>
                      <span>✨</span>
                      Upload & Analyze Report
                    </>
                  )}
                </button>

                {pdfFile && !uploading && (
                  <span className="hidden text-sm text-slate-400 sm:block">
                    Ready for analysis
                  </span>
                )}

              </div>

            </form>

          </div>

        </section>
      )}

      {/* ========================================== */}
      {/* ASK ABOUT REPORT */}
      {/* ========================================== */}

      {activeTab === "ask-report" && (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-100 bg-gradient-to-r from-white to-emerald-50/40 px-6 py-6 md:px-8">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-2xl shadow-sm">
                💬
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-800 md:text-2xl">
                  Ask About Your Report
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Ask questions based on the medical report you uploaded.
                </p>
              </div>

            </div>

          </div>

          <div className="p-6 md:p-8">

            <form onSubmit={handleAskAI} className="space-y-5">

              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask anything about the uploaded document..."
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-50
                  px-4
                  py-3.5
                  text-sm
                  text-slate-700
                  transition
                  placeholder:text-slate-400
                  focus:border-emerald-400
                  focus:bg-white
                  focus:outline-none
                  focus:ring-4
                  focus:ring-emerald-500/10
                "
              />

              <button
                type="submit"
                disabled={loading}
                className="
                  rounded-xl
                  bg-emerald-600
                  px-6
                  py-3
                  text-sm
                  font-semibold
                  text-white
                  shadow-sm
                  transition-all
                  hover:bg-emerald-700
                  hover:shadow-md
                  active:scale-[0.98]
                  disabled:opacity-50
                "
              >
                {loading ? "Thinking..." : "Ask AI"}
              </button>

            </form>

          </div>

        </section>
      )}

      {/* ========================================== */}
      {/* SYMPTOM CHECKER */}
      {/* ========================================== */}

      {activeTab === "symptom-checker" && (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-100 bg-gradient-to-r from-white to-emerald-50/40 px-6 py-6 md:px-8">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-2xl shadow-sm">
                🩺
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-800 md:text-2xl">
                  Symptom Checker
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Describe symptoms for AI-powered preliminary analysis and
                  general health guidance.
                </p>
              </div>

            </div>

          </div>

          <div className="p-6 md:p-8">

            <form onSubmit={handleAskAI} className="space-y-5">

              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Describe patient symptoms in detail..."
                className="
                  h-40
                  w-full
                  resize-none
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-50
                  p-4
                  text-sm
                  text-slate-700
                  transition
                  placeholder:text-slate-400
                  focus:border-emerald-400
                  focus:bg-white
                  focus:outline-none
                  focus:ring-4
                  focus:ring-emerald-500/10
                "
              />

              <button
                type="submit"
                disabled={loading}
                className="
                  rounded-xl
                  bg-emerald-600
                  px-6
                  py-3
                  text-sm
                  font-semibold
                  text-white
                  shadow-sm
                  transition-all
                  hover:bg-emerald-700
                  hover:shadow-md
                  active:scale-[0.98]
                  disabled:opacity-50
                "
              >
                {loading
                  ? "Analyzing Symptoms..."
                  : "Analyze Symptoms"}
              </button>

            </form>

          </div>

        </section>
      )}

      {/* ========================================== */}
      {/* DISEASE INFORMATION */}
      {/* ========================================== */}

      {activeTab === "disease-info" && (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-100 bg-gradient-to-r from-white to-emerald-50/40 px-6 py-6 md:px-8">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-2xl shadow-sm">
                📚
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-800 md:text-2xl">
                  Disease Information
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Search for educational information about diseases,
                  treatments, symptoms, and management.
                </p>
              </div>

            </div>

          </div>

          <div className="p-6 md:p-8">

            <form onSubmit={handleAskAI} className="space-y-5">

              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a condition (e.g. Type 2 Diabetes)..."
                className="
                  w-full
                  rounded-xl
                  border
                  border-slate-200
                  bg-slate-50
                  px-4
                  py-3.5
                  text-sm
                  text-slate-700
                  transition
                  placeholder:text-slate-400
                  focus:border-emerald-400
                  focus:bg-white
                  focus:outline-none
                  focus:ring-4
                  focus:ring-emerald-500/10
                "
              />

              <button
                type="submit"
                disabled={loading}
                className="
                  rounded-xl
                  bg-emerald-600
                  px-6
                  py-3
                  text-sm
                  font-semibold
                  text-white
                  shadow-sm
                  transition-all
                  hover:bg-emerald-700
                  hover:shadow-md
                  active:scale-[0.98]
                  disabled:opacity-50
                "
              >
                {loading
                  ? "Searching..."
                  : "Search Knowledge Base"}
              </button>

            </form>

          </div>

        </section>
      )}

      {/* ========================================== */}
      {/* ERROR MESSAGE */}
      {/* ========================================== */}

      {error && (
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">

          <span className="text-base">⚠️</span>

          <p>{error}</p>

        </div>
      )}

      {/* ========================================== */}
      {/* AI RESPONSE */}
      {/* ========================================== */}

      {response && (
        <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50/70 px-6 py-4">

            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100">
              🤖
            </div>

            <div>
              <h3 className="font-semibold text-slate-800">
                AI Analysis
              </h3>

              <p className="text-xs text-slate-400">
                Generated by HealthAI
              </p>
            </div>

          </div>

          <div className="prose prose-slate max-w-none p-6 leading-relaxed md:p-8">

            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {response}
            </ReactMarkdown>

          </div>

        </section>
      )}

    </div>
  );
}

export default Dashboard;