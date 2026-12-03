import * as zr from "react";
import { jsx as p, jsxs as S } from "react/jsx-runtime";
import { ChevronDown as wr } from "lucide-react";

import { HOME_FAQS } from "@/data/faq-home";



function FaqSection() {
  const [n, r] = zr.useState<number | null>(0);
  return S("section", {
    id: "faq",
    className: "max-w-[900px] mx-auto px-5 md:px-8 py-20 md:py-28",
    children: [
      S("div", {
        className: "text-center mb-10",
        children: [
          p("div", {
            className: "text-[11px] tracking-[0.2em] uppercase text-[#D4AF37] mb-3",
            children: "Dúvidas Frequentes",
          }),
          p("h2", {
            className: "serif text-[32px] md:text-[44px]",
            children: "Perguntas que todo empresário faz",
          }),
        ],
      }),
      p("div", {
        className: "space-y-3",
        children: HOME_FAQS.map((o, i) =>
          S(
            "div",
            {
              className: "rounded-[14px] bg-[#111] border border-white/[0.06] overflow-hidden",
              children: [
                S("button", {
                  onClick: () => r(n === i ? null : i),
                  className: "w-full flex items-center justify-between gap-4 px-6 py-5 text-left",
                  children: [
                    p("span", { className: "text-[15px] font-medium", children: o.q }),
                    p(wr, {
                      className: `w-5 h-5 text-white/65 transition-transform ${n === i ? "rotate-180" : ""}`,
                    }),
                  ],
                }),
                n === i &&
                  p("div", {
                    className:
                      "px-6 pb-6 text-[13.5px] leading-relaxed text-white/60 border-t border-white/[0.06] pt-4",
                    children: o.a,
                  }),
              ],
            },
            i,
          ),
        ),
      }),
    ],
  });
}

export default FaqSection;
