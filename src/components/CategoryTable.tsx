import type { CategoryScore } from '../types/scorecard.types';

const STATUS_STYLES: Record<string, string> = {
  green: 'bg-cc-success/10 text-cc-success border border-cc-success/30',
  amber: 'bg-cc-warning/10 text-cc-warning border border-cc-warning/30',
  orange: 'bg-orange-600/10 text-orange-700 border border-orange-600/30',
  red: 'bg-cc-alert/10 text-cc-alert border border-cc-alert/30',
};

interface CategoryTableProps {
  categoryScores: CategoryScore[];
}

export function CategoryTable({ categoryScores }: CategoryTableProps) {
  const weakestIds = new Set(
    [...categoryScores]
      .sort((a, b) => a.score - b.score)
      .slice(0, 3)
      .map((c) => c.categoryId)
  );

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-cc-border text-left text-cc-silver">
            <th className="py-2 pr-4 font-medium">Category</th>
            <th className="py-2 pr-4 font-medium">Score</th>
            <th className="py-2 pr-4 font-medium">/ 12</th>
            <th className="py-2 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {categoryScores.map((c) => (
            <tr
              key={c.categoryId}
              className={`border-b border-cc-border last:border-0 ${
                weakestIds.has(c.categoryId) ? 'bg-cc-alert/[0.04]' : ''
              }`}
            >
              <td className="py-3 pr-4 text-cc-navy">
                {c.categoryNumber}. {c.categoryName}
              </td>
              <td className="py-3 pr-4 tabular-nums">{c.score}</td>
              <td className="py-3 pr-4 tabular-nums text-cc-silver">{c.max}</td>
              <td className="py-3">
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[c.status.color]}`}
                >
                  {c.status.label}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
