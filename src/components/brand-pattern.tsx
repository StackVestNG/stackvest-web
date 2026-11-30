interface BrandPatternProps {
  /** Sets the minimum width and opacity for the pattern's surroundings. */
  readonly className: string;
}

/** Shows the first three complete rows of the brand pattern, edge to edge. */
export function BrandPattern({ className }: BrandPatternProps) {
  return (
    <div aria-hidden="true" className="flex justify-center overflow-hidden">
      <div
        className={`aspect-[6034/452] w-full shrink-0 bg-[url('/stackvest-pattern.svg')] bg-[length:100%_auto] bg-top bg-no-repeat ${className}`}
      />
    </div>
  );
}
