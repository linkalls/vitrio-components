export function CodeBlock(p: { 
  title: string; 
  lang: string; 
  htmlKey?: string; 
  code: string 
}) {
  const html = p.htmlKey ? (globalThis as any).HIGHLIGHT?.[p.htmlKey] : undefined

  return (
    <div class="mt-4 min-w-0 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/60">
      <div class="flex items-center justify-between border-b border-zinc-800 bg-zinc-950/80 px-4 py-2">
        <div class="text-xs font-semibold text-zinc-300">{p.title}</div>
        <div class="flex items-center gap-3">
          <button
            type="button"
            class="rounded-md border border-zinc-800 bg-zinc-950/40 px-2 py-1 text-[11px] text-zinc-300 hover:bg-zinc-950 cursor-pointer"
            data-copy={p.code}
            aria-label="Copy code"
            onclick="navigator.clipboard.writeText(this.dataset.copy).then(() => { this.textContent = 'Copied!'; setTimeout(() => this.textContent = 'Copy', 2000) })"
          >
            Copy
          </button>
          <div class="text-[11px] text-zinc-500">{p.lang}</div>
        </div>
      </div>
      {html ? (
        <div class="overflow-x-auto p-0 text-[12px] leading-relaxed" innerHTML={html} />
      ) : (
        <pre class="overflow-x-auto p-4 text-[12px] leading-relaxed text-zinc-200">
          <code>{p.code}</code>
        </pre>
      )}
    </div>
  )
}
