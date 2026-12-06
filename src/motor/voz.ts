/**
 * A voz da Ponte.
 *
 * Usa o sintetizador que já vem no navegador (Web Speech API): nada de API
 * paga, nada de chave, funciona sem internet depois que a voz está no aparelho.
 * Em troca, a voz muda de aparelho para aparelho — então a gente procura a
 * melhor voz americana disponível e aceita o que tiver.
 */

const IDIOMA = "en-US";

/** Vozes americanas costumam ter esses nomes nos sistemas mais comuns. */
const PREFERIDAS = [
  "Samantha",
  "Alex",
  "Google US English",
  "Microsoft Aria",
  "Microsoft Jenny",
  "Ava",
];

let vozEscolhida: SpeechSynthesisVoice | null = null;

function sintetizador(): SpeechSynthesis | null {
  return typeof window !== "undefined" && "speechSynthesis" in window
    ? window.speechSynthesis
    : null;
}

/** true quando este navegador sabe falar inglês. */
export function vozDisponivel(): boolean {
  return sintetizador() !== null;
}

function escolherVoz(): SpeechSynthesisVoice | null {
  const fala = sintetizador();
  if (!fala) return null;
  if (vozEscolhida) return vozEscolhida;

  const vozes = fala.getVoices();
  if (vozes.length === 0) return null; // a lista ainda não chegou; na próxima vez chega

  const americanas = vozes.filter((v) => v.lang.replace("_", "-").startsWith("en-US"));
  const inglesas = vozes.filter((v) => v.lang.replace("_", "-").startsWith("en"));
  const candidatas = americanas.length ? americanas : inglesas;

  vozEscolhida =
    candidatas.find((v) => PREFERIDAS.some((nome) => v.name.includes(nome))) ??
    candidatas.find((v) => v.localService) ??
    candidatas[0] ??
    null;

  return vozEscolhida;
}

// A lista de vozes chega de forma assíncrona em boa parte dos navegadores.
if (typeof window !== "undefined" && "speechSynthesis" in window) {
  window.speechSynthesis.addEventListener("voiceschanged", () => {
    vozEscolhida = null;
    escolherVoz();
  });
}

export type ModoDeFala = "normal" | "devagar";

/**
 * Fala um texto em inglês. Precisa ser chamado a partir de um clique:
 * navegador nenhum deixa um site falar sozinho ao abrir.
 */
export function falar(texto: string, modo: ModoDeFala = "normal"): void {
  const fala = sintetizador();
  if (!fala || !texto.trim()) return;

  fala.cancel(); // corta o que estava falando: ninguém quer duas vozes juntas
  const dito = new SpeechSynthesisUtterance(texto);
  const voz = escolherVoz();
  if (voz) dito.voice = voz;
  dito.lang = voz?.lang ?? IDIOMA;
  dito.rate = modo === "devagar" ? 0.6 : 0.95;
  dito.pitch = 1;
  fala.speak(dito);
}

export function calar(): void {
  sintetizador()?.cancel();
}
