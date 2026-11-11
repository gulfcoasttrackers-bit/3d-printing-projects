"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const formDraftKey = "p004-intake-form-draft";

export default function NewProjectPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const form = formRef.current;
    const savedDraft = window.sessionStorage.getItem(formDraftKey);

    if (!form || !savedDraft) {
      return;
    }

    try {
      const values = JSON.parse(savedDraft) as Record<string, string>;
      for (const [name, value] of Object.entries(values)) {
        const field = form.elements.namedItem(name);
        if (
          field instanceof HTMLInputElement ||
          field instanceof HTMLSelectElement ||
          field instanceof HTMLTextAreaElement
        ) {
          field.value = value;
        }
      }
    } catch {
      window.sessionStorage.removeItem(formDraftKey);
    }
  }, []);

  function persistDraft() {
    const form = formRef.current;
    if (form) {
      window.sessionStorage.setItem(
        formDraftKey,
        JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      );
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch(event.currentTarget.action, {
        method: "POST",
        body: new FormData(event.currentTarget),
      });

      if (!response.ok) {
        const result = (await response.json().catch(() => null)) as
          | { error?: string }
          | null;
        setError(
          result?.error ??
            "Unable to save this request. Your entries are preserved.",
        );
        return;
      }

      if (response.redirected) {
        window.sessionStorage.removeItem(formDraftKey);
        router.push(new URL(response.url).pathname);
      } else {
        setError(
          "Unexpected response while saving. Your entries are preserved.",
        );
      }
    } catch {
      setError("Unable to reach the server. Your entries are preserved.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="mesh-grid flex-1">
      <section className="mx-auto w-full max-w-4xl px-5 py-8 sm:px-8 lg:px-10">
        <div className="section-card rounded-[2rem] p-6 lg:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-xs font-semibold text-[var(--accent-deep)]">
                Intake Form
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                Start a new 3D printing request
              </h1>
            </div>
            <Link
              href="/"
              className="text-sm font-medium text-[var(--accent-deep)] underline-offset-2 hover:underline"
            >
              Back to dashboard
            </Link>
          </div>

          <form
            ref={formRef}
            action="/api/projects"
            method="post"
            onChange={persistDraft}
            onSubmit={handleSubmit}
            className="mt-7 grid gap-6"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-sm">
                <span className="font-medium">Project title</span>
                <input
                  required
                  name="title"
                  placeholder="Pump Basket Adapter"
                  className="rounded-xl border border-[var(--line)] bg-white/80 px-3 py-2"
                />
              </label>
              <label className="grid gap-2 text-sm">
                <span className="font-medium">Requester</span>
                <input
                  required
                  name="requesterName"
                  placeholder="Pool Operations"
                  className="rounded-xl border border-[var(--line)] bg-white/80 px-3 py-2"
                />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-sm">
                <span className="font-medium">Application</span>
                <input
                  required
                  name="applicationName"
                  placeholder="Skimmer basket retrofit"
                  className="rounded-xl border border-[var(--line)] bg-white/80 px-3 py-2"
                />
              </label>
              <label className="grid gap-2 text-sm">
                <span className="font-medium">Shape type</span>
                <select
                  name="shapeType"
                  required
                  defaultValue="CUSTOM"
                  className="rounded-xl border border-[var(--line)] bg-white/80 px-3 py-2"
                >
                  <option value="BRACKET">Bracket</option>
                  <option value="ENCLOSURE">Enclosure</option>
                  <option value="SPACER">Spacer</option>
                  <option value="PLATE">Plate</option>
                  <option value="KNOB">Knob</option>
                  <option value="ADAPTER">Adapter</option>
                  <option value="CUSTOM">Custom</option>
                </select>
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-4">
              <label className="grid gap-2 text-sm">
                <span className="font-medium">Length (mm)</span>
                <input
                  name="lengthMm"
                  type="number"
                  min="0"
                  step="0.1"
                  className="rounded-xl border border-[var(--line)] bg-white/80 px-3 py-2"
                />
              </label>
              <label className="grid gap-2 text-sm">
                <span className="font-medium">Width (mm)</span>
                <input
                  name="widthMm"
                  type="number"
                  min="0"
                  step="0.1"
                  className="rounded-xl border border-[var(--line)] bg-white/80 px-3 py-2"
                />
              </label>
              <label className="grid gap-2 text-sm">
                <span className="font-medium">Depth (mm)</span>
                <input
                  name="depthMm"
                  type="number"
                  min="0"
                  step="0.1"
                  className="rounded-xl border border-[var(--line)] bg-white/80 px-3 py-2"
                />
              </label>
              <label className="grid gap-2 text-sm">
                <span className="font-medium">Thickness (mm)</span>
                <input
                  name="thicknessMm"
                  type="number"
                  min="0"
                  step="0.1"
                  className="rounded-xl border border-[var(--line)] bg-white/80 px-3 py-2"
                />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-sm">
                <span className="font-medium">Material</span>
                <input
                  required
                  name="materialType"
                  placeholder="PETG"
                  className="rounded-xl border border-[var(--line)] bg-white/80 px-3 py-2"
                />
              </label>
              <label className="grid gap-2 text-sm">
                <span className="font-medium">Material density / grade</span>
                <input
                  name="materialDensity"
                  placeholder="High-impact utility grade"
                  className="rounded-xl border border-[var(--line)] bg-white/80 px-3 py-2"
                />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <label className="grid gap-2 text-sm">
                <span className="font-medium">Color</span>
                <input
                  name="color"
                  placeholder="Black"
                  className="rounded-xl border border-[var(--line)] bg-white/80 px-3 py-2"
                />
              </label>
              <label className="grid gap-2 text-sm">
                <span className="font-medium">Priority</span>
                <select
                  name="priority"
                  defaultValue="MEDIUM"
                  className="rounded-xl border border-[var(--line)] bg-white/80 px-3 py-2"
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm">
                <span className="font-medium">Target date (optional)</span>
                <input
                  name="targetDate"
                  type="date"
                  className="rounded-xl border border-[var(--line)] bg-white/80 px-3 py-2"
                />
              </label>
            </div>

            <label className="grid gap-2 text-sm">
              <span className="font-medium">Summary</span>
              <textarea
                required
                name="summary"
                rows={3}
                placeholder="Describe the need, fit constraints, and intended use."
                className="rounded-xl border border-[var(--line)] bg-white/80 px-3 py-2"
              />
            </label>

            <label className="grid gap-2 text-sm">
              <span className="font-medium">Functional notes</span>
              <textarea
                name="functionalNotes"
                rows={3}
                placeholder="Heat, UV, chemical exposure, load details, etc."
                className="rounded-xl border border-[var(--line)] bg-white/80 px-3 py-2"
              />
            </label>

            {error && (
              <p role="alert" className="text-sm font-medium text-red-700">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-11 w-fit items-center justify-center rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-white transition hover:bg-[var(--accent-deep)]"
            >
              {isSubmitting ? "Creating..." : "Create request"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
