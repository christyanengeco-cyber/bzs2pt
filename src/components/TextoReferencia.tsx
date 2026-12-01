/** Mantém o número do versículo/parágrafo visível, mas visualmente secundário. */
export function TextoReferencia({ texto }: { texto: string }) {
  const numero = /^(\d+(?:[-–]\d+)?)\s+/.exec(texto);
  if (!numero) return <>{texto}</>;
  return (
    <>
      <span className="reference-number">{numero[1]}</span>
      {texto.slice(numero[0].length)}
    </>
  );
}
