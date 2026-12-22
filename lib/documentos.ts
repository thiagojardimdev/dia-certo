export type Servico = {
  id: string;
  nome: string;
  pedido: string;
  itens: { id: string; nome: string; nota?: string }[];
};

/** Listas de partida: cada escritório ajusta as suas antes de publicar. */
export const SERVICOS: Servico[] = [
  {
    id: "abrir",
    nome: "Abrir empresa",
    pedido: "Quero abrir uma empresa",
    itens: [
      { id: "rg", nome: "RG e CPF (ou CNH) de cada sócio" },
      { id: "residencia", nome: "Comprovante de residência dos sócios" },
      { id: "civil", nome: "Certidão de casamento, se for casado" },
      { id: "iptu", nome: "IPTU ou contrato de aluguel do ponto", nota: "Confirme antes de assinar o aluguel se a atividade é permitida no endereço." },
      { id: "atividade", nome: "O que a empresa vai vender ou fazer" },
      { id: "nome", nome: "Três opções de nome" },
      { id: "gov", nome: "Conta gov.br prata ou ouro" },
    ],
  },
  {
    id: "admitir",
    nome: "Contratar funcionário",
    pedido: "Quero contratar um funcionário",
    itens: [
      { id: "cpf", nome: "CPF e RG do funcionário", nota: "A carteira de trabalho digital usa o número do CPF." },
      { id: "exame", nome: "Exame médico de admissão", nota: "É feito antes do primeiro dia de trabalho." },
      { id: "endereco", nome: "Comprovante de residência" },
      { id: "filhos", nome: "Certidão de nascimento dos filhos", nota: "Serve para o salário-família e para o imposto de renda." },
      { id: "banco", nome: "Conta para receber o salário" },
      { id: "cargo", nome: "Cargo, salário e horário combinados" },
      { id: "inicio", nome: "Data de início", nota: "O registro precisa ser enviado antes de a pessoa começar." },
    ],
  },
  {
    id: "irpf",
    nome: "Imposto de renda",
    pedido: "Quero fazer minha declaração de imposto de renda",
    itens: [
      { id: "anterior", nome: "Declaração do ano passado" },
      { id: "informes", nome: "Informes do trabalho, do INSS e dos bancos" },
      { id: "saude", nome: "Recibos de médico, dentista e plano de saúde" },
      { id: "escola", nome: "Comprovantes de escola ou faculdade" },
      { id: "dependentes", nome: "CPF e data de nascimento dos dependentes" },
      { id: "bens", nome: "Documentos do que comprou ou vendeu no ano" },
      { id: "gov", nome: "Conta gov.br prata ou ouro" },
    ],
  },
  {
    id: "trocar",
    nome: "Trocar de contador",
    pedido: "Quero trazer minha empresa para o escritório",
    itens: [
      { id: "cnpj", nome: "Cartão do CNPJ" },
      { id: "contrato", nome: "Contrato social e alterações" },
      { id: "certificado", nome: "Certificado digital, se a empresa tiver" },
      { id: "guias", nome: "Últimas guias pagas e as que estão em aberto" },
      { id: "folha", nome: "Folha de pagamento, se houver funcionário" },
      { id: "contato", nome: "Contato do contador atual", nota: "A passagem dos documentos é combinada entre os dois escritórios." },
    ],
  },
  {
    id: "produtor",
    nome: "Produtor rural",
    pedido: "Sou produtor rural e quero organizar minha situação",
    itens: [
      { id: "inscricao", nome: "Inscrição estadual de produtor" },
      { id: "terra", nome: "Documento da terra ou contrato de arrendamento" },
      { id: "ccir", nome: "CCIR e ITR mais recentes" },
      { id: "notas", nome: "Notas do que vendeu no ano" },
      { id: "despesas", nome: "Notas de ração, vacina, máquina e mão de obra" },
      { id: "financiamento", nome: "Contratos de financiamento rural" },
    ],
  },
];

export function mensagem(servico: Servico, tenho: ReadonlySet<string>) {
  const lista = (itens: Servico["itens"]) => itens.map((i) => `- ${i.nome}`).join("\n");
  const prontos = servico.itens.filter((i) => tenho.has(i.id));
  const faltam = servico.itens.filter((i) => !tenho.has(i.id));
  return [
    `Olá! ${servico.pedido}.`,
    prontos.length ? `Já tenho:\n${lista(prontos)}` : "",
    faltam.length ? `Ainda falta:\n${lista(faltam)}` : "Já estou com todos os documentos da lista.",
  ]
    .filter(Boolean)
    .join("\n\n");
}
