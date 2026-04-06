"use client";

import { useState } from 'react';

interface MaterialData {
  materials: string[];
  environmentalImpact: string;
  certifications: string[];
  alternatives: string[];
  sourcingTips: string;
  lifecycleAnalysis: string;
  careInstructions: string;
}

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [productType, setProductType] = useState('');
  const [currentMaterials, setCurrentMaterials] = useState('');
  const [budget, setBudget] = useState('medium');
  const [focusArea, setFocusArea] = useState('all');
  const [result, setResult] = useState<MaterialData | null>(null);

  const generateGuide = async () => {
    if (!productType.trim()) return;
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productType,
          currentMaterials,
          budget,
          focusArea,
        }),
      });
      const data = await response.json();
      if (data.result) {
        setResult(JSON.parse(data.result));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-center">
          ♻️ AI Sustainable Fashion Materials Guide
        </h1>
        <p className="text-gray-400 text-center mb-8">
          Discover eco-friendly materials for your fashion products
        </p>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-gray-700">
          <div className="grid gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Product Type *
              </label>
              <input
                type="text"
                value={productType}
                onChange={(e) => setProductType(e.target.value)}
                placeholder="e.g., T-shirt, Jacket, Dress, Shoes"
                className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Current Materials (optional)
              </label>
              <input
                type="text"
                value={currentMaterials}
                onChange={(e) => setCurrentMaterials(e.target.value)}
                placeholder="e.g., Cotton, Polyester, Leather"
                className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Budget Level
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                >
                  <option value="low">Budget-Friendly</option>
                  <option value="medium">Mid-Range</option>
                  <option value="high">Premium</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Focus Area
                </label>
                <select
                  value={focusArea}
                  onChange={(e) => setFocusArea(e.target.value)}
                  className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                >
                  <option value="all">All Aspects</option>
                  <option value="environmental">Environmental Impact</option>
                  <option value="certifications">Certifications</option>
                  <option value="cost">Cost & Sourcing</option>
                  <option value="durability">Durability & Care</option>
                </select>
              </div>
            </div>

            <button
              onClick={generateGuide}
              disabled={loading || !productType.trim()}
              className="w-full bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 disabled:from-gray-600 disabled:to-gray-600 text-white font-semibold py-4 rounded-lg transition-all duration-300 disabled:cursor-not-allowed mt-2"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Generating Guide...
                </span>
              ) : 'Generate Sustainable Materials Guide'}
            </button>
          </div>
        </div>

        {result && (
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 space-y-6">
            {result.materials?.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-teal-400 mb-3">🌿 Recommended Sustainable Materials</h3>
                <div className="flex flex-wrap gap-2">
                  {result.materials.map((material, i) => (
                    <span key={i} className="bg-teal-900/50 text-teal-300 px-3 py-1 rounded-full text-sm border border-teal-700">
                      {material}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {result.environmentalImpact && (
              <div>
                <h3 className="text-lg font-semibold text-green-400 mb-3">🌍 Environmental Impact Analysis</h3>
                <p className="text-gray-300 whitespace-pre-line leading-relaxed">{result.environmentalImpact}</p>
              </div>
            )}

            {result.certifications?.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-amber-400 mb-3">📜 Recommended Certifications</h3>
                <div className="flex flex-wrap gap-2">
                  {result.certifications.map((cert, i) => (
                    <span key={i} className="bg-amber-900/50 text-amber-300 px-3 py-1 rounded-full text-sm border border-amber-700">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {result.alternatives?.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-blue-400 mb-3">🔄 Conventional Material Alternatives</h3>
                <div className="flex flex-wrap gap-2">
                  {result.alternatives.map((alt, i) => (
                    <span key={i} className="bg-blue-900/50 text-blue-300 px-3 py-1 rounded-full text-sm border border-blue-700">
                      {alt}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {result.sourcingTips && (
              <div>
                <h3 className="text-lg font-semibold text-purple-400 mb-3">📦 Sourcing & Procurement Tips</h3>
                <p className="text-gray-300 whitespace-pre-line leading-relaxed">{result.sourcingTips}</p>
              </div>
            )}

            {result.lifecycleAnalysis && (
              <div>
                <h3 className="text-lg font-semibold text-cyan-400 mb-3">♻️ Lifecycle Analysis</h3>
                <p className="text-gray-300 whitespace-pre-line leading-relaxed">{result.lifecycleAnalysis}</p>
              </div>
            )}

            {result.careInstructions && (
              <div>
                <h3 className="text-lg font-semibold text-rose-400 mb-3">🧼 Care & End-of-Life Instructions</h3>
                <p className="text-gray-300 whitespace-pre-line leading-relaxed">{result.careInstructions}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
