import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { WhatsAppIcon } from "@/components/SiteShell";
import { waMsgLink } from "@/data/site";
import { trackFormStart, trackFormSubmit, trackWhatsAppClick, trackEvent } from "@/lib/analytics";
import { registrarLead } from "@/lib/leads";

const schema = z.object({
  nome: z
    .string()
    .trim()
    .min(2, { message: "Informe seu nome." })
    .max(100, { message: "Nome muito longo (máx. 100 caracteres)." }),
  cidade: z
    .string()
    .trim()
    .min(2, { message: "Informe sua cidade e estado." })
    .max(120, { message: "Cidade muito longa (máx. 120 caracteres)." }),
  nicho: z
    .string()
    .trim()
    .min(2, { message: "Informe seu nicho (ex.: chaveiro, clínica, advocacia)." })
    .max(120, { message: "Nicho muito longo (máx. 120 caracteres)." }),
  googlePerfil: z
    .string()
    .trim()
    .min(6, { message: "Cole o link do seu perfil no Google (ou escreva “ainda não tenho”)." })
    .max(500, { message: "Link muito longo." }),
  whatsapp: z
    .string()
    .trim()
    .regex(/^[\d\s().+-]{10,20}$/, { message: "Informe um WhatsApp válido com DDD." }),
});

type Campos = z.infer<typeof schema>;
type Erros = Partial<Record<keyof Campos, string>>;

const INICIAL: Campos = { nome: "", cidade: "", nicho: "", googlePerfil: "", whatsapp: "" };

const CAMPOS: {
  name: keyof Campos;
  label: string;
  placeholder: string;
  type?: string;
  full?: boolean;
}[] = [
  { name: "nome", label: "Seu nome *", placeholder: "Ex.: Ana Souza" },
  { name: "whatsapp", label: "Seu WhatsApp *", placeholder: "Ex.: (19) 99999-9999", type: "tel" },
  { name: "cidade", label: "Cidade e estado *", placeholder: "Ex.: Campinas - SP" },
  { name: "nicho", label: "Nicho ou profissão *", placeholder: "Ex.: chaveiro 24h" },
  {
    name: "googlePerfil",
    label: "Link do perfil da sua empresa no Google *",
    placeholder: "Ex.: https://maps.app.goo.gl/... (ou “ainda não tenho”)",
    full: true,
  },
];

function montarMensagem(d: Campos) {
  return [
    "Olá! Quero ativar meus clientes agora na minha cidade.",
    `Nome: ${d.nome}`,
    `Cidade: ${d.cidade}`,
    `Nicho: ${d.nicho}`,
    `Perfil no Google: ${d.googlePerfil}`,
    `WhatsApp: ${d.whatsapp}`,
  ].join("\n");
}

export default function CapturaLeadForm({
  pagina,
  origem = "landing_captura",
  cidadeInicial = "",
  nichoInicial = "",
  titulo = "Quero receber clientes na minha cidade",
}: {
  pagina: string;
  origem?: string;
  cidadeInicial?: string;
  nichoInicial?: string;
  titulo?: string;
}) {
  const [dados, setDados] = useState<Campos>({
    ...INICIAL,
    cidade: cidadeInicial,
    nicho: nichoInicial,
  });
  const [erros, setErros] = useState<Erros>({});
  const [iniciado, setIniciado] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [enviando, setEnviando] = useState(false);

  const set = (name: keyof Campos, value: string) => {
    setDados((prev) => ({ ...prev, [name]: value }));
    setErros((prev) => ({ ...prev, [name]: undefined }));
    if (!iniciado) {
      setIniciado(true);
      trackFormStart({ form: origem, pagina });
    }
  };

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(dados);
    if (!result.success) {
      const next: Erros = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof Campos;
        if (!next[key]) next[key] = issue.message;
      }
      setErros(next);
      toast.error("Revise os campos destacados para continuar.");
      return;
    }

    const valido = result.data;
    setEnviando(true);
    try {
      await registrarLead({
        nome: valido.nome,
        empresa: `${valido.nicho} — ${valido.nome}`,
        cidade: valido.cidade,
        segmento: valido.nicho,
        whatsapp: valido.whatsapp,
        googlePerfil: valido.googlePerfil,
        mensagem: montarMensagem(valido),
        pagina,
        canal: "whatsapp",
      });
    } catch {
      setEnviando(false);
      toast.error("Não foi possível enviar seus dados. Tente novamente ou fale pelo WhatsApp do site.");
      return;
    }

    trackFormSubmit({
      form: origem,
      canal: "whatsapp",
      pagina,
      cidade: valido.cidade,
      segmento: valido.nicho,
    });
    trackEvent("lead_captura_landing", {
      pagina,
      cidade: valido.cidade,
      nicho: valido.nicho,
      tem_perfil_google: /^https?:\/\//i.test(valido.googlePerfil) ? "sim" : "nao",
    });
    trackWhatsAppClick({
      location: origem,
      tipo: "captura",
      campanha: "captura_leads",
      local: valido.cidade,
    });

    const href = waMsgLink(montarMensagem(valido), {
      secao: origem,
      ancora: "#quero-clientes",
      tipo: "captura",
      pagina,
      campanha: "captura_leads",
      local: valido.cidade,
      nicho: valido.nicho,
    });

    setEnviando(false);
    setEnviado(true);
    toast.success("Recebemos seus dados. Abrindo o WhatsApp do especialista.");
    window.open(href, "_blank", "noopener");
  };

  return (
    <section id="quero-clientes" className="scroll-mt-24">
      <div className="border-t border-white/[0.08] py-8">
        <h2 className="text-xl font-semibold md:text-2xl">{titulo}</h2>
        <p className="mt-3 text-[13.5px] text-white/65">
          Preencha em 30 segundos. Analisamos seu perfil no Google e respondemos no seu WhatsApp com
          o que está travando sua empresa de aparecer no Maps e nas respostas de IA.
        </p>

        <form onSubmit={enviar} noValidate className="mt-6">
          <div className="grid gap-4 md:grid-cols-2">
            {CAMPOS.map((campo) => (
              <div key={campo.name} className={campo.full ? "md:col-span-2" : undefined}>
                <label
                  htmlFor={`captura-${campo.name}`}
                  className="block text-[12.5px] font-medium text-white/70"
                >
                  {campo.label}
                </label>
                <input
                  id={`captura-${campo.name}`}
                  name={campo.name}
                  type={campo.type ?? "text"}
                  maxLength={500}
                  value={dados[campo.name]}
                  onChange={(e) => set(campo.name, e.target.value)}
                  placeholder={campo.placeholder}
                  aria-invalid={Boolean(erros[campo.name])}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-[14px] text-white/90 outline-none placeholder:text-white/65 focus:border-[#00FF88]/60"
                />
                {erros[campo.name] && (
                  <p role="alert" className="mt-1.5 text-[12px] text-[#FF6B6B]">
                    {erros[campo.name]}
                  </p>
                )}
              </div>
            ))}
          </div>

          <button
            type="submit"
            disabled={enviando}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#00FF88] px-6 py-3 text-[14px] font-semibold text-black transition hover:scale-[1.03] disabled:opacity-60"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {enviando ? "Enviando..." : "Quero minha análise gratuita"}
          </button>

          {enviado && (
            <p role="status" className="mt-4 text-[13px] text-[#00FF88]">
              Dados enviados. Se o WhatsApp não abrir, toque novamente no botão acima.
            </p>
          )}

          <p className="mt-4 text-[12px] text-white/45">
            Seus dados são usados apenas para o contato comercial desta análise.
          </p>
        </form>
      </div>
    </section>
  );
}
