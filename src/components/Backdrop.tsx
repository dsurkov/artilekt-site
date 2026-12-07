const COLUMNS = 12

export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="backdrop-grid">
        {Array.from({ length: COLUMNS }, (_, index) => (
          <span key={index} className="backdrop-col" />
        ))}
      </div>
      <span className="backdrop-runner backdrop-runner--red" />
      <span className="backdrop-runner backdrop-runner--ink" />
    </div>
  )
}
