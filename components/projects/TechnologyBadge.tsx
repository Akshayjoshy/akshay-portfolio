export default function TechnologyBadge({ technology }: { technology: string }) {
  return (
    <span className="mono rounded-md border border-[var(--line)] px-2 py-1 text-xs text-[var(--fg2)]">
      {technology}
    </span>
  );
}
