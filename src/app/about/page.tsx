import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name} and this blog.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="pb-8 pt-16 sm:pt-24">
      <div className="container-page">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">About</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          {site.name}
        </h1>

        <div className="prose-post mt-8">
          <p>
            I&apos;m an AI and ML engineering leader working in enterprise healthcare. I lead teams
            building agentic AI systems and claims automation — and I still write the low-level
            design and the first production prototype myself.
          </p>
          <p>
            This is where I write about what that actually involves: multi-agent architectures, LLM
            orchestration, the AI-infused SDLC, and what changes when you lead engineers through AI
            adoption rather than just adopting it yourself.
          </p>
          <p>
            Nothing here represents my employer, and I don&apos;t write about internal systems,
            program names or anything non-public. The ideas are general; the specifics stay where
            they belong.
          </p>
          <p>
            For my work history and project case studies, see{" "}
            <a href={site.portfolioUrl}>{site.portfolioUrl.replace("https://", "")}</a>.
          </p>
          <h2>Get in touch</h2>
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            {" · "}
            <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            {" · "}
            <a href={site.social.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
