"use client";

import axios from "axios";
import { useState } from "react";

export default function Home() {
    const [query, setQuery] = useState(
        "I want to become a MERN stack developer",
    );
    const [roadmap, setRoadmap] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const generateRoadmap = async () => {
        setLoading(true);
        try {
            const res = await axios.post("https://demo-rd-gen.vercel.app/api", {
                query,
            });
            setRoadmap(res.data.roadmap);
        } catch (error) {
            console.error(error);
            setRoadmap({ error: "Something went wrong ❌" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 flex items-center justify-center p-6">
            <div className="w-full max-w-7xl bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-8 grid md:grid-cols-2 gap-8">
                {/* Left Side */}
                <div className="flex flex-col gap-6">
                    <h1 className="text-3xl font-bold text-white">
                        CareerPilot AI 🧠
                    </h1>
                    <p className="text-gray-400">
                        Generate a personalized roadmap for any skill using AI.
                    </p>

                    <textarea
                        className="bg-white/10 text-white border border-white/20 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        rows={6}
                    />

                    <button
                        onClick={generateRoadmap}
                        disabled={loading}
                        className="bg-blue-600 hover:bg-blue-700 transition-all duration-300 text-white font-semibold py-3 rounded-xl shadow-lg disabled:opacity-50"
                    >
                        {loading ? "Generating..." : "Generate Roadmap"}
                    </button>
                </div>

                {/* Right Side */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-6 overflow-y-auto max-h-[700px] text-gray-200">
                    {loading ? (
                        <div className="animate-pulse text-gray-400">
                            Generating roadmap...
                        </div>
                    ) : roadmap ? (
                        roadmap.error ? (
                            <div className="text-red-500 font-semibold">
                                {roadmap.error}
                            </div>
                        ) : (
                            <div className="flex flex-col gap-6">
                                <h2 className="text-2xl font-bold text-white mb-2">
                                    {roadmap.skill}
                                </h2>

                                {roadmap.phases?.map(
                                    (phase: any, idx: number) => (
                                        <div
                                            key={idx}
                                            className="bg-gray-800/70 rounded-xl p-5 border border-gray-700 shadow-lg"
                                        >
                                            <h3 className="text-xl font-semibold">
                                                {phase.phase}
                                            </h3>
                                            <p className="text-gray-400 mb-2">
                                                Duration: {phase.duration}
                                            </p>

                                            <div className="mb-2">
                                                <h4 className="font-semibold underline">
                                                    Topics:
                                                </h4>
                                                <ul className="list-disc list-inside ml-4">
                                                    {phase.topics.map(
                                                        (
                                                            t: string,
                                                            i: number,
                                                        ) => (
                                                            <li key={i}>{t}</li>
                                                        ),
                                                    )}
                                                </ul>
                                            </div>

                                            <div className="mb-2">
                                                <h4 className="font-semibold underline">
                                                    Resources:
                                                </h4>
                                                <ul className="list-disc list-inside ml-4">
                                                    {phase.resources.map(
                                                        (r: any) => (
                                                            <li key={r.name}>
                                                                <a
                                                                    href={
                                                                        r.link
                                                                    }
                                                                    target="_blank"
                                                                    className="text-blue-400 underline"
                                                                >
                                                                    {r.name} (
                                                                    {r.type}){" "}
                                                                    {r.free
                                                                        ? "- Free"
                                                                        : "- Paid"}
                                                                </a>
                                                            </li>
                                                        ),
                                                    )}
                                                </ul>
                                            </div>

                                            <div className="mb-2">
                                                <h4 className="font-semibold underline">
                                                    Projects:
                                                </h4>
                                                <ul className="list-disc list-inside ml-4">
                                                    {phase.projects.map(
                                                        (
                                                            p: string,
                                                            i: number,
                                                        ) => (
                                                            <li key={i}>{p}</li>
                                                        ),
                                                    )}
                                                </ul>
                                            </div>

                                            <div>
                                                <h4 className="font-semibold underline">
                                                    Milestones:
                                                </h4>
                                                <ul className="list-disc list-inside ml-4">
                                                    {phase.milestones.map(
                                                        (
                                                            m: string,
                                                            i: number,
                                                        ) => (
                                                            <li key={i}>{m}</li>
                                                        ),
                                                    )}
                                                </ul>
                                            </div>
                                        </div>
                                    ),
                                )}

                                {roadmap.tips?.length > 0 && (
                                    <div className="bg-gray-800/70 rounded-xl p-5 border border-gray-700 shadow-lg">
                                        <h4 className="text-lg font-bold mb-2">
                                            Tips & Advice:
                                        </h4>
                                        <ul className="list-disc list-inside ml-4">
                                            {roadmap.tips.map(
                                                (tip: string, i: number) => (
                                                    <li key={i}>{tip}</li>
                                                ),
                                            )}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        )
                    ) : (
                        <div className="text-gray-400">
                            Generate your first roadmap 🚀
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
