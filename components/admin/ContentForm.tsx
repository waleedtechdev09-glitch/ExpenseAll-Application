"use client";

import React from "react";
import ImageField from "@/components/admin/ImageField";
import { isVideoUrl } from "@/lib/adminClient";
import { Button, humanize, inputClass, labelClass } from "@/components/admin/ui";

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };
type JsonObject = { [key: string]: Json };

const isObject = (v: unknown): v is JsonObject => typeof v === "object" && v !== null && !Array.isArray(v);

const IMAGE_KEY = /(image|src|badge|logo|icon|photo|thumbnail)$/i;
const VIDEO_KEY = /video(url|src)?$/i;
const LONG_KEY = /(description|answer|paragraph|text|subtitle|body|excerpt|intro|review|callout)s?$/i;
const MARKDOWN_KEY = /^content$/i;

/** Empty value with the same shape, used for "Add item". */
function blankLike(v: Json): Json {
  if (typeof v === "string") return "";
  if (typeof v === "number") return 0;
  if (typeof v === "boolean") return false;
  if (Array.isArray(v)) return [];
  if (isObject(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blankLike(x)]));
  return "";
}

/** All keys used by any object in a list, so optional fields can be filled in on every item. */
function objectShape(items: Json[], template: Json[] = []): JsonObject {
  const shape: JsonObject = {};
  for (const item of [...template, ...items]) {
    if (isObject(item)) for (const [k, v] of Object.entries(item)) if (!(k in shape)) shape[k] = blankLike(v);
  }
  return shape;
}

function Field({
  name,
  value,
  template,
  onChange,
}: {
  name: string;
  value: Json;
  template?: Json;
  onChange: (v: Json) => void;
}) {
  const label = <label className={labelClass}>{humanize(name)}</label>;

  if (typeof value === "boolean") {
    return (
      <label className="flex items-center gap-3 text-sm text-white">
        <input type="checkbox" className="h-4 w-4 accent-cyan-400" checked={value} onChange={(e) => onChange(e.target.checked)} />
        {humanize(name)}
      </label>
    );
  }

  if (typeof value === "number") {
    return (
      <div>
        {label}
        <input type="number" className={inputClass} value={value} onChange={(e) => onChange(Number(e.target.value))} />
      </div>
    );
  }

  if (typeof value === "string" || value === null) {
    const str = value ?? "";
    const templateStr = typeof template === "string" ? template : "";
    if (VIDEO_KEY.test(name) || isVideoUrl(str) || isVideoUrl(templateStr)) {
      return (
        <div>
          {label}
          <ImageField value={str} onChange={onChange} folder="videos" kind="video" />
          <p className="mt-1 text-[11px] text-slate-500">MP4 recommended, up to 50 MB.</p>
        </div>
      );
    }
    if (IMAGE_KEY.test(name)) {
      return (
        <div>
          {label}
          <ImageField value={str} onChange={onChange} folder="content" />
        </div>
      );
    }
    const markdown = MARKDOWN_KEY.test(name);
    const long = markdown || LONG_KEY.test(name) || str.length > 90;
    const hint = markdown
      ? "Markdown: ## heading, ### coloured heading, - bullet, > note, [link](https://…)"
      : /\*[^*]+\*/.test(str) || /title|heading/i.test(name)
        ? "Wrap words in *asterisks* to highlight them"
        : "";
    return (
      <div>
        {label}
        {markdown ? (
          <textarea className={`${inputClass} font-mono`} rows={Math.min(24, Math.max(6, str.split("\n").length + 2))} value={str} onChange={(e) => onChange(e.target.value)} />
        ) : long ? (
          <textarea className={inputClass} rows={Math.min(8, Math.max(3, Math.ceil(str.length / 90)))} value={str} onChange={(e) => onChange(e.target.value)} />
        ) : (
          <input className={inputClass} value={str} onChange={(e) => onChange(e.target.value)} />
        )}
        {hint && <p className="mt-1 text-[11px] text-slate-500">{hint}</p>}
      </div>
    );
  }

  if (Array.isArray(value)) {
    return <ListField name={name} value={value} template={Array.isArray(template) ? template : []} onChange={onChange} />;
  }

  return (
    <fieldset className="rounded-xl border border-white/10 p-4">
      <legend className="px-2 text-sm font-semibold text-cyan-300">{humanize(name)}</legend>
      <ObjectFields value={value} template={isObject(template) ? template : undefined} onChange={onChange} />
    </fieldset>
  );
}

function ListField({
  name,
  value,
  template,
  onChange,
}: {
  name: string;
  value: Json[];
  template: Json[];
  onChange: (v: Json[]) => void;
}) {
  const sample = value[0] ?? template[0] ?? "";
  const objects = isObject(sample);
  const shape = objects ? objectShape(value, template) : undefined;

  const update = (i: number, v: Json) => onChange(value.map((x, j) => (j === i ? v : x)));
  const move = (i: number, d: -1 | 1) => {
    const next = [...value];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    onChange(next);
  };
  const removeAt = (i: number) => {
    if (confirm("Remove this item?")) onChange(value.filter((_, j) => j !== i));
  };
  const add = () => onChange([...value, shape ? { ...shape } : blankLike(sample)]);

  return (
    <fieldset className="rounded-xl border border-white/10 p-4">
      <legend className="px-2 text-sm font-semibold text-cyan-300">
        {humanize(name)} <span className="font-normal text-slate-500">({value.length})</span>
      </legend>
      <div className="flex flex-col gap-3">
        {value.map((item, i) => (
          <div key={i} className="rounded-lg border border-white/10 bg-[#0A1C3A] p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">#{i + 1}</span>
              <div className="flex gap-1">
                <Button variant="ghost" className="!px-2 !py-1" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up">↑</Button>
                <Button variant="ghost" className="!px-2 !py-1" disabled={i === value.length - 1} onClick={() => move(i, 1)} aria-label="Move down">↓</Button>
                <Button variant="ghost" className="!px-2 !py-1 !text-red-300" onClick={() => removeAt(i)}>Remove</Button>
              </div>
            </div>
            {isObject(item) && shape ? (
              <ObjectFields value={{ ...shape, ...item }} template={isObject(template[i]) ? template[i] : undefined} onChange={(v) => update(i, v)} />
            ) : (
              <Field name={name.replace(/s$/, "")} value={item} template={template[i]} onChange={(v) => update(i, v)} />
            )}
          </div>
        ))}
        <Button variant="secondary" className="self-start" onClick={add}>+ Add item</Button>
      </div>
    </fieldset>
  );
}

function ObjectFields({
  value,
  template,
  onChange,
}: {
  value: JsonObject;
  template?: JsonObject;
  onChange: (v: JsonObject) => void;
}) {
  return (
    <div className="flex flex-col gap-4">
      {Object.entries(value).map(([key, v]) => (
        <Field key={key} name={key} value={v} template={template?.[key]} onChange={(next) => onChange({ ...value, [key]: next })} />
      ))}
    </div>
  );
}

/** Auto-generated form for any JSON content section. */
export default function ContentForm({
  value,
  defaults,
  onChange,
}: {
  value: Json;
  defaults: Json;
  onChange: (v: Json) => void;
}) {
  if (Array.isArray(value)) {
    return <ListField name="Items" value={value} template={Array.isArray(defaults) ? defaults : []} onChange={onChange} />;
  }
  if (isObject(value)) {
    return <ObjectFields value={value} template={isObject(defaults) ? defaults : undefined} onChange={onChange} />;
  }
  return <Field name="Value" value={value} onChange={onChange} />;
}

export type { Json };
