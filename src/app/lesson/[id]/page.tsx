"use client";

import { useState } from "react";
import Link from "next/link";
import { getLessonById } from "@/lib/mock-data";
import { notFound } from "next/navigation";

export default function LessonPage({ params }: { params: { id: string } }) {
  const lesson = getLessonById(params.id);

  if (!lesson) {
    notFound();
  }

  // 퀘스트 완료 상태 관리
  const [completedQuests, setCompletedQuests] = useState<Set<number>>(new Set());

  const toggleQuest = (index: number) => {
    setCompletedQuests((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  const completionRate = Math.round((completedQuests.size / lesson.quests.length) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              ← 목록으로
            </Link>
            <div className="flex-1">
              <span className="text-sm text-blue-600 font-semibold">
                Lesson {lesson.id}
              </span>
            </div>
            <div className="text-sm text-gray-600">
              퀘스트 완료율: <span className="font-bold text-blue-600">{completionRate}%</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Title Section */}
        <section className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            {lesson.title}
          </h1>
          <p className="text-xl text-gray-600">
            {lesson.summary}
          </p>
        </section>

        {/* Content Section - Card News Style */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <span className="text-blue-600">📚</span> 핵심 내용
          </h2>

          <div className="space-y-6">
            {lesson.content.map((card, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-bold">{index + 1}</span>
                  </div>
                  <div className="flex-1">
                    <div className="prose prose-lg max-w-none">
                      {card.split('\n').map((line, lineIndex) => (
                        <p key={lineIndex} className="mb-3 text-gray-700 leading-relaxed whitespace-pre-wrap">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quests Section - Checklist Style */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <span className="text-purple-600">✨</span> 오늘의 실천 퀘스트
          </h2>

          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8 border-2 border-purple-200">
            <p className="text-gray-700 mb-6">
              배운 내용을 실제로 실천해보세요. 작은 실천이 큰 변화를 만듭니다!
            </p>

            <div className="space-y-4">
              {lesson.quests.map((quest, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-xl p-5 border-2 transition-all cursor-pointer hover:shadow-md ${
                    completedQuests.has(index)
                      ? 'border-green-400 bg-green-50'
                      : 'border-gray-200 hover:border-purple-300'
                  }`}
                  onClick={() => toggleQuest(index)}
                >
                  <label className="flex items-start gap-4 cursor-pointer">
                    <div className="flex-shrink-0 mt-1">
                      <input
                        type="checkbox"
                        checked={completedQuests.has(index)}
                        onChange={() => toggleQuest(index)}
                        className="w-6 h-6 rounded border-gray-300 text-purple-600 focus:ring-purple-500 cursor-pointer"
                      />
                    </div>
                    <div className="flex-1">
                      <span
                        className={`text-lg ${
                          completedQuests.has(index)
                            ? 'line-through text-gray-500'
                            : 'text-gray-900 font-medium'
                        }`}
                      >
                        {quest}
                      </span>
                    </div>
                  </label>
                </div>
              ))}
            </div>

            {/* Progress Bar */}
            <div className="mt-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-gray-700">진행률</span>
                <span className="text-sm font-bold text-purple-600">{completionRate}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-purple-500 to-blue-500 h-full rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${completionRate}%` }}
                />
              </div>
            </div>

            {/* Completion Message */}
            {completionRate === 100 && (
              <div className="mt-6 bg-gradient-to-r from-green-400 to-emerald-500 rounded-xl p-6 text-white text-center animate-pulse">
                <p className="text-xl font-bold mb-2">🎉 축하합니다!</p>
                <p className="text-sm">모든 퀘스트를 완료하셨습니다. 계속 실천해보세요!</p>
              </div>
            )}
          </div>
        </section>

        {/* Navigation */}
        <section className="flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-full transition-colors shadow-lg hover:shadow-xl"
          >
            다른 영상 보러가기 →
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-20 bg-gray-900 text-gray-400 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">
            AgeCraft - 저속노화를 실천으로 만드는 플랫폼
          </p>
        </div>
      </footer>
    </div>
  );
}
