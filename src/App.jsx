import { useState } from "react";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:,.<>?";

function randomIndex(max) {
  const range = 0x100000000;
  const limit = range - (range % max);
  const values = new Uint32Array(1);
  do { window.crypto.getRandomValues(values); } while (values[0] >= limit);
  return values[0] % max;
}

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function createPassword(length, numbers, symbols) {
  let pool = LETTERS;
  const required = [LETTERS[randomIndex(LETTERS.length)]];
  if (numbers) {
    pool += NUMBERS;
    required.push(NUMBERS[randomIndex(NUMBERS.length)]);
  }
  if (symbols) {
    pool += SYMBOLS;
    required.push(SYMBOLS[randomIndex(SYMBOLS.length)]);
  }
  while (required.length < length) required.push(pool[randomIndex(pool.length)]);
  return shuffle(required).join("");
}

export default function App() {
  const [length, setLength] = useState(12);
  const [numbers, setNumbers] = useState(false);
  const [symbols, setSymbols] = useState(false);
  const [password, setPassword] = useState("");
  const [copyText, setCopyText] = useState("Copy");

  const generate = () => {
    setPassword(createPassword(length, numbers, symbols));
    setCopyText("Copy");
  };

  const copy = async () => {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      setCopyText("Copied!");
    } catch {
      setCopyText("Copy failed");
    }
    window.setTimeout(() => setCopyText("Copy"), 1800);
  };

  return (
    <main className="page-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <section className="generator-card" aria-labelledby="page-title">
        <div className="brand-row">
          <div className="brand-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><rect x="4.5" y="10" width="15" height="10.5" rx="2.5"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/><circle cx="12" cy="15" r="1.15"/><path d="M12 16.2v1.4"/></svg>
          </div>
          <span className="brand-name">SECURE<span>KEY</span></span>
          <span className="secure-pill"><i /> Local &amp; private</span>
        </div>

        <header className="intro">
          <p className="eyebrow">PASSWORD TOOLKIT</p>
          <h1 id="page-title">Password Generator</h1>
          <p className="intro-copy">Create a strong, random password in seconds. Customize it to fit the security requirements of your account.</p>
        </header>

        <section className="output-section">
          <div className="section-heading"><label htmlFor="generated-password">Your new password</label><span className="output-hint">Ready to use</span></div>
          <div className="password-output">
            <input id="generated-password" type="text" value={password} placeholder="Click generate to create a password" readOnly aria-live="polite" spellCheck="false" />
            <button type="button" className="copy-button" onClick={copy} disabled={!password} aria-label="Copy generated password">
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="7" y="6" width="9" height="11" rx="1.5"/><path d="M13 6V4.5A1.5 1.5 0 0 0 11.5 3h-7A1.5 1.5 0 0 0 3 4.5v9A1.5 1.5 0 0 0 4.5 15H7"/></svg>
              <span>{copyText}</span>
            </button>
          </div>
        </section>

        <section className="length-section">
          <div className="section-heading"><label htmlFor="password-length">Password length</label><output htmlFor="password-length" className="length-count">{length} <span>characters</span></output></div>
          <input id="password-length" className="length-slider" type="range" min="4" max="64" value={length} onChange={e => setLength(Number(e.target.value))} style={{"--range-progress": `${((length - 4) / 60) * 100}%`}} />
          <div className="range-ends"><span>4</span><span>64</span></div>
        </section>

        <section className="options-section">
          <div className="section-heading options-heading"><span>Customize your password</span><span className="optional-label">Optional settings</span></div>
          <label className={`option-row ${numbers ? "is-active" : ""}`}>
            <span className="option-symbol">123</span>
            <span className="option-copy"><strong>Include numbers</strong><small>Add digits from 0 to 9</small></span>
            <input type="checkbox" checked={numbers} onChange={e => setNumbers(e.target.checked)} />
            <span className="toggle" aria-hidden="true"><span /></span>
          </label>
          <label className={`option-row ${symbols ? "is-active" : ""}`}>
            <span className="option-symbol special-symbol">!@#</span>
            <span className="option-copy"><strong>Include special symbols</strong><small>Add characters like @, #, $, %</small></span>
            <input type="checkbox" checked={symbols} onChange={e => setSymbols(e.target.checked)} />
            <span className="toggle" aria-hidden="true"><span /></span>
          </label>
        </section>

        <button type="button" className="generate-button" onClick={generate}><span className="sparkle">✦</span>Generate password<span className="button-arrow">→</span></button>
        <div className="card-footer"><span>⌑</span> Passwords are generated in your browser. Nothing is stored or sent.</div>
      </section>
      <p className="page-caption">A little more security, one password at a time.</p>
    </main>
  );
}