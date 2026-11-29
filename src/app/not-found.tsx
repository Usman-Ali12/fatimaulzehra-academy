import { Button, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-28">
      <h1 className="text-5xl text-emerald-deep">This page could not be found.</h1>
      <p className="mt-5 max-w-xl text-lg text-ink-soft">The address may have changed. You can browse our Quran courses or return to the home page.</p>
      <div className="mt-8 flex gap-3">
        <Button href="/quran-courses" variant="emerald">Quran Courses</Button>
        <Button href="/" variant="outline">Home</Button>
      </div>
    </Container>
  );
}
