import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    meta: [
      { title: "Política de Privacidade | Dra. Joelma Amaral" },
      { name: "description", content: "Política de Privacidade e proteção de dados pessoais da Dra. Joelma Amaral, dermatologista em Nova Serrana – MG." },
    ],
    links: [{ rel: "canonical", href: "/politica-de-privacidade" }],
  }),
  component: PoliticaPrivacidade,
});

function PoliticaPrivacidade() {
  return (
    <div className="min-h-screen bg-cream text-cocoa">
      <header className="border-b border-border bg-cream/90 backdrop-blur sticky top-0 z-20">
        <div className="mx-auto max-w-4xl px-5 lg:px-8 py-5 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-bronze hover:text-cocoa transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Voltar ao site
          </Link>
          <span className="serif text-bronze text-lg">Dra. Joelma Amaral</span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 lg:px-8 py-16 md:py-24">
        <span className="text-[11px] tracking-[0.3em] uppercase text-bronze">Documento Legal</span>
        <h1 className="mt-3 serif text-4xl md:text-5xl text-cocoa text-balance">
          Política de Privacidade
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Última atualização:{" "}
          {new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })}
        </p>

        <div className="prose prose-stone mt-10 space-y-8 text-cocoa/85 leading-relaxed">
          <section>
            <p>
              A <strong>Dra. Joelma Amaral</strong> (CRM 57409 MG), com consultório no Edifício Royal Office,
              R. Prudente de Morais — Jardim do Lago, Nova Serrana – MG, valoriza a sua privacidade e está
              comprometida com a proteção dos seus dados pessoais, em conformidade com a Lei Geral de Proteção
              de Dados (Lei nº 13.709/2018 — LGPD).
            </p>
          </section>

          <section>
            <h2 className="serif text-2xl text-cocoa mt-8 mb-3">1. Dados que coletamos</h2>
            <p>Podemos coletar os seguintes dados pessoais:</p>
            <ul className="list-disc pl-6 mt-3 space-y-1">
              <li>Nome completo, telefone, e-mail e data de nascimento</li>
              <li>Informações de saúde necessárias para o atendimento médico</li>
              <li>Histórico clínico e fotografias clínicas (com consentimento expresso)</li>
              <li>Dados de navegação no site (cookies, IP, páginas acessadas)</li>
            </ul>
          </section>

          <section>
            <h2 className="serif text-2xl text-cocoa mt-8 mb-3">2. Finalidades do tratamento</h2>
            <p>Utilizamos seus dados para:</p>
            <ul className="list-disc pl-6 mt-3 space-y-1">
              <li>Prestação de serviços médicos e atendimento personalizado</li>
              <li>Agendamento, confirmação e lembretes de consulta</li>
              <li>Cumprimento de obrigações legais e regulatórias (CFM, ANVISA)</li>
              <li>Comunicações sobre seus tratamentos e cuidados pós-procedimento</li>
              <li>Aprimoramento dos serviços e experiência do site</li>
            </ul>
          </section>

          <section>
            <h2 className="serif text-2xl text-cocoa mt-8 mb-3">3. Base legal</h2>
            <p>
              O tratamento dos seus dados se baseia em: execução de contrato (atendimento médico),
              cumprimento de obrigação legal, consentimento (em casos específicos, como fotografias clínicas)
              e legítimo interesse (melhoria de serviços e prevenção a fraudes).
            </p>
          </section>

          <section>
            <h2 className="serif text-2xl text-cocoa mt-8 mb-3">4. Compartilhamento de dados</h2>
            <p>
              Seus dados <strong>não são vendidos</strong> nem compartilhados para fins comerciais.
              Podem ser compartilhados apenas com:
            </p>
            <ul className="list-disc pl-6 mt-3 space-y-1">
              <li>Profissionais e laboratórios envolvidos no seu tratamento</li>
              <li>Autoridades públicas, quando exigido por lei</li>
              <li>Prestadores de serviço de tecnologia que processam dados em nosso nome, sempre sob contrato de confidencialidade</li>
            </ul>
          </section>

          <section>
            <h2 className="serif text-2xl text-cocoa mt-8 mb-3">5. Sigilo médico</h2>
            <p>
              Todas as informações relacionadas ao seu atendimento médico são protegidas pelo sigilo profissional,
              conforme o Código de Ética Médica do Conselho Federal de Medicina.
            </p>
          </section>

          <section>
            <h2 className="serif text-2xl text-cocoa mt-8 mb-3">6. Seus direitos como titular</h2>
            <p>De acordo com a LGPD, você pode a qualquer momento solicitar:</p>
            <ul className="list-disc pl-6 mt-3 space-y-1">
              <li>Confirmação da existência de tratamento dos seus dados</li>
              <li>Acesso aos seus dados</li>
              <li>Correção de dados incompletos, inexatos ou desatualizados</li>
              <li>Anonimização, bloqueio ou eliminação de dados desnecessários</li>
              <li>Portabilidade dos dados</li>
              <li>Revogação do consentimento</li>
            </ul>
          </section>

          <section>
            <h2 className="serif text-2xl text-cocoa mt-8 mb-3">7. Cookies</h2>
            <p>
              Utilizamos cookies para garantir o funcionamento do site, medir audiência e melhorar a experiência.
              Você pode gerenciá-los nas configurações do seu navegador.
            </p>
          </section>

          <section>
            <h2 className="serif text-2xl text-cocoa mt-8 mb-3">8. Segurança da informação</h2>
            <p>
              Adotamos medidas técnicas e administrativas para proteger os seus dados contra acessos
              não autorizados, perda, alteração ou destruição.
            </p>
          </section>

          <section>
            <h2 className="serif text-2xl text-cocoa mt-8 mb-3">9. Retenção</h2>
            <p>
              Prontuários médicos são mantidos pelo prazo mínimo previsto na legislação (20 anos, conforme
              Resolução CFM nº 1.821/2007). Demais dados são mantidos pelo tempo necessário às finalidades descritas.
            </p>
          </section>

          <section>
            <h2 className="serif text-2xl text-cocoa mt-8 mb-3">10. Contato (Encarregado de Dados)</h2>
            <p>Para exercer seus direitos ou esclarecer dúvidas sobre esta Política, entre em contato:</p>
            <ul className="list-none pl-0 mt-3 space-y-1">
              <li><strong>Telefone / WhatsApp:</strong> (37) 99173-1000</li>
              <li><strong>Endereço:</strong> Edifício Royal Office, R. Prudente de Morais — Jardim do Lago, Nova Serrana – MG</li>
            </ul>
          </section>

          <section>
            <h2 className="serif text-2xl text-cocoa mt-8 mb-3">11. Alterações</h2>
            <p>
              Esta Política pode ser atualizada periodicamente. A versão vigente estará sempre disponível
              nesta página, com a data da última atualização indicada acima.
            </p>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-border">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-bronze hover:text-cocoa">
            <ArrowLeft className="h-4 w-4" />
            Voltar à página inicial
          </Link>
        </div>
      </main>
    </div>
  );
}
