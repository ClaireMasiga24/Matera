"use client";
import { useState } from "react";

export default function MateraDashboard() {
  const [result, setResult] = useState<any>(null);

  const assessRisk = (e: any) => {
    e.preventDefault();

    const data = {
      anaemia: e.target.anaemia.value === "yes" ? 1 : 0,
      parity: Number(e.target.parity.value),
      hypertension: e.target.hypertension.value === "yes" ? 1 : 0,
      previousPPH: e.target.previousPPH.value === "yes" ? 1 : 0,
    };

    const score =
      data.anaemia * 0.3 +
      data.parity * 0.1 +
      data.hypertension * 0.25 +
      data.previousPPH * 0.35;

    const probability = Math.min(score, 1);
    const percentage = Math.round(probability * 100);

    let level = "Low";
    if (percentage >= 60) level = "High";
    else if (percentage >= 30) level = "Moderate";

    const reasons = [];
    if (data.anaemia) reasons.push("Anaemia");
    if (data.parity > 3) reasons.push("High parity");
    if (data.hypertension) reasons.push("Hypertensive disorder");
    if (data.previousPPH) reasons.push("Previous PPH");

    setResult({ percentage, level, reasons });
  };

  const riskColor = (level: string) => {
    if (level === "High") return "text-red-600";
    if (level === "Moderate") return "text-yellow-600";
    return "text-green-600";
  };

  const barColor = (level: string) => {
    if (level === "High") return "bg-red-500";
    if (level === "Moderate") return "bg-yellow-500";
    return "bg-green-500";
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      {/* HEADER */}
      <div className="max-w-6xl mx-auto mb-8 text-center space-y-2">
        <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
          Matera
        </h1>
        <p className="text-gray-700 text-lg">
          Early identification and clinical guidance for postpartum haemorrhage
        </p>
        <p className="text-sm text-gray-500">
          Designed for real-world maternal care in low-resource settings
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">

        {/* INPUT PANEL */}
        <div className="bg-white p-6 rounded-2xl shadow-md space-y-6">
          <h2 className="text-xl font-semibold text-gray-800">
            Patient Information
          </h2>

          <form onSubmit={assessRisk} className="space-y-4">

            <div>
              <label className="text-sm text-gray-600">Anaemia</label>
              <select name="anaemia" className="w-full p-3 border rounded-lg">
                <option value="no">No</option>
                <option value="yes">Yes</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-600">Parity</label>
              <input
                name="parity"
                type="number"
                className="w-full p-3 border rounded-lg"
                required
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Hypertensive Disorder</label>
              <select name="hypertension" className="w-full p-3 border rounded-lg">
                <option value="no">No</option>
                <option value="yes">Yes</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-600">Previous PPH</label>
              <select name="previousPPH" className="w-full p-3 border rounded-lg">
                <option value="no">No</option>
                <option value="yes">Yes</option>
              </select>
            </div>

            <button className="w-full bg-gray-900 hover:bg-black transition text-white py-3 rounded-lg font-medium">
              Assess Risk
            </button>
          </form>
        </div>

        {/* OUTPUT PANEL */}
        <div className="bg-white p-6 rounded-2xl shadow-md flex flex-col">
          <h2 className="text-xl font-semibold text-gray-800">
            Risk Assessment & Clinical Guidance
          </h2>

          {!result ? (
            <div className="text-gray-400 text-center mt-10">
              No assessment generated yet.
            </div>
          ) : (
            <div className="space-y-6 mt-6">

              {/* RISK BAR */}
              <div>
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Risk Level</span>
                  <span>{result.percentage}%</span>
                </div>
                <div className="w-full h-3 bg-gray-200 rounded-full">
                  <div
                    className={`h-3 rounded-full ${barColor(result.level)}`}
                    style={{ width: `${result.percentage}%` }}
                  />
                </div>
                <p className={`mt-2 font-semibold ${riskColor(result.level)}`}>
                  {result.level} Risk
                </p>
              </div>

              {/* DRIVERS */}
              <div>
                <span className="text-sm text-gray-500">Key Risk Drivers</span>
                <ul className="list-disc list-inside text-sm text-gray-700">
                  {result.reasons.length > 0 ? (
                    result.reasons.map((r: string, i: number) => (
                      <li key={i}>{r}</li>
                    ))
                  ) : (
                    <li>No major risk factors identified</li>
                  )}
                </ul>
              </div>

              {/* BASELINE CARE */}
              <div className="p-4 bg-blue-50 rounded-lg text-sm">
                <p className="font-medium text-blue-800 mb-1">
                  Standard Care (All Patients)
                </p>
                <ul className="list-disc list-inside text-blue-700">
                  <li>Active management of third stage of labour</li>
                  <li>Uterotonic administration</li>
                  <li>Post-delivery monitoring</li>
                </ul>
              </div>

              {/* RISK ACTION */}
              <div className="pt-4 border-t text-sm space-y-2">
                {result.level === "High" && (
                  <div className="text-red-600">
                    <p className="font-semibold">Immediate Action Required</p>
                    <ul className="list-disc list-inside">
                      <li>Prepare blood products</li>
                      <li>Alert senior clinician</li>
                      <li>Consider referral to higher-level facility</li>
                    </ul>
                  </div>
                )}

                {result.level === "Moderate" && (
                  <div className="text-yellow-600">
                    <p className="font-semibold">Enhanced Monitoring</p>
                    <ul className="list-disc list-inside">
                      <li>Cross-match blood</li>
                      <li>Increase monitoring frequency</li>
                    </ul>
                  </div>
                )}

                {result.level === "Low" && (
                  <div className="text-green-600">
                    <p className="font-semibold">Routine Care</p>
                    <ul className="list-disc list-inside">
                      <li>Continue standard monitoring</li>
                    </ul>
                  </div>
                )}
              </div>

            </div>
          )}
        </div>

      </div>
    </main>
  );
}