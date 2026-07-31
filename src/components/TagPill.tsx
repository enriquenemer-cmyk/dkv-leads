const TAG_STYLES: Record<string, { bg: string; color: string; label: string; dot: string }> = {
  caliente: { bg: '#fbe7e2', color: '#c23a22', label: 'Caliente', dot: '#e0503a' },
  tibio:    { bg: '#f8efd9', color: '#a8741a', label: 'Tibio',    dot: '#d99a2b' },
  frio:     { bg: '#e6f0fa', color: '#2b6fb0', label: 'Frío',     dot: '#4f8fd0' },
  cliente:  { bg: '#e3f1ec', color: '#0F7A63', label: 'Cliente',  dot: '#0F7A63' },
}

export function TagPill({ tag }: { tag: string }) {
  const s = TAG_STYLES[tag] ?? TAG_STYLES.frio
  return (
    <span
      style={{ background: s.bg, color: s.color, display: 'inline-flex', alignItems: 'center', gap: 5 }}
      className="text-[11.5px] font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap"
    >
      <span style={{ width: 6, height: 6, borderRadius: 999, background: s.dot, flexShrink: 0 }} />
      {s.label}
    </span>
  )
}

export { TAG_STYLES }
