type LoadErrorProps = {
  className: string
  message: string
  retryLabel: string
  retry: () => void
}

/** What an error boundary shows when content fails to load, with a way to try again. */
export const LoadError = ({ className, message, retryLabel, retry }: LoadErrorProps) => (
  <div
    className={className}
    role="alert">
    <p>{message}</p>
    <button
      type="button"
      className="landing-button landing-button--secondary"
      onClick={retry}>
      {retryLabel}
    </button>
  </div>
)
