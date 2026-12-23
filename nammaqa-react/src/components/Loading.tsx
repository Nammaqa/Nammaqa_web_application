interface LoadingProps {
  label?: string
}

function Loading({ label = 'Loading' }: LoadingProps) {
  return (
    <div className="loading-state" role="status">
      <span className="loading-spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}

export default Loading
