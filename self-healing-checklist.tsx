import { useState } from "react";

const checklistData = [
  {
    phase: "PHASE 1",
    title: "Audit Your Current Test Health",
    subtitle: "Before you heal, diagnose what's broken",
    icon: "🔍",
    color: "#FF6B6B",
    items: [
      { id: "1a", text: "Calculate your Test Maintenance Ratio — what % of sprint time goes to fixing broken tests vs. writing new ones?", tip: "Industry avg: 60-70% on maintenance. If you're here, you need self-healing." },
      { id: "1b", text: "Identify your top 10 most frequently failing test cases from the last 3 sprints", tip: "These are your \"repeat offenders\" — prime candidates for self-healing." },
      { id: "1c", text: "Map every test that broke due to UI/locator changes (not actual bugs)", tip: "These are false failures. Self-healing eliminates them entirely." },
      { id: "1d", text: "Measure your Flake Rate — % of tests that pass/fail inconsistently without code changes", tip: "Target: <2% flake rate. Above 5% = your suite is unreliable." },
      { id: "1e", text: "Document average time-to-fix for a single broken test script", tip: "Multiply this × broken tests per sprint = your hidden QA tax." },
    ],
  },
  {
    phase: "PHASE 2",
    title: "Build a Self-Healing Foundation",
    subtitle: "Set up your tests to heal, not just break gracefully",
    icon: "🏗️",
    color: "#4ECDC4",
    items: [
      { id: "2a", text: "Use multi-attribute locator strategies — never rely on a single ID or XPath alone", tip: "Combine ID + CSS + text + position + DOM hierarchy for element fingerprinting." },
      { id: "2b", text: "Implement semantic HTML and consistent naming conventions across your app", tip: "Good locators reduce the need for healing. Prevention > cure." },
      { id: "2c", text: "Add accessibility attributes (aria-label, data-testid) as stable anchors for test selectors", tip: "These rarely change during UI redesigns — your most reliable locators." },
      { id: "2d", text: "Separate test data from test logic — externalize all test data into config files or a data layer", tip: "When data changes, tests shouldn't break. Data-driven = resilient." },
      { id: "2e", text: "Create modular, reusable test components (Page Object Model or equivalent pattern)", tip: "One UI change = one fix in one place, not across 50 test files." },
    ],
  },
  {
    phase: "PHASE 3",
    title: "Implement AI-Powered Self-Healing",
    subtitle: "Let AI handle what breaks after every code push",
    icon: "🤖",
    color: "#6C5CE7",
    items: [
      { id: "3a", text: "Deploy a Vision-Language AI agent (like CoTester) that reads screens like a human tester", tip: "Visual AI understands your app contextually — not just DOM elements." },
      { id: "3b", text: "Enable auto-heal for locator failures — AI finds the correct element using similarity scoring", tip: "AI checks text, position, structure, and visual cues to self-correct." },
      { id: "3c", text: "Set up confidence thresholds — auto-heal above 90% confidence, flag for review below that", tip: "Keep humans in the loop for critical paths. Trust but verify." },
      { id: "3d", text: "Configure healing event logging — track every self-heal with before/after snapshots", tip: "This builds your audit trail and helps AI improve over time." },
      { id: "3e", text: "Start with 20% of your test suite (highest-maintenance tests), then expand gradually", tip: "Don't boil the ocean. Prove ROI on your worst tests first." },
    ],
  },
  {
    phase: "PHASE 4",
    title: "Automate the Sprint Testing Cycle",
    subtitle: "Stop rewriting tests every single sprint",
    icon: "🔄",
    color: "#0984E3",
    items: [
      { id: "4a", text: "Integrate self-healing tests into your CI/CD pipeline — trigger on every commit or merge", tip: "Tests should run automatically, not wait for someone to click 'Run'." },
      { id: "4b", text: "Run smoke tests on every build, full regression nightly, and targeted suite per PR", tip: "Layer your testing: fast feedback first, deep validation overnight." },
      { id: "4c", text: "Set up scheduled test executions — nightly regressions, pre-release validation, post-deploy checks", tip: "Your AI testing agent works 24/7. Use it." },
      { id: "4d", text: "Enable parallel test execution across browsers and devices to cut run time by 60%+", tip: "Cross-browser issues are real. Test on Chrome, Firefox, Safari, and mobile simultaneously." },
      { id: "4e", text: "Auto-generate test cases from user stories (JIRA, specs, or plain descriptions)", tip: "AI can turn a product requirement into executable test logic in minutes." },
    ],
  },
  {
    phase: "PHASE 5",
    title: "Scale Across Your Entire Team",
    subtitle: "No-code, low-code, and pro-code — zero bottlenecks",
    icon: "👥",
    color: "#E17055",
    items: [
      { id: "5a", text: "Give Product Managers no-code access to approve and run AI-generated test cases", tip: "PMs know the requirements best. Let them validate without writing code." },
      { id: "5b", text: "Enable manual testers with low-code builders — record-and-play + Selenium steps", tip: "Upskill manual testers into automation contributors, not spectators." },
      { id: "5c", text: "Provide SDETs and automation engineers full IDE/pro-code mode for custom scripting", tip: "Complex edge cases still need human expertise. Give engineers full control." },
      { id: "5d", text: "Set up a shared test dashboard for real-time visibility — pass rates, coverage %, heal events", tip: "One dashboard for all skill levels. Everyone sees quality status." },
      { id: "5e", text: "Review automation metrics every sprint: tests created vs. broken, flake rate, maintenance hours", tip: "If maintenance hours > creation hours, your strategy needs adjustment." },
    ],
  },
  {
    phase: "PHASE 6",
    title: "Measure, Optimize & Future-Proof",
    subtitle: "Track what matters. Prove ROI. Keep improving.",
    icon: "📈",
    color: "#00B894",
    items: [
      { id: "6a", text: "Track Test Maintenance Ratio sprint-over-sprint — target: under 15% (down from 60-70%)", tip: "This single metric proves self-healing ROI to leadership." },
      { id: "6b", text: "Measure Mean Time to Detect Regression (MTDR) — how fast do you catch bugs after a push?", tip: "Target: under 30 minutes. Pre-self-healing teams avg 2-3 days." },
      { id: "6c", text: "Monitor self-healing accuracy rate — target 95%+ correct auto-heals", tip: "Review incorrect heals weekly. Feed corrections back to improve AI." },
      { id: "6d", text: "Calculate time saved per sprint and convert to $ value for exec reporting", tip: "Frame it as: 'We saved X engineer-hours = $Y per sprint.'" },
      { id: "6e", text: "Review and prune your test suite quarterly — remove redundant, outdated tests", tip: "A lean suite runs faster and heals better. Quality > quantity." },
    ],
  },
];

export default function SelfHealingChecklist() {
  const [checked, setChecked] = useState({});
  const [expandedTip, setExpandedTip] = useState(null);
  const [expandedPhase, setExpandedPhase] = useState("PHASE 1");

  const toggle = (id) => setChecked((p) => ({ ...p, [id]: !p[id] }));
  const toggleTip = (id) => setExpandedTip(expandedTip === id ? null : id);

  const totalItems = checklistData.reduce((s, p) => s + p.items.length, 0);
  const checkedCount = Object.values(checked).filter(Boolean).length;
  const pct = Math.round((checkedCount / totalItems) * 100);

  const getPhaseProgress = (phase) => {
    const done = phase.items.filter((i) => checked[i.id]).length;
    return Math.round((done / phase.items.length) * 100);
  };

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, sans-serif", background: "#0a0a0f", color: "#e8e8e8", minHeight: "100vh", padding: "0" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)", padding: "40px 24px 32px", textAlign: "center", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ display: "inline-block", background: "rgba(108, 92, 231, 0.15)", border: "1px solid rgba(108, 92, 231, 0.3)", borderRadius: "20px", padding: "4px 14px", fontSize: "11px", fontWeight: "600", color: "#a29bfe", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "16px" }}>
          Free Framework by TestGrid
        </div>
        <h1 style={{ fontSize: "28px", fontWeight: "800", margin: "0 0 8px", lineHeight: "1.2", background: "linear-gradient(135deg, #fff 0%, #a29bfe 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          The Self-Healing Testing Checklist
        </h1>
        <p style={{ fontSize: "14px", color: "#8892b0", margin: "0 0 24px", maxWidth: "500px", marginLeft: "auto", marginRight: "auto" }}>
          The exact framework teams use to stop rewriting tests every sprint. 30 actionable steps across 6 phases.
        </p>

        {/* Progress */}
        <div style={{ maxWidth: "400px", margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "6px" }}>
            <span style={{ color: "#8892b0" }}>{checkedCount} of {totalItems} completed</span>
            <span style={{ color: pct === 100 ? "#00b894" : "#a29bfe", fontWeight: "700" }}>{pct}%</span>
          </div>
          <div style={{ height: "8px", background: "rgba(255,255,255,0.06)", borderRadius: "4px", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${pct}%`, background: pct === 100 ? "linear-gradient(90deg, #00b894, #55efc4)" : "linear-gradient(90deg, #6C5CE7, #a29bfe)", borderRadius: "4px", transition: "width 0.4s ease" }} />
          </div>
        </div>
      </div>

      {/* Phases */}
      <div style={{ maxWidth: "680px", margin: "0 auto", padding: "20px 16px 40px" }}>
        {checklistData.map((phase) => {
          const isOpen = expandedPhase === phase.phase;
          const pp = getPhaseProgress(phase);
          return (
            <div key={phase.phase} style={{ marginBottom: "12px", borderRadius: "12px", border: `1px solid ${isOpen ? phase.color + "40" : "rgba(255,255,255,0.06)"}`, background: isOpen ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.01)", overflow: "hidden", transition: "all 0.3s ease" }}>
              {/* Phase Header */}
              <div
                onClick={() => setExpandedPhase(isOpen ? null : phase.phase)}
                style={{ padding: "16px 20px", cursor: "pointer", display: "flex", alignItems: "center", gap: "14px" }}
              >
                <span style={{ fontSize: "24px" }}>{phase.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "2px" }}>
                    <span style={{ fontSize: "10px", fontWeight: "700", color: phase.color, letterSpacing: "1.5px" }}>{phase.phase}</span>
                    <span style={{ fontSize: "10px", color: "#555", fontWeight: "600" }}>{pp}%</span>
                  </div>
                  <div style={{ fontSize: "15px", fontWeight: "700", color: "#e8e8e8" }}>{phase.title}</div>
                  <div style={{ fontSize: "12px", color: "#666", marginTop: "2px" }}>{phase.subtitle}</div>
                </div>
                <div style={{ fontSize: "18px", color: "#555", transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s" }}>▾</div>
              </div>

              {/* Phase Items */}
              {isOpen && (
                <div style={{ padding: "0 20px 16px" }}>
                  {phase.items.map((item) => (
                    <div key={item.id} style={{ marginBottom: "8px" }}>
                      <div
                        onClick={() => toggle(item.id)}
                        style={{
                          display: "flex", gap: "12px", alignItems: "flex-start", padding: "12px 14px",
                          background: checked[item.id] ? "rgba(0, 184, 148, 0.06)" : "rgba(255,255,255,0.02)",
                          borderRadius: "8px", cursor: "pointer", border: `1px solid ${checked[item.id] ? "rgba(0,184,148,0.2)" : "rgba(255,255,255,0.04)"}`,
                          transition: "all 0.2s"
                        }}
                      >
                        <div style={{
                          width: "20px", height: "20px", minWidth: "20px", borderRadius: "4px", marginTop: "1px",
                          border: checked[item.id] ? "none" : "2px solid #444",
                          background: checked[item.id] ? phase.color : "transparent",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          transition: "all 0.2s", fontSize: "12px", color: "#fff"
                        }}>
                          {checked[item.id] && "✓"}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{
                            fontSize: "13px", lineHeight: "1.5", color: checked[item.id] ? "#8892b0" : "#ccc",
                            textDecoration: checked[item.id] ? "line-through" : "none",
                            textDecorationColor: "rgba(255,255,255,0.2)"
                          }}>
                            {item.text}
                          </div>
                          <div
                            onClick={(e) => { e.stopPropagation(); toggleTip(item.id); }}
                            style={{ fontSize: "11px", color: phase.color, cursor: "pointer", marginTop: "4px", fontWeight: "600", opacity: 0.8 }}
                          >
                            {expandedTip === item.id ? "Hide tip ▴" : "Pro tip ▾"}
                          </div>
                          {expandedTip === item.id && (
                            <div style={{
                              marginTop: "8px", padding: "10px 12px", background: "rgba(255,255,255,0.03)",
                              borderRadius: "6px", fontSize: "12px", color: "#8892b0", lineHeight: "1.5",
                              borderLeft: `3px solid ${phase.color}`
                            }}>
                              💡 {item.tip}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {/* Bottom CTA */}
        <div style={{
          marginTop: "32px", padding: "28px 24px", borderRadius: "12px", textAlign: "center",
          background: "linear-gradient(135deg, #1a1a2e, #16213e)", border: "1px solid rgba(108, 92, 231, 0.2)"
        }}>
          <div style={{ fontSize: "20px", fontWeight: "800", marginBottom: "8px", color: "#fff" }}>
            Ready to stop rewriting tests?
          </div>
          <p style={{ fontSize: "13px", color: "#8892b0", marginBottom: "20px", maxWidth: "450px", marginLeft: "auto", marginRight: "auto" }}>
            CoTester by TestGrid uses AI to understand your app like a human, generate test cases, run them automatically, and self-heal when things change.
          </p>
          <a
            href="https://testgrid.io/cotester?utm_source=instagram&utm_medium=reel&utm_campaign=self_healing_checklist&utm_content=cta_bottom"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block", padding: "12px 32px", background: "linear-gradient(135deg, #6C5CE7, #a29bfe)",
              color: "#fff", fontWeight: "700", fontSize: "14px", borderRadius: "8px", textDecoration: "none",
              boxShadow: "0 4px 15px rgba(108,92,231,0.3)"
            }}
          >
            Try CoTester Free →
          </a>
          <div style={{ marginTop: "16px" }}>
            <a
              href="https://testgrid.io/blog/self-healing-test-automation/?utm_source=instagram&utm_medium=reel&utm_campaign=self_healing_checklist&utm_content=learn_more"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: "12px", color: "#a29bfe", textDecoration: "none" }}
            >
              Learn more about self-healing testing →
            </a>
          </div>
        </div>

        {/* Footer */}
        <div style={{ textAlign: "center", marginTop: "24px", padding: "16px", fontSize: "11px", color: "#444" }}>
          Built by <a href="https://testgrid.io?utm_source=instagram&utm_medium=reel&utm_campaign=self_healing_checklist" target="_blank" rel="noopener noreferrer" style={{ color: "#6C5CE7", textDecoration: "none", fontWeight: "600" }}>TestGrid</a> · CoTester 2.0 — The First Enterprise-Grade AI Agent for Software Testing
        </div>
      </div>
    </div>
  );
}
