import treatLaser from "@/assets/treat-laser.jpg";
import treatBotox from "@/assets/treat-botox.jpg";
import treatUltra from "@/assets/treat-ultraformer.jpg";
import treatIntima from "@/assets/treat-intima.jpg";
import treatDaycare from "@/assets/treat-daycare.jpg";
import treatPdo from "@/assets/treat-pdo.jpg";
import syringeAsset from "@/assets/joelma-syringe.asset.json";

export interface FAQ {
  q: string;
  a: string;
}

export interface Treatment {
  slug: string;
  title: string;
  shortDesc: string;
  icon: "syringe" | "sparkles" | "zap" | "crown" | "stethoscope" | "heart";
  img: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  benefits: string[];
  howItWorks: string;
  indications: string[];
  duration: string;
  faq: FAQ[];
}

export const TREATMENTS: Treatment[] = [
  {
    slug: "botox",
    title: "Botox (Toxina Botulínica)",
    shortDesc: "Suavização de linhas de expressão com resultado natural e elegante.",
    icon: "syringe",
    img: treatBotox,
    seoTitle: "Botox em Nova Serrana – MG | Dra. Joelma Amaral",
    seoDescription:
      "Aplicação de toxina botulínica com resultado natural e elegante em Nova Serrana – MG. Suavize rugas de expressão preservando sua identidade.",
    intro:
      "A toxina botulínica é o tratamento estético mais realizado no mundo. Quando aplicada por um médico dermatologista experiente, suaviza linhas de expressão preservando a naturalidade dos movimentos faciais.",
    benefits: [
      "Suavização de rugas dinâmicas (testa, glabela e pés de galinha)",
      "Efeito lifting sutil de sobrancelhas e contorno",
      "Resultado natural, sem aparência congelada",
      "Procedimento rápido e praticamente indolor",
    ],
    howItWorks:
      "Após avaliação personalizada do seu padrão de expressão, a Dra. Joelma realiza microaplicações nos pontos estratégicos para relaxar a musculatura na medida certa. O efeito começa em 3–5 dias e atinge resultado completo em 15 dias.",
    indications: [
      "Rugas de expressão na testa, glabela e olhos",
      "Sorriso gengival",
      "Bruxismo e hipertrofia do masseter",
      "Hiperidrose (suor excessivo) axilar",
    ],
    duration: "Resultado dura, em média, de 4 a 6 meses",
    faq: [
      {
        q: "O botox deixa o rosto sem expressão?",
        a: "Não. A técnica respeitosa da Dra. Joelma preserva a naturalidade, suavizando rugas sem congelar movimentos importantes da face.",
      },
      {
        q: "Quanto tempo dura o efeito?",
        a: "Em média 4 a 6 meses. Com aplicações regulares, o músculo se acostuma e o efeito tende a durar mais a cada sessão.",
      },
      {
        q: "Tem efeitos colaterais?",
        a: "Quando aplicado por médico especialista, é extremamente seguro. Pequenos hematomas no local podem ocorrer e desaparecem em poucos dias.",
      },
      {
        q: "A partir de qual idade posso fazer?",
        a: "Indicado a partir dos 25–30 anos, quando começam a aparecer as primeiras rugas dinâmicas. A avaliação é sempre individual.",
      },
    ],
  },
  {
    slug: "preenchimento-facial",
    title: "Preenchimento Facial",
    shortDesc: "Restauração de volume e contorno com ácido hialurônico premium.",
    icon: "sparkles",
    img: syringeAsset.url,
    seoTitle: "Preenchimento Facial com Ácido Hialurônico | Dra. Joelma Amaral",
    seoDescription:
      "Restauração de volume, contorno e harmonia facial com ácido hialurônico premium em Nova Serrana – MG. Resultado natural por médico dermatologista.",
    intro:
      "O preenchimento com ácido hialurônico repõe volumes perdidos, harmoniza contornos e devolve hidratação profunda à pele, com resultado imediato e natural.",
    benefits: [
      "Restauração de volume em maçãs do rosto, têmporas e mento",
      "Definição do contorno mandibular",
      "Suavização de olheiras e bigode chinês",
      "Hidratação profunda e luminosidade",
    ],
    howItWorks:
      "Após análise facial individualizada, são aplicados pequenos volumes de ácido hialurônico em pontos estratégicos, sempre buscando harmonia e proporção. Utilizamos produtos premium aprovados pela ANVISA.",
    indications: [
      "Perda de volume facial pela idade",
      "Olheiras profundas",
      "Sulcos nasogenianos e bigode chinês",
      "Contorno mandibular pouco definido",
      "Lábios sem volume ou contorno",
    ],
    duration: "Resultado dura de 12 a 18 meses, dependendo do produto e da região",
    faq: [
      {
        q: "Dói para fazer?",
        a: "O desconforto é mínimo. Usamos anestésico tópico e os produtos já contêm anestésico em sua fórmula.",
      },
      {
        q: "O preenchimento é reversível?",
        a: "Sim. O ácido hialurônico pode ser dissolvido com uma enzima específica (hialuronidase) se necessário.",
      },
      {
        q: "Vou ficar com o rosto inchado?",
        a: "Pode haver leve edema nas primeiras 24–72h. O resultado final é apreciado após 15 dias.",
      },
      {
        q: "Quando posso voltar às atividades?",
        a: "Imediatamente. Recomendamos apenas evitar exercícios intensos e sauna nas primeiras 24h.",
      },
    ],
  },
  {
    slug: "ultraformer-mpt",
    title: "Ultraformer MPT",
    shortDesc: "Lifting facial sem cirurgia com tecnologia HIFU de última geração.",
    icon: "zap",
    img: treatUltra,
    seoTitle: "Ultraformer MPT — Lifting sem Cirurgia | Dra. Joelma Amaral",
    seoDescription:
      "Ultraformer MPT em Nova Serrana – MG. Lifting facial não cirúrgico com tecnologia HIFU para flacidez, contorno e firmeza da pele.",
    intro:
      "O Ultraformer MPT é a tecnologia HIFU mais avançada para lifting facial não cirúrgico. Estimula colágeno em camadas profundas para resultados duradouros de firmeza e sustentação.",
    benefits: [
      "Lifting facial e cervical sem cirurgia",
      "Estímulo profundo de colágeno e elastina",
      "Redução da flacidez e papada",
      "Sem cortes, sem cicatrizes, sem afastamento",
    ],
    howItWorks:
      "Ondas de ultrassom microfocadas atingem precisamente as camadas profundas da pele (SMAS), o mesmo plano trabalhado em um lifting cirúrgico. O estímulo de colágeno acontece de forma progressiva ao longo de 90 dias.",
    indications: [
      "Flacidez facial e cervical",
      "Contorno mandibular pouco definido",
      "Papada e bigode chinês",
      "Pálpebras caídas",
      "Pacientes que não desejam cirurgia",
    ],
    duration: "Resultado evolutivo por 90 dias, com efeito de 12 a 18 meses",
    faq: [
      {
        q: "Dói durante a aplicação?",
        a: "Há sensibilidade durante o procedimento, controlada com anestésico tópico. A maioria das pacientes considera totalmente tolerável.",
      },
      {
        q: "Em quanto tempo vejo resultado?",
        a: "Há um efeito imediato de firmeza, mas o resultado completo aparece entre 60 e 90 dias com o novo colágeno.",
      },
      {
        q: "Posso voltar à rotina no mesmo dia?",
        a: "Sim. Não há afastamento social. Pode haver leve vermelhidão que desaparece em poucas horas.",
      },
      {
        q: "Substitui o lifting cirúrgico?",
        a: "Em casos de flacidez leve a moderada, sim. Em flacidez severa, é uma excelente alternativa ou complemento.",
      },
    ],
  },
  {
    slug: "laser-fotorrejuvenescimento",
    title: "Laser & Fotorrejuvenescimento",
    shortDesc: "Tratamento de manchas, acne e renovação celular profunda.",
    icon: "crown",
    img: treatLaser,
    seoTitle: "Laser e Fotorrejuvenescimento Facial | Dra. Joelma Amaral",
    seoDescription:
      "Tratamentos a laser para manchas, melasma, acne, poros e rejuvenescimento da pele em Nova Serrana – MG. Tecnologia de última geração.",
    intro:
      "Tratamentos a laser e luz intensa pulsada são padrão-ouro para tratar manchas, melhorar textura da pele, controlar acne e estimular renovação celular profunda.",
    benefits: [
      "Clareamento de manchas e melasma",
      "Melhora da textura e poros dilatados",
      "Controle da acne e cicatrizes",
      "Estímulo de colágeno e luminosidade",
    ],
    howItWorks:
      "Após avaliação dermatológica completa, escolhemos a tecnologia ideal (laser fracionado, Q-Switched, luz intensa pulsada) para o seu tipo de pele e objetivo. Os protocolos são realizados em sessões periódicas.",
    indications: [
      "Manchas solares e melasma",
      "Pele com poros dilatados",
      "Acne ativa e cicatrizes",
      "Vasinhos faciais e rosácea",
      "Rejuvenescimento global da pele",
    ],
    duration: "Protocolos de 3 a 6 sessões, com manutenção anual",
    faq: [
      {
        q: "O laser pode ser feito em qualquer época do ano?",
        a: "Alguns lasers podem ser feitos o ano todo. Outros, mais profundos, têm melhor resultado no outono e inverno. A Dra. Joelma orienta o melhor momento.",
      },
      {
        q: "Quantas sessões preciso?",
        a: "Depende do objetivo. Em média, de 3 a 6 sessões espaçadas mensalmente.",
      },
      {
        q: "Preciso ficar afastada do sol?",
        a: "Sim. O uso de protetor solar FPS 50+ é obrigatório, e exposição direta deve ser evitada por 30 dias.",
      },
      {
        q: "Funciona para melasma?",
        a: "Sim, dentro de um protocolo completo que inclui clareadores tópicos e fotoproteção rigorosa.",
      },
    ],
  },
  {
    slug: "fios-de-pdo",
    title: "Fios de PDO",
    shortDesc: "Bioestimulação e sustentação para um efeito lifting imediato.",
    icon: "sparkles",
    img: treatPdo,
    seoTitle: "Fios de PDO — Lifting com Fios | Dra. Joelma Amaral",
    seoDescription:
      "Fios de PDO para lifting facial, sustentação e bioestimulação de colágeno em Nova Serrana – MG. Resultado imediato com tempo de recuperação reduzido.",
    intro:
      "Os fios de PDO (polidioxanona) são reabsorvíveis e atuam de duas formas: efeito mecânico de lifting imediato e estímulo progressivo de colágeno por até 18 meses.",
    benefits: [
      "Efeito lifting imediato",
      "Estímulo de colágeno por até 18 meses",
      "Definição do contorno mandibular e malar",
      "Procedimento ambulatorial, sem cortes",
    ],
    howItWorks:
      "Sob anestesia local, os fios são inseridos com microcânulas em planos específicos da pele. Há fios de sustentação (com pontinhos) e fios bioestimuladores (lisos), escolhidos conforme o objetivo de cada paciente.",
    indications: [
      "Flacidez facial leve a moderada",
      "Contorno mandibular pouco definido",
      "Sulcos pronunciados",
      "Sobrancelhas caídas",
      "Pacientes que querem resultado rápido sem cirurgia",
    ],
    duration: "Efeito mecânico imediato; bioestimulação dura de 12 a 18 meses",
    faq: [
      {
        q: "É um procedimento doloroso?",
        a: "Não. É feito com anestesia local e a sensibilidade é controlada confortavelmente.",
      },
      {
        q: "Quanto tempo de recuperação?",
        a: "Pode haver leve edema e hematomas por 5 a 7 dias. Retorno às atividades normais é praticamente imediato.",
      },
      {
        q: "Os fios desaparecem?",
        a: "Sim. São absorvidos pelo organismo em 6 a 8 meses, mas o estímulo de colágeno permanece por muito mais tempo.",
      },
      {
        q: "Substitui o lifting cirúrgico?",
        a: "Em flacidez leve a moderada, oferece excelente resultado. Em casos avançados, a cirurgia ainda é o padrão-ouro.",
      },
    ],
  },
  {
    slug: "dermatologia-clinica",
    title: "Dermatologia Clínica",
    shortDesc: "Diagnóstico e tratamento médico para a saúde da sua pele e cabelo.",
    icon: "stethoscope",
    img: treatDaycare,
    seoTitle: "Dermatologia Clínica em Nova Serrana | Dra. Joelma Amaral",
    seoDescription:
      "Consulta dermatológica completa para acne, queda capilar, alergias, doenças da pele, mapeamento de pintas e prevenção do câncer de pele.",
    intro:
      "A dermatologia clínica é a base de uma pele saudável. Diagnóstico e tratamento médico para todas as condições da pele, cabelo e unhas — incluindo prevenção do câncer de pele.",
    benefits: [
      "Diagnóstico médico especializado",
      "Tratamento de doenças da pele, cabelo e unhas",
      "Prevenção e rastreio do câncer de pele",
      "Acompanhamento contínuo personalizado",
    ],
    howItWorks:
      "Na consulta, é feita uma anamnese completa, exame dermatológico e, quando necessário, dermatoscopia. O plano terapêutico inclui medicamentos, procedimentos e orientações de cuidado domiciliar.",
    indications: [
      "Acne e marcas pós-acne",
      "Queda de cabelo (alopecias)",
      "Manchas e melasma",
      "Mapeamento de pintas e prevenção de câncer",
      "Alergias, dermatites e psoríase",
      "Doenças das unhas",
    ],
    duration: "Consulta com acompanhamento conforme cada caso",
    faq: [
      {
        q: "Preciso de encaminhamento?",
        a: "Não. Você pode agendar consulta diretamente.",
      },
      {
        q: "Atende convênio?",
        a: "Os atendimentos são particulares. Emitimos nota fiscal para reembolso conforme regras do seu plano.",
      },
      {
        q: "É necessário fazer exames antes?",
        a: "Não. Os exames, quando indicados, são solicitados na própria consulta.",
      },
      {
        q: "Crianças são atendidas?",
        a: "Sim. A Dra. Joelma atende adolescentes e adultos. Para crianças menores, recomendamos um dermatologista pediátrico.",
      },
    ],
  },
];

export const HOME_FAQ: FAQ[] = [
  {
    q: "Como é a primeira consulta com a Dra. Joelma?",
    a: "É uma avaliação dermatológica completa. Conversamos sobre sua história, objetivos e preocupações, fazemos exame da pele e desenhamos juntas um plano de cuidado individualizado.",
  },
  {
    q: "Quanto tempo dura uma sessão?",
    a: "Depende do procedimento. Aplicações de botox levam cerca de 30 minutos; preenchimento, 45 a 60 minutos; Ultraformer MPT, 60 a 90 minutos. Reservamos tempo adequado para você não se sentir apressada.",
  },
  {
    q: "Os tratamentos são seguros?",
    a: "Sim. Todos os procedimentos são realizados por médica dermatologista (CRM 57409 MG), com produtos aprovados pela ANVISA e protocolos validados cientificamente.",
  },
  {
    q: "Como funciona o agendamento?",
    a: "Pelo WhatsApp (37) 99173-1000 nossa equipe agenda sua consulta no horário que funciona para você. Atendemos de segunda a sexta das 09h às 19h e aos sábados sob agenda.",
  },
  {
    q: "Vocês atendem pacientes de outras cidades?",
    a: "Sim. Recebemos pacientes de toda a região do Centro-Oeste mineiro. Quando possível, concentramos os procedimentos para otimizar a sua viagem.",
  },
  {
    q: "Como é o Day Care Laviaan?",
    a: "Uma experiência exclusiva de um dia inteiro dedicado a você, combinando protocolos faciais, corporais e íntimos em ambiente premium. As vagas são limitadas por mês.",
  },
];
