interface ProgressBarProps {
  percent: number;
}

export function ProgressBar({ percent }: ProgressBarProps) {
  return (
    <div className="w-full">
      <div className="h-1.5 w-full rounded-full bg-black/[0.06]">
        <div
          className="h-1.5 rounded-full bg-cc-gold transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
