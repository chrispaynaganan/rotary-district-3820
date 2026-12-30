"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import type { FormField } from "@/data/forms";
import { buttonClass } from "./ui";

const control = "squircle block min-h-12 w-full rounded-xl border border-black bg-white px-4 py-2.5 text-base text-black placeholder:text-slate";

/**
 * Forms check what people type but send nothing until a backend is connected.
 * To go live, replace the body of `submit` with a request to your endpoint.
 */
export function PreviewForm({ fields, button, navy, consent, inline }: { fields: FormField[]; button: string; navy?: boolean; consent?: string; inline?: boolean }) {
  const id = useId();
  const [done, setDone] = useState(false);
  const status = useRef<HTMLParagraphElement>(null);

  function submit(event: FormEvent) {
    event.preventDefault();
    setDone(true);
    requestAnimationFrame(() => status.current?.focus());
  }

  const label = navy ? "text-white" : "text-royal";

  return (
    <form onSubmit={submit} className={inline ? "flex flex-wrap gap-2.5" : "grid gap-5 md:grid-cols-2"}>
      {fields.map((field) => {
        const props = {
          id: `${id}-${field.name}`,
          name: field.name,
          required: !field.optional,
          autoComplete: field.autoComplete,
          className: control,
        };
        return (
          <div key={field.name} className={inline ? "min-w-56 flex-1" : field.wide ? "md:col-span-2" : ""}>
            <label htmlFor={props.id} className={inline ? "sr-only" : `mb-2 block font-sans font-semibold ${label}`}>
              {field.label}
              {field.optional && <span className="font-normal"> (optional)</span>}
            </label>
            {field.type === "textarea" ? (
              <textarea {...props} rows={6} />
            ) : field.type === "select" ? (
              <select {...props} defaultValue="">
                <option value="" disabled>
                  Choose one
                </option>
                {field.options?.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            ) : (
              <input {...props} type={field.type ?? "text"} placeholder={field.placeholder} />
            )}
          </div>
        );
      })}

      {consent && (
        <label className="flex min-h-11 items-center gap-3 md:col-span-2">
          <input type="checkbox" required className="size-5 shrink-0 accent-gold" />
          {consent}
        </label>
      )}

      <div className={inline ? "" : "md:col-span-2"}>
        <button type="submit" className={`${buttonClass()} ${inline ? "min-h-12 lg:min-h-12" : ""}`}>
          {button}
        </button>
      </div>

      <p ref={status} tabIndex={-1} role="status" className={`outline-none empty:hidden ${inline ? "basis-full" : "md:col-span-2"} ${navy ? "text-white" : "text-royal"}`}>
        {done && "This form isn't connected yet, so nothing was sent or saved. It will work once the district sets up its inbox."}
      </p>
    </form>
  );
}
