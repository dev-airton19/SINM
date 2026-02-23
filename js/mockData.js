export const kpis = [
    { title: "Recursos Disponíveis", value: "R$ 12.4M", icon: "ph-wallet", type: "info" },
    { title: "Total Recebido (YTD)", value: "R$ 8.2M", icon: "ph-trend-up", type: "success" },
    { title: "Verbas Pendentes", value: "R$ 1.5M", icon: "ph-hourglass", type: "warning" },
    { title: "Irregularidades SIOPE", value: "2", icon: "ph-warning", type: "danger" }
];

export const programas = [
    { id: 1, nome: "PNAE - Merenda Escolar", ministerio: "MEC", valor: "R$ 850.000", status: "Recebido" },
    { id: 2, nome: "Atenção Primária à Saúde", ministerio: "Ministério da Saúde", valor: "R$ 1.200.000", status: "Disponível" },
    { id: 3, nome: "Minha Casa, Minha Vida", ministerio: "Cidades", valor: "R$ 5.000.000", status: "Pendente" },
    { id: 4, nome: "Caminho da Escola", ministerio: "MEC", valor: "R$ 450.000", status: "Disponível" },
    { id: 5, nome: "SUAS - Criança Feliz", ministerio: "MDS", valor: "R$ 200.000", status: "Recebido" }
];

export const pendencias = [
    { id: 1, tipo: "Atraso na transmissão bimestral SIOPE", orgao: "FNDE / MEC", risco: "Alto", desc: "Bloqueio iminente de repasses do FUNDEB." },
    { id: 2, tipo: "Prestação de Contas - Saúde", orgao: "SIOPS", risco: "Médio", desc: "Faltam 15 dias para o fechamento do 3º bimestre." },
    { id: 3, tipo: "Atualização Cadastral Gestores", orgao: "CAUC", risco: "Baixo", desc: "Necessário atualizar CPF do novo Secretário de Fazenda." }
];

export const alertas = [
    { titulo: "Novo Edital Aberto", desc: "Programa de Pavimentação Asfáltica liberou R$ 2M por município.", data: "Hoje", tipo: "info" },
    { titulo: "Prazo Encerrando", desc: "Adesão ao Mais Médicos encerra em 3 dias.", data: "Urgente", tipo: "warning" },
    { titulo: "Notificação TCU", desc: "Inconsistência identificada na folha de pagamento da saúde.", data: "Há 2 dias", tipo: "danger" }
];

export const chartData = {
    bar: {
        labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
        data: [1.2, 1.9, 1.5, 2.2, 1.8, 2.5]
    },
    pie: {
        labels: ['Saúde', 'Educação', 'Infraestrutura', 'Assistência'],
        data: [45, 30, 15, 10]
    },
    line: {
        labels: ['Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
        data: [0.5, 0.8, 1.2, 0.9, 1.5, 0.3]
    },
    benchmarking: {
        labels: ['Seu Município', 'Vizinho A', 'Vizinho B', 'Média Regional'],
        data: [1250, 980, 1100, 1050] // Per capita
    }
};