import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { WhatsAppIcon } from "@/components/SiteShell";
import { CONTACT_EMAIL, waMsgLink } from "@/data/site";
import { trackFormStart, trackFormSubmit, trackWhatsAppClick, trackEvent } from "@/lib/analytics";
import { registrarLead } from "@/lib/leads";
import { gerarDiagnosticoPdf } from "@/lib/diagnostico-pdf";

const schema = z.object({
  nome: z
    .string()
    .trim()
    .min(2, { message: "Informe seu nome completo." })
    .max(100, { message: "Nome muito longo (máx. 100 caracteres)." }),
  empresa: z
    .string()
    .trim()
    .min(2, { message: "Informe o nome da empresa." })
    .max(120, { message: "Nome da empresa muito longo (máx. 120 caracteres)." }),
  cidade: z
    .string()
    .trim()
    .min(2, { message: "Informe sua cidade e estado." })
    .max(120, { message: "Cidade muito longa (máx. 120 caracteres)." }),
  segmento: z
    .string()
    .trim()
    .min(2, { message: "Informe seu segmento (ex.: clínica, advocacia)." })
    .max(120, { message: "Segmento muito longo (máx. 120 caracteres)." }),
  whatsapp: z
    .string()
    .trim()
    .regex(/^[\d\s().+-]{10,20}$/, { message: "Informe um WhatsApp válido com DDD." }),
  email: z
    .string()
    .trim()
    .max(255, { message: "E-mail muito longo." })
    .email({ message: "Informe um e-mail válido." })
    .or(z.literal("")),
  site: z.string().trim().max(255, { message: "Endereço muito longo." }).or(z.literal("")),
  mensagem: z
    .string()
    .trim()
    .max(1000, { message: "Mensagem muito longa (máx. 1000 caracteres)." })
    .or(z.literal("")),
});

type Campos = z.infer<typeof schema>;
type Erros = Partial<Record<keyof Campos, string>>;

const INICIAL: Campos = {
  nome: "",
  empresa: "",
  cidade: "",
  segmento: "",
  whatsapp: "",
  email: "",
  site: "",
  mensagem: "",
};

const CAMPOS: {
  name: keyof Campos;
  label: string;
  placeholder: string;
  type?: string;
  full?: boolean;
  textarea?: boolean;
}[] = [
  { name: "nome", label: "Seu nome *", placeholder: "Ex.: Ana Souza" },
  { name: "empresa", label: "Empresa *", placeholder: "Ex.: Clínica Sorriso" },
  { name: "cidade", label: "Cidade e estado *", placeholder: "Ex.: Campinas - SP" },
  { name: "segmento", label: "Segmento *", placeholder: "Ex.: odontologia" },
  { name: "whatsapp", label: "WhatsApp *", placeholder: "Ex.: (19) 99999-9999", type: "tel" },
  { name: "email", label: "E-mail (opcional)", placeholder: "voce@empresa.com.br", type: "email" },
  { name: "site", label: "Site ou perfil no Google (opcional)", placeholder: "site.com.br", full: true },
  {
    name: "mensagem",
    label: "Conte rapidamente seu objetivo (opcional)",
    placeholder: "Ex.: quero aparecer quando pedirem indicação no ChatGPT e no Gemini.",
    full: true,
    textarea: true,
  },
];

function montarMensagem(d: Campos) {
  return [
    "Olá! Quero um diagnóstico de SEO Local para IA (Gemini/ChatGPT).",
    `Nome: ${d.nome}`,
    `Empresa: ${d.empresa}`,
    `Cidade: ${d.cidade}`,
    `Segmento: ${d.segmento}`,
    `WhatsApp: ${d.whatsapp}`,
    d.email ? `E-mail: ${d.email}` : "",
    d.site ? `Site/perfil: ${d.site}` : "",
    d.mensagem ? `Objetivo: ${d.mensagem}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export default function DiagnosticoForm({
  pagina,
  tipo = "servico",
  cidadeInicial = "",
  segmentoInicial = "",
  titulo = "Quero um diagnóstico de SEO Local para IA",
}: {
  pagina: string;
  tipo?: string;
  cidadeInicial?: string;
  segmentoInicial?: string;
  titulo?: string;
}) {
  const [dados, setDados] = useState<Campos>({
    ...INICIAL,
    cidade: cidadeInicial,
    segmento: segmentoInicial,
  });
  const [erros, setErros] = useState<Erros>({});
  const [iniciado, setIniciado] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [dadosEnviados, setDadosEnviados] = useState<Campos | null>(null);
  const [gerandoPdf, setGerandoPdf] = useState(false);

  const salvarLead = (valido: Campos, canal: "whatsapp" | "email") => {
    setDadosEnviados(valido);
    void registrarLead({ ...valido, pagina, canal }).catch(() => {
      /* o contato principal (WhatsApp/e-mail) não deve ser bloqueado por falha no registro */
    });
  };

  const baixarPdf = async () => {
    if (!dadosEnviados) return;
    setGerandoPdf(true);
    try {
      await gerarDiagnosticoPdf(dadosEnviados);
      trackEvent("diagnostico_pdf_download", {
        pagina,
        cidade: dadosEnviados.cidade,
        segmento: dadosEnviados.segmento,
      });
      toast.success("Diagnóstico em PDF gerado.");
    } catch {
      toast.error("Não foi possível gerar o PDF agora. Tente novamente.");
    } finally {
      setGerandoPdf(false);
    }
  };



  const set = (name: keyof Campos, value: string) => {
    setDados((prev) => ({ ...prev, [name]: value }));
    setErros((prev) => ({ ...prev, [name]: undefined }));
    if (!iniciado) {
      setIniciado(true);
      trackFormStart({ form: "diagnostico_seo_ia", pagina });
    }
  };

  const validar = () => {
    const result = schema.safeParse(dados);
    if (!result.success) {
      const next: Erros = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof Campos;
        if (!next[key]) next[key] = issue.message;
      }
      setErros(next);
      toast.error("Revise os campos destacados para continuar.");
      return null;
    }
    return result.data;
  };

  const enviarWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const valido = validar();
    if (!valido) return;

    const href = waMsgLink(montarMensagem(valido), {
      secao: "form_diagnostico_ia",
      ancora: "#diagnostico",
      tipo,
      pagina,
      campanha: "seo_ia",
      local: valido.cidade,
      nicho: valido.segmento,
    });
    trackFormSubmit({ form: "diagnostico_seo_ia", canal: "whatsapp", pagina, cidade: valido.cidade, segmento: valido.segmento });
    trackWhatsAppClick({ location: "form_diagnostico_ia", tipo, campanha: "seo_ia", local: valido.cidade });
    salvarLead(valido, "whatsapp");
    setEnviado(true);
    toast.success("Abrindo o WhatsApp com seus dados preenchidos.");
    window.open(href, "_blank", "noopener");
  };

  const enviarEmail = () => {
    const valido = validar();
    if (!valido) return;

    const assunto = `Diagnóstico de SEO Local para IA — ${valido.empresa} (${valido.cidade})`;
    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(montarMensagem(valido))}`;
    trackFormSubmit({ form: "diagnostico_seo_ia", canal: "email", pagina, cidade: valido.cidade, segmento: valido.segmento });
    salvarLead(valido, "email");
    setEnviado(true);
    toast.success("Abrindo seu programa de e-mail com a mensagem pronta.");
    window.location.href = href;
  };

  return (
    <section id="diagnostico" className="mt-14 scroll-mt-24">
      <h2 className="text-xl font-semibold md:text-2xl">{titulo}</h2>

      <p className="mt-3 text-[13.5px] text-white/65">
        Preencha os dados abaixo e receba um diagnóstico gratuito mostrando quem as IAs estão
        recomendando hoje na sua cidade e o que falta para ser a sua empresa.
      </p>

      <form
        onSubmit={enviarWhatsApp}
        noValidate
        className="mt-6 rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 md:p-8"
      >
        <div className="grid gap-4 md:grid-cols-2">
          {CAMPOS.map((campo) => (
            <div key={campo.name} className={campo.full ? "md:col-span-2" : undefined}>
              <label
                htmlFor={`diag-${campo.name}`}
                className="block text-[12.5px] font-medium text-white/70"
              >
                {campo.label}
              </label>
              {campo.textarea ? (
                <textarea
                  id={`diag-${campo.name}`}
                  name={campo.name}
                  rows={3}
                  maxLength={1000}
                  value={dados[campo.name]}
                  onChange={(e) => set(campo.name, e.target.value)}
                  placeholder={campo.placeholder}
                  aria-invalid={Boolean(erros[campo.name])}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-[14px] text-white/90 outline-none placeholder:text-white/65 focus:border-[#00FF88]/60"
                />
              ) : (
                <input
                  id={`diag-${campo.name}`}
                  name={campo.name}
                  type={campo.type ?? "text"}
                  maxLength={255}
                  value={dados[campo.name]}
                  onChange={(e) => set(campo.name, e.target.value)}
                  placeholder={campo.placeholder}
                  aria-invalid={Boolean(erros[campo.name])}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-[14px] text-white/90 outline-none placeholder:text-white/65 focus:border-[#00FF88]/60"
                />
              )}
              {erros[campo.name] && (
                <p role="alert" className="mt-1.5 text-[12px] text-[#FF6B6B]">
                  {erros[campo.name]}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00FF88] px-6 py-3 text-[14px] font-semibold text-black transition hover:scale-[1.03]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Enviar pelo WhatsApp
          </button>
          <button
            type="button"
            onClick={enviarEmail}
            className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-[14px] font-medium text-white/80 transition hover:border-[#00FF88]/50 hover:text-white"
          >
            Preferir por e-mail
          </button>
        </div>

        <p className="mt-4 text-[12px] text-white/65">
          Seus dados são usados apenas para o contato do diagnóstico. Nada é publicado nem
          compartilhado.
        </p>

        {enviado && (
          <div className="mt-4 rounded-2xl border border-[#00FF88]/30 bg-[#00FF88]/[0.05] p-4">
            <p className="text-[12.5px] text-[#00FF88]">
              Pronto! Se a janela não abrir, verifique o bloqueador de pop-ups do navegador.
            </p>
            <p className="mt-2 text-[13px] text-white/75">
              Baixe agora o seu Diagnóstico Grátis em PDF, com as principais oportunidades e as
              recomendações para {dadosEnviados?.cidade || "sua cidade"}.
            </p>
            <button
              type="button"
              onClick={baixarPdf}
              disabled={gerandoPdf}
              className="mt-3 inline-flex items-center justify-center rounded-full bg-[#00FF88] px-6 py-3 text-[14px] font-semibold text-black transition hover:scale-[1.03] disabled:opacity-60"
            >
              {gerandoPdf ? "Gerando PDF…" : "Baixar diagnóstico em PDF"}
            </button>
          </div>
        )}
      </form>
    </section>
  );
}
