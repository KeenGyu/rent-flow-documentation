// Small building blocks shared by every page of the documentation.

export const Callout = ({ type = "info", children }) => <div className={`callout ${type}`}>{children}</div>;

export const Badge = ({ color = "", children }) => <span className={`badge ${color}`}>{children}</span>;

/** A screenshot from public/shots. Everything on them is sample data. */
export function Shot({ name, alt, caption, phone }) {
  const src = `/shots/${name}.webp`;
  return (
    <figure className={`shot${phone ? " phone" : ""}`}>
      <a href={src} target="_blank" rel="noreferrer" aria-label={`Open full size: ${alt}`}>
        <img src={src} alt={alt} loading="lazy" width={phone ? 390 : 1280} height={phone ? 844 : 800} />
      </a>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export const Table = ({ head, rows }) => (
  <div className="table">
    <table>
      <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody>
    </table>
  </div>
);

/** items: [title, text]; the last one is marked as the result. */
export const Flow = ({ items }) => (
  <ol className="flow">
    {items.map(([title, text], i) => <li key={title} className={i === items.length - 1 ? "done" : ""}><b>{title}</b>{text}</li>)}
  </ol>
);

/** items: [title, content] */
export const Steps = ({ items }) => (
  <ol className="steps">
    {items.map(([title, content]) => <li key={title}><h4>{title}</h4><div>{content}</div></li>)}
  </ol>
);

export const Code = ({ children }) => <pre tabIndex={0}><code>{children}</code></pre>;
