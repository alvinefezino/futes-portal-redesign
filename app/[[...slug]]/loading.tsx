export default function Loading() {
  return <div aria-busy="true">{[40, 120, 320].map(h => <div key={h} className="skeleton" style={{ height: h }} />)}</div>;
}
