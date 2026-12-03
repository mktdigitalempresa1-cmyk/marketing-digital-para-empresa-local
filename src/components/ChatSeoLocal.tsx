import { useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { perguntarSeoLocal } from "@/lib/ia.functions";
import { waMsgLink } from "@/data/site";
import {
  trackChatMessage,
  trackChatQualificado,
  trackWhatsAppClick,
} from "@/lib/analytics";

type Msg = { role: "user" | "assistant"; content: string };

const SUGESTOES = [
  "Como colocar minha empresa no Google Maps?",
  "Meu perfil do Google foi suspenso, o que faço?",
  "Como aparecer no ChatGPT e no Gemini quando alguém busca meu serviço?",
  "Quanto custa a gestão do Google Meu Negócio?",
];

export function ChatSeoLocal({ cidade = "Campinas", nicho }: { cidade?: string; nicho?: string }) {
  const [mensagens, setMensagens] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Olá! Sou o consultor virtual de SEO local. Pergunte sobre Google Meu Negócio, Google Maps, perfil suspenso, avaliações ou como aparecer nas IAs de busca.",
    },
  ]);
  const [texto, setTexto] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);
  const perguntas = useRef(0);

  const perguntar = useServerFn(perguntarSeoLocal);

  async function enviar(pergunta: string) {
    const q = pergunta.trim();
    if (!q || carregando) return;
    setErro(null);
    setTexto("");
    perguntas.current += 1;
    trackChatMessage({ pergunta: q, indice: perguntas.current });
    if (perguntas.current === 3) trackChatQualificado({ perguntas: perguntas.current });

    const historico: Msg[] = [...mensagens, { role: "user", content: q }];
    setMensagens(historico);
    setCarregando(true);
    try {
      const r = await perguntar({
        data: { mensagens: historico.filter((m, i) => !(i === 0 && m.role === "assistant")) },
      });
      setMensagens([...historico, { role: "assistant", content: r.resposta }]);
    } catch (e) {
      setErro((e as Error).message || "Não foi possível responder agora. Fale no WhatsApp.");
    } finally {
      setCarregando(false);
    }
  }

  const ultimaPergunta = [...mensagens].reverse().find((m) => m.role === "user")?.content ?? "";
  const waHref = waMsgLink(
    `Olá! Estou no chat de SEO local do site e quero falar com um especialista${
      ultimaPergunta ? `. Minha dúvida: ${ultimaPergunta}` : ""
    }`,
    { secao: "chat_seo_local", tipo: "chat", pagina: "/chat-seo-local" },
  );

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6">
      <div
        className="max-h-[420px] space-y-4 overflow-y-auto pr-1"
        role="log"
        aria-live="polite"
        aria-label="Conversa com o consultor de SEO local"
      >
        {mensagens.map((m, i) => (
          <div
            key={i}
            className={
              m.role === "user"
                ? "ml-auto max-w-[85%] rounded-2xl bg-[#00FF88]/[0.12] px-4 py-3 text-[14px] text-white"
                : "max-w-[92%] rounded-2xl bg-white/[0.05] px-4 py-3 text-[14px] leading-relaxed text-white/85"
            }
          >
            <span className="sr-only">{m.role === "user" ? "Você: " : "Consultor: "}</span>
            <span className="whitespace-pre-line">{m.content}</span>
          </div>
        ))}
        {carregando && (
          <p className="text-[13.5px] text-white/55">Consultor está escrevendo...</p>
        )}
      </div>

      {erro && (
        <p role="alert" className="mt-4 text-[13.5px] text-[#ff8a8a]">
          {erro}
        </p>
      )}

      <form
        className="mt-5 flex flex-col gap-3 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          void enviar(texto);
        }}
      >
        <label htmlFor="chat-pergunta" className="sr-only">
          Escreva sua dúvida sobre SEO local
        </label>
        <input
          id="chat-pergunta"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Ex.: como subir no Google Maps na minha cidade?"
          maxLength={2000}
          className="flex-1 rounded-xl border border-white/[0.12] bg-[#0b0f14] px-4 py-3 text-[14px] text-white placeholder:text-white/40"
        />
        <button
          type="submit"
          disabled={carregando || texto.trim().length === 0}
          className="rounded-xl bg-[#00FF88] px-5 py-3 text-[14px] font-semibold text-[#04140c] disabled:opacity-60"
        >
          Perguntar
        </button>
      </form>

      <div className="mt-4 flex flex-wrap gap-2">
        {SUGESTOES.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => void enviar(s)}
            disabled={carregando}
            className="rounded-full border border-white/[0.12] px-3 py-1.5 text-[12.5px] text-white/70 hover:border-[#00FF88]/60 hover:text-white disabled:opacity-50"
          >
            {s}
          </button>
        ))}
      </div>

      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackWhatsAppClick({
            location: "chat_seo_local",
            local: cidade,
            nicho,
            tipo: "chat",
            campanha: "chat_ia",
          })
        }
        className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#00FF88]/50 px-5 py-3 text-[14px] font-semibold text-[#00FF88]"
      >
        Falar com especialista no WhatsApp
      </a>
    </div>
  );
}

export default ChatSeoLocal;
