import type { StorageRecord } from "@/lib/consent/cookies";

export function StorageList({ items }: { items: StorageRecord[] }) {
  return (
    <div className="cookie-list">
      {items.map((item) => (
        <article key={item.name}>
          <h3>{item.name}</h3>
          <p>{item.purpose}</p>
          <dl>
            <dt>Type</dt>
            <dd>{item.kind}</dd>
            <dt>Duration</dt>
            <dd>{item.duration}</dd>
            <dt>Who receives it</dt>
            <dd>{item.party}</dd>
          </dl>
        </article>
      ))}
    </div>
  );
}
