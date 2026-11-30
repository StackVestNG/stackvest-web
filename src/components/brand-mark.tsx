/** The StackVest logo mark, drawn in the current text color. */
export function BrandMark({ className }: { readonly className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 136 94"
      fill="currentColor"
      className={className}
    >
      <path d="M100.507 0H0V16.4912L31.4314 29.6842H135.228V13.9259L100.507 0Z" />
      <path d="M0 72.5615V87.4595L30.7004 94.0001H135.228V78.7387L100.507 72.5615H0Z" />
      <path d="M0 52.6845V59.8631L31.4314 65.9648L135.228 50.8899V35.4561H100.507L0 52.6845Z" />
    </svg>
  );
}
