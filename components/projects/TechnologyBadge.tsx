export default function TechnologyBadge({ technology }: { technology: string }) {
  return (
    <span className="mono rounded-md border border-(--line) px-2 py-1 text-xs text-(--fg2)">
      {technology}
    </span>
  );
}
