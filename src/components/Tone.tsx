/** Titre en deux tons : la première partie en couleur principale, la fin en gris (classe .tone). */
export default function Tone({ parts }: { parts: readonly string[] }) {
  const [main, ...rest] = parts;
  return (
    <>
      {main}
      {rest.length ? (
        <>
          {" "}
          <span className="tone">{rest.join(" ")}</span>
        </>
      ) : null}
    </>
  );
}
