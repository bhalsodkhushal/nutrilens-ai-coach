import { useState, ChangeEvent } from "react";
import Head from "next/head";
import Image from "next/image";
import { createWorker } from "tesseract.js";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [ingredients, setIngredients] = useState<string>("");
  const [verdict, setVerdict] = useState<string>("");
  const [loading, setLoading] = useState<"ocr" | "ai" | null>(null);
  const [activeMenu, setActiveMenu] = useState<string>("scan");
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false); // Placeholder for auth

  // handle file input
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setIngredients("");
    setVerdict("");
  };

  // OCR
  const handleOCR = async () => {
    if (!file) return;
    setLoading("ocr");
    try {
      const worker = await createWorker();
      await worker.loadLanguage("eng");
      await worker.initialize("eng");
      const {
        data: { text },
      } = await worker.recognize(file);
      await worker.terminate();
      setIngredients(text.trim());
    } catch (err) {
      alert("OCR failed – try clearer lighting.");
      console.error(err);
    } finally {
      setLoading(null);
    }
  };

  // GPT analysis
  const handleAnalyze = async () => {
    if (!ingredients) return;
    setLoading("ai");
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: ingredients }),
      });
      const data = await res.json();
      setVerdict(data.result || "No response");
    } catch (err) {
      alert("LLM call failed – check network/API key.");
      console.error(err);
    } finally {
      setLoading(null);
    }
  };

  // Sidebar menu handlers (placeholder for navigation)
  const handleMenuClick = (menu: string) => {
    setActiveMenu(menu);
  };

  // Auth button handlers (placeholder)
  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => setIsLoggedIn(false);

  return (
    <>
      <header className="header">
        <span className="app-title">NutriLens</span>
      </header>
      <div className="app-layout">
        <aside className="sidebar">
          <div className="logo">NutriLens</div>
          <nav className="menu">
            <button
              className={`menu-btn${activeMenu === "scan" ? " active" : ""}`}
              onClick={() => handleMenuClick("scan")}
            >
              Scan
            </button>
            <button
              className={`menu-btn${activeMenu === "ai" ? " active" : ""}`}
              onClick={() => handleMenuClick("ai")}
            >
              AI
            </button>
            <button
              className={`menu-btn${activeMenu === "results" ? " active" : ""}`}
              onClick={() => handleMenuClick("results")}
            >
              Results
            </button>
          </nav>
          <div className="auth-btns">
            {!isLoggedIn ? (
              <button className="auth-btn" onClick={handleLogin}>
                Login
              </button>
            ) : (
              <button className="auth-btn" onClick={handleLogout}>
                Logout
              </button>
            )}
          </div>
        </aside>
        <main className="main-content">
          <Head>
            <title>NutriLens</title>
            <meta
              name="viewport"
              content="width=device-width, initial-scale=1"
            />
          </Head>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              marginTop: "2.5rem",
              marginBottom: "2rem",
            }}
          >
            <label htmlFor="file-upload" className="file-upload-label">
              <input
                id="file-upload"
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleChange}
                style={{ display: "none" }}
              />
              <span className="file-upload-btn">Choose Image</span>
            </label>
          </div>
          {preview && (
            <Image
              src={preview}
              alt="preview"
              width={280}
              height={280}
              className="preview"
            />
          )}
          {file && !ingredients && (
            <button className="btn" onClick={handleOCR} disabled={!!loading}>
              {loading === "ocr" ? "Scanning…" : "Extract text"}
            </button>
          )}
          {ingredients && (
            <textarea
              readOnly
              value={ingredients}
              rows={6}
              className="textarea"
            />
          )}
          {ingredients && !verdict && (
            <button
              className="btn"
              onClick={handleAnalyze}
              disabled={!!loading}
            >
              {loading === "ai" ? "Analyzing…" : "Ask if it's healthy"}
            </button>
          )}
          {verdict && (
            <section className="card">
              <h2>AI verdict</h2>
              <pre>{verdict}</pre>
            </section>
          )}
          <p className="disclaimer large-disclaimer">
            ⚠️ Advice generated by AI. Consult a professional for specific
            health conditions.
          </p>
        </main>
      </div>
    </>
  );
}
