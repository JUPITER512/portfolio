import { name, typeWriterJsonObject } from "@data/Data.json";

const { contactMe } = typeWriterJsonObject;

export function Footer() {
  return (
    <footer className="bg-night text-night-muted">
      <div className="wrap flex flex-col gap-4 py-8 text-[14px] sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {name}
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <a href={contactMe.github} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-night-text">
            GitHub
          </a>
          <a href={contactMe.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-night-text">
            LinkedIn
          </a>
          <a href="#top" className="transition-colors hover:text-night-text">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
