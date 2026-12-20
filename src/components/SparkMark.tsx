interface SparkMarkProps {
  size?: number;
  className?: string;
}

export function SparkMark({ size = 12, className = '' }: SparkMarkProps) {
  return (
    <span className={`spark-mark ${className}`} aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
      </svg>
    </span>
  );
}
