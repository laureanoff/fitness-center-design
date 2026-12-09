export const dos = (n: number) => String(Math.floor(n)).padStart(2, "0");

export const mmss = (seg: number) => `${dos(seg / 60)}:${dos(seg % 60)}`;

/** Cronómetro: devuelve [mm:ss, centésimas] a partir de milisegundos. */
export function cronometro(ms: number): [string, string] {
  const total = Math.floor(ms / 1000);
  return [`${dos(total / 60)}:${dos(total % 60)}`, dos(Math.floor((ms % 1000) / 10))];
}

export const lap = (ms: number) => {
  const total = Math.floor(ms / 1000);
  return `${dos(total / 60)}:${dos(total % 60)}.${dos(Math.floor((ms % 1000) / 10))}`;
};
