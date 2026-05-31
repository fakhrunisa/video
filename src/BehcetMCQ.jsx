import { useState } from "react";

const questions = [
  {
    id: 1,
    scenario: "A 32-year-old Turkish man presents with a 2-year history of recurrent painful oral ulcers (3–4 episodes/year), recurrent genital ulcers leaving scars, and painful red eye. Examination reveals hypopyon in the anterior chamber. His HLA-B51 is positive. Which scoring system is used to confirm his diagnosis?",
    options: [
      "A. ACR/EULAR criteria 2019",
      "B. Revised International Criteria for Behçet's Disease (ITR-ICBD 2013)",
      "C. International Study Group (ISG) 1990 criteria",
      "D. Chapel Hill Consensus criteria"
    ],
    correct: 1,
    explanation: "The currently published Revised International Criteria for Behçet's Disease (ITR-ICBD 2013) provides the most accurate rate diagnosis. A score ≥4 indicates ABD. This patient has ocular lesions (2pts) + recurrent oral ulcers (2pts) + genital ulcers (2pts) = 6pts, well above threshold."
  },
  {
    id: 2,
    scenario: "A 28-year-old woman from the Middle East presents with recurrent oral aphthous ulcers, skin pustules, and arthralgia. Pathergy test is performed by pricking her forearm with a 20-gauge needle. After 48 hours, a red papule >2mm appears at the injection site. What does this finding indicate?",
    options: [
      "A. Negative pathergy — requires pustule >5mm",
      "B. Positive pathergy — adds 1 extra point to the diagnostic score",
      "C. Positive pathergy — pathognomonic, confirms diagnosis alone",
      "D. Inconclusive — requires bilateral testing"
    ],
    correct: 1,
    explanation: "A positive pathergy test (red papule >2mm or pustule at a needle-prick site of 0.1mL isotonic saline using a 20-gauge needle within 48h) is a sign of ABD. Although positive, it is not pathognomonic. The scoring system may include an optional extra point for a positive pathergy test, but the main scoring system does not include it."
  },
  {
    id: 3,
    scenario: "A 35-year-old man with known Behçet's disease develops sudden visual loss. Fundoscopy shows posterior uveitis with retinal vasculitis. He has had two prior episodes of anterior uveitis. What is the most appropriate FIRST-LINE systemic agent to preserve his vision?",
    options: [
      "A. Colchicine",
      "B. Azathioprine",
      "C. Infliximab",
      "D. Cyclophosphamide"
    ],
    correct: 1,
    explanation: "According to the treatment ladder, for ocular disease, the first-line systemic agent is corticosteroids + mydriatics ± cycloplegic agents. Second-line includes corticosteroids, cyclosporin A, azathioprine, adalimumab. Azathioprine has Grade A evidence for preventing development of new eye lesions and is the systemic first-line after topical/steroid initiation. Infliximab is third-line for refractory uveitis."
  },
  {
    id: 4,
    scenario: "A 40-year-old man with ABD has been on colchicine for 18 months. He now develops new posterior uveitis with retinal vasculitis and visual acuity is declining. Cyclosporin A is added. What is the most significant adverse effect to monitor with this combination in an ABD patient?",
    options: [
      "A. Nephrotoxicity and hypertension",
      "B. Pathological central nervous system findings",
      "C. Haemorrhagic cystitis",
      "D. Pulmonary fibrosis"
    ],
    correct: 1,
    explanation: "Cyclosporin A in ABD carries a specific caveat: it induces pathological central nervous system findings. This is explicitly listed in Table 48.2 as a caveat for cyclosporin A use in ABD (serum levels 100–150 ng/mL). This is unique compared to its use in other conditions where nephrotoxicity is the primary concern."
  },
  {
    id: 5,
    scenario: "A 29-year-old woman with ABD presents at 14 weeks gestation with worsening genital ulcers and erythema nodosum. She needs systemic therapy. Which drug from the evidence-based treatment list is SAFE to use in pregnancy for her mucocutaneous manifestations?",
    options: [
      "A. Thalidomide",
      "B. Methotrexate",
      "C. Colchicine",
      "D. Mycophenolate mofetil"
    ],
    correct: 2,
    explanation: "Colchicine is one of the few medications that can be used in patients with ocular involvement during pregnancy and is safe in pregnancy (listed with Grade A evidence). Thalidomide is absolutely contraindicated (teratogenic). Methotrexate is teratogenic. Colchicine can be combined with immunosuppressants and IFN-α."
  },
  {
    id: 6,
    scenario: "A 25-year-old man from Turkey presents with oral ulcers, genital ulcers, and acneiform skin lesions. Biopsy of a skin lesion shows neutrophilic vascular reaction with endothelial swelling, extravasation of erythrocytes, and leukocytoclasia. What is the characteristic histopathological finding?",
    options: [
      "A. Non-caseating granulomata",
      "B. Leukocytoclastic vasculitis with fibrinoid necrosis",
      "C. Neutrophilic perivasculitis — lymphocytic perivasculitis in later lesions",
      "D. Interface dermatitis with basal vacuolization"
    ],
    correct: 2,
    explanation: "The characteristic histopathological features of ABD are vasculitis and thrombosis. Biopsies from early mucocutaneous lesions show a neutrophilic vascular reaction with endothelial swelling, extravasation of erythrocytes, and leukocytoclasia — or a fully developed leukocytoclastic vasculitis with fibrinoid necrosis. Later lesions consist primarily of lymphocytic perivasculitis."
  },
  {
    id: 7,
    scenario: "A 38-year-old man with ABD develops acute-onset severe headache, fever, and diplopia. MRI brain shows hyperintense lesions in the brainstem. CSF shows elevated protein and lymphocytic pleocytosis. What is the most appropriate FIRST-LINE treatment?",
    options: [
      "A. Infliximab 5mg/kg IV",
      "B. High-dose corticosteroids (100–1000mg/day IV methylprednisolone)",
      "C. Cyclophosphamide 1g IV bolus",
      "D. Azathioprine + prednisolone combination"
    ],
    correct: 1,
    explanation: "For CNS involvement in ABD, the treatment ladder specifies: First-line: Corticosteroids. Second-line: Azathioprine, cyclophosphamide, anti-TNF-α agents. Third-line: Methotrexate, anticoagulation, other biologics. High-dose corticosteroids (100–1000mg/day alone or in combinations) are indicated for acute neurological manifestations."
  },
  {
    id: 8,
    scenario: "A 33-year-old woman presents with recurrent oral ulcers. She is evaluated for Behçet's disease. On examination, she has fibrin-coated, 1–3 cm diameter ulcers with surrounding erythema on her buccal mucosa that heal with scarring. She also has similar lesions on her labia. Using the ITR-ICBD 2013 criteria, what is her minimum score?",
    options: [
      "A. 2 points",
      "B. 3 points",
      "C. 4 points",
      "D. 5 points"
    ],
    correct: 2,
    explanation: "Using ITR-ICBD 2013: Ocular lesions = 2pts, Oral aphthous ulcers (recurrent) = 2pts, Genital aphthous ulcers (recurrent) = 2pts, Skin lesions = 1pt, Neurological manifestations = 1pt, Vascular manifestations = 1pt, Positive pathergy test = 1pt (optional). This patient has oral ulcers (2pts) + genital ulcers (2pts) = 4pts minimum, meeting the diagnostic threshold of ≥4."
  },
  {
    id: 9,
    scenario: "A 31-year-old man with ABD develops pulmonary symptoms with haemoptysis and cough. CT chest shows pulmonary artery aneurysms. What is the MOST APPROPRIATE first-line treatment for his vascular involvement?",
    options: [
      "A. Warfarin anticoagulation",
      "B. Corticosteroids",
      "C. Surgical repair immediately",
      "D. Colchicine"
    ],
    correct: 1,
    explanation: "For vascular involvement in ABD, the treatment ladder: First-line = Corticosteroids. Second-line = Azathioprine, methotrexate, cyclophosphamide, surgical intervention. Third-line = Anti-TNF-α agents, other biologics. Pulmonary artery aneurysms are potentially fatal — corticosteroids are first-line. Anticoagulation is controversial due to risk of aneurysm rupture."
  },
  {
    id: 10,
    scenario: "A 27-year-old man presents with a 3-year history of recurrent oral ulcers. He has no genital ulcers, no eye disease, and no skin lesions. Pathergy test is negative. HLA-B51 positive. His score on ITR-ICBD criteria is 2. What is the most appropriate next step?",
    options: [
      "A. Diagnose ABD and start colchicine",
      "B. Diagnose recurrent aphthous stomatitis — ABD criteria not met",
      "C. Start immunosuppression empirically",
      "D. Repeat pathergy test bilaterally"
    ],
    correct: 1,
    explanation: "A score ≥4 is required for ABD diagnosis per ITR-ICBD 2013. This patient scores only 2 (oral ulcers). A score of 2–3 makes ABD possible but not diagnosable. Recurrent aphthous stomatitis (benign aphthosis) is an associated disease and the most common alternative. HLA-B51 positivity alone is insufficient for diagnosis."
  },
  {
    id: 11,
    scenario: "A 36-year-old man with ABD and severe refractory posterior uveitis is being considered for biologic therapy. Which biologic has the STRONGEST evidence (Grade A, randomized controlled trial) for ocular manifestations in ABD?",
    options: [
      "A. Adalimumab",
      "B. Gevokizumab (anti-IL-1β)",
      "C. Infliximab",
      "D. Ustekinumab"
    ],
    correct: 2,
    explanation: "Among biologics, large clinical studies show TNF-α inhibitors and IFN-α are effective and safe treatment options for refractory and major organ involvement including ocular disease. Infliximab (5mg/kg on days 1, 7, 14, and 28 and every 2 weeks/4–6 weeks subsequently) has robust evidence for refractory posterior uveitis and retinal vasculitis in ABD."
  },
  {
    id: 12,
    scenario: "A 44-year-old man with a 10-year history of ABD presents with worsening kidney function. Urinalysis shows proteinuria and haematuria. Renal biopsy reveals proliferative glomerulonephritis with immune complex deposition. What is the pathophysiological mechanism?",
    options: [
      "A. Anti-GBM antibody mediated nephritis",
      "B. Immune complex deposition — thought responsible for glomerulonephritis in ABD",
      "C. ANCA-associated pauci-immune nephritis",
      "D. Amyloid A deposition"
    ],
    correct: 1,
    explanation: "In ABD, a wide spectrum of renal manifestations can occur. Immune complex deposition is thought to be responsible for the underlying pathogenesis in some cases of glomerulonephritis, including proliferative glomerulonephritis and rapidly progressive crescentic glomerulonephritis."
  },
  {
    id: 13,
    scenario: "A 22-year-old woman from Korea presents with recurrent oral ulcers, erythema nodosum, and arthralgia. Her male sibling was diagnosed with ABD. Regarding familial ABD, which statement is MOST ACCURATE?",
    options: [
      "A. Autosomal dominant inheritance with full penetrance",
      "B. Familial occurrence is more frequent in Korea (15%) than Japan or China",
      "C. Familial ABD always presents earlier and more severely",
      "D. Familial risks are higher between generations than within"
    ],
    correct: 1,
    explanation: "There is no specific mode of Mendelian transmission in ABD. Familial occurrence with regional differences has been reported, being more frequent in Korea (15%) than Japan or China (2–3%), and Arab countries, Israel and Turkey (2–18%) than Europe (0–5%). Familial risks were higher within generation (sibling–sibling) versus between generations (parent–offspring)."
  },
  {
    id: 14,
    scenario: "A 39-year-old man with ABD presents to clinic. His disease has been well-controlled. You counsel him regarding prognosis. Which of the following is an established RISK FACTOR for poor outcome in ABD?",
    options: [
      "A. Female sex",
      "B. Late onset disease (>40 years)",
      "C. HLA-B51 positivity with early onset and male sex",
      "D. Residing in Western Europe"
    ],
    correct: 2,
    explanation: "Poor outcome risk factors in ABD include: HLA-B51 positivity, male sex, early development of systemic signs, active severe disease. Onset in childhood does not necessarily predict a poor prognosis. Male sex is a risk factor for systemic vascular involvement. Recurrent erythema nodosum and HLA-B51 positivity are risk factors for superficial thrombophlebitis."
  },
  {
    id: 15,
    scenario: "A 30-year-old woman with ABD is 8 weeks pregnant. She has active mucocutaneous disease with painful genital ulcers. Which topical treatment combination is appropriate for her genital ulcers during pregnancy?",
    options: [
      "A. Topical tacrolimus + oral methotrexate",
      "B. Corticosteroid injections (triamcinolone 0.1–0.5mL/lesion) + antiseptic creams",
      "C. Topical retinoids + systemic dapsone",
      "D. Topical imiquimod + oral thalidomide"
    ],
    correct: 1,
    explanation: "For painful genital ulcers, topical anaesthetics (cream) and corticosteroid injections (triamcinolone acetonide 0.1–0.5mL/lesion) can be applied for up to 7 days. These are safe local treatments. Antiseptic creams can be applied for 7 days. Thalidomide and methotrexate are absolutely contraindicated in pregnancy."
  }
];

export default function BehcetMCQ() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [answers, setAnswers] = useState([]);

  const q = questions[current];

  const handleSelect = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    setShowExplanation(true);
    const isCorrect = idx === q.correct;
    if (isCorrect) setScore(s => s + 1);
    setAnswers(a => [...a, { correct: isCorrect }]);
  };

  const handleNext = () => {
    if (current + 1 >= questions.length) {
      setCompleted(true);
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
      setShowExplanation(false);
    }
  };

  const restart = () => {
    setCurrent(0);
    setSelected(null);
    setShowExplanation(false);
    setScore(0);
    setCompleted(false);
    setAnswers([]);
  };

  const pct = Math.round((score / questions.length) * 100);

  if (completed) {
    return (
      <div style={styles.page}>
        <div style={styles.card}>
          <div style={styles.resultHeader}>
            <div style={styles.resultIcon}>{pct >= 60 ? "🏆" : "📋"}</div>
            <h1 style={styles.resultTitle}>Quiz Complete</h1>
            <div style={styles.resultScore}>{score}/{questions.length}</div>
            <div style={{color: pct >= 60 ? "#22c55e" : "#ef4444", fontSize: 28, fontWeight: 700, marginBottom: 8}}>
              {pct}%
            </div>
            <div style={styles.resultMsg}>
              {pct >= 80 ? "Excellent — FCPS Ready!" : pct >= 60 ? "Good performance — review weaker areas." : "Needs revision — revisit Behçet's chapter."}
            </div>
          </div>

          <div style={styles.answerGrid}>
            {answers.map((a, i) => (
              <div key={i} style={{...styles.answerDot, background: a.correct ? "#22c55e" : "#ef4444"}}>
                {i + 1}
              </div>
            ))}
          </div>

          <button style={styles.restartBtn} onClick={restart}>Retry Quiz</button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div style={styles.headerTop}>
          <span style={styles.chip}>FCPS Dermatology</span>
          <span style={styles.progress}>{current + 1} / {questions.length}</span>
        </div>
        <div style={styles.title}>Adamantiades–Behçet Disease</div>
        <div style={styles.progressBar}>
          <div style={{...styles.progressFill, width: `${((current) / questions.length) * 100}%`}} />
        </div>
      </div>

      <div style={styles.body}>
        <div style={styles.scoreRow}>
          <span style={styles.scoreLabel}>Score</span>
          <span style={styles.scoreVal}>{score} correct</span>
        </div>

        <div style={styles.card}>
          <div style={styles.qNum}>Q{current + 1}</div>
          <p style={styles.scenario}>{q.scenario}</p>

          <div style={styles.options}>
            {q.options.map((opt, idx) => {
              let bg = "#1e293b";
              let border = "1.5px solid #334155";
              let color = "#cbd5e1";
              if (selected !== null) {
                if (idx === q.correct) { bg = "#14532d"; border = "1.5px solid #22c55e"; color = "#bbf7d0"; }
                else if (idx === selected && idx !== q.correct) { bg = "#450a0a"; border = "1.5px solid #ef4444"; color = "#fca5a5"; }
              }
              return (
                <button
                  key={idx}
                  style={{...styles.option, background: bg, border, color}}
                  onClick={() => handleSelect(idx)}
                >
                  <span style={styles.optLetter}>{["A","B","C","D"][idx]}</span>
                  <span>{opt.slice(3)}</span>
                </button>
              );
            })}
          </div>

          {showExplanation && (
            <div style={styles.explanation}>
              <div style={styles.explanationTitle}>
                {selected === q.correct ? "✅ Correct!" : "❌ Incorrect"}
              </div>
              <p style={styles.explanationText}>{q.explanation}</p>
            </div>
          )}

          {showExplanation && (
            <button style={styles.nextBtn} onClick={handleNext}>
              {current + 1 < questions.length ? "Next Question →" : "View Results"}
            </button>
          )}
        </div>

        <div style={styles.source}>
          Source: Rook's Textbook of Dermatology, 10th Ed. — Chapter 48
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0f172a",
    fontFamily: "'Georgia', serif",
    color: "#e2e8f0",
  },
  header: {
    background: "linear-gradient(135deg, #1e3a5f 0%, #0f172a 100%)",
    borderBottom: "1px solid #1e40af",
    padding: "20px 20px 12px",
  },
  headerTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  chip: {
    background: "#1e40af",
    color: "#93c5fd",
    fontSize: 11,
    fontFamily: "monospace",
    padding: "3px 10px",
    borderRadius: 20,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  progress: {
    color: "#64748b",
    fontSize: 13,
    fontFamily: "monospace",
  },
  title: {
    fontSize: 17,
    fontWeight: 700,
    color: "#e2e8f0",
    marginBottom: 10,
    fontStyle: "italic",
  },
  progressBar: {
    height: 3,
    background: "#1e293b",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    background: "linear-gradient(90deg, #3b82f6, #06b6d4)",
    borderRadius: 2,
    transition: "width 0.4s ease",
  },
  body: {
    padding: "16px",
    maxWidth: 720,
    margin: "0 auto",
  },
  scoreRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 12,
    fontSize: 13,
    color: "#64748b",
  },
  scoreLabel: { fontFamily: "monospace" },
  scoreVal: { color: "#22c55e", fontFamily: "monospace", fontWeight: 700 },
  card: {
    background: "#1e293b",
    border: "1px solid #334155",
    borderRadius: 12,
    padding: "20px",
    marginBottom: 16,
  },
  qNum: {
    fontFamily: "monospace",
    fontSize: 11,
    color: "#3b82f6",
    letterSpacing: 2,
    textTransform: "uppercase",
    marginBottom: 10,
  },
  scenario: {
    fontSize: 15,
    lineHeight: 1.7,
    color: "#e2e8f0",
    marginBottom: 20,
    borderLeft: "3px solid #1e40af",
    paddingLeft: 14,
    fontStyle: "normal",
  },
  options: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  option: {
    display: "flex",
    alignItems: "flex-start",
    gap: 12,
    padding: "12px 14px",
    borderRadius: 8,
    cursor: "pointer",
    textAlign: "left",
    fontSize: 14,
    lineHeight: 1.5,
    transition: "all 0.2s",
    fontFamily: "'Georgia', serif",
  },
  optLetter: {
    fontFamily: "monospace",
    fontWeight: 700,
    minWidth: 18,
    color: "#94a3b8",
    flexShrink: 0,
    paddingTop: 1,
  },
  explanation: {
    marginTop: 18,
    background: "#0f172a",
    border: "1px solid #1e40af",
    borderRadius: 8,
    padding: "14px",
  },
  explanationTitle: {
    fontSize: 13,
    fontWeight: 700,
    marginBottom: 8,
    fontFamily: "monospace",
    letterSpacing: 1,
  },
  explanationText: {
    fontSize: 13,
    lineHeight: 1.7,
    color: "#94a3b8",
    margin: 0,
  },
  nextBtn: {
    marginTop: 16,
    width: "100%",
    padding: "13px",
    background: "linear-gradient(135deg, #1e40af, #1d4ed8)",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    fontSize: 14,
    fontWeight: 700,
    cursor: "pointer",
    fontFamily: "'Georgia', serif",
    letterSpacing: 0.5,
  },
  source: {
    textAlign: "center",
    fontSize: 11,
    color: "#334155",
    fontFamily: "monospace",
    marginTop: 4,
  },
  resultHeader: {
    textAlign: "center",
    marginBottom: 24,
  },
  resultIcon: { fontSize: 48, marginBottom: 8 },
  resultTitle: { fontSize: 22, fontWeight: 700, margin: "0 0 12px", color: "#e2e8f0" },
  resultScore: { fontSize: 48, fontWeight: 900, color: "#3b82f6", lineHeight: 1 },
  resultMsg: { fontSize: 14, color: "#94a3b8", marginTop: 8 },
  answerGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
    justifyContent: "center",
    marginBottom: 24,
  },
  answerDot: {
    width: 32,
    height: 32,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 12,
    fontWeight: 700,
    color: "#fff",
    fontFamily: "monospace",
  },
  restartBtn: {
    width: "100%",
    padding: 14,
    background: "#1e40af",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    fontSize: 15,
    fontWeight: 700,
    cursor: "pointer",
    fontFamily: "'Georgia', serif",
  },
};
