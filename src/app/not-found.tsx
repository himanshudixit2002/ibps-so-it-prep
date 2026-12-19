import { ButtonLink } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <div className="grid min-h-[60vh] place-items-center text-center">
      <div>
        <div className="font-display text-8xl font-bold text-gradient">404</div>
        <h1 className="mt-2 font-display text-2xl font-semibold">This page isn&apos;t in the syllabus</h1>
        <p className="mt-2 text-muted">Like a question you can&apos;t solve, skip it and move on.</p>
        <div className="mt-6 flex justify-center gap-3">
          <ButtonLink href="/">Home</ButtonLink>
          <ButtonLink href="/syllabus" variant="ghost">
            Syllabus
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
