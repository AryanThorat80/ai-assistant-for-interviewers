import { useState } from "react";
import { analyzeCandidate } from "./api";
import {
  ArrowRight,
  FileText,
  BriefcaseBusiness,
  Upload,
  Sparkles,
  CheckCircle2,
  BrainCircuit,
  MessageSquareText,
  SearchCheck,
  ArrowUpRight,
} from "lucide-react";

function App() {
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState(null);

  const [page, setPage] = useState(1);
  const [analysis, setAnalysis] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (event, type) => {
    const file = event.target.files[0];

    if (!file) return;

    if (type === "resume") {
      setResume(file);
    } else {
      setJobDescription(file);
    }
  };

  const handleAnalyze = async () => {
    if (!resume || !jobDescription) return;

    setLoading(true);
    setError("");

    try {
      const result = await analyzeCandidate(
        resume,
        jobDescription
      );

      setAnalysis(result);
      setPage(2);

    } catch (error) {
      console.error(error);
      setError(
        "Something went wrong while analyzing the candidate."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#f5f7fb] text-[#111827]">

      {/* Background decoration */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-300/20 blur-3xl" />
        <div className="absolute right-[-120px] top-40 h-96 w-96 rounded-full bg-cyan-300/15 blur-3xl" />
        <div className="absolute bottom-[-150px] left-1/3 h-96 w-96 rounded-full bg-violet-300/10 blur-3xl" />
      </div>


      {/* Header */}
      <header className="border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/20">
              <Sparkles size={19} />
            </div>

            <div>
              <p className="text-[15px] font-semibold tracking-tight">
                AI Assistant for Interviewers
              </p>

              <p className="hidden text-xs text-slate-400 sm:block">
                Technical Interview Copilot
              </p>
            </div>

          </div>

          <div className="hidden items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-600 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
            AI-assisted interviewing
          </div>

        </div>
      </header>


      {/* Main */}
      <main className="mx-auto max-w-7xl px-6 py-10 sm:px-8 sm:py-14">


        {/* HERO */}
        <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#172554] via-[#312e81] to-[#4c1d95] px-7 py-12 text-white shadow-2xl shadow-indigo-900/10 sm:px-12 sm:py-16">

          {/* Hero decorative shapes */}
          <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
          <div className="absolute -bottom-32 right-20 h-80 w-80 rounded-full bg-violet-400/20 blur-3xl" />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">

            {/* Hero text */}
            <div>

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-indigo-100 backdrop-blur-md">
                <Sparkles size={14} />
                AI-powered technical interviewing
              </div>

              <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                Conduct better technical interviews.
                <span className="mt-2 block text-indigo-200">
                  Without being a technical expert.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-indigo-100/75 sm:text-base">
                Analyze a candidate's resume against the job description,
                understand their technical fit, and get relevant questions
                with interviewer-friendly answer guides.
              </p>

            </div>


            {/* Hero visual */}
            <div className="hidden lg:flex lg:justify-end">

              <div className="relative h-64 w-64">

                <div className="absolute inset-8 rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-sm" />

                <div className="absolute left-5 top-14 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/10 shadow-xl backdrop-blur-md">
                  <FileText size={26} className="text-cyan-200" />
                </div>

                <div className="absolute right-4 top-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/10 shadow-xl backdrop-blur-md">
                  <SearchCheck size={23} className="text-indigo-200" />
                </div>

                <div className="absolute bottom-10 right-10 flex h-20 w-20 items-center justify-center rounded-3xl border border-white/10 bg-white/10 shadow-xl backdrop-blur-md">
                  <BrainCircuit size={32} className="text-violet-200" />
                </div>

                <div className="absolute bottom-6 left-10 h-3 w-3 rounded-full bg-cyan-300 shadow-lg shadow-cyan-300/50" />
                <div className="absolute right-0 top-28 h-2 w-2 rounded-full bg-indigo-200" />

              </div>

            </div>

          </div>

        </section>


        {/* HOW IT WORKS */}
        <section className="mx-auto mt-10 max-w-5xl">

          <div className="grid gap-3 md:grid-cols-3">

            <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-semibold text-indigo-600">
                01
              </div>

              <div>
                <p className="text-sm font-semibold">
                  Upload
                </p>

                <p className="mt-0.5 text-xs text-slate-500">
                  Resume + job description
                </p>
              </div>

            </div>


            <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-sm font-semibold text-violet-600">
                02
              </div>

              <div>
                <p className="text-sm font-semibold">
                  Analyze
                </p>

                <p className="mt-0.5 text-xs text-slate-500">
                  Skills + candidate fit
                </p>
              </div>

            </div>


            <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-sm font-semibold text-cyan-600">
                03
              </div>

              <div>
                <p className="text-sm font-semibold">
                  Interview
                </p>

                <p className="mt-0.5 text-xs text-slate-500">
                  Questions + follow-ups
                </p>
              </div>

            </div>

          </div>

        </section>

        {error && (
          <div className="mx-auto mb-6 max-w-5xl rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}


        {/* UPLOAD SECTION */}
        <section className="mx-auto mt-14 max-w-5xl">

          <div className="mb-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
              Get started
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              Set up your interview
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Upload both documents to begin the candidate analysis.
            </p>
          </div>


          <div className="grid gap-6 md:grid-cols-2">


            {/* RESUME CARD */}
            <div className="group rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-900/5">

              <div className="flex items-start justify-between">

                <div className="flex items-start gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                    <FileText size={22} />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      Candidate Resume
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Upload the candidate's resume in PDF format.
                    </p>
                  </div>

                </div>

                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-500">
                  PDF
                </span>

              </div>


              <label className="mt-6 flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-indigo-200 bg-indigo-50/40 px-6 text-center transition hover:border-indigo-400 hover:bg-indigo-50">

                <input
                  type="file"
                  accept=".pdf"
                  className="hidden"
                  onChange={(event) =>
                    handleFileChange(event, "resume")
                  }
                />

                {resume ? (
                  <>
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <CheckCircle2 size={22} />
                    </div>

                    <p className="max-w-full truncate text-sm font-medium text-slate-800">
                      {resume.name}
                    </p>

                    <p className="mt-1 text-xs text-emerald-600">
                      Resume uploaded successfully
                    </p>
                  </>
                ) : (
                  <>
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-indigo-500 shadow-sm">
                      <Upload size={20} />
                    </div>

                    <p className="text-sm font-semibold">
                      Drop your resume here
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      or click to browse
                    </p>
                  </>
                )}

              </label>

            </div>


            {/* JD CARD */}
            <div className="group rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-900/5">

              <div className="flex items-start justify-between">

                <div className="flex items-start gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
                    <BriefcaseBusiness size={22} />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      Job Description
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Upload the role's job description in PDF format.
                    </p>
                  </div>

                </div>

                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-500">
                  PDF
                </span>

              </div>


              <label className="mt-6 flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-violet-200 bg-violet-50/40 px-6 text-center transition hover:border-violet-400 hover:bg-violet-50">

                <input
                  type="file"
                  accept=".pdf"
                  className="hidden"
                  onChange={(event) =>
                    handleFileChange(event, "jd")
                  }
                />

                {jobDescription ? (
                  <>
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <CheckCircle2 size={22} />
                    </div>

                    <p className="max-w-full truncate text-sm font-medium text-slate-800">
                      {jobDescription.name}
                    </p>

                    <p className="mt-1 text-xs text-emerald-600">
                      Job description uploaded successfully
                    </p>
                  </>
                ) : (
                  <>
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-violet-500 shadow-sm">
                      <Upload size={20} />
                    </div>

                    <p className="text-sm font-semibold">
                      Drop your job description here
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      or click to browse
                    </p>
                  </>
                )}

              </label>

            </div>

          </div>


          {/* ANALYZE BUTTON */}
          <div className="mt-8 flex justify-center">

            <button
              onClick={handleAnalyze}
              disabled={!resume || !jobDescription || loading}
              className="group flex items-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/25 disabled:cursor-not-allowed disabled:opacity-30 disabled:shadow-none"
            >

              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Analyzing Candidate...
                </>
              ) : (
                <>
                  <Sparkles size={17} />
                  Analyze Candidate

                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </>
              )}

            </button>

          </div>

        </section>


        {/* ABOUT */}
        <section className="mx-auto mt-24 max-w-5xl border-t border-slate-200 pt-12">

          <div className="grid gap-10 md:grid-cols-[180px_1fr]">

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-500">
                About
              </p>

              <p className="mt-2 text-xs leading-5 text-slate-400">
                Built to make technical interviews easier to conduct.
              </p>
            </div>


            <div>

              <h2 className="text-3xl font-semibold tracking-tight">
                A technical co-pilot for interviewers.
              </h2>

              <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-500">
                AI Assistant for Interviewers helps non-technical
                interviewers conduct technical interviews by analyzing
                a candidate's resume against the job description.
                It generates relevant technical questions, provides
                short expected answers and key points to listen for,
                and can generate contextual follow-up questions during
                the interview.
              </p>


              <div className="mt-8 grid gap-4 sm:grid-cols-3">

                <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-5">

                  <SearchCheck
                    size={20}
                    className="text-indigo-600"
                  />

                  <p className="mt-4 text-sm font-semibold">
                    Resume Analysis
                  </p>

                  <p className="mt-1.5 text-xs leading-5 text-slate-500">
                    Understand the candidate's experience and
                    technical background.
                  </p>

                </div>


                <div className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-white p-5">

                  <BrainCircuit
                    size={20}
                    className="text-violet-600"
                  />

                  <p className="mt-4 text-sm font-semibold">
                    Smart Questions
                  </p>

                  <p className="mt-1.5 text-xs leading-5 text-slate-500">
                    Generate role-specific technical questions
                    based on the candidate.
                  </p>

                </div>


                <div className="rounded-2xl border border-cyan-100 bg-gradient-to-br from-cyan-50 to-white p-5">

                  <MessageSquareText
                    size={20}
                    className="text-cyan-600"
                  />

                  <p className="mt-4 text-sm font-semibold">
                    Contextual Follow-ups
                  </p>

                  <p className="mt-1.5 text-xs leading-5 text-slate-500">
                    Dig deeper into answers with relevant
                    follow-up questions.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* FOOTER */}
        <footer className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-slate-200 py-7 text-xs text-slate-400 sm:flex-row">

          <p>
            AI Assistant for Interviewers
          </p>

          <div className="flex items-center gap-1">
            Built for better technical interviews
            <ArrowUpRight size={13} />
          </div>

        </footer>

      </main>

    </div>
  );
}

export default App;