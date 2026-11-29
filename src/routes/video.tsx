import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import demoVideo from "@/assets/coordinator_demo.mp4.asset.json";

export const Route = createFileRoute("/video")({
  head: () => ({
    meta: [
      { title: "Coordinator demo video — Noesyn" },
      { name: "description", content: "A 24-second walkthrough of the Noesyn discharge coordinator simulation." },
    ],
  }),
  component: VideoPage,
});

function VideoPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-4xl px-6 py-12">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" /> Back to Noesyn
        </Link>
        <h1 className="mt-6 font-display text-3xl font-semibold md:text-4xl">Coordinator demo</h1>
        <p className="mt-2 text-muted-foreground">
          24 seconds: a simulated accept, a reason-coded override and a completed discharge episode.
        </p>
        <video
          src={demoVideo.url}
          controls
          playsInline
          preload="metadata"
          className="mt-8 aspect-video w-full rounded-xl border border-border bg-card"
        />
        <p className="mt-4 text-sm text-muted-foreground">
          All figures shown are simulated.{" "}
          <Link to="/demo" className="text-primary underline">Try the live simulation</Link>
        </p>
      </div>
    </main>
  );
}
