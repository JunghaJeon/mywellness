import { getLessonById, getAllLessons } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import LessonClient from "./LessonClient";

// 정적 생성을 위한 경로 목록
export function generateStaticParams() {
  const lessons = getAllLessons();
  return lessons.map((lesson) => ({
    id: lesson.id,
  }));
}

export default function LessonPage({ params }: { params: { id: string } }) {
  const lesson = getLessonById(params.id);

  if (!lesson) {
    notFound();
  }

  return <LessonClient lesson={lesson} />;
}
