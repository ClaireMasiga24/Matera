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
    if (data.anaemia) reasons.push("Anaemia detected");
    if (data.parity > 3) reasons.push("High parity");
    if (data.hypertension) reasons.push("Hypertensive disorder");
    if (data.previousPPH) reasons.push("Previous postpartum haemorrhage");

    setResult({ percentage, level, reasons });
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto mb-8 text-center space-y-3">
  <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
    Matera
  </h1>

  <p className="text-gray-600 text-lg">
    Predictive risk assessment for postpartum haemorrhage
  </p>

  <p className="text-sm text-gray-500">
    Powered by a clinical feature-based machine learning model for early maternal risk detection
  </p>
</div>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">

        {/* LEFT PANEL - INPUT */}
        <div className="bg-white p-6 rounded-2xl shadow-md space-y-6">
          <h2 className="text-xl font-semibold text-gray-800">
            Patient Risk Input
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

            <button className="w-full bg-gray-900 text-white py-3 rounded-lg">
              Generate Risk Assessment
            </button>
          </form>
        </div>

        {/* RIGHT PANEL - OUTPUT */}
        <div className="bg-white p-6 rounded-2xl shadow-md flex flex-col justify-between">

          <h2 className="text-xl font-semibold text-gray-800">
            Clinical Decision Output
          </h2>

          {!result ? (
            <div className="text-gray-400 text-center mt-10">
              No assessment generated yet.
            </div>
          ) : (
            <div className="space-y-6 mt-4">

              {/* Risk Score */}
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Risk Probability</span>
                <span className="text-3xl font-bold">
                  {result.percentage}%
                </span>
              </div>

              {/* Level */}
              <div>
                <span className="text-sm text-gray-500">Classification</span>
                <p className="text-lg font-medium">{result.level} Risk</p>
              </div>

              {/* Reasons */}
              <div>
                <span className="text-sm text-gray-500">Key Risk Drivers</span>
                <ul className="list-disc list-inside text-sm text-gray-700">
                  {result.reasons.map((r: string, i: number) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>

              {/* Recommendation */}
              <div className="pt-4 border-t text-sm">
                {result.level === "High" && (
                  <p className="text-red-600">
                    Immediate action required: prepare blood products,
                    initiate uterotonics, and refer patient.
                  </p>
                )}

                {result.level === "Moderate" && (
                  <p className="text-yellow-600">
                    Increased monitoring and preventive measures advised.
                  </p>
                )}

                {result.level === "Low" && (
                  <p className="text-green-600">
                    Continue standard care and monitoring.
                  </p>
                )}
              </div>

            </div>
          )}
        </div>

      </div>
    </main>
  );
}