/*
 * ============================================================
 *  CONFIGURAÇÃO DO PORTAL — é o único arquivo que você edita
 *  para incluir, remover ou reordenar sistemas no menu.
 * ============================================================
 *
 *  Cada sistema:
 *    id        → identificador único, sem espaço/acento (vira o link: appsistems.com.br/#/cargas)
 *    nome      → texto do menu e da aba
 *    descricao → texto do card na página inicial
 *    url       → URL do Web App (…/macros/s/XXXX/exec). Vazio = mostra "URL não configurada".
 *    emBreve   → true para mostrar o selo "Em breve"
 *
 *  Ícones de grupo disponíveis: box, truck, users, file, chart, gear
 */
window.PORTAL_CONFIG = {
  nome: "AppSistems",
  empresa: "DPC Distribuidor Atacadista S.A.",
  empresaCurta: "DPC Distribuidor",
  rodape: "Powered by apsantana",
  usuario: { nome: "AppSistems", iniciais: "AS" },

  grupos: [
    {
      id: "logistica",
      nome: "Logística",
      icone: "box",
      sistemas: [
        { id: "cargas",            nome: "Cargas",              descricao: "Importação do WMS e dimensionamento de frota.",          url: "https://script.google.com/macros/s/AKfycbzNxIr6G0Nd-7XdxSdrUafveJ8JYEDsLzf2vGVMRahiuzdDl4o2OdZdWywlSj2rBZFF/exec" },
        { id: "controle-estoque",  nome: "Controle de Estoque", descricao: "Insumos por filial, entradas e saídas.",                 url: "https://script.google.com/macros/s/AKfycbyzoqUDtBmSDmYqBzLpvPO6tadyFw730PwVk8KprylhHmIWW6fSbNd_lk8xkwwMu66zSQ/exec" },
        { id: "devolucao",         nome: "Devolução Fornecedor", descricao: "Arquivo de notas de devolução ao fornecedor com PDFs.", url: "https://script.google.com/macros/s/AKfycbyXszR7gLSUrtFPNdaDoH74nw5yA4jJID8KAR4Hczh3UXvw9N0bBYtVzncLapbPU2xt/exec" },
        { id: "despesa-viagem",    nome: "Despesa de Viagem",   descricao: "RDV por funcionário e filial, envio ao pagamento.",      url: "https://script.google.com/macros/s/AKfycbwJDACXr8drhmle-c7QDgp88_Q6t0GH83CnbXiRAihWzdXRSQ5rwN2HwQxhr1tB-fw6dQ/exec" },
        { id: "erros-separacao",   nome: "Erros de Separação",  descricao: "Registros de erros na separação de embalado",            url: "https://script.google.com/macros/s/AKfycbxDU1C70Fr2kT4o1HOxyRZooYjRbdGUULkQR12KAwBRFpaOtMfbE3TGD3eNtWSPbYM/exec"},
        { id: "nivel-servico",     nome: "Nível de Serviço",    descricao: "Lançamentos e indicadores por setor.",                   url: "https://script.google.com/macros/s/AKfycbywa4StgRAkHl4ZY_RA-pVdvyMnlNm4K18jvAmI1xol0T4Bka5UaZ7idTv50G0youEAwA/exec" },
        { id: "notas-fiscais",     nome: "Notas Fiscais",       descricao: "Registros de erros na separação de embalado",            url: "https://script.google.com/macros/s/AKfycbzFaDsOPTgRmrL9OYB4MhvHdKKILIeiyO3sr3Yecx-QL1InHrYdvwsODBCefacSfZnJ/exec"},
        { id: "recebimento",       nome: "Recebimento",         descricao: "Controle de recebimento de mercadorias.",                url: "https://script.google.com/macros/s/AKfycbz39eAVse0aALZ5ReNboeHwha8ZAze8g--Me2kt_KeYDcUmZnJQboPVd0_st-jO48BFBA/exec" },
        { id: "ti",                nome: "Teconolgia da informação", descricao: "Controle e manutenção",                                  url: "https://script.google.com/macros/s/AKfycbzRDxKZ0dhummtz0Oucr5TvLw_Llo4FaPaFGBLh3DzO8lfpjVbEGx7rpeMPGSCmQTaP2A/exec" },
        { id: "temperatura",       nome: "Temperatura",         descricao: "Registros de temperatura e umidade.",                    url: "https://adeniltonpereiradesantana-oss.github.io/temperatura/"}        
      ]
    },
    {
      id: "transporte",
      nome: "Transporte",
      icone: "truck",
      sistemas: [
        { id: "painel-transporte", nome: "Painel de Transporte", descricao: "Escala de viagens, portaria e frota.",                 url: "", emBreve: true },
        { id: "agrega-mais",       nome: "Agrega+",              descricao: "Lançamentos, conta corrente e pagamento de agregados.", url: "https://script.google.com/macros/s/AKfycbwaruTWB6op4ZM0BSlLxhA9NffKfQ42yn7Pu5fxdaOMT4Ut5iWIPY0ZLD7CkJfPEreZ/exec" }
      ]
    },
    {
      id: "pessoal",
      nome: "Pessoal",
      icone: "users",
      sistemas: [
        { id: "rh-inteligente",    nome: "RH Inteligente",      descricao: "Atestados e rotinas de DP.",                           url: "https://script.google.com/macros/s/AKfycbyi03IDherAY2a93RnTyHxTYaEUzKo1aCSRf7uhR_3d0OX-HTzdQvrRWxz-eIyGrZLj/exec" }
      ]
    },
    {
      id: "ti",
      nome: "TI",
      icone: "users",
      sistemas: [
        { id: "ti",    nome: "Teconolgia da informação",      descricao: "Controle e manutenção",                           url: "https://script.google.com/macros/s/AKfycbzRDxKZ0dhummtz0Oucr5TvLw_Llo4FaPaFGBLh3DzO8lfpjVbEGx7rpeMPGSCmQTaP2A/exec" }
      ]
    },
    {
      id: "administrativo",
      nome: "Administrativo",
      icone: "file",
      sistemas: [
        { id: "gestao-contratos",  nome: "Gestão de Contratos", descricao: "Cadastro, vigência e alertas de contratos.",          url: "https://script.google.com/macros/s/AKfycbzWY6AsDHg7L5mQsgWjgdJY0wFiuE1BFaGskLUqa_JFPJD2HpZ2ErobFqWMqQ4roIRt/exec" },
        { id: "caixa-banco",       nome: "Caixa Banco",         descricao: "Gestão financeira do centro de distribuição",         url: "https://script.google.com/macros/s/AKfycbxCw-Z_2SbptIl77XokRVWaML7EtM--zq0rYxqz7IRlh3PDgyDCRSoXd7OyDx0P_NQ7EQ/exec" }
      ]
    }
  ]
};
