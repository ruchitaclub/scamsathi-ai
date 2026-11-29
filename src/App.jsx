
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  ScanSearch,
  History,
  ShieldAlert,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  AlertTriangle,
  Mail,
  IndianRupee,
  Users,
  ExternalLink,
  Activity,
  Trash2,
} from "lucide-react";

import "./App.css";
import { analyzeScamMessage } from "./aiService";

const navigation = [
  { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { id: "scanner", icon: ScanSearch, label: "AI Scanner" },
  { id: "history", icon: History, label: "Scan History" },
  { id: "intelligence", icon: ShieldAlert, label: "Threat Intelligence" },
];

function getRiskLevel(text = "") {
  const match = text.match(
    /RISK LEVEL\s*:\s*(LOW|MEDIUM|HIGH|CRITICAL)/i
  );

  return match ? match[1].toUpperCase() : "REVIEW";
}

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [isScanning, setIsScanning] = useState(false);

  const [scanHistory, setScanHistory] = useState(() => {
    try {
      const saved = localStorage.getItem("scamsathi_scan_history");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        "scamsathi_scan_history",
        JSON.stringify(scanHistory)
      );
    } catch (error) {
      console.error("Could not save scan history:", error);
    }
  }, [scanHistory]);

  const openScanner = () => {
    setActivePage("scanner");
    setNotice("");
  };

  const prepareScan = async () => {
    if (!message.trim() || message.trim().length < 5) {
      setNotice("Please enter a message containing at least 5 characters.");
      return;
    }

    setIsScanning(true);
    setNotice("");
    setAnalysis("");

    try {
      const result = await analyzeScamMessage(message.trim());

      if (!result?.analysis) {
        throw new Error("The AI returned an empty analysis.");
      }

      setAnalysis(result.analysis);

      const newScan = {
        id: Date.now(),
        message: message.trim(),
        analysis: result.analysis,
        date: new Date().toLocaleString(),
      };

      setScanHistory((previous) => [newScan, ...previous]);
    } catch (error) {
      console.error("ScamSathi AI scan error:", error);

      setNotice(
        error.message ||
          "AI analysis failed. Please check your Firebase configuration."
      );
    } finally {
      setIsScanning(false);
    }
  };

  const totalScans = scanHistory.length;

  const threatCount = scanHistory.filter((scan) =>
    ["HIGH", "CRITICAL"].includes(getRiskLevel(scan.analysis))
  ).length;

  const safeCount = scanHistory.filter(
    (scan) => getRiskLevel(scan.analysis) === "LOW"
  ).length;

  const reviewCount = scanHistory.filter(
    (scan) =>
      ["MEDIUM", "REVIEW"].includes(getRiskLevel(scan.analysis))
  ).length;

  const recentScans = scanHistory.slice(0, 4);

  const clearHistory = () => {
    if (window.confirm("Are you sure you want to clear all scan history?")) {
      setScanHistory([]);
    }
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <div>
            <h2>
              ScamSathi<span> AI</span>
            </h2>
            <small>YOUR DIGITAL SAFETY PARTNER</small>
          </div>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav>
          {navigation.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${
                activePage === item.id ? "active" : ""
              }`}
              onClick={() => {
                setActivePage(item.id);
                setNotice("");
              }}
            >
              <span className="nav-icon">
                <item.icon size={18} strokeWidth={1.8} />
              </span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="protection-card">
            <div className="shield">
              <ShieldCheck size={25} />
            </div>
            <h3>Stay protected.</h3>
            <p>Think before you click. Verify before you trust.</p>
            <button onClick={openScanner}>
              Scan a message <ArrowRight size={15} />
            </button>
          </div>

          <div className="user-profile">
            <div className="avatar">S</div>
            <div>
              <strong>ScamSathi User</strong>
              <small>Personal workspace</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">Workspace</span>
            <span className="breadcrumb-separator"> / </span>
            <strong>
              {navigation.find((item) => item.id === activePage)?.label}
            </strong>
          </div>

          <div className="topbar-right">
            <span className="engine-status">
              <span className="status-dot" />
              {isScanning ? "AI analyzing..." : "AI scanner"}
            </span>
            <div className="top-avatar">S</div>
          </div>
        </header>

        {/* DASHBOARD */}

        {activePage === "dashboard" && (
          <section className="page">
            <div className="welcome-row">
              <div>
                <div className="eyebrow">
                  YOUR DIGITAL SAFETY COMMAND CENTER
                </div>

                <h1>
                  Stay one step ahead of <span>scammers.</span>
                </h1>

                <p className="subtitle">
                  Analyze suspicious messages and learn how to protect
                  yourself from digital fraud.
                </p>
              </div>

              <div className="date-chip">
                <Sparkles size={15} /> ScamSathi AI
              </div>
            </div>

            <div className="hero-card">
              <div className="hero-copy">
                <div className="hero-tag">
                  <Sparkles size={14} /> INTELLIGENT PROTECTION
                </div>

                <h2>
                  Your first line of defence against digital scams.
                </h2>

                <p>
                  Suspicious SMS? Fake bank alert? Unknown message?
                  Let AI help you understand the warning signs.
                </p>

                <button className="primary-button" onClick={openScanner}>
                  Open AI Scanner <ArrowRight size={17} />
                </button>
              </div>

              <div className="hero-graphic">
                <div className="orb orb-one" />
                <div className="orb orb-two" />

                <div className="shield-graphic">
                  <ShieldCheck size={64} />
                </div>

                <div className="floating-label">DIGITAL SHIELD</div>
              </div>
            </div>

            <div className="section-heading">
              <div>
                <h2>Security overview</h2>
                <p>Your scan activity at a glance.</p>
              </div>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-top">
                  <span>Total scans</span>
                  <span className="stat-icon blue">
                    <ScanSearch size={20} />
                  </span>
                </div>
                <h3>{totalScans}</h3>
                <small>All saved analyses</small>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>High-risk results</span>
                  <span className="stat-icon red">
                    <AlertTriangle size={20} />
                  </span>
                </div>
                <h3>{threatCount}</h3>
                <small>HIGH or CRITICAL risk</small>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Low-risk results</span>
                  <span className="stat-icon green">
                    <ShieldCheck size={20} />
                  </span>
                </div>
                <h3>{safeCount}</h3>
                <small>Classified as LOW risk</small>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Needs attention</span>
                  <span className="stat-icon blue">
                    <Activity size={20} />
                  </span>
                </div>
                <h3>{reviewCount}</h3>
                <small>MEDIUM or unclassified results</small>
              </div>
            </div>

            <div className="bottom-grid">
              <div className="panel">
                <div className="panel-heading">
                  <h3>Recent activity</h3>
                  <button onClick={() => setActivePage("history")}>
                    View history <ArrowRight size={14} />
                  </button>
                </div>

                {recentScans.length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-icon">
                      <History size={25} />
                    </div>
                    <strong>No scans yet</strong>
                    <p>Your completed analyses will appear here.</p>
                    <button onClick={openScanner}>
                      Start your first scan <ArrowRight size={14} />
                    </button>
                  </div>
                ) : (
                  recentScans.map((scan) => {
                    const risk = getRiskLevel(scan.analysis);

                    return (
                      <div className="tip" key={scan.id}>
                        <span
                          className={`risk-badge risk-${risk.toLowerCase()}`}
                        >
                          {risk}
                        </span>
                        <div>
                          <strong>
                            {scan.message.slice(0, 65)}
                            {scan.message.length > 65 ? "..." : ""}
                          </strong>
                          <small>{scan.date}</small>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="panel quick-panel">
                <div className="panel-heading">
                  <h3>Quick safety tips</h3>
                </div>

                <div className="tip">
                  <span>01</span> Never share your OTP or UPI PIN.
                </div>

                <div className="tip">
                  <span>02</span> Verify unknown payment links.
                </div>

                <div className="tip">
                  <span>03</span> Don't trust urgent threats blindly.
                </div>

                <div className="tip">
                  <span>04</span> Contact banks using official channels.
                </div>
              </div>
            </div>
          </section>
        )}

        {/* AI SCANNER */}

        {activePage === "scanner" && (
          <section className="page">
            <div className="eyebrow">INTELLIGENT THREAT ANALYSIS</div>

            <h1>
              AI Scam <span>Scanner</span>
            </h1>

            <p className="subtitle">
              Analyze suspicious messages using AI-powered security assistance.
            </p>

            <div className="scanner-panel">
              <div className="scanner-panel-title">
                <div className="scanner-icon">
                  <ScanSearch size={24} />
                </div>

                <div>
                  <h2>Analyze a suspicious message</h2>
                  <p>
                    Do not include real passwords, OTPs or private financial
                    details.
                  </p>
                </div>
              </div>

              <label htmlFor="message">MESSAGE CONTENT</label>

              <textarea
                id="message"
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setNotice("");
                  setAnalysis("");
                }}
                placeholder="Paste your suspicious SMS, email or message here..."
                maxLength={5000}
                disabled={isScanning}
              />

              <div className="textarea-footer">
                <span>Keep personal information private.</span>
                <span>{message.length}/5000</span>
              </div>

              <button
                className="primary-button scan-button"
                onClick={prepareScan}
                disabled={isScanning}
              >
                {isScanning ? "Analyzing message..." : "Analyze with AI"}
                <ArrowRight size={17} />
              </button>

              {isScanning && (
                <div className="notice">
                  AI is processing your message. Please wait...
                </div>
              )}

              {notice && <div className="notice">{notice}</div>}

              {analysis && (
                <div className="analysis-card">
                  <div className="analysis-header">
                    <div>
                      <div className="eyebrow">SCAM DETECTION RESULT</div>
                      <h2>AI Security Analysis</h2>
                      <p>
                        Review the findings and recommended safety actions.
                      </p>
                    </div>

                    <div
                      className={`risk-badge risk-${getRiskLevel(
                        analysis
                      ).toLowerCase()}`}
                    >
                      <ShieldAlert size={16} />
                      {getRiskLevel(analysis)} RISK
                    </div>
                  </div>

                  <div className="analysis-divider" />

                  <div className="analysis-content">{analysis}</div>

                  <div className="analysis-disclaimer">
                    <ShieldCheck size={18} />
                    <p>
                      AI assessments may not always be accurate. Verify
                      suspicious messages independently. Never share your OTP,
                      password, UPI PIN or banking credentials.
                    </p>
                  </div>
                </div>
              )}

              <div className="privacy-note">
                <ShieldCheck size={16} />
                AI-powered analysis. Always independently verify suspicious
                messages.
              </div>
            </div>
          </section>
        )}

        {/* SCAN HISTORY */}

        {activePage === "history" && (
          <section className="page">
            <div className="eyebrow">YOUR SECURITY RECORDS</div>

            <h1>
              Scan <span>History</span>
            </h1>

            <p className="subtitle">
              Review your previous message analyses.
            </p>

            {scanHistory.length === 0 ? (
              <div className="panel large-empty">
                <div className="empty-icon">
                  <History size={26} />
                </div>
                <h3>No scan history available</h3>
                <p>
                  Complete your first AI scan to start building your history.
                </p>

                <button className="primary-button" onClick={openScanner}>
                  Start scanning <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <div className="panel" style={{ padding: "24px" }}>
                <div className="panel-heading">
                  <h3>Saved scans ({totalScans})</h3>
                  <button onClick={clearHistory}>
                    <Trash2 size={14} /> Clear history
                  </button>
                </div>

                {scanHistory.map((scan) => {
                  const risk = getRiskLevel(scan.analysis);

                  return (
                    <div
                      key={scan.id}
                      style={{
                        padding: "18px 0",
                        borderBottom: "1px solid rgba(128,128,128,0.2)",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "12px",
                          flexWrap: "wrap",
                        }}
                      >
                        <strong>Scanned message</strong>
                        <span
                          className={`risk-badge risk-${risk.toLowerCase()}`}
                        >
                          {risk} RISK
                        </span>
                      </div>

                      <p style={{ margin: "10px 0" }}>{scan.message}</p>

                      <small>{scan.date}</small>

                      <pre
                        style={{
                          whiteSpace: "pre-wrap",
                          overflowWrap: "anywhere",
                          fontFamily: "inherit",
                          lineHeight: 1.7,
                          marginTop: "14px",
                        }}
                      >
                        {scan.analysis}
                      </pre>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* THREAT INTELLIGENCE */}

        {activePage === "intelligence" && (
          <section className="page">
            <div className="eyebrow">
              LEARN TO RECOGNIZE DIGITAL THREATS
            </div>

            <h1>
              Threat <span>Intelligence</span>
            </h1>

            <p className="subtitle">
              Understand common online fraud techniques.
            </p>

            <div className="threat-grid">
              {[
                {
                  title: "Phishing",
                  description:
                    "Fraudulent messages designed to steal sensitive information.",
                  icon: Mail,
                },
                {
                  title: "UPI Fraud",
                  description:
                    "Payment requests and collect scams targeting UPI users.",
                  icon: IndianRupee,
                },
                {
                  title: "Impersonation",
                  description:
                    "Scammers pretending to be banks, officials or trusted people.",
                  icon: Users,
                },
                {
                  title: "Fake Links",
                  description:
                    "Deceptive URLs that imitate legitimate websites.",
                  icon: ExternalLink,
                },
              ].map((item) => (
                <div className="stat-card threat-card" key={item.title}>
                  <div className="stat-icon blue">
                    <item.icon size={22} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>

            <div className="panel" style={{ marginTop: "24px" }}>
              <h3>Report cybercrime in India</h3>
              <p>
                If you have experienced financial cyber fraud, contact the
                national cybercrime helpline at 1930 or visit the official
                reporting portal.
              </p>
              <a
                href="https://cybercrime.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="primary-button"
              >
                Visit Cyber Crime Portal <ExternalLink size={16} />
              </a>
            </div>
          </section>
        )}

        <footer className="footer">
          ScamSathi AI | Built for a safer digital India
          <span>Stay alert. Stay secure.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
