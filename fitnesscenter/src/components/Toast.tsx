export function Toast({ texto }: { texto: string }) {
  if (!texto) return null;
  return (
    <div role="status" className="pointer-events-none absolute inset-x-6 bottom-[110px] z-50 rounded-[18px] bg-navy px-4 py-3 text-center text-[12px] font-semibold text-white shadow-lg">
      {texto}
    </div>
  );
}
