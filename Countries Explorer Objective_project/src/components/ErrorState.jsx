export default function ErrorState({ message, onRetry }) {
  return (
    <div className="state error">
      <div><strong>Error:</strong> {message}</div>
      <button className="btn" onClick={onRetry}>Retry</button>
    </div>
  );
}
