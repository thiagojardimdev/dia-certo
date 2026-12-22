/** Logo provisório: uma folha de folhinha com o canto destacado. */
export function Marca() {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 40 44" className="h-10 w-9 shrink-0" aria-hidden>
        <path d="M2 4h36v28L28 42H2z" fill="#fff" stroke="#17191c" strokeWidth="3" />
        <path d="M2 4h36v9H2z" fill="#bf1e1a" stroke="#17191c" strokeWidth="3" />
        <path d="M38 32H28v10z" fill="#ffd84a" stroke="#17191c" strokeWidth="3" strokeLinejoin="round" />
        <path d="m10 25 5 5 9-10" fill="none" stroke="#17191c" strokeWidth="3.5" />
      </svg>
      <span className="titulo text-[1.9rem]">Dia Certo</span>
    </span>
  );
}
