import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SubjectDetail } from "@/components/syllabus/SubjectDetail";
import { getSubject, subjects } from "@/data/syllabus";

export async function generateStaticParams() {
  return subjects.map((s) => ({ subject: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ subject: string }> }): Promise<Metadata> {
  const { subject } = await params;
  const s = getSubject(subject);
  return { title: s ? s.name : "Subject" };
}

export default async function SubjectPage({ params }: { params: Promise<{ subject: string }> }) {
  const { subject } = await params;
  if (!getSubject(subject)) notFound();
  return <SubjectDetail id={subject} />;
}
