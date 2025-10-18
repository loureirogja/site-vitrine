import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Mic, Video, Megaphone, GraduationCap, Briefcase, PenTool, ArrowRight, PlayCircle } from "lucide-react";

export default function App() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const name = form.get("name");
    const email = form.get("email");
    const message = form.get("message");
    const subject = encodeURIComponent(`Solicitação de proposta — ${name}`);
    const body = encodeURIComponent(`Nome: ${name}%0AEmail: ${email}%0A%0A${message}`);
    window.location.href = `mailto:contato@rodrigoloureiro.pro?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-800">
      <Header />
      <main className="max-w-6xl mx-auto px-6 pt-24">
        <Hero />
        <ValueProps />
        <Logos />
        <Servicos />
        <Processo />
        <Portfolio />
        <Depoimentos />
        <Sobre />
        <CTA />
        <Contato onSubmit={handleSubmit} />
        <Footer />
      </main>
    </div>
  );
}

function Header() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur bg-white/70 border-b border-slate-200/60">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center font-bold shadow-sm">RL</div>
          <div>
            <h1 className="text-base font-semibold tracking-tight">Rodrigo Loureiro</h1>
            <p className="text-xs text-slate-500">Host • Apresentador • Comunicação</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 text-sm text-slate-600">
          <a href="#servicos" className="hover:text-slate-900">Serviços</a>
          <a href="#portfolio" className="hover:text-slate-900">Portfólio</a>
          <a href="#depoimentos" className="hover:text-slate-900">Depoimentos</a>
          <a href="#sobre" className="hover:text-slate-900">Sobre</a>
          <a href="#contato" className="hover:text-slate-900">Contato</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="grid md:grid-cols-2 gap-8 items-center py-10 md:py-14">
      <motion.div initial={{ x: -20, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-amber-50 text-amber-700 border border-amber-100">Disponível para projetos e campanhas</span>
        <h2 className="mt-3 text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight">Apresentador, Host e Consultor de Comunicação para marcas</h2>
        <p className="mt-4 text-slate-600">Eu ajudo empresas a comunicar com clareza: apresento vídeos e podcasts, conduzo entrevistas executivas, crio branded content e preparo porta-vozes com media training. Vitrine focada em resultados — para lançamentos, campanhas e projetos especiais.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#contato" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-600 text-white font-semibold shadow hover:bg-amber-700 transition">Solicitar proposta <ArrowRight className="w-4 h-4"/></a>
          <a href="#portfolio" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-200 text-slate-700 hover:shadow-sm transition">Ver trabalhos <PlayCircle className="w-4 h-4"/></a>
        </div>
      </motion.div>

      <motion.div initial={{ scale: 0.98, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="order-first md:order-last">
        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200"/>
          <div className="absolute inset-0 grid place-items-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-28 h-28 rounded-full bg-slate-300/70 border border-white/60 shadow-inner"/>
              <div className="text-slate-500 text-sm">Substitua por sua foto/thumbnail</div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function ValueProps() {
  const items = [
    { icon: <Megaphone />, title: "Mensagem clara", desc: "Entrevistas e scripts objetivos que valorizam a narrativa da marca." },
    { icon: <Briefcase />, title: "B2B e corporativo", desc: "Tom profissional, aderência a compliance e alinhamento com marketing e PR." },
    { icon: <GraduationCap />, title: "Media training prático", desc: "Preparação de porta-vozes com foco em perguntas difíceis e câmera." },
  ];
  return (
    <section className="py-6">
      <div className="grid sm:grid-cols-3 gap-4">
        {items.map((i, idx) => (
          <motion.div key={idx} className="p-5 bg-white rounded-2xl shadow hover:shadow-lg transition border border-slate-100" initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-start gap-3">
              <div className="mt-1 text-amber-600">{i.icon}</div>
              <div>
                <div className="font-semibold">{i.title}</div>
                <div className="text-sm text-slate-600">{i.desc}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Logos() {
  return (
    <section className="py-6">
      <div className="text-sm text-slate-500">Marcas & projetos (seleção)</div>
      <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 items-center">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-10 bg-slate-100 rounded-xl border border-slate-200 grid place-items-center text-slate-400 text-xs tracking-wide">LOGO</div>
        ))}
      </div>
    </section>
  );
}

function Servicos() {
  const cards = [
    { icon: <Mic />, title: "Host / Apresentação de Eventos e Lives", desc: "Condução de talks, painéis e lives corporativas. Roteiro, mediação e tempo de palco com foco em mensagem e timing." },
    { icon: <Video />, title: "Apresentação de Vídeos & Podcasts", desc: "Âncora e entrevistador para vídeos institucionais, séries, podcasts de marca e conteúdos internos." },
    { icon: <Megaphone />, title: "Produção de Branded Content", desc: "Concepção de pautas, entrevistas e roteiros alinhados a objetivos de marca e performance." },
    { icon: <GraduationCap />, title: "Media Training", desc: "Workshops e simulações de entrevistas para diretoria e times, com feedback aplicável imediatamente." },
    { icon: <Briefcase />, title: "Consultoria de Comunicação", desc: "Planejamento editorial, posicionamento, storytelling e apoio a PR/Comms em campanhas ou lançamentos." },
    { icon: <PenTool />, title: "Roteiro & Entrevistas Executivas", desc: "Briefings, perguntas de alta qualidade e condução de entrevistas com executivos e porta-vozes." },
  ];
  return (
    <section id="servicos" className="py-10">
      <h3 className="text-2xl font-bold">Serviços</h3>
      <p className="mt-2 text-slate-600">Projetos fechados por job ou pacotes mensais. Atuação remota ou on-site conforme necessidade.</p>
      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((c, idx) => (
          <div key={idx} className="p-6 bg-white rounded-2xl shadow border border-slate-100 hover:-translate-y-0.5 hover:shadow-xl transition">
            <div className="flex items-center gap-3 text-amber-600">{c.icon}<h4 className="font-semibold text-slate-900">{c.title}</h4></div>
            <p className="mt-3 text-sm text-slate-600">{c.desc}</p>
            <div className="mt-4">
              <a href="#contato" className="inline-flex items-center gap-1 text-sm font-medium text-amber-700 hover:underline">Solicitar escopo <ArrowRight className="w-4 h-4"/></a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Processo() {
  const steps = [
    { title: "Briefing", desc: "Alinhamento de objetivos, público e mensagem-chave." },
    { title: "Proposta", desc: "Escopo, entregáveis, cronograma e orçamento." },
    { title: "Roteiro/Pauta", desc: "Script e estrutura, revisão com o cliente." },
    { title: "Produção", desc: "Gravação/entrevista/apresentação e coordenação de time." },
    { title: "Entrega", desc: "Revisões finais, arquivos e de-brief." },
  ];
  return (
    <section className="py-8">
      <h3 className="text-2xl font-bold">Como trabalho</h3>
      <div className="mt-6 grid md:grid-cols-5 gap-4">
        {steps.map((s, i) => (
          <div key={i} className="p-5 bg-white rounded-2xl shadow border border-slate-100">
            <div className="text-xs font-semibold text-amber-700">{String(i+1).padStart(2, '0')}</div>
            <div className="mt-1 font-medium">{s.title}</div>
            <div className="text-sm text-slate-600">{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section id="portfolio" className="py-10">
      <h3 className="text-2xl font-bold">Portfólio (seleção)</h3>
      <p className="mt-2 text-slate-600">Alguns formatos que costumo liderar — substitua pelos seus cases e links.</p>
      <div className="mt-6 grid md:grid-cols-3 gap-6">
        {["Podcast corporativo", "Série de entrevistas", "Vídeo institucional"].map((label, i) => (
          <div key={i} className="group bg-white rounded-2xl shadow overflow-hidden border border-slate-100 hover:shadow-xl transition">
            <div className="relative aspect-video bg-slate-100 grid place-items-center text-slate-400">
              <div>Thumb / Link</div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition grid place-items-center">
                <span className="px-3 py-1 rounded-full bg-amber-600 text-white text-xs">Ver case</span>
              </div>
            </div>
            <div className="p-4">
              <div className="font-semibold">{label}</div>
              <div className="text-sm text-slate-600">Descrição breve do objetivo e resultado.</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Depoimentos() {
  const quotes = [
    { q: "Apresentação segura e domínio de pauta. Entregou exatamente a mensagem que precisávamos.", a: "Diretora de Marketing, setor B2B" },
    { q: "Excelente condução de entrevistas com C-level, fluidez e objetividade.", a: "Head de Comunicação, empresa de tecnologia" },
  ];
  return (
    <section id="depoimentos" className="py-10">
      <h3 className="text-2xl font-bold">Depoimentos</h3>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        {quotes.map((d, i) => (
          <div key={i} className="p-6 bg-white rounded-2xl shadow border border-slate-100">
            <p className="text-slate-700 italic">“{d.q}”</p>
            <div className="mt-3 text-sm text-slate-500">— {d.a}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Sobre() {
  return (
    <section id="sobre" className="py-10">
      <h3 className="text-2xl font-bold">Sobre</h3>
      <p className="mt-4 text-slate-600">Sou jornalista e empreendedor. Trabalho como host, apresentador e consultor de comunicação para marcas que precisam transformar pautas complexas em mensagens claras. Minha atuação combina apuração jornalística, condução de entrevistas executivas e foco em resultados de negócio.</p>
      <ul className="mt-4 text-slate-600 list-disc pl-5">
        <li>Experiência com entrevistas, podcasts e séries de vídeos corporativos;</li>
        <li>Alinhamento próximo a marketing/PR e times de liderança;</li>
        <li>Postura profissional, prazos e entrega consistente.</li>
      </ul>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-10">
      <div className="p-8 rounded-2xl text-white bg-gradient-to-r from-slate-900 to-amber-700 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="text-xl font-semibold">Pronto para o próximo projeto?</div>
          <div className="text-sm text-slate-200">Envie o briefing e retorno com proposta de trabalho.</div>
        </div>
        <a href="#contato" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-slate-900 font-semibold shadow hover:shadow-md transition">Falar comigo <ArrowRight className="w-4 h-4"/></a>
      </div>
    </section>
  );
}

function Contato({ onSubmit }) {
  return (
    <section id="contato" className="py-10">
      <h3 className="text-2xl font-bold">Contato</h3>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <form onSubmit={onSubmit} className="space-y-4 bg-white p-6 rounded-2xl shadow border border-slate-100">
          <div>
            <label className="block text-sm font-medium text-slate-700">Nome</label>
            <input name="name" required className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600/30" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Email</label>
            <input name="email" type="email" required className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600/30" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Mensagem</label>
            <textarea name="message" rows={4} required className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600/30" />
          </div>
          <div className="flex items-center justify-end">
            <button type="submit" className="px-5 py-3 rounded-xl bg-amber-600 text-white font-semibold hover:bg-amber-700 transition">Solicitar proposta</button>
          </div>
        </form>

        <div className="bg-white p-6 rounded-2xl shadow border border-slate-100 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <Mail className="text-amber-600" />
            <div>
              <div className="text-sm font-medium">Email</div>
              <div className="text-sm text-slate-500">contato@rodrigoloureiro.pro</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="text-amber-600" />
            <div>
              <div className="text-sm font-medium">Telefone</div>
              <div className="text-sm text-slate-500">(11) 9XXXX-XXXX</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="text-amber-600" />
            <div>
              <div className="text-sm font-medium">Local</div>
              <div className="text-sm text-slate-500">São Paulo, BR</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 text-center text-sm text-slate-500">
      © {new Date().getFullYear()} Rodrigo Loureiro — Vitrine profissional
    </footer>
  );
}
