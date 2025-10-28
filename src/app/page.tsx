import Link from "next/link";
import Image from "next/image";
import { getAllLessons } from "@/lib/mock-data";

export default function Home() {
  const lessons = getAllLessons();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">
            에이지 크래프트 <span className="text-blue-600">AgeCraft</span>
          </h1>
          <p className="mt-2 text-gray-600">
            정희원 교수의 저속노화 지식을 실천으로 만드는 여정
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Introduction Section */}
        <section className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            학습할 영상 목록
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            각 영상의 핵심 지식을 체계적으로 학습하고,
            오늘부터 실천 가능한 작은 퀘스트를 시작해보세요.
          </p>
        </section>

        {/* Lessons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {lessons.map((lesson) => (
            <Link
              key={lesson.id}
              href={`/lesson/${lesson.id}`}
              className="group"
            >
              <article className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-300 hover:-translate-y-2">
                {/* Thumbnail */}
                <div className="relative h-48 w-full overflow-hidden bg-gray-200">
                  <Image
                    src={lesson.thumbnailUrl}
                    alt={lesson.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-4 right-4 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Lesson {lesson.id}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {lesson.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                    {lesson.summary}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-sm text-gray-500">
                      {lesson.quests.length}개 퀘스트
                    </span>
                    <span className="text-blue-600 font-semibold text-sm group-hover:translate-x-1 transition-transform">
                      학습하기 →
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* CTA Section */}
        <section className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">
            작은 실천이 큰 변화를 만듭니다
          </h3>
          <p className="text-lg opacity-90 max-w-2xl mx-auto mb-6">
            하루 30분, 정희원 교수의 저속노화 지식을 배우고
            즉시 실천 가능한 퀘스트를 완료해보세요.
          </p>
          <div className="flex gap-4 justify-center items-center">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
              <div className="text-2xl font-bold">{lessons.length}</div>
              <div className="text-sm opacity-80">영상</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
              <div className="text-2xl font-bold">
                {lessons.reduce((sum, l) => sum + l.quests.length, 0)}
              </div>
              <div className="text-sm opacity-80">퀘스트</div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-20 bg-gray-900 text-gray-400 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">
            AgeCraft - 저속노화를 실천으로 만드는 플랫폼
          </p>
          <p className="text-xs mt-2 opacity-70">
            정희원 교수의 지식을 기반으로 한 학습 콘텐츠
          </p>
        </div>
      </footer>
    </div>
  );
}
