/**
 * Conteúdo e configurações centrais do site Mulheres Plenas.
 * Edite este arquivo para atualizar contatos, textos, pilares e depoimentos
 * sem precisar alterar a estrutura visual das páginas.
 */

/**
 * Base pública do site, sempre com barras no início e no fim.
 * - Domínio próprio ou dev local: "/"
 * - GitHub Pages (projeto): "/nome-do-repositorio/"
 */
const basePath = (() => {
  const raw = import.meta.env.BASE_URL || '/';
  const withLeading = raw.startsWith('/') ? raw : `/${raw}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
})();

/** Origem pública do site, sem barra final (definida em astro.config.mjs via `site`). */
const siteUrl = (import.meta.env.SITE || 'https://alinealves.com.br').replace(
  /\/+$/,
  '',
);

export const site = {
  name: 'Mulheres Plenas',
  project: 'Projeto Despertar',
  founder: 'Pra. Aline Alves',
  founderShortName: 'Pra. Aline Alves',
  founderTitle: 'Pastora, terapeuta e mentora de mulheres',
  url: siteUrl,
  description:
    'Programa de transformação pessoal feminina fundamentado nos princípios cristãos, no relacionamento com Cristo e no reconhecimento da identidade e do propósito de cada mulher.',
  whatsapp: {
    /**
     * Número ainda não fornecido.
     * Quando receber, preencha apenas com dígitos, no formato internacional:
     * exemplo: '5562999999999' (55 = Brasil, 62 = DDD, 999999999 = número).
     * Enquanto estiver vazio, os botões abrem o WhatsApp com a mensagem pronta
     * para que a visitante escolha o contato.
     */
    number: '',
    message:
      'Olá! Vim pelo site Mulheres Plenas e gostaria de conhecer o programa.',
  },
  email: '', // opcional — será exibido no rodapé e nas páginas legais quando preenchido
  social: {
    instagram: 'https://www.instagram.com/pastoraalinealves/',
    youtube: 'https://www.youtube.com/@pastoraalinealves',
  },
  legal: {
    updatedAt: '24 de dezembro de 2026',
  },
} as const;

export function whatsappUrl(message: string = site.whatsapp.message): string {
  const text = encodeURIComponent(message);
  return site.whatsapp.number
    ? `https://wa.me/${site.whatsapp.number}?text=${text}`
    : `https://wa.me/?text=${text}`;
}

/**
 * Prefixa um caminho interno com a base pública do site.
 * Ex.: withBase('/politica-de-privacidade/') → '/politica-de-privacidade/' ou
 * '/siteAlineAlves/politica-de-privacidade/'. Links externos, mailto, tel e
 * âncoras puras são devolvidos sem alteração.
 */
export function withBase(path: string = '/'): string {
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(path)) return path;
  const match = path.match(/^([^?#]*)(.*)$/);
  const pathname = match?.[1] ?? '';
  const suffix = match?.[2] ?? '';
  return `${basePath}${pathname.replace(/^\/+/, '')}${suffix}`;
}

/** Remove a base pública de um pathname, devolvendo a rota interna. */
export function stripBase(pathname: string): string {
  if (basePath === '/') return pathname || '/';
  const noTrailing = basePath.slice(0, -1);
  if (pathname === noTrailing || pathname === basePath) return '/';
  if (pathname.startsWith(basePath)) return `/${pathname.slice(basePath.length)}`;
  return pathname || '/';
}

/** Garante barra final em rotas (exceto arquivos, como 404.html). */
export function normalizeRoute(pathname: string): string {
  if (pathname === '/') return '/';
  if (/\.[a-z0-9]+$/i.test(pathname)) return pathname;
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

/** URL absoluta a partir de uma rota ou arquivo interno. */
export function absoluteUrl(path: string = '/'): string {
  if (/^https?:\/\//i.test(path)) return path;
  return new URL(withBase(path), `${siteUrl}/`).href;
}

export const navItems = [
  { id: 'sobre', label: 'Sobre', href: '#sobre' },
  { id: 'proposito', label: 'Propósito', href: '#proposito' },
  { id: 'programa', label: 'Programa', href: '#programa' },
  { id: 'depoimentos', label: 'Depoimentos', href: '#depoimentos' },
  { id: 'contato', label: 'Contato', href: '#contato' },
] as const;

export const roles = [
  'Filha amada',
  'Esposa',
  'Mãe',
  'Pastora',
  'Empresária',
  'Terapeuta',
  'Mentora de mulheres',
] as const;

export type PillarIcon =
  | 'identity'
  | 'faith'
  | 'infinity'
  | 'purpose'
  | 'relationships'
  | 'transformation';

export const pillars: ReadonlyArray<{
  icon: PillarIcon;
  title: string;
  text: string;
}> = [
  {
    icon: 'identity',
    title: 'Identidade em Cristo',
    text: 'Descobrir quem você é a partir do olhar de Deus — e não das circunstâncias.',
  },
  {
    icon: 'faith',
    title: 'Fé e espiritualidade',
    text: 'Cultivar uma relação viva com Cristo, nutrida pela Palavra e pela oração.',
  },
  {
    icon: 'infinity',
    title: 'Autoconhecimento',
    text: 'Olhar para a própria história com verdade, acolhimento e sabedoria.',
  },
  {
    icon: 'purpose',
    title: 'Propósito',
    text: 'Reconhecer os dons e o chamado que dão direção às escolhas de cada dia.',
  },
  {
    icon: 'relationships',
    title: 'Relacionamentos',
    text: 'Aprender a se relacionar com limites, graça e saúde emocional.',
  },
  {
    icon: 'transformation',
    title: 'Transformação pessoal',
    text: 'Transformar pequenas decisões em frutos visíveis na vida cotidiana.',
  },
];

/**
 * Programa Mulheres Plenas.
 * O conteúdo abaixo é uma síntese fiel do posicionamento do projeto.
 * Ajuste os textos livremente; formato, duração, módulos e investimento
 * foram intencionalmente deixados em aberto para serem informados pela equipe.
 */
export const program = {
  lead: 'O Mulheres Plenas é um programa de transformação pessoal feminina fundamentado nos princípios cristãos, no relacionamento com Cristo e no reconhecimento da identidade e do propósito de cada mulher.',
  forWhom: [
    'Mulheres que desejam reencontrar sua identidade em Cristo.',
    'Que sentem o peso da rotina e da sobrecarga emocional.',
    'Que querem fortalecer sua fé e seus relacionamentos.',
    'Que desejam viver com propósito, liberdade e plenitude.',
  ],
  transformation:
    'Mais do que transmitir conteúdo, buscamos uma transformação que alcance a forma como você se enxerga, se relaciona, toma decisões e vive sua fé.',
  details:
    'Informações sobre a próxima turma, formato dos encontros, duração e investimento são apresentadas pela equipe no primeiro contato.',
  journey: [
    {
      step: '01',
      name: 'Despertar',
      text: 'Reconhecer o convite de Deus para uma vida nova e permitir-se ser vista, acolhida e amada.',
    },
    {
      step: '02',
      name: 'Restaurar',
      text: 'Olhar para a própria história à luz de Cristo, renovar a mente e fortalecer a identidade.',
    },
    {
      step: '03',
      name: 'Caminhar',
      text: 'Transformar fé em passos práticos e pequenas ações que geram grandes frutos.',
    },
  ],
} as const;

/**
 * Depoimentos reais.
 * NÃO adicione relatos fictícios. Preencha somente com histórias reais e
 * autorizadas pelas participantes. Enquanto a lista estiver vazia, o site
 * exibe um espaço editorial reservado para os futuros relatos.
 *
 * Exemplo de item:
 * {
 *   quote: 'Texto do depoimento...',
 *   name: 'Nome da participante',
 *   meta: 'Participante do programa', // opcional
 *   image: '/images/depoimentos/nome.jpg', // opcional, somente com autorização
 * }
 */
export type Testimonial = {
  quote: string;
  name: string;
  meta?: string;
  image?: string;
};

export const testimonials: Testimonial[] = [];

export const legalLinks = [
  { label: 'Política de Privacidade', href: withBase('/politica-de-privacidade/') },
  { label: 'Termos de Uso', href: withBase('/termos-de-uso/') },
] as const;
