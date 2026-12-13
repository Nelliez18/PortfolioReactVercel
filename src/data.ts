export interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  longDescription: string[]
  tags: string[]
  category: "systems" | "web" | "research" | "embedded"
  year: string
  status: "Concluído" | "Em Andamento" | "Pesquisa"
  group: string
  highlights: string[]
  links: { github?: string; demo?: string; paper?: string }
  featured: boolean
}

export const projects: Project[] = [
  {
    id: "grupo-sao-paulo",
    title: "Plataforma Grupo São Paulo",
    subtitle: "Sistema integrado de gestão e locação de espaços imobiliários",
    description:
      "Plataforma inteligente para centralizar dados, automatizar fluxos operacionais e melhorar a experiência de clientes e gestores no setor imobiliário, desenvolvida como desafio do 1º período.",
    longDescription: [
      "A análise realizada ao longo deste pré-projeto evidenciou a necessidade de modernização dos processos de gestão e locação de espaços imobiliários do Grupo São Paulo, considerando os desafios identificados relacionados à descentralização das informações, lentidão no atendimento, falhas de comunicação e ausência de um sistema integrado para apoio à tomada de decisões.",
      "Diante desse cenário, foi proposta a criação de uma plataforma inteligente capaz de centralizar dados, automatizar fluxos operacionais e melhorar a experiência de clientes e gestores. A hipótese levantada indica que a implementação de uma solução digital integrada poderá aumentar a eficiência operacional, reduzir falhas humanas, otimizar o tempo de resposta às solicitações e ampliar as oportunidades de negócio por meio do uso estratégico de dados.",
      "Espera-se que os resultados obtidos com a implementação da plataforma tragam benefícios tanto para a empresa quanto para seus clientes, tornando o processo de locação mais ágil, seguro e transparente. O projeto reforça a importância da área de Análise e Desenvolvimento de Sistemas como agente de inovação e melhoria contínua nas organizações.",
    ],
    tags: ["Desenvolvimento Web", "Banco de Dados", "Análise de Sistemas", "UX/UI", "Gestão Imobiliária"],
    category: "web",
    year: "2026",
    status: "Concluído",
    group: "Grupo 15 · Desafio 1º Período",
    highlights: [
      "Centralização de dados e informações da empresa",
      "Automação de fluxos operacionais de locação",
      "Redução de falhas de comunicação entre setores",
      "Suporte à tomada de decisões com análise de dados",
    ],
    links: {},
    featured: true,
  },
  {
    id: "portal-trans-agua",
    title: "Portal Trans-Água",
    subtitle: "Plataforma digital integrada para a Transágua — líder em abastecimento de água no Maranhão",
    description:
      "Portal digital que centraliza informações e otimiza a comunicação entre setores da Transágua, projetando ganhos de até 30% em produtividade e 60% de redução no uso de planilhas.",
    longDescription: [
      "O desenvolvimento do Portal Trans-Água demonstrou que a digitalização de processos empresariais é não apenas viável, mas essencial para organizações que buscam manter sua competitividade em um mercado cada vez mais orientado pela eficiência operacional. A Transágua, como líder no segmento de abastecimento de água do Maranhão, tem a oportunidade de ampliar sua vantagem competitiva ao adotar uma plataforma digital integrada que centraliza informações e otimiza a comunicação entre setores.",
      "Os resultados projetados são de ganhos de produtividade de até 30%, melhoria de até 40% na comunicação e redução de até 60% no uso de planilhas, que reforçam o impacto positivo que o Portal Trans-Água pode gerar na rotina da empresa. A validação com empresas que já utilizam soluções semelhantes confirmou a pertinência das funcionalidades desenvolvidas e a aderência do sistema às necessidades reais do mercado.",
      "Para a equipe desenvolvedora, o projeto representou uma experiência significativa de integração entre teoria e prática, permitindo a aplicação de conhecimentos multidisciplinares em um contexto real. O Portal Trans-Água é, portanto, tanto um produto de valor concreto para a Trans-Água quanto para a área de desenvolvimento de sistemas.",
    ],
    tags: ["Desenvolvimento Web", "Banco de Dados", "Digitalização", "Gestão Empresarial", "Análise de Sistemas"],
    category: "web",
    year: "2026",
    status: "Concluído",
    group: "Grupo 7 · Desafio 1º Período",
    highlights: [
      "Ganhos de produtividade projetados em até 30%",
      "Melhoria de até 40% na comunicação entre setores",
      "Redução de até 60% no uso de planilhas",
      "Validado com empresas que adotaram soluções semelhantes",
    ],
    links: {},
    featured: true,
  },
]

export interface Skill {
  name: string
  level: number
  note?: string
}

export interface SkillCategory {
  label: string
  description: string
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    label: "Linguagens",
    description: "Linguagens de programação em aprendizado",
    skills: [
      { name: "Python", level: 32, note: "Básico" },
      { name: "Java", level: 22, note: "Básico" },
      { name: "React", level: 20, note: "Básico" },
    ],
  },
  {
    label: "Conceitos & Fundamentos",
    description: "Base teórica do curso de Engenharia da Computação",
    skills: [
      { name: "Lógica de Programação", level: 45 },
      { name: "Análise de Sistemas", level: 50 },
      { name: "Banco de Dados (teoria)", level: 35 },
      { name: "Engenharia de Software (teoria)", level: 38 },
    ],
  },
]

export const techIcons: { name: string; color: string }[] = [
  { name: "Python", color: "#a78bfa" },
  { name: "Lua / Luau", color: "#818cf8" },
  { name: "Análise de Sistemas", color: "#6366f1" },
  { name: "Banco de Dados", color: "#818cf8" },
  { name: "Desenvolvimento Web", color: "#7c3aed" },
  { name: "UX/UI", color: "#a78bfa" },
  { name: "Game Dev", color: "#6366f1" },
]
