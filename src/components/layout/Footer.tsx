import { Container } from "@/components/ui";

export function Footer({ name, text }: { name: string; text: string }) {
  return (
    <footer className="border-t-2 border-border py-8 text-sm text-muted">
      <Container className="flex flex-col items-center justify-between gap-2 sm:flex-row">
        <p>
          © 2026 {name}
        </p>
        <p className="font-mono text-xs">{text}</p>
      </Container>
    </footer>
  );
}
