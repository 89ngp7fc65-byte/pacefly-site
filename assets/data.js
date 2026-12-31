/* ============================================================
   PaceFly | Base de dados (eventos + notícias)
   ------------------------------------------------------------
   COMO EDITAR:
   - EVENTOS: array PACEFLY_EVENTOS. Cada prova é um objeto { }.
     "id" é usado na URL: minúsculas, hífens, sem espaços/acentos.
     Desde 12/12/2026 (correção de SEO), a URL definitiva de cada
     prova é /prova/<id> (página estática própria, com título,
     descrição, canonical e JSON-LD únicos já no HTML inicial);
     evento.html?id=<id> continua funcionando (canonical aponta
     para /prova/<id>), mas não é mais o link usado no calendário,
     no sitemap nem em nenhum link interno do site.
   - Para adicionar prova: copie um bloco { ... }, cole no fim
     da lista e troque os valores. Depois, SEMPRE rode
     scripts/gerar_paginas_evento.py (gera a página em site/prova/)
     e scripts/gerar_sitemap.py, antes de publicar — os dois são
     parte obrigatória do fluxo, o primeiro não existia antes de
     12/12/2026.
   - "oficialUrl" DEVE apontar para a fonte oficial da prova:
     site do evento, do organizador ou a plataforma de inscrição
     indicada por ele. NUNCA usar agregadores/sites de terceiros
     (corridasbr, calendariodecorrida, guiadacorrida e afins).
     Agregadores servem para PESQUISAR, não para linkar.
   - "largada", "organizador" e "distancias" devem ser confirmados
     na fonte oficial. Se não der para confirmar, a prova não entra.
     Sempre reconfirme perto da data com o organizador.
   - NOTÍCIAS: array PACEFLY_NOTICIAS. "corpo" é uma lista de
     parágrafos. "fonteUrl" é a origem da informação.
   - Campos que não tiver: deixe "" ou null. A página esconde
     automaticamente o que estiver vazio.
   - "inscricoesEncerradas": true quando a inscrição da prova já
     fechou, mesmo que a prova ainda não tenha acontecido. O site
     troca o CTA por "Inscrições encerradas" e mantém o link para
     a página oficial. Prova com data já passada é tratada como
     encerrada automaticamente, sem precisar do campo.
   - "prazoInscricaoDia"/"prazoInscricaoMes"/"prazoInscricaoAno":
     data limite de inscrição (quando o organizador divulga uma).
     A partir dela o site calcula sozinho, todo dia, sem precisar
     de deploy: prazo já vencido = "Inscrições encerradas" (mesma
     regra acima, automática); prazo a até 7 dias de vencer, ainda
     sem ter passado = selo "Inscrições encerrando" (aviso de
     último prazo, diferente do selo "Em breve", que é sobre a
     prova estar próxima, não sobre a inscrição).
   - Imagens: troque as URLs por fotos próprias/licenciadas antes
     de divulgar amplamente.
   ============================================================ */

// PACEFLY_EVENTOS: versão corrigida (links oficiais reais)
// Substitua todo o array PACEFLY_EVENTOS do seu assets/data.js
// por este bloco abaixo (do "const PACEFLY_EVENTOS = [" até o "];")
// ============================================================

const PACEFLY_EVENTOS = [
  {
    "id": "corrida-verao-clinica-bem-estar",
    "nome": "Corrida de Verão Clínica Bem Estar",
    "dia": "10",
    "mes": "01",
    "mesTxt": "JAN",
    "ano": 2027,
    "dataExtenso": "10 de janeiro de 2027",
    "cidade": "São Francisco do Sul, SC",
    "largada": "Avenida Atlântica, 1344, Enseada, às 6h (5 km, 3 km e Caminhada 3 km); às 7h50 (Kids)",
    "organizador": "KM Eventos",
    "edicao": "Edição 2027",
    "distancias": ["5 km", "3 km", "Caminhada 3 km", "Kids"],
    "descricao": "Corrida de verão na orla da Enseada, em São Francisco do Sul, com opções para correr, caminhar e uma prova para as crianças. As inscrições esgotaram antes do fim do prazo previsto no regulamento.",
    "oficialUrl": "https://eventos.km.esp.br/kmsports/evento/corrida-de-verao-clinica-bem-estar",
    "inscricoesEncerradas": true,
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "01",
    "prazoInscricaoDia": "04",
    "retiradaKit": "Data e local a divulgar na semana do evento. Quem vier de outra cidade pode retirar no dia da prova, a partir das 5h.",
    "regulamento": "https://eventos.km.esp.br/kmsports/evento/corrida-de-verao-clinica-bem-estar/regulamento",
    "lotes": ["2027-01-04|3º lote|Adulto sem camisa: R$ 92"]
  },
  {
    "id": "3a-corrida-bombeiros-voluntarios-navegantes",
    "nome": "3ª Corrida dos Bombeiros Voluntários de Navegantes",
    "dia": "16",
    "mes": "01",
    "mesTxt": "JAN",
    "ano": 2027,
    "dataExtenso": "16 de janeiro de 2027",
    "cidade": "Navegantes, SC",
    "largada": "Sinergia Sistema de Ensino, Av. Prefeito Cirino Adolfo Cabral, 199, São Pedro, às 18h30 (Kids); às 19h30 (10 km, 5 km e Caminhada 3 km)",
    "organizador": "FTA Sports",
    "edicao": "3ª edição",
    "distancias": ["10 km", "5 km", "Caminhada 3 km", "Kids"],
    "descricao": "Corrida noturna de verão em apoio aos Bombeiros Voluntários de Navegantes. A programação começa com as crianças e segue com as provas de rua e a caminhada.",
    "oficialUrl": "https://www.vemcorrer.com/evento/403-3o-corrida-dos-bombeiros-voluntArios-de-navegantes-sc",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "01",
    "prazoInscricaoDia": "10",
    "retiradaKit": "Local e horário ainda não informados. Terceiros precisam de autorização.",
    "regulamento": "https://www.vemcorrer.com/evento/download-regulamento?id=890",
    "lotes": ["2027-01-03|2º lote|5 km e 10 km, kit básico: R$ 99; 5 km e 10 km, kit up: R$ 129; Caminhada, kit up: R$ 99; Kids, kit básico: R$ 49; Kids, kit up: R$ 79"]
  },
  {
    "id": "corrida-do-fritz",
    "nome": "1ª Corrida do Fritz",
    "dia": "17",
    "mes": "01",
    "mesTxt": "JAN",
    "ano": 2027,
    "dataExtenso": "17 de janeiro de 2027",
    "cidade": "Joinville, SC",
    "largada": "Câmara de Vereadores de Joinville, Av. Hermann August Lepper, 1100, Saguaçu, às 6h (8 km e 4 km); às 6h05 (Caminhada 4 km); às 7h (Kids)",
    "organizador": "KM Eventos e Equipe Corrida do Fritz",
    "edicao": "1ª edição",
    "distancias": ["8 km", "4 km", "Caminhada 4 km", "Kids"],
    "descricao": "Estreia da Corrida do Fritz no calendário de verão de Joinville, com saída da Câmara de Vereadores. Tem corrida, caminhada e prova infantil; o mapa do percurso ainda será divulgado.",
    "oficialUrl": "https://www.ticketsports.com.br/e/1a-corrida-do-fritz-87974",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "01",
    "prazoInscricaoDia": "10",
    "retiradaKit": "15/01, das 9h às 12h: It Case Joinville, Rua Santa Catarina, 1250, Loja 01, Floresta<br>15/01, das 14h às 18h: Lupo Joinville, Rua Aquidaban, 288, Glória<br>16/01, das 9h às 14h: Lupo Joinville, Rua Aquidaban, 288, Glória<br>17/01, das 5h às 5h45: Local da largada, só para atletas de fora de Joinville, Av. Hermann August Lepper, 1100, Saguaçu<br>Inscrição com camisa esgotada para as provas adultas. Terceiros retiram com o comprovante de inscrição e informando o próprio CPF.",
    "regulamento": "https://eventos.km.esp.br/kmsports/evento/1-corrida-do-fritz/regulamento",
    "lotes": ["2027-01-10|3º lote (sem camisa)|Sem camisa: R$ 95", "2026-12-31|Kids|Kids: R$ 50"]
  },
  {
    "id": "1a-corrida-flaitajai-2027",
    "nome": "1ª Corrida FlaItajaí",
    "dia": "24",
    "mes": "01",
    "mesTxt": "JAN",
    "ano": 2027,
    "dataExtenso": "24 de janeiro de 2027",
    "cidade": "Itajaí, SC",
    "largada": "Praça da Beira-Rio, ao lado da Churrascaria Pampeana, Av. Ministro Victor Konder, 1250, Fazenda, às 6h30 (5 km e 3 km)",
    "organizador": "Amanhecer Run Club e Embaixada do Flamengo de Itajaí",
    "edicao": "1ª edição",
    "distancias": ["5 km", "3 km", "Kids"],
    "descricao": "Estreia de uma corrida temática para a torcida do Flamengo em Itajaí, aberta a corredores de qualquer time. O trajeto sai da Beira-Rio em direção à Praia de Cabeçudas.",
    "oficialUrl": "https://www.ticketsports.com.br/e/1%C2%AA+CORRIDA+FLAITAJA%C3%8D+2027-89131",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "01",
    "prazoInscricaoDia": "06",
    "retiradaKit": "23/01, das 9h às 18h: Local a divulgar em 06/01/2027<br>Levar documento com foto e comprovante. Terceiros precisam de autorização e cópia do documento do atleta.",
    "regulamento": "https://storagefileta.blob.core.windows.net/ticketagora/arquivos/evento/89131/28b4212e36ff4fb5b0d1d1892c414a05639318006627234963.pdf",
    "lotes": ["2027-01-06|Lote único|Kit padrão: R$ 129,90; Kit básico: R$ 99,90; Kids: R$ 69,90"]
  },
  {
    "id": "2a-meia-maratona-de-canoinhas",
    "nome": "2ª Meia Maratona de Canoinhas",
    "dia": "24",
    "mes": "01",
    "mesTxt": "JAN",
    "ano": 2027,
    "dataExtenso": "24 de janeiro de 2027",
    "cidade": "Canoinhas, SC",
    "largada": "Estação Ferroviária de Marcílio Dias, Marcílio Dias, s/n, às 5h55 (5 km); às 6h (21 km); às 9h30 (Kids)",
    "organizador": "Nikki Sports",
    "edicao": "2ª edição",
    "distancias": ["21 km", "5 km", "Kids"],
    "descricao": "Meia maratona do Planalto Norte com largada e chegada na antiga estação ferroviária do distrito de Marcílio Dias. A edição também tem prova curta e uma prova infantil depois das corridas principais.",
    "oficialUrl": "https://www.ticketsports.com.br/e/2%C2%AA+MEIA+MARATONA+DE+CANOINHAS+-88027",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "01",
    "prazoInscricaoDia": "17",
    "retiradaKit": "22/01, das 9h às 17h: Brazuca Esportes, Rua Vidal Ramos, 907, Centro<br>23/01, das 9h às 17h: Brazuca Esportes, Rua Vidal Ramos, 907, Centro<br>24/01, das 5h às 6h: Estação Ferroviária de Marcílio Dias, Marcílio Dias, s/n<br>Levar documento com foto e comprovante de inscrição. Terceiros precisam de autorização assinada e cópia do documento. Doação de leite ou alimento é opcional.",
    "regulamento": "https://storagefileta.blob.core.windows.net/ticketagora/arquivos/evento/88027/31de4b3bd8974b79bee7056925065f7f639319925754901210.pdf",
    "lotes": ["2027-01-17|4º lote|Kit completo: R$ 129,99; Kit simples: R$ 99,99", "2027-01-17|Kids|Prova Kids: R$ 50"]
  },
  {
    "id": "corrida-do-jec",
    "nome": "Corrida do JEC 2027",
    "dia": "24",
    "mes": "01",
    "mesTxt": "JAN",
    "ano": 2027,
    "dataExtenso": "24 de janeiro de 2027",
    "cidade": "Joinville, SC",
    "largada": "Arena Joinville, Rua Inácio Bastos, 1084, Bucarein, às 6h (7 km e 3,5 km); às 7h (Kids)",
    "organizador": "42K Assessoria Esportiva",
    "edicao": "Edição 2027",
    "distancias": ["7 km", "3,5 km", "Kids"],
    "descricao": "Corrida temática do Joinville Esporte Clube, com saída da Arena. Sócios do clube pagam menos e as crianças têm prova própria depois da largada dos adultos.",
    "oficialUrl": "https://eventos.km.esp.br/42k-assessoria-esportiva/evento/corrida-do-jec-2027",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "01",
    "prazoInscricaoDia": "15",
    "retiradaKit": "Data e local a divulgar até a semana do evento. Terceiros retiram com protocolo de inscrição e documento com foto. Inscrição kids até 10/01.",
    "regulamento": "https://eventos.km.esp.br/42k-assessoria-esportiva/evento/corrida-do-jec-2027/regulamento",
    "lotes": ["2027-01-10|2º lote|Não sócio com camisa: R$ 118; Não sócio sem camisa: R$ 95; Sócio com camisa: R$ 105; Sócio sem camisa: R$ 82; Kids: R$ 65"]
  },
  {
    "id": "corrida-maix-quirida-itajai",
    "nome": "Corrida Maix Quirida",
    "dia": "24",
    "mes": "01",
    "mesTxt": "JAN",
    "ano": 2027,
    "dataExtenso": "24 de janeiro de 2027",
    "cidade": "Itajaí, SC",
    "largada": "Praça Genésio Miranda Lins (Beira-Rio), às 6h (10 km, 5 km e Caminhada 3 km); às 7h30 (Kids)",
    "organizador": "DTO Sports",
    "edicao": "Edição 2027",
    "distancias": ["10 km", "5 km", "Caminhada 3 km", "Kids"],
    "descricao": "Manhã de corrida na Beira-Rio de Itajaí, com provas competitivas, caminhada participativa e baterias infantis por idade.",
    "oficialUrl": "https://www.ticketsports.com.br/e/CORRIDA+MAIX+QUIRIDA-89432",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "01",
    "prazoInscricaoDia": "21",
    "retiradaKit": "23/01, horário a divulgar: Local do evento, Praça Genésio Miranda Lins<br>Horário a divulgar. Terceiros com autorização e a documentação exigida.",
    "regulamento": "https://storagefileta.blob.core.windows.net/ticketagora/arquivos/evento/89432/1420aabfd0ec4cfdaf2e7d5626bec557639335410070144307.pdf",
    "lotes": ["2027-01-10|Lote 1|Kit básico: R$ 99; Kit plus: R$ 139; Kids: R$ 49", "2027-01-21|Lote 2|Kit básico: R$ 109; Kit plus: R$ 149; Kids: R$ 59"]
  },
  {
    "id": "fantasia-beach-running-2027",
    "nome": "Fantasia Beach Running 2027",
    "dia": "30",
    "mes": "01",
    "mesTxt": "JAN",
    "ano": 2027,
    "dataExtenso": "30 de janeiro de 2027",
    "cidade": "Balneário Camboriú, SC",
    "largada": "Praia Central, em frente à Praça Almirante Tamandaré, às 18h30 (Kids); às 19h30 (5 km)",
    "organizador": "DTO Sports",
    "edicao": "Edição 2027",
    "distancias": ["5 km", "Kids"],
    "descricao": "Corrida noturna em clima de Carnaval, na faixa de areia da Praia Central, em que a fantasia faz parte da festa. Tem prova adulta e baterias infantis.",
    "oficialUrl": "https://www.ticketsports.com.br/e/FANTASIA+BEACH+RUNNING+2027+-89400",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "01",
    "prazoInscricaoDia": "26",
    "retiradaKit": "30/01, horário a divulgar: Local do evento, Praia Central<br>Horário a divulgar. Terceiros com autorização e a documentação exigida.",
    "regulamento": "https://storagefileta.blob.core.windows.net/ticketagora/arquivos/evento/89400/3c673c38d8a04589b986d0aaa565438e639331093523124637.pdf",
    "lotes": ["2027-01-12|Lote 1|Kit básico: R$ 99; Kit plus: R$ 139; Kids: R$ 59", "2027-01-26|Lote 2|Kit básico: R$ 109; Kit plus: R$ 149; Kids: R$ 69"]
  },
  {
    "id": "corrida-de-sao-jose",
    "nome": "3ª Corrida de São José",
    "dia": "31",
    "mes": "01",
    "mesTxt": "JAN",
    "ano": 2027,
    "dataExtenso": "31 de janeiro de 2027",
    "cidade": "Rio Negrinho, SC",
    "largada": "Seminário São José, Rua do Seminário, 245, Centro, às 6h30 (10 km); às 6h40 (5 km)",
    "organizador": "CJR Academia e Eventos",
    "edicao": "3ª edição",
    "distancias": ["10 km", "5 km", "Caminhada 3 km"],
    "descricao": "Terceira edição da corrida que sai do Seminário São José, em Rio Negrinho. Reúne duas provas cronometradas e uma caminhada aberta a quem prefere ir no próprio ritmo.",
    "oficialUrl": "https://www.ticketsports.com.br/e/3a-corrida-de-sao-jose-88255",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "01",
    "prazoInscricaoDia": "22",
    "retiradaKit": "29/01, das 9h às 19h: Seminário São José, Rua do Seminário, 245, Centro<br>30/01, das 9h às 19h: Seminário São José, Rua do Seminário, 245, Centro<br>31/01, das 4h30 às 6h20: Seminário São José, Rua do Seminário, 245, Centro<br>Levar documento com foto. Terceiros precisam do documento original do atleta.",
    "regulamento": "https://www.ticketsports.com.br/e/3a-corrida-de-sao-jose-88255",
    "lotes": ["2027-01-22|Lote único|Individual com camiseta: R$ 95; Individual sem camiseta: R$ 80; Caminhada: R$ 75; 60 anos ou mais: R$ 45,50"]
  },
  {
    "id": "3a-corrida-casa-biel",
    "nome": "3ª Corrida Casa Biel",
    "dia": "20",
    "mes": "02",
    "mesTxt": "FEV",
    "ano": 2027,
    "dataExtenso": "20 de fevereiro de 2027",
    "cidade": "Balneário Camboriú, SC",
    "largada": "Pontal Norte, próximo aos Molhes da Barra Norte, Praia Central, às 17h (Kids); às 19h (10 km, 5 km e Caminhada 3 km)",
    "organizador": "DTO Sports",
    "edicao": "3ª edição",
    "distancias": ["10 km", "5 km", "Caminhada 3 km", "Kids"],
    "descricao": "Corrida solidária na areia da Praia Central, em favor da Casa Biel, que acolhe crianças e adolescentes em tratamento de câncer. A prova infantil é gratuita, com doação de alimento ou item de higiene.",
    "oficialUrl": "https://www.ticketsports.com.br/e/3%C2%B0+CORRIDA+CASA+BIEL-89303",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "02",
    "prazoInscricaoDia": "15",
    "retiradaKit": "20/02, horário a divulgar: Local do evento, Pontal Norte, Praia Central<br>Horário a divulgar. Kids: doação de 1 kg de alimento ou item de higiene ou limpeza na retirada.",
    "regulamento": "https://storagefileta.blob.core.windows.net/ticketagora/arquivos/evento/89303/14e78e3882ce485db62bd1c4a0dfeeac639323484962447215.pdf",
    "lotes": ["2027-01-04|1º lote|Kit básico: R$ 99; Kit plus: R$ 139; Kids: gratuito", "2027-02-01|2º lote|Kit básico: R$ 109; Kit plus: R$ 149; Kids: gratuito", "2027-02-15|3º lote|Kit básico: R$ 119; Kit plus: R$ 159; Kids: gratuito"]
  },
  {
    "id": "5a-meia-maratona-animi-serra-catarinense",
    "nome": "5ª Meia Maratona Animi Serra Catarinense",
    "dia": "21",
    "mes": "02",
    "mesTxt": "FEV",
    "ano": 2027,
    "dataExtenso": "21 de fevereiro de 2027",
    "cidade": "Lages, SC",
    "largada": "Calçadão da Praça João Costa, Praça João Costa, Centro, às 6h21 (21 km); às 7h05 (5 km); às 7h10 (10 km); às 9h (Kids)",
    "organizador": "Squadra Di Alex Eventos Esportivos",
    "edicao": "5ª edição",
    "distancias": ["21 km", "10 km", "5 km", "Kids"],
    "descricao": "Meia maratona da Serra Catarinense com arena no calçadão do centro de Lages. Tem também duas distâncias menores e prova infantil; o trajeto ainda será divulgado.",
    "oficialUrl": "https://www.eventooficial.com.br/evento/2027/meia-maratona/5-meia-maratona-animi-serra-catarinense",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "02",
    "prazoInscricaoDia": "17",
    "retiradaKit": "18/02, das 14h às 19h: Loja Top Tenis, Rua Aristiliano Ramos, 36, Centro<br>19/02, das 14h às 19h: Loja Top Tenis, Rua Aristiliano Ramos, 36, Centro<br>20/02, das 9h30 às 17h: Loja Top Tenis, Rua Aristiliano Ramos, 36, Centro<br>Não há entrega no local da largada. Levar documento com foto e comprovante; terceiros levam cópia do documento e o comprovante do inscrito.",
    "regulamento": "https://www.eventooficial.com.br/painel/upload/doc/inscricao/doc-043-2c9018ec8407092810919ef21fff5310.pdf",
    "lotes": ["2027-01-10|1º lote|5 km e 10 km, kit finisher: R$ 109; 5 km e 10 km, kit full: R$ 139; 21 km, kit finisher: R$ 129; 21 km, kit full: R$ 159", "2027-02-14|2º lote|5 km e 10 km, kit finisher: R$ 129; 5 km e 10 km, kit full: R$ 159; 21 km, kit finisher: R$ 149; 21 km, kit full: R$ 179", "2027-02-17|3º lote|5 km e 10 km, kit finisher: R$ 159; 5 km e 10 km, kit full: R$ 189; 21 km, kit finisher: R$ 179; 21 km, kit full: R$ 199", "2027-02-17|60 anos ou mais|60 anos ou mais, kit finisher: R$ 99; 60 anos ou mais, kit full: R$ 139", "2027-02-17|Kids e PCD|Kids e PCD, kit finisher: R$ 50; Kids e PCD, kit full: R$ 80"]
  },
  {
    "id": "2a-policia-militar-night-run-blumenau",
    "nome": "2ª Polícia Militar Night Run Blumenau",
    "dia": "27",
    "mes": "02",
    "mesTxt": "FEV",
    "ano": 2027,
    "dataExtenso": "27 de fevereiro de 2027",
    "cidade": "Blumenau, SC",
    "largada": "Parque Vila Germânica, Rua Alberto Stein, 199, Velha, às 18h (Kids); às 19h (5 km)",
    "organizador": "FTA Sports",
    "edicao": "2ª edição",
    "distancias": ["5 km", "Kids"],
    "descricao": "Corrida noturna de sábado na Vila Germânica, promovida pela Polícia Militar de Blumenau. A noite abre com a prova infantil e o percurso ainda será divulgado.",
    "oficialUrl": "https://www.ticketsports.com.br/e/2%C2%BA+A+POL%C3%8DCIA+MILITAR+NIGHT+RUN+BLUMENAUSC-89377",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "02",
    "prazoInscricaoDia": "21",
    "retiradaKit": "Data e local a divulgar. Levar confirmação, recibo e RG; terceiros com autorização e cópia do documento.",
    "regulamento": "https://storagefileta.blob.core.windows.net/ticketagora/arquivos/evento/89377/e4d73cab11c3490a83a8ff89ee84df40639330344916693862.pdf",
    "lotes": ["2027-01-14|1º lote|Kit básico: R$ 79; Kit up: R$ 109; Kit plus: R$ 159", "2027-02-14|2º lote|Kit básico: R$ 89; Kit up: R$ 119; Kit plus: R$ 169", "2027-02-14|Kids|Kids, kit básico: R$ 39; Kids, kit up: R$ 69"]
  },
  {
    "id": "2o-desafio-caminhos-do-warnow",
    "nome": "2º Desafio Caminhos do Warnow",
    "dia": "28",
    "mes": "02",
    "mesTxt": "FEV",
    "ano": 2027,
    "dataExtenso": "28 de fevereiro de 2027",
    "cidade": "Indaial, SC",
    "largada": "Parque Municipal Jorge Hardt, Avenida Prefeito Alfredo Hardt, Estrada das Areias",
    "organizador": "Vale Europeu Running",
    "edicao": "2ª edição",
    "distancias": ["15 km", "11 km", "6 km", "Caminhada 6 km", "Kids"],
    "descricao": "Corrida pelas estradas do bairro Warnow, em Indaial, com cenário rural e percursos de dificuldade variada. O evento celebra a cultura da região e tem prova para crianças.",
    "oficialUrl": "https://www.racetop.com.br/evento/9378/1-encano-run2",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "01",
    "prazoInscricaoDia": "31",
    "retiradaKit": "26/02, das 15h às 18h30: Loja Hardt Sports<br>27/02, das 8h30 às 12h: Loja Hardt Sports<br>28/02, das 5h às 6h: Parque Municipal Jorge Hardt<br>Largadas a partir das 6h10, sem horário por distância.",
    "regulamento": "https://www.racetop.com.br/painel/upload/doc/inscricao/doc-035-29092026155006-e541d2a2bbeb25d58e7adc0b08b3ef21.pdf",
    "lotes": ["2027-01-22|3º lote kit premium|Corrida, kit premium: R$ 149; Caminhada, kit premium: R$ 119", "2027-01-31|3º lote|Corrida sem kit: R$ 99; Corrida, kit básico: R$ 119; Caminhada sem kit: R$ 50; Caminhada, kit básico: R$ 99; Kids: R$ 15"]
  },
  {
    "id": "corrida-corre-89",
    "nome": "Corre, 89",
    "dia": "28",
    "mes": "02",
    "mesTxt": "FEV",
    "ano": 2027,
    "dataExtenso": "28 de fevereiro de 2027",
    "cidade": "Joinville, SC",
    "largada": "Mercado Municipal de Joinville, Avenida Dr. Paulo Medeiros, Centro, às 6h (10 km e 5 km); às 7h30 (Kids)",
    "organizador": "42K Assessoria Esportiva",
    "edicao": "1ª edição",
    "distancias": ["10 km", "5 km", "Kids"],
    "descricao": "Primeira edição da Corre, 89, com largada no Mercado Municipal, na região central de Joinville. O mapa detalhado do percurso ainda não foi divulgado.",
    "oficialUrl": "https://www.ticketsports.com.br/e/CORRE%2C+89-88854",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "02",
    "prazoInscricaoDia": "15",
    "retiradaKit": "Data e local a divulgar até a semana do evento.",
    "regulamento": "https://storagefileta.blob.core.windows.net/ticketagora/arquivos/evento/88854/7e2b3966d6a94d108328af6a5af5f77f639289783559519814.pdf",
    "lotes": ["2027-01-15|2º lote|Com camisa: R$ 99,90; Sem camisa: R$ 85,90", "2027-02-15|3º lote (sem camisa)|Sem camisa: R$ 89,50", "2027-02-15|Kids|Kids: R$ 59,90"]
  },
  {
    "id": "2a-femme-run-rio-negrinho",
    "nome": "2ª Femme Run Edition",
    "dia": "07",
    "mes": "03",
    "mesTxt": "MAR",
    "ano": 2027,
    "dataExtenso": "7 de março de 2027",
    "cidade": "Rio Negrinho, SC",
    "largada": "Sociedade Musical Rio Negrinho, Rua do Seminário, 886, às 7h",
    "organizador": "CJR Academia e Eventos",
    "edicao": "2ª edição",
    "distancias": ["5 km", "Caminhada 3 km"],
    "descricao": "Corrida e caminhada só para mulheres em Rio Negrinho, na véspera do Dia Internacional da Mulher.",
    "oficialUrl": "https://www.ticketsports.com.br/e/2%C2%AA+FEMME+RUN+EDITION-89405",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "03",
    "prazoInscricaoDia": "03",
    "retiradaKit": "06/03, das 8h às 16h: Sociedade Musical Rio Negrinho, Rua do Seminário, 886<br>07/03, das 5h às 6h30: Sociedade Musical Rio Negrinho, Rua do Seminário, 886<br>Prova exclusiva para mulheres.",
    "regulamento": "https://www.ticketsports.com.br/e/2%C2%AA+FEMME+RUN+EDITION-89405",
    "lotes": ["2027-03-03|Lote único|Individual: R$ 90; 60 anos ou mais e PCD: R$ 45"]
  },
  {
    "id": "3a-corrida-baden-run",
    "nome": "3ª Corrida Baden Run",
    "dia": "07",
    "mes": "03",
    "mesTxt": "MAR",
    "ano": 2027,
    "dataExtenso": "7 de março de 2027",
    "cidade": "Blumenau, SC",
    "largada": "Caça e Tiro Badenfurt, Rua Heinrich Hemmer, 2980, Badenfurt, às 7h (5 km); às 7h05 (10 km); às 7h10 (Caminhada 3 km); às 9h (Kids)",
    "organizador": "Urbanos e MGZ",
    "edicao": "3ª edição",
    "distancias": ["10 km", "5 km", "Caminhada 3 km", "Kids"],
    "descricao": "Corrida de bairro no Badenfurt, em Blumenau, com base no clube de caça e tiro. A prova infantil sai só depois da chegada do último corredor.",
    "oficialUrl": "https://www.movnow.com.br/eventos/369-baden-run",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "03",
    "prazoInscricaoDia": "03",
    "retiradaKit": "06/03, das 8h às 14h: Caça e Tiro Badenfurt, Rua Heinrich Hemmer, 2980, Badenfurt",
    "regulamento": "https://cdn.movnow.com.br/events/regulations/88308689-9273-4bb0-8b35-55b98cbbdd86.pdf",
    "lotes": ["2027-01-08|1º lote|Corrida, kit completo: R$ 104; Corrida, kit básico: R$ 84; Caminhada ou kids, kit completo: R$ 94; Caminhada ou kids, kit básico: R$ 74", "2027-02-08|2º lote|Corrida, kit completo: R$ 129; Corrida, kit básico: R$ 99; Caminhada ou kids, kit completo: R$ 119; Caminhada ou kids, kit básico: R$ 89", "2027-03-03|3º lote (kit básico)|Corrida, kit básico: R$ 109; Caminhada ou kids, kit básico: R$ 99"]
  },
  {
    "id": "5a-corrida-de-verao-penha",
    "nome": "5ª Corrida de Verão de Penha",
    "dia": "07",
    "mes": "03",
    "mesTxt": "MAR",
    "ano": 2027,
    "dataExtenso": "7 de março de 2027",
    "cidade": "Penha, SC",
    "largada": "Praia Alegre, Rua Ivo Silveira, Centro, às 6h (10 km e 5 km)",
    "organizador": "FTA Sports",
    "edicao": "5ª edição",
    "distancias": ["10 km", "5 km", "Kids"],
    "descricao": "Corrida matinal na Praia Alegre, em Penha, para fechar a temporada de verão. Tem duas distâncias adultas e prova infantil.",
    "oficialUrl": "https://www.ticketsports.com.br/e/5%C2%AA+CORRIDA+DE+VER%C3%83O+PENHA+-+SC-89234",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "02",
    "prazoInscricaoDia": "28",
    "retiradaKit": "Data e local a divulgar. Levar confirmação, comprovante de pagamento e RG; terceiros com autorização.",
    "regulamento": "https://storagefileta.blob.core.windows.net/ticketagora/arquivos/evento/89234/5272d35060ab433d9d9fce91ad7a7e27639317454874358502.pdf",
    "lotes": ["2026-12-31|1º lote|Kit básico: R$ 89; Kit up: R$ 119", "2027-01-31|2º lote|Kit básico: R$ 99; Kit up: R$ 129", "2027-02-21|3º lote|Kit básico: R$ 109; Kit up: R$ 139", "2027-02-21|Kids|Kids, kit básico: R$ 49; Kids, kit up: R$ 79"]
  },
  {
    "id": "corrida-pelas-mulheres-joinville-2027",
    "nome": "Corrida pelas Mulheres",
    "dia": "07",
    "mes": "03",
    "mesTxt": "MAR",
    "ano": 2027,
    "dataExtenso": "7 de março de 2027",
    "cidade": "Joinville, SC",
    "largada": "Shopping Mueller Joinville, Rua Pedro Lobo, Centro, às 6h (7 km, 5,5 km e Caminhada); às 7h (Kids)",
    "organizador": "42K Assessoria Esportiva",
    "edicao": "Edição 2027",
    "distancias": ["7 km", "5,5 km", "Caminhada", "Kids"],
    "descricao": "Prova de rua no centro de Joinville na véspera do Dia da Mulher, com corrida, caminhada e baterias infantis. Quem corre várias etapas do circuito tem opção de combo.",
    "oficialUrl": "https://www.ticketsports.com.br/e/CORRIDA+PELAS+MULHERES+2027+-+JOINVILLE-SC+-88897",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "03",
    "prazoInscricaoDia": "02",
    "retiradaKit": "06/03, horário a divulgar: Shopping Mueller Joinville<br>Horário a definir.",
    "regulamento": "https://storagefileta.blob.core.windows.net/ticketagora/arquivos/evento/88897/4082fc546e304b9db85858a4064d770b639294085495674911.pdf",
    "lotes": ["2027-01-16|Promocional|Kit completo: R$ 85; Kit simples: R$ 69", "2027-02-16|1º lote|Kit completo: R$ 95; Kit simples: R$ 79", "2027-03-02|2º lote|Kit completo: R$ 99; Kit simples: R$ 89", "2027-03-02|Caminhada e kids|Caminhada: R$ 69; Kids: R$ 49"]
  },
  {
    "id": "3a-corrida-da-guarda-municipal-2027",
    "nome": "3ª Corrida da Guarda Municipal",
    "dia": "08",
    "mes": "03",
    "mesTxt": "MAR",
    "ano": 2027,
    "dataExtenso": "8 de março de 2027",
    "cidade": "Joinville, SC",
    "largada": "Mercado Municipal de Joinville, Av. Dr. Paulo Medeiros, S/N, Centro, às 20h (Kids); às 20h30 (5,5 km e Caminhada 5,5 km)",
    "organizador": "Number Esportes e Km Eventos, pela Associação dos Guardas Municipais de Joinville (AGMJ)",
    "edicao": "3ª edição",
    "distancias": ["5,5 km", "Caminhada 5,5 km", "Kids"],
    "descricao": "Corrida noturna em plena segunda-feira, na véspera do aniversário de Joinville, organizada para a associação dos guardas municipais. Integrantes das forças de segurança têm valor próprio.",
    "oficialUrl": "https://gruposnumber.ultranocode.com.br/corrida-publica/3-corrida-da-guarda-municipal-2027",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "02",
    "prazoInscricaoDia": "12",
    "retiradaKit": "Data, local e horário a definir pela organização.",
    "regulamento": "https://iqhpnypkggnpwritiqxz.supabase.co/storage/v1/object/public/race-regulations/20c1ba81-7ef0-49a3-bb48-a9c7f858c6a8/regulamento.pdf",
    "lotes": ["2027-01-20|2º lote|Individual: R$ 75; Forças de segurança: R$ 55", "2027-02-12|3º lote|Individual: R$ 85; Forças de segurança: R$ 65", "2027-02-12|Kids|Kids: R$ 65"]
  },
  {
    "id": "meia-maratona-joinville-32",
    "nome": "32ª Meia Maratona de Joinville",
    "dia": "14",
    "mes": "03",
    "mesTxt": "MAR",
    "ano": 2027,
    "dataExtenso": "14 de março de 2027",
    "cidade": "Joinville, SC",
    "largada": "Expocentro Edmundo Doubrawa, Avenida José Vieira, 315, América, às 5h30 (21 km); às 6h (5 km)",
    "organizador": "Associação Corville de Atletismo, com realização da KM Eventos e da Number Esportes",
    "edicao": "32ª edição",
    "distancias": ["21 km", "5 km"],
    "descricao": "A mais tradicional meia maratona de Joinville chega à 32ª edição, em percurso plano a partir do Expocentro. Há corte por tempo no km 12 para quem corre a distância maior.",
    "oficialUrl": "https://eventos.km.esp.br/kmsports/evento/32-meia-maratona-de-joinville",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "03",
    "prazoInscricaoDia": "01",
    "retiradaKit": "14/03, das 4h às 5h15: Expocentro Edmundo Doubrawa, só para atletas de outras cidades, Avenida José Vieira, 315, América<br>Joinvilenses retiram antes da prova, em datas a divulgar na semana do evento. Não há envio por correio.",
    "regulamento": "https://eventos.km.esp.br/kmsports/evento/32-meia-maratona-de-joinville/regulamento",
    "lotes": ["2027-01-17|3º lote|21 km com camisa: R$ 129,90; 21 km sem camisa: R$ 109,90; 5 km com camisa: R$ 109,90; 5 km sem camisa: R$ 99,90", "2027-02-10|4º lote (com camisa)|21 km com camisa: R$ 134,90; 5 km com camisa: R$ 114,90", "2027-03-01|5º lote (sem camisa)|21 km sem camisa: R$ 119,90; 5 km sem camisa: R$ 109,90"]
  },
  {
    "id": "meia-maratona-de-schroeder",
    "nome": "1ª Meia Maratona Banana Brasil de Schroeder",
    "dia": "20",
    "mes": "03",
    "mesTxt": "MAR",
    "ano": 2027,
    "dataExtenso": "20 de março de 2027",
    "cidade": "Schroeder, SC",
    "largada": "",
    "organizador": "Conecta Eventos",
    "edicao": "1ª edição",
    "distancias": ["21 km", "10 km", "5 km", "Kids"],
    "descricao": "Primeira meia maratona de Schroeder, agora com todas as provas na mesma manhã de sábado. O trajeto passa por pontos da história da cidade; o regulamento ainda não foi publicado.",
    "oficialUrl": "https://app.sprinta.com.br/event/3946956abfeb728b55d",
    "lotes": ["|1º lote|Kit básico: R$ 109; Sem kit: R$ 79; Kids: R$ 45"]
  },
  {
    "id": "1a-corrida-igreja-luterana-bela-alianca",
    "nome": "1ª Corrida Igreja Luterana Bela Aliança",
    "dia": "21",
    "mes": "03",
    "mesTxt": "MAR",
    "ano": 2027,
    "dataExtenso": "21 de março de 2027",
    "cidade": "São Bento do Sul, SC",
    "largada": "Igreja Luterana Bela Aliança, Estrada Dona Francisca, 3980-4234, às 7h",
    "organizador": "CJR Academia e Eventos",
    "edicao": "1ª edição",
    "distancias": ["7,5 km"],
    "descricao": "Estreia de uma corrida de distância única na Estrada Dona Francisca, em São Bento do Sul, promovida pela comunidade luterana Bela Aliança.",
    "oficialUrl": "https://www.ticketsports.com.br/e/1%C2%AA+CORRIDA+IGREJA+LUTERANA+BELA+ALIAN%C3%87A-88901",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "03",
    "prazoInscricaoDia": "12",
    "retiradaKit": "20/03, das 9h às 16h: Local a definir<br>21/03, das 5h às 6h30: Local da largada, Estrada Dona Francisca, 3980-4234",
    "regulamento": "https://www.ticketsports.com.br/e/1%C2%AA+CORRIDA+IGREJA+LUTERANA+BELA+ALIAN%C3%87A-88901",
    "lotes": ["2027-03-12|Lote único|Individual: R$ 85; 60 anos ou mais e PCD: R$ 42,50"]
  },
  {
    "id": "corrida-mulheres-na-pista-blumenau-2027",
    "nome": "Corrida Mulheres na Pista, etapa Blumenau",
    "dia": "21",
    "mes": "03",
    "mesTxt": "MAR",
    "ano": 2027,
    "dataExtenso": "21 de março de 2027",
    "cidade": "Blumenau, SC",
    "largada": "Neumarkt Shopping, às 6h30 (8 km e 4 km); às 7h30 (Kids)",
    "organizador": "Number Esportes",
    "edicao": "Edição 2027",
    "distancias": ["8 km", "4 km", "Kids"],
    "descricao": "Etapa de Blumenau da corrida Mulheres na Pista, exclusiva para mulheres, com saída e chegada em um shopping da cidade. Tem duas distâncias e prova infantil em baterias por idade.",
    "oficialUrl": "https://gruposnumber.ultranocode.com.br/corrida-publica/corrida-mulheres-na-pista-blumenau-2027-2027",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "03",
    "prazoInscricaoDia": "15",
    "retiradaKit": "19/03, das 16h às 21h: Neumarkt Shopping<br>20/03, das 10h às 19h: Neumarkt Shopping<br>21/03, das 5h45 às 6h15: Local da largada, só para atletas de outras cidades<br>A retirada no dia da prova precisa ser pedida antes à organização, com comprovante de endereço.",
    "regulamento": "https://iqhpnypkggnpwritiqxz.supabase.co/storage/v1/object/public/race-regulations/7e18d805-2513-43b1-aa16-7657954532fa/regulamento-1797620220912.pdf",
    "lotes": ["2027-01-19|1º lote|Premium: R$ 119,90; Gold: R$ 89,90; Econômico: R$ 69,90", "2027-02-23|2º lote|Premium: R$ 129,90; Gold: R$ 104,90; Econômico: R$ 79,90", "2027-03-15|3º lote (econômico)|Econômico: R$ 99,90", "2027-01-19|1º lote kids|Kids com camiseta: R$ 59,90; Kids sem camiseta: R$ 49,90", "2027-03-15|2º lote kids|Kids sem camiseta: R$ 59,90"]
  },
  {
    "id": "2a-corrida-do-fogo-canoinhas",
    "nome": "2ª Corrida do Fogo, Bombeiros de Canoinhas",
    "dia": "27",
    "mes": "03",
    "mesTxt": "MAR",
    "ano": 2027,
    "dataExtenso": "27 de março de 2027",
    "cidade": "Canoinhas, SC",
    "largada": "9º Batalhão de Bombeiros Militar, Rua Barão do Rio Branco, 440, Centro, às 19h (Kids); às 20h (5 km)",
    "organizador": "Nikki Sports",
    "edicao": "2ª edição",
    "distancias": ["5 km", "Kids"],
    "descricao": "Corrida noturna de sábado com largada e chegada no quartel dos bombeiros de Canoinhas. As crianças de até 13 anos correm antes dos adultos.",
    "oficialUrl": "https://www.ticketsports.com.br/e/2%C2%AA+CORRIDA+DO+FOGO+-+BOMBEIROS+DE+CANOINHAS-89279",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "03",
    "prazoInscricaoDia": "21",
    "retiradaKit": "25/03, das 9h às 17h: Brazuca Esportes, Rua Vidal Ramos, 907, Centro<br>26/03, das 9h às 17h: Brazuca Esportes, Rua Vidal Ramos, 907, Centro<br>27/03, das 17h às 19h30: 9º Batalhão de Bombeiros Militar, Rua Barão do Rio Branco, 440, Centro<br>Levar documento com foto e comprovante. Terceiros precisam de autorização assinada e cópia do documento.",
    "regulamento": "https://storagefileta.blob.core.windows.net/ticketagora/arquivos/evento/89279/426e7a1c23134bbfac2dc0002267e2b7639323206464423672.pdf",
    "lotes": ["2026-12-31|1º lote|Kit completo: R$ 75; Kit simples: R$ 60", "2027-01-31|2º lote|Kit completo: R$ 85; Kit simples: R$ 70", "2027-02-28|3º lote|Kit completo: R$ 95; Kit simples: R$ 80", "2027-03-21|4º lote|Kit completo: R$ 110; Kit simples: R$ 95", "2027-03-21|Kids|Kids: R$ 50"]
  },
  {
    "id": "5a-corrida-dos-anjos-itajai",
    "nome": "5ª Corrida dos Anjos",
    "dia": "04",
    "mes": "04",
    "mesTxt": "ABR",
    "ano": 2027,
    "dataExtenso": "4 de abril de 2027",
    "cidade": "Itajaí, SC",
    "largada": "Praça Genésio Miranda Lins (Beira-Rio), às 7h30",
    "organizador": "Hospital Infantil Pequeno Anjo",
    "edicao": "5ª edição",
    "distancias": ["10 km", "5 km"],
    "descricao": "Corrida beneficente na Beira-Rio de Itajaí, organizada pelo Hospital Infantil Pequeno Anjo. O lucro vai para melhorias na estrutura do hospital.",
    "oficialUrl": "https://www.vemcorrer.com/evento/364-5d-corrida-dos-anjos",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "03",
    "prazoInscricaoDia": "29",
    "retiradaKit": "03/04, horário a divulgar: Local e horário a divulgar<br>Atletas de fora podem retirar no local da prova, uma hora antes. Terceiros precisam de autorização.",
    "regulamento": "https://www.vemcorrer.com/evento/download-regulamento?id=861",
    "lotes": ["2027-03-29|Lote único|5 km e 10 km: R$ 120"]
  },
  {
    "id": "corrida-pela-inclusao-joinville-2027",
    "nome": "Corrida pela Inclusão",
    "dia": "04",
    "mes": "04",
    "mesTxt": "ABR",
    "ano": 2027,
    "dataExtenso": "4 de abril de 2027",
    "cidade": "Joinville, SC",
    "largada": "Shopping Mueller Joinville, Rua Pedro Lobo, Centro, às 7h (8 km, 3 km e Caminhada); às 8h (Kids); às 8h30 (1 km para pessoas com deficiência intelectual e autistas)",
    "organizador": "42K Assessoria Esportiva",
    "edicao": "Edição 2027",
    "distancias": ["8 km", "3 km", "Caminhada", "Kids", "1 km para pessoas com deficiência intelectual e autistas"],
    "descricao": "Corrida no centro de Joinville que reserva uma prova gratuita para pessoas com deficiência intelectual e autistas. Também tem caminhada e baterias infantis.",
    "oficialUrl": "https://www.ticketsports.com.br/e/CORRIDA+PELA+INCLUS%C3%83O+2027+-+JOINVILLE-SC+-88899",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "03",
    "prazoInscricaoDia": "27",
    "retiradaKit": "03/04, horário a divulgar: Shopping Mueller Joinville<br>Horário a definir.",
    "regulamento": "https://storagefileta.blob.core.windows.net/ticketagora/arquivos/evento/88899/c839758364dd4eafa1a3ceece7136704639294115803958368.pdf",
    "lotes": ["2027-02-13|Promocional|Kit completo: R$ 85; Kit simples: R$ 69", "2027-03-13|1º lote|Kit completo: R$ 95; Kit simples: R$ 79", "2027-03-27|2º lote|Kit completo: R$ 99; Kit simples: R$ 89", "2027-03-27|Caminhada e kids|Caminhada: R$ 69; Kids: R$ 49"]
  },
  {
    "id": "meia-maratona-de-palhoca-2027",
    "nome": "6ª Meia Maratona de Palhoça",
    "dia": "04",
    "mes": "04",
    "mesTxt": "ABR",
    "ano": 2027,
    "dataExtenso": "4 de abril de 2027",
    "cidade": "Palhoça, SC",
    "largada": "Unisul Pedra Branca, Avenida Pedra Branca, Pedra Branca, às 7h (21 km e 10 km); às 7h10 (5 km); às 9h30 (Kids)",
    "organizador": "ACORSJ e TM4 Sports",
    "edicao": "6ª edição",
    "distancias": ["21 km", "10 km", "5 km", "Caminhada 3 km", "Kids"],
    "descricao": "Meia maratona nas ruas planas e arborizadas da Pedra Branca, em Palhoça, na Grande Florianópolis. O evento tem distâncias menores, caminhada e maratoninha para as crianças.",
    "oficialUrl": "https://www.ticketsports.com.br/e/MEIA+MARATONA+DE+PALHO%C3%87A+2027-88249",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "03",
    "prazoInscricaoDia": "20",
    "retiradaKit": "02/04, horário a divulgar: Local e horário a definir<br>03/04, horário a divulgar: Local e horário a definir<br>Sem entrega no dia da prova. Terceiros com autorização assinada e cópia do documento do atleta.",
    "regulamento": "https://storagefileta.blob.core.windows.net/ticketagora/arquivos/evento/88249/f7d1fab26f1e4e17a241fd7ef063b379639275855874561477.pdf",
    "lotes": ["2027-02-02|2º lote|Padrão com kit: R$ 169; Básico sem camisa: R$ 149", "2027-03-21|3º lote|Padrão com kit: R$ 179; Básico sem camisa: R$ 159", "2027-03-20|Kids|Kids: R$ 25"]
  },
  {
    "id": "meia-maratona-ecologica-camboriu-2027",
    "nome": "16ª Meia Maratona Ecológica de Camboriú",
    "dia": "04",
    "mes": "04",
    "mesTxt": "ABR",
    "ano": 2027,
    "dataExtenso": "4 de abril de 2027",
    "cidade": "Camboriú, SC",
    "largada": "Ginásio Irineu Bornhausen, Rua Maria da Glória, Centro, às 5h45 (21 km e 21 km em dupla); às 6h (5 km)",
    "organizador": "",
    "edicao": "16ª edição",
    "distancias": ["21 km", "21 km em dupla", "5 km", "Kids"],
    "descricao": "Meia maratona tradicional de Camboriú, disputada junto com a Corrida das Águas. Os 21 km podem ser divididos em dupla, com troca no Caminho da Palha.",
    "oficialUrl": "https://www.vemcorrer.com/evento/402-meia-maratona-ecologica-de-camboriu-sc-2027",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "03",
    "prazoInscricaoDia": "25",
    "retiradaKit": "03/04, das 13h às 18h: Ginásio Irineu Bornhausen, Rua Maria da Glória, Centro<br>No dia da prova, das 4h às 5h, só número e chip, sem o kit completo. Terceiros precisam de autorização.",
    "regulamento": "https://www.vemcorrer.com/evento/download-regulamento?id=892",
    "lotes": ["2027-02-07|2º lote|Sem kit: R$ 109,90; Com kit: R$ 139,90", "2027-03-07|3º lote|Sem kit: R$ 119,90; Com kit: R$ 169,90", "2027-03-25|4º lote|Sem kit: R$ 139,80; Com kit: R$ 219,80", "2027-03-25|Kids|Kids: R$ 50"]
  },
  {
    "id": "corridas-do-bem-sesi-brusque-2027",
    "nome": "Corridas do Bem SESI + Saúde, etapa Brusque",
    "dia": "10",
    "mes": "04",
    "mesTxt": "ABR",
    "ano": 2027,
    "dataExtenso": "10 de abril de 2027",
    "cidade": "Brusque, SC",
    "largada": "às 17h (10 km, 5 km e Caminhada 5 km)",
    "organizador": "SESI/SC e On Eventos Esportivos",
    "edicao": "Edição 2027",
    "distancias": ["10 km", "5 km", "Caminhada 5 km", "Kids"],
    "descricao": "Etapa de Brusque do circuito do SESI, em um fim de tarde de sábado. Parte da arrecadação vai para uma entidade beneficente da cidade.",
    "oficialUrl": "https://www.ticketsports.com.br/e/CORRIDAS+DO+BEM+SESI+%2B+SA%C3%9ADE+2027+-+ETAPA+BRUSQUE-89385",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "04",
    "prazoInscricaoDia": "04",
    "retiradaKit": "Local e datas a divulgar. Industriários e colaboradores da FIESC comprovam o vínculo na retirada.",
    "regulamento": "https://drive.google.com/file/d/15DMtQ3pVNNSgBViipNMSFpVpg1HuebpV/view",
    "lotes": ["|Promocional 1 (50 vagas)|Corrida: R$ 79", "|Promocional 2 (50 vagas)|Corrida: R$ 89", "2027-04-04|Valor regular|Corrida, industriário: R$ 99; Corrida, comunidade: R$ 109; Colaborador FIESC: R$ 65; Caminhada: R$ 79; Kids: R$ 32"]
  },
  {
    "id": "corrida-mulheres-na-pista-joinville-2027",
    "nome": "Corrida Mulheres na Pista, etapa Joinville",
    "dia": "11",
    "mes": "04",
    "mesTxt": "ABR",
    "ano": 2027,
    "dataExtenso": "11 de abril de 2027",
    "cidade": "Joinville, SC",
    "largada": "Level Garden, Av. Santos Dumont, 2400, às 7h (8 km, 4 km e Kangoo 4 km); às 8h15 (Kids)",
    "organizador": "Number Esportes",
    "edicao": "Edição 2027",
    "distancias": ["8 km", "4 km", "Kangoo 4 km", "Kids"],
    "descricao": "Etapa de Joinville do Mulheres na Pista, na zona norte da cidade. Além da corrida tradicional, há uma modalidade feita com botas Kangoo.",
    "oficialUrl": "https://gruposnumber.ultranocode.com.br/corrida-publica/corrida-mulheres-na-pista-joinville-2027-2027",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "04",
    "prazoInscricaoDia": "02",
    "regulamento": "https://iqhpnypkggnpwritiqxz.supabase.co/storage/v1/object/public/race-regulations/ce17902b-2aa2-4d8b-ae1c-431519833e71/regulamento-1797624408494.pdf",
    "lotes": ["2027-02-16|1º lote|Premium: R$ 119,90; Gold: R$ 89,90; Econômico: R$ 69,90", "2027-03-15|2º lote|Premium: R$ 129,90; Gold: R$ 104,90; Econômico: R$ 79,90", "2027-04-02|3º lote (econômico)|Econômico: R$ 99,90", "2027-02-16|1º lote kids|Kids com camiseta: R$ 59,90; Kids sem camiseta: R$ 49,90", "2027-04-02|2º lote kids|Kids: R$ 59,90"]
  },
  {
    "id": "corridas-do-bem-sesi-rio-do-sul-2027",
    "nome": "Corridas do Bem SESI + Saúde, etapa Rio do Sul",
    "dia": "11",
    "mes": "04",
    "mesTxt": "ABR",
    "ano": 2027,
    "dataExtenso": "11 de abril de 2027",
    "cidade": "Rio do Sul, SC",
    "largada": "às 7h (10 km, 5 km e Caminhada 5 km)",
    "organizador": "SESI/SC e On Eventos Esportivos",
    "edicao": "Edição 2027",
    "distancias": ["10 km", "5 km", "Caminhada 5 km", "Kids"],
    "descricao": "Etapa do Alto Vale no circuito do SESI, com corrida, caminhada e prova infantil. Parte da arrecadação vai para uma entidade beneficente da cidade.",
    "oficialUrl": "https://www.ticketsports.com.br/e/CORRIDAS+DO+BEM+SESI+%2B+SA%C3%9ADE+2027+-+ETAPA+RIO+DO+SUL-89387",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "04",
    "prazoInscricaoDia": "05",
    "retiradaKit": "Local e datas a divulgar. Industriários e colaboradores da FIESC comprovam o vínculo na retirada.",
    "regulamento": "https://drive.google.com/file/d/15DMtQ3pVNNSgBViipNMSFpVpg1HuebpV/view",
    "lotes": ["|Promocional 1 (50 vagas)|Corrida: R$ 79", "|Promocional 2 (50 vagas)|Corrida: R$ 89", "2027-04-05|Valor regular|Corrida, industriário: R$ 99; Corrida, comunidade: R$ 109; Colaborador FIESC: R$ 65; Caminhada: R$ 79; Kids: R$ 32"]
  },
  {
    "id": "meia-internacional-balneario-camboriu",
    "nome": "Meia Maratona Internacional de Balneário Camboriú",
    "dia": "17",
    "mes": "04",
    "mesTxt": "ABR",
    "ano": 2027,
    "dataExtenso": "17 e 18 de abril de 2027",
    "cidade": "Balneário Camboriú, SC",
    "largada": "Arena do Evento, Barra Sul, Avenida Atlântica, altura da Rua 4600, Barra Sul, 17/04 às 16h (Kids); 17/04 às 17h (10 km e 5 km); 18/04 às 6h01 (21 km e 21 km em dupla)",
    "organizador": "Corre Brasil",
    "edicao": "Edição 2027",
    "distancias": ["21 km", "21 km em dupla", "10 km", "5 km", "Kids"],
    "descricao": "Fim de semana de corrida na Barra Sul: provas curtas na areia no sábado e a meia maratona no asfalto no domingo. A subida da Estrada da Rainha, encarada na ida e na volta, é a marca do percurso longo.",
    "oficialUrl": "https://www.vemcorrer.com/evento/393-meia-maratona-de-balneario-camboriu-2027",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "04",
    "prazoInscricaoDia": "08",
    "retiradaKit": "16/04, das 14h às 19h: Arena do Evento, Avenida Atlântica, altura da Rua 4600, Barra Sul<br>17/04, das 9h às 18h: Arena do Evento (5 km, 10 km e kids até as 15h), Avenida Atlântica, altura da Rua 4600, Barra Sul<br>No domingo, das 5h às 5h30, só chip e número para os 21 km.",
    "regulamento": "https://www.vemcorrer.com/evento/download-regulamento?id=860",
    "lotes": ["2027-02-04|2º lote|5 km sem kit: R$ 89; 5 km kit padrão: R$ 189; 5 km kit plus: R$ 309; 10 km sem kit: R$ 109; 10 km kit padrão: R$ 209; 10 km kit plus: R$ 329; 21 km sem kit: R$ 149; 21 km kit padrão: R$ 249; 21 km kit plus: R$ 369; Dupla sem kit, por pessoa: R$ 144,50; Dupla kit padrão, por pessoa: R$ 244,50", "2027-03-29|3º lote|5 km sem kit: R$ 109; 5 km kit padrão: R$ 209; 5 km kit plus: R$ 329; 10 km sem kit: R$ 129; 10 km kit padrão: R$ 229; 10 km kit plus: R$ 349; 21 km sem kit: R$ 169; 21 km kit padrão: R$ 269; 21 km kit plus: R$ 389; Dupla sem kit, por pessoa: R$ 164,50; Dupla kit padrão, por pessoa: R$ 264,50", "2027-04-08|4º lote|5 km sem kit: R$ 129; 5 km kit padrão: R$ 229; 5 km kit plus: R$ 349; 10 km sem kit: R$ 149; 10 km kit padrão: R$ 249; 10 km kit plus: R$ 369; 21 km sem kit: R$ 189; 21 km kit padrão: R$ 289; 21 km kit plus: R$ 409; Dupla sem kit, por pessoa: R$ 184,50; Dupla kit padrão, por pessoa: R$ 284,50", "2027-04-08|Kids|Kids: R$ 70"]
  },
  {
    "id": "meia-maratona-interestadual-riomafra",
    "nome": "Meia Maratona Interestadual Riomafra",
    "dia": "18",
    "mes": "04",
    "mesTxt": "ABR",
    "ano": 2027,
    "dataExtenso": "18 de abril de 2027",
    "cidade": "Rio Negro, PR",
    "largada": "Parque de Eventos Valmor Nardes, Av. Luiz Carlos Pereira Tourinho, Volta Grande, às 6h (21 km); às 6h30 (10 km); às 6h40 (5 km)",
    "organizador": "CJR Academia e Eventos",
    "edicao": "Edição 2027",
    "distancias": ["21 km", "10 km", "5 km"],
    "descricao": "Meia maratona que une as cidades vizinhas de Rio Negro, no Paraná, e Mafra, em Santa Catarina. A largada fica no parque de eventos do lado paranaense e há opções mais curtas.",
    "oficialUrl": "https://www.ticketsports.com.br/e/MEIA+MARATONA+INTERESTADUAL+RIOMAFRA-88819",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "04",
    "prazoInscricaoDia": "12",
    "retiradaKit": "16/04, das 9h às 18h30: RioMafra Mix, Rua Cel. Nicolau Bley Neto, 301, sala 105, Centro<br>17/04, das 9h às 18h30: RioMafra Mix, Rua Cel. Nicolau Bley Neto, 301, sala 105, Centro<br>18/04, das 4h às 6h: Parque de Eventos Valmor Nardes, Av. Luiz Carlos Pereira Tourinho, Volta Grande",
    "regulamento": "https://storagefileta.blob.core.windows.net/ticketagora/arquivos/evento/88819/89f0454932e44a2d9545683615816953639283901525324066.pdf",
    "lotes": ["2027-04-12|Lote único|21 km: R$ 120; 5 km e 10 km: R$ 90; 21 km, 60 anos ou mais e PCD: R$ 60; 5 km e 10 km, 60 anos ou mais e PCD: R$ 45"]
  },
  {
    "id": "revezamento-10-milhas-morro-azul",
    "nome": "XII Revezamento 10 Milhas Morro Azul",
    "dia": "25",
    "mes": "04",
    "mesTxt": "ABR",
    "ano": 2027,
    "dataExtenso": "25 de abril de 2027",
    "cidade": "Timbó, SC",
    "largada": "Pavilhão de Eventos Henry Paul, Centro, às 7h",
    "organizador": "KW Eventos Esportivos",
    "edicao": "12ª edição",
    "distancias": ["10 milhas solo", "10 milhas em equipe (dupla ou quarteto)", "Turbo 12 milhas"],
    "descricao": "Prova tradicional de Timbó que pode ser feita sozinho, em dupla ou em quarteto, na região do Morro Azul. Para quem quer mais, existe a versão Turbo, mais longa.",
    "oficialUrl": "https://www.kweventosesportivos.com.br/evento/xi-revezamento-10-milhas-morro-azul-2027",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "04",
    "prazoInscricaoDia": "15",
    "retiradaKit": "Retirada na véspera, em local e horário a definir.",
    "regulamento": "https://www.kweventosesportivos.com.br/painel/upload/doc/inscricao/doc-042-17082026094241-588fdfa645b7f3c260188494bcafa149.pdf",
    "lotes": ["2027-03-28|1º lote|Solo com kit: R$ 120; Solo sem kit: R$ 80; Dupla com kit: R$ 240; Dupla sem kit: R$ 160; Quarteto com kit: R$ 480; Quarteto sem kit: R$ 320; Turbo com kit: R$ 160; Turbo sem kit: R$ 120", "2027-04-15|2º lote (sem kit)|Solo sem kit: R$ 90; Dupla sem kit: R$ 180; Quarteto sem kit: R$ 360; Turbo sem kit: R$ 140"]
  },
  {
    "id": "meia-internacional-florianopolis",
    "nome": "Meia Maratona Internacional de Florianópolis Oakberry",
    "dia": "01",
    "mes": "05",
    "mesTxt": "MAI",
    "ano": 2027,
    "dataExtenso": "1º e 2 de maio de 2027",
    "cidade": "Florianópolis, SC",
    "largada": "Praça Portugal (Trapiche da Beira-Mar Norte), Avenida Jornalista Rubens de Arruda Ramos, s/n",
    "organizador": "Sportsland",
    "edicao": "Edição 2027",
    "distancias": ["21 km", "10 km", "5 km", "Kids"],
    "descricao": "Dois dias de provas à beira-mar, com as distâncias curtas no sábado e a meia maratona no domingo. Quem corre nos dois dias entra nos desafios combinados e leva medalha extra.",
    "oficialUrl": "https://www.ticketsports.com.br/e/MEIA+MARATONA+INTERNACIONAL+DE+FLORIAN%C3%93POLIS+OAKBERRY+2027-87178",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "04",
    "prazoInscricaoDia": "19",
    "retiradaKit": "Datas e local a divulgar. Sem entrega no dia da prova. Levar documento e comprovante; terceiros precisam de autorização assinada e documento do atleta.",
    "regulamento": "https://storagefileta.blob.core.windows.net/ticketagora/arquivos/evento/87178/1cb00cd316074f0890af3c47b4b561fd639150709818909091.pdf",
    "lotes": ["2027-03-07|Lote 6|5 km e 10 km, kit básico: R$ 182; 5 km e 10 km, kit padrão: R$ 194; 5 km e 10 km, kit finisher: R$ 274; 5 km e 10 km, kit VIP: R$ 542; 21 km, kit básico: R$ 244; 21 km, kit padrão: R$ 256; 21 km, kit finisher: R$ 336; 21 km, kit VIP: R$ 602; Desafio 10+21 km, kit básico: R$ 420; Desafio 10+21 km, kit padrão: R$ 440; Desafio 10+21 km, kit finisher: R$ 600; Desafio 10+21 km, kit VIP: R$ 750; Desafio 5+21 km, kit básico: R$ 390; Desafio 5+21 km, kit padrão: R$ 410; Desafio 5+21 km, kit finisher: R$ 565; Desafio 5+21 km, kit VIP: R$ 720; Kids: R$ 105", "2027-04-04|Lote 7|5 km e 10 km, kit básico: R$ 194; 5 km e 10 km, kit padrão: R$ 206; 5 km e 10 km, kit finisher: R$ 286; 5 km e 10 km, kit VIP: R$ 554; 21 km, kit básico: R$ 266; 21 km, kit padrão: R$ 278; 21 km, kit finisher: R$ 358; 21 km, kit VIP: R$ 624; Desafio 10+21 km, kit básico: R$ 450; Desafio 10+21 km, kit padrão: R$ 470; Desafio 10+21 km, kit finisher: R$ 630; Desafio 10+21 km, kit VIP: R$ 770; Desafio 5+21 km, kit básico: R$ 415; Desafio 5+21 km, kit padrão: R$ 435; Desafio 5+21 km, kit finisher: R$ 595; Desafio 5+21 km, kit VIP: R$ 740; Kids: R$ 115", "2027-04-19|Lote 8|5 km e 10 km, kit básico: R$ 210; 5 km e 10 km, kit padrão: R$ 220; 5 km e 10 km, kit finisher: R$ 300; 5 km e 10 km, kit VIP: R$ 570; 21 km, kit básico: R$ 280; 21 km, kit padrão: R$ 290; 21 km, kit finisher: R$ 375; 21 km, kit VIP: R$ 640; Desafio 10+21 km, kit básico: R$ 480; Desafio 10+21 km, kit padrão: R$ 500; Desafio 10+21 km, kit finisher: R$ 660; Desafio 10+21 km, kit VIP: R$ 790; Desafio 5+21 km, kit básico: R$ 440; Desafio 5+21 km, kit padrão: R$ 460; Desafio 5+21 km, kit finisher: R$ 620; Desafio 5+21 km, kit VIP: R$ 755; Kids: R$ 115"]
  },
  {
    "id": "2a-massaranduba-night-run",
    "nome": "2ª Massaranduba Night Run",
    "dia": "15",
    "mes": "05",
    "mesTxt": "MAI",
    "ano": 2027,
    "dataExtenso": "15 de maio de 2027",
    "cidade": "Massaranduba, SC",
    "largada": "Pavilhão de Eventos, às 19h (10 km, 5 km e Caminhada 3 km)",
    "organizador": "KM Eventos e Nagai Runners",
    "edicao": "2ª edição",
    "distancias": ["10 km", "5 km", "Caminhada 3 km", "Kids"],
    "descricao": "Corrida noturna de sábado em Massaranduba, em que os acessórios neon do kit fazem parte do visual. A prova infantil já esgotou.",
    "oficialUrl": "https://eventos.km.esp.br/nagai-runners/evento/massaranduba-night-run",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "05",
    "prazoInscricaoDia": "10",
    "retiradaKit": "14/05, das 14h às 19h: Pavilhão de Eventos<br>15/05, das 14h às 18h30: Pavilhão de Eventos<br>Levar documento com foto e comprovante. Terceiros com procuração simples.",
    "regulamento": "https://eventos.km.esp.br/nagai-runners/evento/massaranduba-night-run/regulamento",
    "lotes": ["2027-01-31|1º lote|Com camiseta: R$ 110; Sem camiseta: R$ 90", "2027-04-19|2º lote|Com camiseta: R$ 130; Sem camiseta: R$ 110", "2027-05-10|3º lote (sem camiseta)|Sem camiseta: R$ 110"],
    "historicoId": "massaranduba-night-run"
  },
  {
    "id": "butecada-run-indaial-2027",
    "nome": "Butecada Run Indaial",
    "dia": "15",
    "mes": "05",
    "mesTxt": "MAI",
    "ano": 2027,
    "dataExtenso": "15 de maio de 2027",
    "cidade": "Indaial, SC",
    "largada": "",
    "organizador": "Ziulf Produções",
    "edicao": "Edição 2027",
    "distancias": ["8 km", "5 km", "Caminhada 3 km"],
    "descricao": "Corrida e caminhada de sábado à tarde em Indaial, seguidas de festa com shows sertanejos. O local da largada ainda será divulgado.",
    "oficialUrl": "https://www.sympla.com.br/evento/butecada-run-2027-indaial/3567995",
    "retiradaKit": "Os três kits incluem o acesso do atleta ao show depois da prova.",
    "lotes": ["2026-12-31|Lote Surpresa 01|Corrida, kit Butequeiro: R$ 69; Corrida, kit Resenha Premium: R$ 109; Caminhada, kit Pé na Estrada: R$ 39,90"]
  },
  {
    "id": "5a-corrida-apae-brusque",
    "nome": "5ª Corrida APAE Brusque, Pernas Solidárias",
    "dia": "16",
    "mes": "05",
    "mesTxt": "MAI",
    "ano": 2027,
    "dataExtenso": "16 de maio de 2027",
    "cidade": "Brusque, SC",
    "largada": "APAE Brusque, Avenida Hugo Schlosser, 236, Jardim Maluche, às 7h (10 km e 5 km)",
    "organizador": "APAE Brusque e DTO Sports",
    "edicao": "5ª edição",
    "distancias": ["10 km", "5 km", "Caminhada 3 km", "Kids"],
    "descricao": "Corrida solidária realizada pela APAE de Brusque, com saída da própria instituição. Reúne provas cronometradas, caminhada participativa e baterias infantis por idade.",
    "oficialUrl": "https://app.sprinta.com.br/event/733996b060b05b5eea",
    "retiradaKit": "15/05, horário a divulgar: APAE Brusque, Avenida Hugo Schlosser, 236, Jardim Maluche<br>Horário a divulgar. É obrigatório levar 1 produto de limpeza na retirada.",
    "regulamento": "https://www.sprinta.com.br/uploads/anexos/49898dc502172189240faf3eb6040153.pdf",
    "lotes": ["2027-01-12|Lote 1|5 km e 10 km: R$ 89; Caminhada: R$ 79; Kids: R$ 59", "2027-03-16|Lote 2|5 km e 10 km: R$ 109; Caminhada: R$ 79; Kids: R$ 59", "2027-04-27|Lote 3|5 km e 10 km: R$ 119; Caminhada: R$ 89; Kids: R$ 59", "2027-05-09|Lote 4|5 km e 10 km: R$ 129; Caminhada: R$ 99; Kids: R$ 59"]
  },
  {
    "id": "corridas-do-bem-sesi-blumenau-2027",
    "nome": "Corridas do Bem SESI + Saúde, etapa Blumenau",
    "dia": "16",
    "mes": "05",
    "mesTxt": "MAI",
    "ano": 2027,
    "dataExtenso": "16 de maio de 2027",
    "cidade": "Blumenau, SC",
    "largada": "às 7h (10 km, 5 km e Caminhada 5 km)",
    "organizador": "SESI/SC e On Eventos Esportivos",
    "edicao": "Edição 2027",
    "distancias": ["10 km", "5 km", "Caminhada 5 km", "Kids"],
    "descricao": "Etapa de Blumenau do circuito do SESI, em uma manhã de domingo. Parte da arrecadação vai para uma entidade beneficente da cidade.",
    "oficialUrl": "https://www.ticketsports.com.br/e/CORRIDAS+DO+BEM+SESI+%2B+SA%C3%9ADE+2027+-+ETAPA+BLUMENAU-89390",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "05",
    "prazoInscricaoDia": "10",
    "retiradaKit": "Local e datas a divulgar. Industriários e colaboradores da FIESC comprovam o vínculo na retirada.",
    "regulamento": "https://drive.google.com/file/d/15DMtQ3pVNNSgBViipNMSFpVpg1HuebpV/view",
    "lotes": ["|Promocional 1 (50 vagas)|Corrida: R$ 79", "|Promocional 2 (50 vagas)|Corrida: R$ 89", "2027-05-10|Valor regular|Corrida, industriário: R$ 99; Corrida, comunidade: R$ 109; Colaborador FIESC: R$ 65; Caminhada: R$ 79; Kids: R$ 32"]
  },
  {
    "id": "rio-do-rastro-marathon-2027",
    "nome": "Rio do Rastro Marathon 2027",
    "dia": "22",
    "mes": "05",
    "mesTxt": "MAI",
    "ano": 2027,
    "dataExtenso": "22 e 23 de maio de 2027",
    "cidade": "Orleans, SC",
    "largada": "Paredão de Orleans, Rua Etiene Galdenti Stwilrski, 282, 22/05 às 7h (25 km); 23/05 às 6h30 (42 km); 23/05 às 7h20 (Desafio dos 12)",
    "organizador": "Corre Brasil",
    "edicao": "Edição 2027",
    "distancias": ["42 km", "25 km", "Desafio dos 12"],
    "descricao": "Maratona de montanha no asfalto, com a subida da Serra do Rio do Rastro e chegada no mirante. Os 25 km saem de Lauro Müller e os 12 km largam já na serra.",
    "oficialUrl": "https://www.vemcorrer.com/evento/379-rio-do-rastro-marathon-2027-%7C-ediCAo-renascimento",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "05",
    "prazoInscricaoDia": "12",
    "retiradaKit": "21/05, das 9h às 19h: Centro de Eventos Galiano Zomer, Rua Rui Barbosa, Orleans<br>22/05, das 10h às 17h: Centro de Eventos Galiano Zomer (42 km e 12 km), Rua Rui Barbosa, Orleans",
    "regulamento": "https://www.vemcorrer.com/evento/download-regulamento?id=835",
    "lotes": ["2027-03-18|2º lote|42 km: R$ 899; 25 km: R$ 719; 12 km: R$ 629; Portal dos Guardiões (37 km): R$ 1.249; Missão dos Guardiões (67 km): R$ 1.519", "2027-05-12|3º lote|42 km: R$ 999; 25 km: R$ 799; 12 km: R$ 699; Portal dos Guardiões (37 km): R$ 1.399; Missão dos Guardiões (67 km): R$ 1.699"]
  },
  {
    "id": "maratona-de-tubarao-2027",
    "nome": "Maratona de Tubarão 2027",
    "dia": "23",
    "mes": "05",
    "mesTxt": "MAI",
    "ano": 2027,
    "dataExtenso": "23 de maio de 2027",
    "cidade": "Tubarão, SC",
    "largada": "Arena Multiuso Estener Soratto da Silva, Rua Manaus, 172, às 6h (42 km e 30 km); às 6h15 (21 km); às 6h30 (15 km e 10 km); às 6h40 (5 km)",
    "organizador": "Circuito Cortuba e On Eventos Esportivos",
    "edicao": "Edição 2027",
    "distancias": ["42 km", "30 km", "21 km", "15 km", "10 km", "5 km"],
    "descricao": "Abertura do Circuito Cortuba, no sul do estado, com distâncias para todos os níveis. A prova vale pontos para o ranking anual do circuito.",
    "oficialUrl": "https://www.onsportsoficial.com.br/evento/2027/corrida-de-rua/maratona-de-tubarao-2027",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "05",
    "prazoInscricaoDia": "19",
    "retiradaKit": "Entrega na Arena Multiuso, com data e horário a definir.",
    "regulamento": "https://www.onsportsoficial.com.br/painel/upload/doc/inscricao/doc-015-1aa18474fee2163699b8c4b094aebd26.pdf",
    "lotes": ["2027-05-19|Valor único|Essencial (sem camiseta): R$ 99,99; Premium: R$ 139; Plus: R$ 499"]
  },
  {
    "id": "track-field-run-series-balneario-shopping-2027",
    "nome": "Santander Track&Field Run Series, etapa Balneário Shopping",
    "dia": "23",
    "mes": "05",
    "mesTxt": "MAI",
    "ano": 2027,
    "dataExtenso": "23 de maio de 2027",
    "cidade": "Balneário Camboriú, SC",
    "largada": "Balneário Shopping, Avenida Santa Catarina, 1, Estados, às 6h (10 km); às 6h50 (5 km)",
    "organizador": "TFSports",
    "edicao": "Edição 2027",
    "distancias": ["10 km", "5 km"],
    "descricao": "Etapa de Balneário Camboriú do circuito nacional da Track&Field, com arena no shopping e atração musical depois das provas. A inscrição é feita pelo aplicativo da TFSports.",
    "oficialUrl": "https://www.tfsports.com.br/eventos/05965891-4a65-4376-96d0-5fc6b047bcb6/",
    "retiradaKit": "20/05, das 10h às 22h: Loja Track&amp;Field do Balneário Shopping, Avenida Santa Catarina, 1, Estados<br>21/05, das 10h às 22h: Loja Track&amp;Field do Balneário Shopping, Avenida Santa Catarina, 1, Estados<br>22/05, das 10h às 22h: Loja Track&amp;Field do Balneário Shopping, Avenida Santa Catarina, 1, Estados",
    "lotes": ["|Valor atual|5 km ou 10 km: R$ 139,90"]
  },
  {
    "id": "42k-de-floripa",
    "nome": "42K de Floripa",
    "dia": "30",
    "mes": "05",
    "mesTxt": "MAI",
    "ano": 2027,
    "dataExtenso": "30 de maio de 2027",
    "cidade": "Florianópolis, SC",
    "largada": "Canteiro central da Beira-Mar Continental, Av. Beira-Mar Continental, 24, Balneário",
    "organizador": "Norte Marketing Esportivo e Running Land",
    "edicao": "16ª edição",
    "distancias": ["42 km", "21 km", "5 km"],
    "descricao": "Maratona, meia e prova curta na parte continental de Florianópolis, no período do feriado de Corpus Christi. Os horários de cada distância saem na semana da prova.",
    "oficialUrl": "https://www.maratonafloripa.com.br/",
    "retiradaKit": "Data e local a divulgar. Terceiros precisam de autorização e cópia do documento do inscrito.",
    "regulamento": "https://hotsites.nortemkt.com/api/pdfs/22",
    "lotes": ["|Valor atual (todas as distâncias)|Só participação: R$ 129,90; Kit da prova: R$ 139,90; Kit Plus: R$ 199,90; Kit VIP: R$ 324,89"]
  },
  {
    "id": "corrida-verde-blumenau",
    "nome": "2ª Corrida Verde de Blumenau",
    "dia": "06",
    "mes": "06",
    "mesTxt": "JUN",
    "ano": 2027,
    "dataExtenso": "6 de junho de 2027",
    "cidade": "Blumenau, SC",
    "largada": "Prainha, Rua Paraguai, Ponta Aguda, às 7h",
    "organizador": "KW Eventos Esportivos",
    "edicao": "2ª edição",
    "distancias": ["10 km", "5 km"],
    "descricao": "Segunda edição da Corrida Verde em Blumenau, com arena montada na Prainha, às margens do rio Itajaí-Açu. São duas distâncias de rua, com e sem kit.",
    "oficialUrl": "https://www.kweventosesportivos.com.br/evento/464/2-corrida-verde-de-blumenau",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "05",
    "prazoInscricaoDia": "27",
    "retiradaKit": "Retirada na véspera, em local e horário a definir.",
    "regulamento": "https://www.kweventosesportivos.com.br/painel/upload/doc/inscricao/doc-042-01092026162959-37907ce5f65a8f731092bdf0a2b4bb35.pdf",
    "lotes": ["2027-05-05|1º lote|5 km com kit: R$ 110; 10 km com kit: R$ 120; 5 km sem kit: R$ 70; 10 km sem kit: R$ 80", "2027-05-27|2º lote (sem kit)|5 km sem kit: R$ 90; 10 km sem kit: R$ 100"]
  },
  {
    "id": "corridas-do-bem-sesi-joinville-2027",
    "nome": "Corridas do Bem SESI + Saúde, etapa Joinville",
    "dia": "19",
    "mes": "06",
    "mesTxt": "JUN",
    "ano": 2027,
    "dataExtenso": "19 de junho de 2027",
    "cidade": "Joinville, SC",
    "largada": "às 15h (10 km, 5 km e Caminhada 5 km)",
    "organizador": "SESI/SC e On Eventos Esportivos",
    "edicao": "Edição 2027",
    "distancias": ["10 km", "5 km", "Caminhada 5 km", "Kids"],
    "descricao": "Etapa de Joinville do circuito do SESI, em uma tarde de sábado. Parte da arrecadação vai para uma entidade beneficente da cidade.",
    "oficialUrl": "https://www.ticketsports.com.br/e/CORRIDAS+DO+BEM+SESI+%2B+SA%C3%9ADE+2027+-+ETAPA+JOINVILLE-89391",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "06",
    "prazoInscricaoDia": "13",
    "retiradaKit": "Local e datas a divulgar. Industriários e colaboradores da FIESC comprovam o vínculo na retirada.",
    "regulamento": "https://drive.google.com/file/d/15DMtQ3pVNNSgBViipNMSFpVpg1HuebpV/view",
    "lotes": ["|Promocional 1 (50 vagas)|Corrida: R$ 79", "|Promocional 2 (50 vagas)|Corrida: R$ 89", "2027-06-13|Valor regular|Corrida, industriário: R$ 99; Corrida, comunidade: R$ 109; Colaborador FIESC: R$ 65; Caminhada: R$ 79; Kids: R$ 32"]
  },
  {
    "id": "viii-meia-maratona-de-timbo",
    "nome": "VIII Meia Maratona de Timbó",
    "dia": "20",
    "mes": "06",
    "mesTxt": "JUN",
    "ano": 2027,
    "dataExtenso": "20 de junho de 2027",
    "cidade": "Timbó, SC",
    "largada": "Parque Henry Paul, às 7h (21 km, 10 km e 5 km)",
    "organizador": "KW Eventos Esportivos",
    "edicao": "8ª edição",
    "distancias": ["21 km", "10 km", "5 km", "Kids"],
    "descricao": "Oitava edição da meia maratona de Timbó, no Médio Vale do Itajaí, com saída do Parque Henry Paul. Há distâncias para iniciantes e corrida infantil sem custo.",
    "oficialUrl": "https://www.kweventosesportivos.com.br/evento/viii-meia-maratona-timbo-2027",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "06",
    "prazoInscricaoDia": "09",
    "retiradaKit": "Retirada na véspera, em local e horário a definir.",
    "regulamento": "https://www.kweventosesportivos.com.br/painel/upload/doc/inscricao/doc-42-f6183da5b7ecee90c21dea8dff9f3414.pdf",
    "lotes": ["2027-05-20|2º lote com kit|21 km com kit: R$ 140; 5 km e 10 km com kit: R$ 120", "2027-06-09|2º lote sem kit|21 km sem kit: R$ 110; 5 km e 10 km sem kit: R$ 90"]
  },
  {
    "id": "1a-hope-runners-sao-francisco-do-sul",
    "nome": "1ª Corrida e Caminhada Hope Runners",
    "dia": "26",
    "mes": "06",
    "mesTxt": "JUN",
    "ano": 2027,
    "dataExtenso": "26 de junho de 2027",
    "cidade": "São Francisco do Sul, SC",
    "largada": "Parque da Paz, Av. Doutor Nereu Ramos, 1539, Rocio Grande, às 15h (Kids); às 16h (5 km); às 16h02 (Caminhada 3 km)",
    "organizador": "",
    "edicao": "1ª edição",
    "distancias": ["5 km", "Caminhada 3 km", "Kids"],
    "descricao": "Primeira edição da Hope Runners, em uma tarde de sábado no Parque da Paz, em São Francisco do Sul. As crianças abrem a programação.",
    "oficialUrl": "https://eventos.km.esp.br/estudio-de-treinamento-personalizado-funcional-du-correa/evento/1-corrida-e-caminhada-hope-runners-2027",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "06",
    "prazoInscricaoDia": "10",
    "retiradaKit": "26/06, das 13h às 15h: Parque da Paz, Av. Doutor Nereu Ramos, 1539, Rocio Grande",
    "regulamento": "https://eventos.km.esp.br/estudio-de-treinamento-personalizado-funcional-du-correa/evento/1-corrida-e-caminhada-hope-runners-2027/regulamento",
    "lotes": ["2027-01-10|1º lote|Com camiseta: R$ 99; Sem camiseta: R$ 79", "2027-05-10|2º lote|Com camiseta: R$ 109; Sem camiseta: R$ 89", "2027-06-10|3º lote (sem camiseta)|Sem camiseta: R$ 109", "2027-05-10|Kids|Kids com camiseta: R$ 79; Kids sem camiseta: R$ 59"]
  },
  {
    "id": "maratona-internacional-de-blumenau-2027",
    "nome": "29ª Maratona Internacional de Blumenau",
    "dia": "04",
    "mes": "07",
    "mesTxt": "JUL",
    "ano": 2027,
    "dataExtenso": "4 de julho de 2027",
    "cidade": "Blumenau, SC",
    "largada": "Rua XV de Novembro, 160, Centro, às 7h",
    "organizador": "CORBLU (Associação de Corredores de Rua de Blumenau)",
    "edicao": "29ª edição",
    "distancias": ["42 km", "21 km", "10 km", "5 km"],
    "descricao": "Uma das maratonas mais antigas do estado, com largada única para todas as distâncias no centro histórico de Blumenau. A entrega de kits acontece junto com a feira do evento, na Vila Germânica.",
    "oficialUrl": "https://www.ticketsports.com.br/e/+29%C2%AA+MARATONA+INTERNACIONAL+DE+BLUMENAU++-+2027-88478",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "06",
    "prazoInscricaoDia": "04",
    "retiradaKit": "02/07, das 9h às 20h: Parque Vila Germânica, Rua Alberto Stein, 199<br>03/07, das 9h às 20h: Parque Vila Germânica, Rua Alberto Stein, 199<br>Sem entrega no dia da prova. Levar documento com foto e comprovante. Terceiros precisam de autorização assinada e documento do atleta; 60+ e PCD só retiram pessoalmente.",
    "regulamento": "https://storagefileta.blob.core.windows.net/ticketagora/arquivos/evento/88478/60465e6a87ad4f23aac70522fa1800d4639253407295025046.pdf",
    "lotes": ["2027-01-29|1º lote|Com kit: R$ 130; Sem kit: R$ 80", "2027-04-16|2º lote|Com kit: R$ 150; Sem kit: R$ 90", "2027-06-04|3º lote|Com kit: R$ 180; Sem kit: R$ 120"]
  },
  {
    "id": "movimento-cooper-blumenau-2027",
    "nome": "Movimento Cooper, etapa Blumenau",
    "dia": "11",
    "mes": "07",
    "mesTxt": "JUL",
    "ano": 2027,
    "dataExtenso": "11 de julho de 2027",
    "cidade": "Blumenau, SC",
    "largada": "",
    "organizador": "Corre Brasil",
    "edicao": "Edição 2027",
    "distancias": ["7 km", "3 km", "Caminhada 3 km", "Kids"],
    "descricao": "Etapa de Blumenau da corrida e caminhada Movimento Cooper, já marcada no calendário da organização. As inscrições ainda não abriram.",
    "infoIndisponivel": "Data prevista. Inscrições ainda não abertas"
  },
  {
    "id": "2a-meia-maratona-balneario-picarras",
    "nome": "2ª Meia Maratona de Balneário Piçarras",
    "dia": "17",
    "mes": "07",
    "mesTxt": "JUL",
    "ano": 2027,
    "dataExtenso": "17 e 18 de julho de 2027",
    "cidade": "Balneário Piçarras, SC",
    "largada": "Parque Linear Itacolomi, Av. José Temístocles de Macedo, 17/07 às 17h30 (Kids); 17/07 às 18h30 (10 km e 5 km); 18/07 às 6h30 (21 km)",
    "organizador": "FTA Sports",
    "edicao": "2ª edição",
    "distancias": ["21 km", "10 km", "5 km", "Kids"],
    "descricao": "Dois dias de prova na orla de Balneário Piçarras: distâncias curtas no anoitecer de sábado e meia maratona no domingo cedo. Todo o percurso é à beira-mar.",
    "oficialUrl": "https://www.ticketsports.com.br/e/2%C2%AA+MEIA+MARATONA+DE+BALNE%C3%81RIO+PI%C3%87ARRAS+-+SC-89313",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "07",
    "prazoInscricaoDia": "11",
    "retiradaKit": "Datas e local a divulgar. Terceiros precisam de autorização.",
    "regulamento": "https://storagefileta.blob.core.windows.net/ticketagora/arquivos/evento/89313/1b4de676c3cf40ebbe72ed923853b2c1639324294517238133.pdf",
    "lotes": ["2027-02-14|1º lote|5 km e 10 km, kit básico: R$ 89; 5 km e 10 km, kit up: R$ 119; 5 km e 10 km, kit plus: R$ 219; 21 km, kit básico: R$ 99; 21 km, kit up: R$ 129; 21 km, kit plus: R$ 229", "2027-04-18|2º lote|5 km e 10 km, kit básico: R$ 99; 5 km e 10 km, kit up: R$ 129; 5 km e 10 km, kit plus: R$ 229; 21 km, kit básico: R$ 109; 21 km, kit up: R$ 139; 21 km, kit plus: R$ 239", "2027-06-18|3º lote|5 km e 10 km, kit básico: R$ 109; 5 km e 10 km, kit up: R$ 139; 5 km e 10 km, kit plus: R$ 239; 21 km, kit básico: R$ 119; 21 km, kit up: R$ 149; 21 km, kit plus: R$ 249", "2027-06-18|Kids|Kids, kit básico: R$ 49; Kids, kit up: R$ 79; Kids, kit plus: R$ 179"]
  },
  {
    "id": "2a-encano-run-indaial",
    "nome": "2ª Encano Run",
    "dia": "18",
    "mes": "07",
    "mesTxt": "JUL",
    "ano": 2027,
    "dataExtenso": "18 de julho de 2027",
    "cidade": "Indaial, SC",
    "largada": "Sociedade Esportiva e Recreativa Progresso, Encano Baixo, às 8h (17 km, 14,3 km, 5,6 km e Caminhada 5,6 km)",
    "organizador": "",
    "edicao": "2ª edição",
    "distancias": ["17 km", "14,3 km", "5,6 km", "Caminhada 5,6 km", "Kids"],
    "descricao": "Corrida pelo vale do Ribeirão Encano, em Indaial, com passagem pela Ponte Coberta. O trajeto desta edição é o inverso da primeira.",
    "oficialUrl": "https://www.racetop.com.br/evento/6161/2-encano-run",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "06",
    "prazoInscricaoDia": "18",
    "retiradaKit": "Datas e local em breve.",
    "regulamento": "https://www.racetop.com.br/painel/upload/doc/inscricao/doc-035-c2a5f4b8c3db4f2cd53d3b4554a9e4dd.pdf",
    "lotes": ["2027-04-18|1º lote|Corrida com kit: R$ 119; Corrida sem kit: R$ 79; Caminhada com kit: R$ 80; Caminhada sem kit: R$ 50", "2027-05-18|2º lote|Corrida com kit: R$ 129; Corrida sem kit: R$ 89; Caminhada com kit: R$ 80; Caminhada sem kit: R$ 50", "2027-06-18|3º lote|Corrida com kit: R$ 149; Corrida sem kit: R$ 109; Caminhada com kit: R$ 80; Caminhada sem kit: R$ 50"]
  },
  {
    "id": "movimento-cooper-jaragua-do-sul-2027",
    "nome": "Movimento Cooper, etapa Jaraguá do Sul",
    "dia": "25",
    "mes": "07",
    "mesTxt": "JUL",
    "ano": 2027,
    "dataExtenso": "25 de julho de 2027",
    "cidade": "Jaraguá do Sul, SC",
    "largada": "",
    "organizador": "Corre Brasil",
    "edicao": "Edição 2027",
    "distancias": ["7 km", "3 km", "Caminhada 3 km", "Kids"],
    "descricao": "Etapa de Jaraguá do Sul da corrida e caminhada Movimento Cooper, já marcada no calendário da organização. As inscrições ainda não abriram.",
    "infoIndisponivel": "Data prevista. Inscrições ainda não abertas"
  },
  {
    "id": "desafio-beto-carrero-2027",
    "nome": "Desafio Beto Carrero",
    "dia": "30",
    "mes": "07",
    "mesTxt": "JUL",
    "ano": 2027,
    "dataExtenso": "30 de julho a 1º de agosto de 2027",
    "cidade": "Penha, SC",
    "largada": "",
    "organizador": "Corre Brasil",
    "edicao": "Edição 2027",
    "distancias": ["21 km", "10 km", "6 km", "5 km", "3 km"],
    "descricao": "Fim de semana de corridas ligado ao parque Beto Carrero World, em Penha. Quem soma as quatro distâncias maiores completa o equivalente a uma maratona.",
    "infoIndisponivel": "Data prevista. Inscrições ainda não abertas"
  },
  {
    "id": "2a-progressive-run-timbo",
    "nome": "2ª Progressive Run",
    "dia": "01",
    "mes": "08",
    "mesTxt": "AGO",
    "ano": 2027,
    "dataExtenso": "1º de agosto de 2027",
    "cidade": "Timbó, SC",
    "largada": "Academia Progressive, Rua Indaial, 440, Quintino, às 7h15",
    "organizador": "CJR Academia e Eventos, com a Academia Progressive e a LTL Assessoria",
    "edicao": "2ª edição",
    "distancias": ["10 km", "5 km", "Caminhada 3 km"],
    "descricao": "Corrida organizada por uma academia de Timbó, com largada na porta do espaço, no bairro Quintino. Tem duas distâncias cronometradas e caminhada.",
    "oficialUrl": "https://www.ticketsports.com.br/e/2%C2%AA+PROGRESSSIVE+RUN-89145",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "07",
    "prazoInscricaoDia": "24",
    "retiradaKit": "30/07, das 8h às 22h: Academia Progressive, Rua Indaial, 440, Quintino<br>31/07, das 8h às 16h: Academia Progressive, Rua Indaial, 440, Quintino<br>01/08, das 5h às 6h30: Local da largada, Rua Indaial, 440, Quintino<br>Levar documento com foto. Terceiros precisam do documento original do atleta.",
    "regulamento": "https://www.ticketsports.com.br/e/2%C2%AA+PROGRESSSIVE+RUN-89145",
    "lotes": ["2027-07-24|Lote único|Individual: R$ 90; Caminhada: R$ 70; 60 anos ou mais e PCD: R$ 45"]
  },
  {
    "id": "15a-corrida-brisas-2027",
    "nome": "15ª Corrida Brisas",
    "dia": "22",
    "mes": "08",
    "mesTxt": "AGO",
    "ano": 2027,
    "dataExtenso": "22 de agosto de 2027",
    "cidade": "Balneário Camboriú, SC",
    "largada": "Avenida Atlântica, altura da Rua 4600, Barra Sul, às 7h (15 km, 10 km e 5 km); às 9h (3 km, corrida ou caminhada)",
    "organizador": "Corre Brasil",
    "edicao": "15ª edição",
    "distancias": ["15 km", "10 km", "5 km", "3 km, corrida ou caminhada", "Kids"],
    "descricao": "Corrida exclusiva para mulheres na Barra Sul, com programação de bem-estar na véspera. As meninas têm uma prova só delas, na areia da praia.",
    "oficialUrl": "https://www.vemcorrer.com/evento/392-15a-corrida-brisas-n-exclusiva-para-mulheres",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "08",
    "prazoInscricaoDia": "16",
    "retiradaKit": "21/08, das 9h às 19h: Local a definir<br>Prova exclusiva para mulheres. No dia, das 5h30 às 6h, só chip e número. Terceiros com documento e mensagem de autorização da atleta. Doação de produtos de higiene pessoal.",
    "regulamento": "https://www.vemcorrer.com/evento/download-regulamento?id=859",
    "lotes": ["2027-03-08|1º lote|3 km sem kit: R$ 89; 3 km com kit: R$ 229; 3 km kit plus: R$ 349; 5, 10 e 15 km sem kit: R$ 139; 5, 10 e 15 km com kit: R$ 289; 5, 10 e 15 km kit plus: R$ 399", "2027-06-08|2º lote|3 km sem kit: R$ 109; 3 km com kit: R$ 249; 3 km kit plus: R$ 369; 5, 10 e 15 km sem kit: R$ 159; 5, 10 e 15 km com kit: R$ 309; 5, 10 e 15 km kit plus: R$ 419", "2027-08-16|3º lote|3 km sem kit: R$ 129; 3 km com kit: R$ 269; 3 km kit plus: R$ 389; 5, 10 e 15 km sem kit: R$ 179; 5, 10 e 15 km com kit: R$ 319; 5, 10 e 15 km kit plus: R$ 439", "2027-08-16|Kids|Kids: R$ 109"]
  },
  {
    "id": "3a-corrida-com-o-senhor-bom-jesus",
    "nome": "3ª Corrida com o Senhor Bom Jesus",
    "dia": "22",
    "mes": "08",
    "mesTxt": "AGO",
    "ano": 2027,
    "dataExtenso": "22 de agosto de 2027",
    "cidade": "Guaramirim, SC",
    "largada": "Paróquia Senhor Bom Jesus, Rua 28 de Agosto, 1189, às 6h30 (10 km, 5 km e Caminhada 3 km)",
    "organizador": "CJR Academia e Eventos",
    "edicao": "3ª edição",
    "distancias": ["10 km", "5 km", "Caminhada 3 km", "Kids"],
    "descricao": "Corrida ligada à paróquia do Senhor Bom Jesus, pelas principais ruas de Guaramirim. Além das provas cronometradas, tem caminhada e participação infantil.",
    "oficialUrl": "https://www.ticketsports.com.br/e/3%C2%AA+CORRIDA+COM+O+SENHOR+BOM+JESUS-89144",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "08",
    "prazoInscricaoDia": "15",
    "retiradaKit": "20/08, das 8h às 16h: Paróquia Senhor Bom Jesus, Rua 28 de Agosto, 1189<br>21/08, das 8h às 16h: Paróquia Senhor Bom Jesus, Rua 28 de Agosto, 1189<br>22/08, das 5h às 6h15: Paróquia Senhor Bom Jesus, Rua 28 de Agosto, 1189<br>Levar documento com foto. Terceiros precisam de um documento original do atleta.",
    "regulamento": "https://www.ticketsports.com.br/e/3%C2%AA+CORRIDA+COM+O+SENHOR+BOM+JESUS-89144",
    "lotes": ["2027-08-15|Lote único|Individual: R$ 105; Individual sem camiseta: R$ 90; Caminhada: R$ 65; 60 anos ou mais e PCD: R$ 52,50; Kids (sem camiseta): R$ 30"],
    "historicoId": "corrida-senhor-bom-jesus"
  },
  {
    "id": "corridas-do-bem-sesi-sao-bento-do-sul-2027",
    "nome": "Corridas do Bem SESI + Saúde, etapa São Bento do Sul",
    "dia": "22",
    "mes": "08",
    "mesTxt": "AGO",
    "ano": 2027,
    "dataExtenso": "22 de agosto de 2027",
    "cidade": "São Bento do Sul, SC",
    "largada": "às 7h (10 km, 5 km e Caminhada 5 km)",
    "organizador": "SESI/SC e On Eventos Esportivos",
    "edicao": "Edição 2027",
    "distancias": ["10 km", "5 km", "Caminhada 5 km", "Kids"],
    "descricao": "Etapa do Planalto Norte no circuito do SESI, em uma manhã de domingo. Parte da arrecadação vai para uma entidade beneficente da cidade.",
    "oficialUrl": "https://www.ticketsports.com.br/e/CORRIDAS+DO+BEM+SESI+%2B+SA%C3%9ADE+2027+-+ETAPA+S%C3%83O+BENTO+DO+SUL-89392",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "08",
    "prazoInscricaoDia": "16",
    "retiradaKit": "Local e datas a divulgar. Industriários e colaboradores da FIESC comprovam o vínculo na retirada.",
    "regulamento": "https://drive.google.com/file/d/15DMtQ3pVNNSgBViipNMSFpVpg1HuebpV/view",
    "lotes": ["|Promocional 1 (50 vagas)|Corrida: R$ 79", "|Promocional 2 (50 vagas)|Corrida: R$ 89", "2027-08-16|Valor regular|Corrida, industriário: R$ 99; Corrida, comunidade: R$ 109; Colaborador FIESC: R$ 65; Caminhada: R$ 79; Kids: R$ 32"]
  },
  {
    "id": "maratona-internacional-de-floripa-2027",
    "nome": "Maratona Internacional de Floripa Fibra",
    "dia": "28",
    "mes": "08",
    "mesTxt": "AGO",
    "ano": 2027,
    "dataExtenso": "28 e 29 de agosto de 2027",
    "cidade": "Florianópolis, SC",
    "largada": "Praça Sesquicentenário (Bolsão da Casan), Av. Beira-Mar Norte, 28/08 às 5h10 (21 km)",
    "organizador": "STC Eventos",
    "edicao": "Edição 2027",
    "distancias": ["42 km", "21 km", "5 km"],
    "descricao": "Uma das maiores maratonas do país, conhecida pelo percurso rápido entre a Beira-Mar Norte e a Via Expressa Sul. A meia maratona abre o fim de semana e quem corre os dois dias entra nos desafios.",
    "oficialUrl": "https://www.ticketsports.com.br/e/MARATONA+INTERNACIONAL+DE+FLORIPA+FIBRA+2027-88278",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "08",
    "prazoInscricaoDia": "18",
    "retiradaKit": "26/08, das 10h às 21h: Villa Romana Shopping, piso G2, Av. Madre Benvenuta, s/n, Santa Mônica<br>27/08, das 10h às 21h: Villa Romana Shopping, piso G2 (21 km e desafios), Av. Madre Benvenuta, s/n, Santa Mônica<br>28/08, das 10h às 18h: Villa Romana Shopping, piso G2 (42 km e 5 km), Av. Madre Benvenuta, s/n, Santa Mônica",
    "regulamento": "https://storagefileta.blob.core.windows.net/ticketagora/arquivos/evento/88278/707c80f889db4d7b815162968440965e639289786282169004.pdf",
    "lotes": ["2027-01-12|Lote 3|42 km: R$ 245; 21 km: R$ 235; 5 km: R$ 140; Desafio 21+42 km: R$ 480; Desafio 21+5 km: R$ 375", "2027-03-09|Lote 4|42 km: R$ 265; 21 km: R$ 245; 5 km: R$ 150; Desafio 21+42 km: R$ 510; Desafio 21+5 km: R$ 395", "2027-05-11|Lote 5|42 km: R$ 285; 21 km: R$ 265; 5 km: R$ 160; Desafio 21+42 km: R$ 550; Desafio 21+5 km: R$ 425", "2027-07-13|Lote 6|42 km: R$ 305; 21 km: R$ 285; 5 km: R$ 170; Desafio 21+42 km: R$ 590; Desafio 21+5 km: R$ 455", "2027-08-18|Lote 7|42 km: R$ 315; 21 km: R$ 295; 5 km: R$ 190; Desafio 21+42 km: R$ 610; Desafio 21+5 km: R$ 485"]
  },
  {
    "id": "rvb-em-movimento-brusque-2027",
    "nome": "RVB em Movimento",
    "dia": "19",
    "mes": "09",
    "mesTxt": "SET",
    "ano": 2027,
    "dataExtenso": "19 de setembro de 2027",
    "cidade": "Brusque, SC",
    "largada": "",
    "organizador": "Corre Brasil",
    "edicao": "Edição 2027",
    "distancias": [],
    "descricao": "Corrida de rua marcada para Brusque no calendário da Corre Brasil. As distâncias e as inscrições ainda serão divulgadas.",
    "infoIndisponivel": "Data prevista. Inscrições ainda não abertas"
  },
  {
    "id": "maratona-de-criciuma-2027",
    "nome": "Maratona de Criciúma 2027",
    "dia": "25",
    "mes": "09",
    "mesTxt": "SET",
    "ano": 2027,
    "dataExtenso": "25 e 26 de setembro de 2027",
    "cidade": "Criciúma, SC",
    "largada": "Rua da Gente, 25/09 às 8h (Maratoninha Kids); 26/09 às 5h30 (42 km); 26/09 às 6h (21 km); 26/09 às 6h15 (10 km e 5 km)",
    "organizador": "3LR Eventos",
    "edicao": "Edição 2027",
    "distancias": ["42 km", "21 km", "10 km", "5 km", "Maratoninha Kids"],
    "descricao": "Maratona do sul catarinense com arena na Rua da Gente e quatro distâncias no domingo. O sábado é das crianças, com baterias por idade.",
    "oficialUrl": "https://www.ticketsports.com.br/e/MARATONA+DE+CRICI%C3%9AMA+2027-88611",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "09",
    "prazoInscricaoDia": "22",
    "retiradaKit": "Local e horários em breve; sem entrega no dia do evento. Levar documento com foto. Terceiros com autorização assinada, cópia do documento e comprovante.",
    "regulamento": "https://storagefileta.blob.core.windows.net/ticketagora/arquivos/evento/88611/f63cb6652b024465bd6decd00dfa4c20639264524197568259.pdf",
    "lotes": ["2027-02-16|2º lote|Kit essencial: R$ 129,90", "2027-04-13|3º lote|Kit essencial: R$ 139,90", "2027-06-08|4º lote|Kit essencial: R$ 149,90", "2027-07-06|5º lote|Kit essencial: R$ 159,90", "2027-08-10|6º lote|Kit essencial: R$ 169,90", "2027-09-15|7º lote|Kit essencial: R$ 179,90", "2027-09-22|8º lote|Kit essencial: R$ 189,90"]
  },
  {
    "id": "jurere-marathon-2027",
    "nome": "Jurerê Marathon Hospital SOS Cárdio 2027",
    "dia": "09",
    "mes": "10",
    "mesTxt": "OUT",
    "ano": 2027,
    "dataExtenso": "9 e 10 de outubro de 2027",
    "cidade": "Florianópolis, SC",
    "largada": "Jurerê Internacional",
    "organizador": "Sportsland, com coordenação da ACORSJ",
    "edicao": "Edição 2027",
    "distancias": ["42 km", "5 km", "21 km", "10 km", "Maratoninha Kids"],
    "descricao": "Dois dias de provas em Jurerê Internacional, no norte da Ilha, com maratona, meia e distâncias curtas. Quem corre no sábado e no domingo pode entrar nos desafios combinados.",
    "oficialUrl": "https://www.ticketsports.com.br/e/JURERE+MARATHON+%7C+HOSPITAL+SOS+CARDIO+2027-88792",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "10",
    "prazoInscricaoDia": "06",
    "retiradaKit": "Datas e local a divulgar; sem entrega no dia da prova. Terceiros com autorização assinada.",
    "regulamento": "https://storagefileta.blob.core.windows.net/ticketagora/arquivos/evento/88792/65e274b4262a424189de07661c5d3349639282774847724422.pdf"
  },
  {
    "id": "corrida-pela-vida-joinville-2027",
    "nome": "Corrida pela Vida",
    "dia": "10",
    "mes": "10",
    "mesTxt": "OUT",
    "ano": 2027,
    "dataExtenso": "10 de outubro de 2027",
    "cidade": "Joinville, SC",
    "largada": "Shopping Mueller Joinville, Rua Senador Felipe Schmidt, 235, Centro, às 7h (8 km, 3 km e Caminhada); às 8h (Kids)",
    "organizador": "42K Assessoria Esportiva",
    "edicao": "Edição 2027",
    "distancias": ["8 km", "3 km", "Caminhada", "Kids"],
    "descricao": "Corrida de primavera no centro de Joinville, com saída do Shopping Mueller. Faz parte do mesmo circuito das corridas pelas Mulheres e pela Inclusão.",
    "oficialUrl": "https://www.ticketsports.com.br/e/CORRIDA+PELA+VIDA+2027+-+JOINVILLE-SC+-88920",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "10",
    "prazoInscricaoDia": "04",
    "retiradaKit": "09/10, horário a divulgar: Shopping Mueller Joinville<br>Horário a definir.",
    "regulamento": "https://storagefileta.blob.core.windows.net/ticketagora/arquivos/evento/88920/d165b49f8e46448abd65d33f0ebad9f3639294966980161458.pdf",
    "lotes": ["2027-07-20|Promocional|Kit completo: R$ 85; Kit simples: R$ 69", "2027-09-13|1º lote|Kit completo: R$ 95; Kit simples: R$ 79", "2027-10-04|2º lote|Kit completo: R$ 99; Kit simples: R$ 89", "2027-10-04|Caminhada e kids|Caminhada: R$ 69; Kids: R$ 49"]
  },
  {
    "id": "maratona-internacional-de-pomerode",
    "nome": "Maratona Internacional de Pomerode",
    "dia": "23",
    "mes": "10",
    "mesTxt": "OUT",
    "ano": 2027,
    "dataExtenso": "23 e 24 de outubro de 2027",
    "cidade": "Pomerode, SC",
    "largada": "Pórtico Turístico Sul, Acesso Jorge Lacerda, 821, Centro, 23/10 às 10h (Kids); 23/10 às 17h30 (6 km); 24/10 às 5h31 (42 km e 21 km)",
    "organizador": "Corre Brasil Marketing Esportivo",
    "edicao": "Edição 2027",
    "distancias": ["42 km", "21 km", "6 km", "Kids"],
    "descricao": "Maratona festiva da cidade de tradição alemã, com bandas típicas, grupos folclóricos e até chope no percurso. A prova curta e a infantil ficam no sábado; meia e maratona, no domingo.",
    "oficialUrl": "https://www.vemcorrer.com/evento/397-maratona-internacional-de-pomerode-2027",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "10",
    "prazoInscricaoDia": "13",
    "retiradaKit": "22/10, das 10h às 19h: Pavilhão de Eventos Municipal, Avenida 21 de Janeiro, 2.700, Centro<br>23/10, das 9h às 19h: Pavilhão de Eventos Municipal (kids até 9h45, 6 km até 15h), Avenida 21 de Janeiro, 2.700, Centro<br>Apresentar o voucher de inscrição no celular. Terceiros retiram com mensagem de autorização e foto do documento do atleta. No domingo, só chip e número, até 30 minutos antes da largada.",
    "regulamento": "https://www.vemcorrer.com/evento/download-regulamento?id=875",
    "lotes": ["2027-01-28|1º lote|6 km sem kit: R$ 79; 6 km com kit: R$ 189; 6 km kit plus: R$ 309; 21 km sem kit: R$ 99; 21 km com kit: R$ 209; 21 km kit plus: R$ 329; 42 km sem kit: R$ 179; 42 km com kit: R$ 289; 42 km kit plus: R$ 409", "2027-05-11|2º lote|6 km sem kit: R$ 99; 6 km com kit: R$ 209; 6 km kit plus: R$ 329; 21 km sem kit: R$ 119; 21 km com kit: R$ 229; 21 km kit plus: R$ 349; 42 km sem kit: R$ 199; 42 km com kit: R$ 309; 42 km kit plus: R$ 429", "2027-07-08|3º lote|6 km sem kit: R$ 119; 6 km com kit: R$ 229; 6 km kit plus: R$ 349; 21 km sem kit: R$ 139; 21 km com kit: R$ 249; 21 km kit plus: R$ 369; 42 km sem kit: R$ 219; 42 km com kit: R$ 329; 42 km kit plus: R$ 449", "2027-09-09|4º lote|6 km sem kit: R$ 139; 6 km com kit: R$ 249; 6 km kit plus: R$ 369; 21 km sem kit: R$ 159; 21 km com kit: R$ 269; 21 km kit plus: R$ 389; 42 km sem kit: R$ 239; 42 km com kit: R$ 349; 42 km kit plus: R$ 469", "2027-10-13|5º lote|6 km sem kit: R$ 159; 6 km com kit: R$ 279; 6 km kit plus: R$ 389; 21 km sem kit: R$ 179; 21 km com kit: R$ 299; 21 km kit plus: R$ 409; 42 km sem kit: R$ 259; 42 km com kit: R$ 379; 42 km kit plus: R$ 489"],
    "historicoId": "maratona-internacional-de-pomerode"
  },
  {
    "id": "2a-maratona-de-joinville-2027",
    "nome": "2ª Maratona de Joinville",
    "dia": "31",
    "mes": "10",
    "mesTxt": "OUT",
    "ano": 2027,
    "dataExtenso": "31 de outubro de 2027",
    "cidade": "Joinville, SC",
    "largada": "",
    "organizador": "TKAR Eventos Esportivos",
    "edicao": "2ª edição",
    "distancias": ["42 km", "42 km em equipe (dupla ou quarteto)", "5 km", "Kids"],
    "descricao": "Segunda edição da maratona de Joinville, com opção de dividir a distância em dupla ou quarteto. O regulamento publicado ainda é uma minuta: local, horários e a data da prova curta serão definidos.",
    "infoIndisponivel": "Inscrições ainda não abertas",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "10",
    "prazoInscricaoDia": "27",
    "regulamento": "https://eventos.km.esp.br/tkar-eventos-esportvos/evento/2-maratona-de-joinville-2027/regulamento",
    "historicoId": "maratona-de-joinville"
  },
  {
    "id": "meia-do-farol-tubarao-2027",
    "nome": "Meia do Farol 2027",
    "dia": "31",
    "mes": "10",
    "mesTxt": "OUT",
    "ano": 2027,
    "dataExtenso": "31 de outubro de 2027",
    "cidade": "Tubarão, SC",
    "largada": "Praça Ivo Prim, Farol Shopping, às 6h30 (21 km, 10 km e 5 km); às 9h30 (Kids)",
    "organizador": "Circuito Cortuba e On Eventos Esportivos",
    "edicao": "Edição 2027",
    "distancias": ["21 km", "10 km", "5 km", "Kids"],
    "descricao": "Última etapa do Circuito Cortuba, com largada única no Farol Shopping, em Tubarão. Fecha a pontuação do ranking anual.",
    "oficialUrl": "https://www.onsportsoficial.com.br/evento/7659/meia-do-farol-2027-circuito-cortuba",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "10",
    "prazoInscricaoDia": "22",
    "retiradaKit": "Entrega antecipada no Farol Shopping, com data e horário a definir.",
    "regulamento": "https://www.onsportsoficial.com.br/painel/upload/doc/inscricao/doc-015-25ec66ecc75a9edace0ee07af146239d.pdf",
    "lotes": ["2027-10-22|Valor único|Essencial (sem camiseta): R$ 99; Premium: R$ 139; Plus: R$ 399"]
  },
  {
    "id": "corridas-do-bem-sesi-itajai-2027",
    "nome": "Corridas do Bem SESI + Saúde, etapa Itajaí",
    "dia": "07",
    "mes": "11",
    "mesTxt": "NOV",
    "ano": 2027,
    "dataExtenso": "7 de novembro de 2027",
    "cidade": "Itajaí, SC",
    "largada": "às 7h (10 km, 5 km e Caminhada 5 km)",
    "organizador": "SESI/SC e On Eventos Esportivos",
    "edicao": "Edição 2027",
    "distancias": ["10 km", "5 km", "Caminhada 5 km", "Kids"],
    "descricao": "Etapa de Itajaí, já no fim do circuito do SESI. Parte da arrecadação vai para uma entidade beneficente da cidade.",
    "oficialUrl": "https://www.ticketsports.com.br/e/CORRIDAS+DO+BEM+SESI+%2B+SA%C3%9ADE+2027+-+ETAPA+ITAJA%C3%8D-89394",
    "prazoInscricaoAno": 2027,
    "prazoInscricaoMes": "11",
    "prazoInscricaoDia": "01",
    "retiradaKit": "Local e datas a divulgar. Industriários e colaboradores da FIESC comprovam o vínculo na retirada.",
    "regulamento": "https://drive.google.com/file/d/15DMtQ3pVNNSgBViipNMSFpVpg1HuebpV/view",
    "lotes": ["|Promocional 1 (50 vagas)|Corrida: R$ 79", "|Promocional 2 (50 vagas)|Corrida: R$ 89", "2027-11-01|Valor regular|Corrida, industriário: R$ 99; Corrida, comunidade: R$ 109; Colaborador FIESC: R$ 65; Caminhada: R$ 79; Kids: R$ 32"]
  },
  {
    "id": "meia-maratona-sc21k-2027",
    "nome": "Meia Maratona SC21K",
    "dia": "28",
    "mes": "11",
    "mesTxt": "NOV",
    "ano": 2027,
    "dataExtenso": "28 de novembro de 2027",
    "cidade": "Florianópolis, SC",
    "largada": "",
    "organizador": "Corre Brasil",
    "edicao": "Edição 2027",
    "distancias": ["21 km", "15 km", "5 km", "Kids"],
    "descricao": "Meia maratona de fim de ano em Florianópolis, já marcada no calendário da Corre Brasil. As inscrições ainda não abriram.",
    "infoIndisponivel": "Data prevista. Inscrições ainda não abertas"
  }
];



const PACEFLY_NOTICIAS = [
{
    id: "ranking-pacefly-temporada-2026-encerra-31-dez",
    categoria: "Ranking PaceFly · Regional",
    titulo: "Temporada 2026 do Ranking PaceFly termina em 31/12 e entra em apuração final",
    resumo: "A temporada 2026 do Ranking PaceFly se encerrou em 31/12/2026, data limite para correr a segunda prova e entrar na tabela. A última atualização publicada é de 13/12/2026, com 5.106 classificados e 37 provas, e a tabela final passa por conferência antes do anúncio oficial, sem campeão ou total final divulgados antes dessa checagem.",
    dataTxt: "31 de dezembro de 2026",
    local: "Joinville e norte de Santa Catarina",
    imagem: "https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg?auto=compress&cs=tinysrgb&w=1200",
    fonteNome: "Regras e página do Ranking PaceFly",
    fonteUrl: "https://pacefly.com.br/rankings.html",
    corpo: [
      "A temporada 2026 do <a href=\"rankings.html\">Ranking PaceFly</a> terminou em 31/12/2026. Essa era a data limite para o corredor completar a segunda prova classificatória e entrar na tabela do ano, nas distâncias e cidades previstas no regulamento do Ranking.",
      "Com o calendário fechado, o trabalho agora é de conferência. A última atualização publicada da tabela é de 13/12/2026, com 5.106 classificados e 37 provas. Por isso, nenhum campeão e nenhum total final são anunciados antes de a apuração final ser checada nome a nome.",
      "Esse cuidado é parte da proposta do Ranking. A tabela só vale se o corredor confiar que cada ponto veio de resultado oficial, em percurso medido, com cronometragem eletrônica e dentro das distâncias e cidades do regulamento.",
      "Para a região, o Ranking virou um mapa de quem correu o ano inteiro, e não só de quem apareceu em uma prova. Ele mostra constância, que é justamente o que separa uma temporada boa de um dia bom.",
      "O anúncio oficial do fechamento de 2026 sai depois da conferência da tabela, no site e nos canais da PaceFly. A temporada 2027 já nasce com o calendário regional de janeiro aberto para quem quer começar pontuando cedo. Fonte: <a href=\"rankings.html\">regras e página do Ranking PaceFly</a>."
    ]
  },
{
    id: "joinville-recorde-corridas-2026",
    categoria: "Joinville em Números",
    titulo: "Joinville tem 16 corridas de rua e 12.252 resultados entre junho e dezembro de 2026",
    resumo: "Joinville reuniu 16 corridas de rua e 12.252 resultados analisados entre junho e dezembro de 2026, com 8.279 corredores diferentes na linha de chegada, segundo o levantamento Joinville em Números da PaceFly. A 6ª Corrida Bombeiros Voluntários foi a mais concorrida, com 1.563 finalistas, e novembro marcou a estreia da 1ª Maratona de Joinville.",
    dataTxt: "Levantamento junho a dezembro de 2026 (dados até 6 de dezembro)",
    local: "Joinville, SC",
    imagem: "https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg?auto=compress&cs=tinysrgb&w=1200",
    fonteNome: "PaceFly (apuração própria)",
    fonteUrl: "https://pacefly.com.br/joinville-em-numeros.html",
    corpo: [
      "Joinville teve 16 corridas de rua entre junho e dezembro de 2026, somando 12.252 resultados analisados, segundo o levantamento Joinville em Números, da PaceFly, divulgado em 7 de dezembro de 2026. No período, 8.279 corredores diferentes cruzaram a linha de chegada na cidade, uma média de 766 finalistas por prova.",
      "A 6ª Corrida Bombeiros Voluntários, em 15 de novembro, foi a prova que reuniu mais gente na linha de chegada, com 1.563 finalistas, à frente da Ho Ho Run, com 1.407 em 6 de dezembro, e do 4º Desafio Drogaria Catarinense, com 1.185 em 19 de setembro.",
      "Novembro também marcou a estreia da 1ª Maratona de Joinville, primeira prova de 42 km já realizada na cidade: 163 finalistas na distância cheia, além de 690 corredores em revezamento.",
      "Entre as provas analisadas, a RunFest Cidade das Águas teve o pelotão mais rápido tanto no 5 km quanto no 10 km. O levantamento completo, com o perfil por idade e gênero, o pace mediano de cada distância e a tabela com todas as provas, está disponível na página Joinville em Números, no site da PaceFly, atualizada em 7 de dezembro de 2026."
    ]
  },
{
    id: "sao-silvestre-2026-quenia-vence-nubia-terceira",
    categoria: "São Silvestre · Nacional",
    titulo: "Quênia vence a São Silvestre 2026 e Núbia de Oliveira leva o Brasil ao pódio pelo terceiro ano seguido",
    resumo: "Sheila Chepkirui, com 50min40s, e Samwel Nyamai Mailu, com 44min22s, venceram a 101ª Corrida Internacional de São Silvestre em 31/12/2026. Núbia de Oliveira foi a terceira colocada, com 52min32s, e Wendell Jerônimo Souza foi o melhor brasileiro no masculino, em sexto. Os tempos podem ter ajuste na classificação oficial.",
    dataTxt: "31 de dezembro de 2026",
    local: "São Paulo, SP",
    imagem: "https://images.pexels.com/photos/17789396/pexels-photo-17789396.jpeg?auto=compress&cs=tinysrgb&w=1200",
    fonteNome: "CBAt e Runners Brasil",
    fonteUrl: "https://cbat.org.br/noticia/107596/nubia-de-oliveira-e-destaque-brasileiro-no-pelotao-feminino-da-101-corrida-internacional-de-sao-silvestre",
    corpo: [
      "A 101ª Corrida Internacional de São Silvestre, disputada em 31/12/2026 na Avenida Paulista, em São Paulo, terminou com domínio queniano nos dois naipes. Sheila Chepkirui venceu o feminino com 50min40s e Samwel Nyamai Mailu venceu o masculino com 44min22s, segundo o Runners Brasil. Os tempos podem ser ajustados na classificação oficial.",
      "O Brasil voltou ao pódio com Núbia de Oliveira, terceira colocada com 52min32s, o que dá três pódios seguidos dela na prova: terceiro lugar em 2024, em 2025 e agora em 2026. No masculino, Wendell Jerônimo Souza foi o melhor brasileiro, em sexto lugar, segundo a CBAt.",
      "A edição foi marcada pelo calor. Para fugir das temperaturas mais altas, a organização antecipou as largadas da elite: a feminina passou de 7h40 para 6h e a masculina, de 8h05 para 6h10.",
      "Chepkirui chegou a São Paulo como campeã da Maratona de Nova York, o que mostra o nível do pelotão de frente. O jejum brasileiro de títulos continua: a última brasileira a vencer foi Lucélia Peres, em 2006, e o último brasileiro foi Marílson Gomes dos Santos, em 2010.",
      "Fontes: <a href=\"https://cbat.org.br/noticia/107596/nubia-de-oliveira-e-destaque-brasileiro-no-pelotao-feminino-da-101-corrida-internacional-de-sao-silvestre\">CBAt</a> e <a href=\"https://runnersbrasil.com/sao-silvestre-2026-chepkirui-e-mailu-vencem-e-nubia-e-terceira-pelo-terceiro-ano-seguido/\">Runners Brasil</a>."
    ]
  },
{
    id: "nubia-de-oliveira-2026-recorde-meia-sao-silvestre",
    categoria: "Atleta brasileira · Mundo",
    titulo: "Núbia de Oliveira fecha 2026 com recorde brasileiro da meia maratona e pódio na São Silvestre",
    resumo: "Núbia de Oliveira encerrou 2026 com o recorde brasileiro da meia maratona, 1h11min13s em Buenos Aires em 23/08/2026, e o terceiro lugar na São Silvestre em 31/12/2026, com 52min32s. A campeã em São Paulo, Sheila Chepkirui, é bicampeã da Maratona de Nova York, o que mede o tamanho do pódio da brasileira.",
    dataTxt: "31 de dezembro de 2026",
    local: "Brasil e Argentina",
    imagem: "https://images.pexels.com/photos/28766046/pexels-photo-28766046.jpeg?auto=compress&cs=tinysrgb&w=1200",
    fonteNome: "CBAt e Runners Brasil",
    fonteUrl: "https://cbat.org.br/noticia/107596/nubia-de-oliveira-e-destaque-brasileiro-no-pelotao-feminino-da-101-corrida-internacional-de-sao-silvestre",
    corpo: [
      "A temporada 2026 de Núbia de Oliveira terminou em 31/12/2026 com o terceiro lugar na São Silvestre, em 52min32s. Foi o terceiro pódio seguido da brasileira na Paulista, atrás de Sheila Chepkirui, que venceu o feminino em São Paulo.",
      "O tamanho desse pódio aparece quando se olha quem venceu. Segundo o Runners Brasil, Chepkirui é bicampeã da Maratona de Nova York, e mesmo assim Núbia sustentou presença entre as três primeiras na Paulista.",
      "O ano da brasileira já tinha um marco maior. Em 23/08/2026, em Buenos Aires, Núbia quebrou o recorde brasileiro da meia maratona, uma marca que durava 35 anos, ao completar os 21,0975 km em 1h11min13s, tempo oficial da prova.",
      "Em 27/09/2026, ela ainda venceu pela segunda vez seguida a Dez Milhas Garoto, no Espírito Santo, em 59min39s, nos 16,1 km da prova.",
      "Para o corredor amador de Joinville e região, a lição da temporada de Núbia é de construção, e não de um dia só. Recorde em agosto, vitória em setembro e pódio em dezembro mostram o que um ano inteiro de treino bem montado pode entregar.",
      "Fontes: <a href=\"https://cbat.org.br/noticia/107596/nubia-de-oliveira-e-destaque-brasileiro-no-pelotao-feminino-da-101-corrida-internacional-de-sao-silvestre\">CBAt</a>, <a href=\"https://runnersbrasil.com/sao-silvestre-2026-chepkirui-e-mailu-vencem-e-nubia-e-terceira-pelo-terceiro-ano-seguido/\">Runners Brasil</a> e <a href=\"https://www.dgabc.com.br/Noticia/4349349/nubia-de-oliveira-consolida-melhor-fase-da-carreira-e-e-bicampea-de-prova-no-espirito-santo\">DGABC</a>."
    ]
  },
{
    id: "retrospectiva-corredor-2026-metas-2027",
    categoria: "Retrospectiva · Regional",
    titulo: "O ano que passou do corredor: superação, constância e as metas para 2027",
    resumo: "Em 2026, o levantamento Joinville em números analisou 12.252 resultados de 16 provas de rua em Joinville entre junho e dezembro, e cada número desses carrega uma história de superação. A retrospectiva do corredor é olhar para o ano que passou e transformar o que foi vivido em meta para 2027.",
    dataTxt: "31 de dezembro de 2026",
    local: "Joinville e região, SC",
    imagem: "https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg?auto=compress&cs=tinysrgb&w=1200",
    fonteNome: "PaceFly, Joinville em números",
    fonteUrl: "https://pacefly.com.br/joinville-em-numeros.html",
    corpo: [
      "Todo corredor tem um ano para contar. No levantamento <a href=\"joinville-em-numeros.html\">Joinville em números</a>, da PaceFly, foram analisados 12.252 resultados de 16 provas de rua em Joinville entre junho e dezembro de 2026, com 8.279 corredores diferentes na linha de chegada. Por trás de cada chegada houve madrugadas de treino, semanas de calor, dias de cansaço e aquela decisão simples de calçar o tênis mesmo sem vontade.",
      "A superação do corredor amador raramente aparece no pódio. Ela aparece na primeira prova de 5 km concluída, no retorno depois de uma lesão, no tempo que baixou alguns segundos, na coragem de estrear nos 10 km, nos 21 km ou de encarar uma maratona. Quem corre sabe que a maior disputa do ano quase sempre foi contra a própria versão do ano anterior.",
      "Também existe o ano de quem não fez tempo, e fez questão de dizer isso. Fechar a temporada vivendo o momento, sem o relógio como juiz, também é uma forma de vitória, porque constância se mede em presença, e não só em pace.",
      "A virada do ano é o momento natural de transformar memória em meta. Vale escolher uma prova alvo no <a href=\"calendario-2027.html\">calendário regional de 2027</a>, definir uma distância para estrear ou um tempo para perseguir, e montar o ano em ciclos, com descanso programado e progressão sem pressa. Meta boa é a que cabe na vida real e ainda assim tira o corredor da zona de conforto.",
      "Em 2027, o calendário de Joinville e região reabre já em janeiro, e a PaceFly segue acompanhando cada largada, com calendário verificado, o Radar PaceFly e o Ranking da nova temporada. Que o próximo ano traga saúde, constância e muitas chegadas. A gente se encontra na largada."
    ]
  },
];

/* DICAS_ULTIMA_ROTACAO: 2026-12-20
   As 6 dicas são trocadas por completo a cada 2 semanas.
   Ao rodar a rotação, atualize a data acima. */
const PACEFLY_DICAS = [
  {
    id: "treino-de-verao-horario-e-ritmo",
    categoria: "Saúde",
    titulo: "Treino no calor de verão: escolha do horário e ajuste do ritmo",
    resumo: "Com o verão começando, o calor passa a decidir a qualidade do treino. Trocar o horário e aceitar um ritmo mais lento nos dias quentes protege o corpo e mantém a constância.",
    imagem: "https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg?auto=compress&cs=tinysrgb&w=1200",
    corpo: [
      "No verão, o mesmo ritmo de sempre custa mais esforço, porque o corpo gasta energia extra para se resfriar. Aceitar um ritmo um pouco mais lento nos dias quentes não é perder condicionamento, é respeitar a temperatura.",
      "Os melhores horários costumam ser o início da manhã e o fim da tarde, quando o sol está mais baixo. Entre o fim da manhã e o meio da tarde, o calor e a radiação ficam mais fortes e o treino rende menos.",
      "Em vez de se guiar só pelo relógio, vale se guiar pela sensação de esforço. Se o coração está mais acelerado do que o normal para o mesmo ritmo, é o calor cobrando a conta, e reduzir a velocidade é a resposta certa.",
      "Percursos com sombra, perto de água ou com possibilidade de parar e se hidratar ajudam bastante. Correr em voltas curtas perto de casa também facilita encerrar o treino mais cedo se o corpo pedir.",
      "Tontura, calafrio, pele muito quente e seca ou confusão são sinais de alerta de calor excessivo. Nesses casos, pare, procure sombra e hidrate-se, e busque atendimento se os sintomas não passarem."
    ]
  },
  {
    id: "correr-com-chuva-e-raios-no-verao",
    categoria: "Segurança",
    titulo: "Correr no verão com chuva forte e raios: quando vale sair e quando vale esperar",
    resumo: "As pancadas de chuva de verão são comuns na região e pegam muito corredor no meio do treino. Saber o que muda no piso e quando é melhor esperar evita escorregão e risco desnecessário.",
    imagem: "https://images.pexels.com/photos/17789396/pexels-photo-17789396.jpeg?auto=compress&cs=tinysrgb&w=1200",
    corpo: [
      "Chuva fraca e morna pode até tornar o treino mais agradável no verão. O que muda é o piso, que fica escorregadio, principalmente faixas pintadas, tampas de bueiro, folhas e pisos lisos de calçada.",
      "Com o chão molhado, vale encurtar a passada e diminuir o ritmo nas curvas e nas descidas. Tênis com boa aderência na sola fazem diferença, e o tênis de provas rápidas costuma ser o menos indicado para esses dias.",
      "Quando há trovoada ou raios por perto, o melhor é interromper o treino e buscar abrigo em local fechado. Evite árvores isoladas, campos abertos e áreas altas, que aumentam o risco durante tempestades.",
      "Uma camada leve e respirável, de preferência impermeável, ajuda a manter o corpo seco sem superaquecer. Roupas de algodão encharcado pesam e aumentam a chance de assadura na pele.",
      "Antes de sair, vale olhar a previsão e o radar de chuva. Se a janela de tempo bom é curta, adiar o treino algumas horas costuma ser mais inteligente do que arriscar ser surpreendido longe de casa."
    ]
  },
  {
    id: "retomar-o-treino-depois-das-festas",
    categoria: "Planejamento",
    titulo: "Como retomar o treino depois das festas sem se machucar",
    resumo: "Depois de alguns dias de pausa ou de treino bem reduzido, a vontade de compensar logo na primeira semana é grande. Voltar com calma é o que mantém o corpo inteiro para as provas de janeiro.",
    imagem: "https://images.pexels.com/photos/5319384/pexels-photo-5319384.jpeg?auto=compress&cs=tinysrgb&w=1200",
    corpo: [
      "Depois de uma semana ou duas mais leves, o corpo perde pouco de condicionamento, mas as articulações e os tendões ainda precisam de tempo para voltar a tolerar a carga. Por isso a primeira semana deve ser mais curta do que você acha que aguenta.",
      "Uma boa regra prática é voltar com cerca de dois terços do volume que você fazia antes da pausa e subir aos poucos ao longo de duas ou três semanas, em vez de tentar recuperar tudo de uma vez.",
      "Os primeiros treinos podem ser em ritmo confortável, em que ainda dá para conversar. Treinos de velocidade e subidas fortes ficam melhor a partir da segunda semana, quando o corpo já se reacostumou ao impacto.",
      "Sono, alimentação regular e hidratação ajudam a voltar bem depois de dias de rotina bagunçada. Retomar horários fixos de dormir e comer costuma melhorar o treino mais do que qualquer ajuste de planilha.",
      "Se você já tem uma prova marcada em janeiro, como a Corrida de Verão em São Francisco do Sul ou a Corrida do Fritz, em Joinville, use as primeiras semanas para recuperar a base e deixe o esforço forte para perto da prova."
    ]
  },
  {
    id: "roupa-e-tenis-para-correr-no-calor",
    categoria: "Equipamento",
    titulo: "Roupa, meia e tênis para correr no calor sem bolha nem assadura",
    resumo: "No calor, o suor muda tudo no que você veste: tecido, meia e até a lubrificação da pele importam. Alguns ajustes simples evitam bolha, assadura e desconforto nos treinos longos.",
    imagem: "https://images.pexels.com/photos/2404056/pexels-photo-2404056.jpeg?auto=compress&cs=tinysrgb&w=1200",
    corpo: [
      "Tecidos esportivos leves, que secam rápido, ajudam o suor a evaporar e reduzem o atrito. Camisetas de algodão ficam pesadas e molhadas, o que aumenta o risco de assadura, principalmente em treinos acima de uma hora.",
      "Meias próprias para corrida, sem costuras grossas e de tecido que não retém suor, são uma das melhores defesas contra bolha. Meia de algodão comum encharca e escorrega dentro do tênis, aumentando o atrito.",
      "Em treinos longos, passar um lubrificante próprio para esporte em áreas de atrito, como axilas, virilha, parte interna das coxas e mamilos, evita assadura. Vale testar nos treinos, nunca estrear produto no dia da prova.",
      "O tênis precisa ter espaço para o pé inchar um pouco no calor, sem apertar. Se os dedos encostam na frente ou o pé balança, vale rever o tamanho, pois é o desencontro entre pé e tênis que costuma gerar bolha.",
      "Depois do treino, tire a roupa suada logo e seque bem os pés e as dobras da pele. Deixar umidade parada, principalmente no verão, é o caminho mais curto para assadura e micose."
    ]
  },
  {
    id: "alimentacao-leve-antes-do-treino-de-verao",
    categoria: "Nutrição",
    titulo: "O que comer antes de treinar no calor, sem pesar no estômago",
    resumo: "No verão, o estômago costuma reclamar mais durante o treino. Escolher bem o que e quando comer antes de correr ajuda a ter energia sem desconforto.",
    imagem: "https://images.pexels.com/photos/18408962/pexels-photo-18408962.jpeg?auto=compress&cs=tinysrgb&w=1200",
    corpo: [
      "Em treinos de manhã cedo, uma refeição pequena e rica em carboidrato, como uma banana, uma fatia de pão com geleia ou uma tapioca simples, costuma ser suficiente e fácil de digerir. O ideal é comer cerca de 30 a 60 minutos antes.",
      "Para treinos mais fortes ou mais longos, uma refeição um pouco maior, feita duas a três horas antes, dá mais energia. Prefira alimentos que você já conhece, com pouca gordura e pouca fibra, que demoram mais para digerir.",
      "No calor, comidas muito gordurosas, frituras e excesso de fibra pesam e podem causar enjoo ou desconforto durante a corrida. O mesmo vale para beber muita quantidade de uma vez antes de sair.",
      "Hidratar-se ao longo do dia, e não só na hora do treino, é o que faz diferença. Urina clara é um bom sinal de hidratação, e urina bem escura pede mais líquido antes mesmo de calçar o tênis.",
      "Em treinos acima de uma hora, vale levar algo para repor energia no caminho, como gel ou fruta seca, e testar tudo nos treinos longos. Nenhuma estreia de alimento deve acontecer em dia de prova."
    ]
  },
  {
    id: "como-correr-uma-prova-de-verao-no-litoral",
    categoria: "Planejamento",
    titulo: "Prova de verão perto do mar: calor, vento e piso diferente",
    resumo: "Provas de início de ano no litoral mudam as condições do treino: mais calor, umidade, vento e, às vezes, areia ou piso irregular. Um pouco de preparo faz a prova render mais.",
    imagem: "https://images.pexels.com/photos/28766046/pexels-photo-28766046.jpeg?auto=compress&cs=tinysrgb&w=1200",
    corpo: [
      "Correr perto do mar costuma significar mais umidade e menos sombra, o que torna a sensação de calor maior do que o termômetro sugere. Por isso, vale ajustar a expectativa de tempo e começar a prova um pouco mais devagar do que o planejado.",
      "O vento pode ajudar ou atrapalhar, e muda de direção no percurso. Em trechos com vento contra, correr atrás de outro corredor reduz o esforço, e em trechos com vento a favor dá para aproveitar sem acelerar demais.",
      "Se o percurso tiver trecho de areia compactada ou calçadão com desnível, incluir pelo menos um treino em piso parecido ajuda as pernas e os tornozelos a se acostumarem. Trocar o piso de repente aumenta o risco de lesão.",
      "Chegar com antecedência e conhecer a largada, os pontos de água e a chegada evita correria. Em provas de verão, o horário de largada costuma ser cedo justamente para fugir do sol mais forte.",
      "Na região, a Corrida de Verão em São Francisco do Sul, marcada para 10 de janeiro, é um bom exemplo de prova de início de ano perto do mar. Confira distâncias, horário e inscrição direto no calendário do site."
    ]
  }
];

/* ============================================================
   VITRINE DA CIDADE (carrossel da home)
   ------------------------------------------------------------
   Cada item vira um slide do banner logo abaixo do hero.
   A foto local fica em: imagens/cidade/<id>/imagem.jpg
   Enquanto a pasta estiver vazia, o site usa a URL de reserva
   do campo "imagem" (mesmo comportamento das outras seções).
   Para trocar uma foto, basta salvar imagem.jpg na pasta.
   Tamanho sugerido: 1600x900 px (horizontal).
   ============================================================ */
const PACEFLY_CIDADE = [
  {
    id: "amanhecer-na-cidade",
    legenda: "Joinville amanhece correndo",
    local: "Joinville, SC",
    imagem: "https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg?auto=compress&cs=tinysrgb&w=1600"
  },
  {
    id: "ruas-e-parques",
    legenda: "Rua, parque e gente de verdade",
    local: "Joinville, SC",
    imagem: "https://images.pexels.com/photos/2461982/pexels-photo-2461982.jpeg?auto=compress&cs=tinysrgb&w=1600"
  },
  {
    id: "norte-catarinense",
    legenda: "Do centro ao litoral do norte catarinense",
    local: "Norte de Santa Catarina",
    imagem: "https://images.pexels.com/photos/2404056/pexels-photo-2404056.jpeg?auto=compress&cs=tinysrgb&w=1600"
  },
  {
    id: "proxima-largada",
    legenda: "Sua próxima largada é aqui perto",
    local: "Joinville e região",
    imagem: "https://images.pexels.com/photos/18408962/pexels-photo-18408962.jpeg?auto=compress&cs=tinysrgb&w=1600"
  }
];

/* ------------------------------------------------------------
   IMAGENS LOCAIS COM RESERVA AUTOMÁTICA
   O site tenta carregar primeiro a imagem local em
   imagens/<tipo>/<id>/imagem.jpg. Se ela não existir, usa a
   URL online cadastrada acima. Para trocar uma foto, basta
   salvar o arquivo "imagem.jpg" na pasta correspondente.
   ------------------------------------------------------------ */
function pfImg(tipo, id, remota) {
  return 'src="imagens/' + tipo + '/' + id + '/imagem.jpg" onerror="this.onerror=null;this.src=\'' + remota + '\'"';
}

/* ============================================================
   TEXTOS EDITÁVEIS POR PASTA
   ------------------------------------------------------------
   Lê o arquivo conteudo/<tipo>/<id>/texto.txt e usa o que
   estiver preenchido lá NO LUGAR do texto deste arquivo.
   Campo vazio, arquivo vazio ou pasta inexistente = mantém o
   texto original. Nunca fica em branco no site.
   ============================================================ */
function pfParseTexto(txt) {
  var out = {}, corpo = null;
  // Linhas iniciadas por # ou = sao instrucoes/decoracao e nao entram no site
  var linhas = txt.split(/\r?\n/).filter(function (l) { return !/^\s*[#=]/.test(l); });
  for (var i = 0; i < linhas.length; i++) {
    if (/^\s*corpo\s*:/i.test(linhas[i])) { corpo = linhas.slice(i + 1).join('\n'); break; }
    var m = linhas[i].match(/^\s*([a-zA-Z\-]+)\s*:\s*(.*)$/);
    if (m) { var v = m[2].trim(); if (v) out[m[1].toLowerCase()] = v; }
  }
  if (corpo !== null) {
    var paras = corpo.split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean);
    if (paras.length) out.corpo = paras;
  }
  return out;
}

function pfTexto(tipo, id) {
  try {
    return fetch('conteudo/' + tipo + '/' + id + '/texto.txt', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.text() : ''; })
      .then(function (t) { return t ? pfParseTexto(t) : {}; })
      .catch(function () { return {}; });
  } catch (e) { return Promise.resolve({}); }
}

function pfAplicar(item, ov) {
  if (!item || !ov) return item;
  var m = {};
  for (var k in item) m[k] = item[k];
  if (ov.titulo) m.titulo = ov.titulo;
  if (ov.nome) m.nome = ov.nome;
  if (ov.resumo) m.resumo = ov.resumo;
  if (ov.descricao) m.descricao = ov.descricao;
  if (ov.categoria) m.categoria = ov.categoria;
  if (ov.local) m.local = ov.local;
  if (ov['fonte-nome']) m.fonteNome = ov['fonte-nome'];
  if (ov['fonte-url']) m.fonteUrl = ov['fonte-url'];
  if (ov.link) m.oficialUrl = ov.link;
  if (ov['retirada-kit']) m.retiradaKit = ov['retirada-kit'];
  if (ov.corpo) m.corpo = ov.corpo;
  if (ov.parceiro) m.parceiro = ov.parceiro; // 'sim' marca o evento como parceiro
  if (ov.cupom) m.cupom = ov.cupom;          // código do cupom (para badge no calendário)
  if (ov['inscricoes-encerradas']) m.inscricoesEncerradas = /^(sim|true|1)$/i.test(ov['inscricoes-encerradas']);
  if (ov['prazo-inscricao']) {
    var pPrazo = ov['prazo-inscricao'].match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (pPrazo) {
      m.prazoInscricaoDia = pPrazo[1];
      m.prazoInscricaoMes = pPrazo[2];
      m.prazoInscricaoAno = parseInt(pPrazo[3], 10);
    }
  }
  return m;
}

/* Dias até o prazo de inscrição (campo "prazoInscricaoDia/Mes/Ano"), quando a
   prova tiver esse prazo divulgado. Positivo = faltam N dias; zero = vence hoje;
   negativo = já venceu. null quando a prova não tem prazo de inscrição cadastrado
   (nesse caso só a data da prova decide o status, como sempre foi). */
function pfDiasAtePrazoInscricao(ev) {
  if (!ev) return null;
  var dia = parseInt(ev.prazoInscricaoDia, 10), mes = parseInt(ev.prazoInscricaoMes, 10), ano = parseInt(ev.prazoInscricaoAno, 10);
  if (!dia || !mes || !ano) return null;
  var prazo = new Date(ano, mes - 1, dia);
  var hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  return Math.round((prazo - hoje) / 86400000);
}

/* Inscrição encerrada? Fonte única usada pelo calendário e pela página do evento.
   Três situações contam: o campo "inscricoesEncerradas": true no objeto da prova
   (uso manual, para quando não há uma data de prazo exata divulgada); o prazo de
   inscrição ("prazoInscricaoDia/Mes/Ano") já ter passado, o que encerra sozinho,
   todo dia, sem precisar editar nada nem esperar o próximo deploy; e a data da
   prova já ter passado, que também encerra sozinha. O dia da prova ainda conta
   como aberto, porque costuma haver inscrição de última hora na retirada de kit. */
function pfInscricoesEncerradas(ev) {
  if (!ev) return false;
  if (ev.inscricoesEncerradas === true) return true;
  var diasPrazo = pfDiasAtePrazoInscricao(ev);
  if (diasPrazo !== null && diasPrazo < 0) return true;
  var dia = parseInt(ev.dia, 10), mes = parseInt(ev.mes, 10), ano = parseInt(ev.ano, 10);
  if (!dia || !mes || !ano) return false;
  var dataProva = new Date(ano, mes - 1, dia);
  var hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  return dataProva < hoje;
}
window.pfInscricoesEncerradas = pfInscricoesEncerradas;

/* Inscrição encerrando em breve: o prazo de inscrição está cadastrado, ainda não
   venceu, mas vence em até 7 dias. Aviso diferente do selo "Em breve" do
   calendário (que é sobre a PROVA acontecer em breve, não sobre a inscrição). */
function pfInscricaoEncerrandoEmBreve(ev) {
  if (!ev) return false;
  if (pfInscricoesEncerradas(ev)) return false;
  var diasPrazo = pfDiasAtePrazoInscricao(ev);
  return diasPrazo !== null && diasPrazo >= 0 && diasPrazo <= 7;
}
window.pfInscricaoEncerrandoEmBreve = pfInscricaoEncerrandoEmBreve;

function pfLista(tipo, lista) {
  return Promise.all(lista.map(function (it) {
    return pfTexto(tipo, it.id).then(function (ov) { return pfAplicar(it, ov); });
  })).catch(function () { return lista; });
}

/* ============================================================
   EVENTOS PARCEIROS
   ------------------------------------------------------------
   Lê o arquivo conteudo/eventos/<id>/parceiro.txt quando
   presente. Se existir, o evento é tratado como parceiro e
   o site exibe o banner de cupom. Campos suportados:
     cupom:        código do cupom (ex: PACEFLY10)
     desconto:     percentual ou valor (ex: 10%)
     texto:        frase extra (ex: Use na inscrição oficial)
     validade:     data limite (ex: 31/12/2026)
   Se o arquivo não existir, retorna null silenciosamente.
   ============================================================ */
function pfParceiro(id) {
  try {
    return fetch('conteudo/eventos/' + id + '/parceiro.txt', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.text() : ''; })
      .then(function (t) { return t ? pfParseTexto(t) : null; })
      .catch(function () { return null; });
  } catch (e) { return Promise.resolve(null); }
}

/* ============================================================
   SEO POR PÁGINA (título, description, canonical, Open Graph)
   ------------------------------------------------------------
   dica.html, noticia.html e evento.html carregam o conteúdo via
   JS a partir deste arquivo, então o <head> estático só tem um
   título/description genérico. Assim que o item real é
   encontrado, cada página chama pfSEO({...}) para substituir
   título, meta description, canonical e Open Graph pelo dado
   real daquele item específico (mesmo padrão já usado, escrito
   à mão, em rankings.html).
   IMPORTANTE: isso ajuda o Google (que executa JS ao indexar),
   mas NÃO ajuda o preview de compartilhamento no WhatsApp/
   Instagram/Twitter, porque esses robôs leem só o HTML estático, sem
   rodar JS. Para preview de compartilhamento correto por item,
   seria preciso gerar HTML estático por página (fora do escopo
   desta correção).
   ============================================================ */
function pfTrunc(txt, max) {
  if (!txt) return '';
  txt = String(txt).trim();
  if (txt.length <= max) return txt;
  var cortado = txt.slice(0, max - 1).replace(/\s+\S*$/, '');
  return cortado + '...';
}

function pfMeta(chave, valor, ehProperty) {
  if (!valor) return;
  var attr = ehProperty ? 'property' : 'name';
  var el = document.querySelector('meta[' + attr + '="' + chave + '"]');
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, chave);
    document.head.appendChild(el);
  }
  el.setAttribute('content', valor);
}

function pfCanonical(url) {
  if (!url) return;
  var el = document.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}

function pfSEO(opts) {
  opts = opts || {};
  var descricao = pfTrunc(opts.description, 160);
  if (opts.title) document.title = opts.title;
  pfMeta('description', descricao, false);
  pfCanonical(opts.url);
  pfMeta('og:type', opts.type || 'article', true);
  pfMeta('og:site_name', 'PaceFly', true);
  pfMeta('og:title', opts.title, true);
  pfMeta('og:description', descricao, true);
  pfMeta('og:url', opts.url, true);
  pfMeta('og:image', opts.image, true);
  pfMeta('og:locale', 'pt_BR', true);
  pfMeta('twitter:card', 'summary_large_image', false);
  pfMeta('twitter:title', opts.title, false);
  pfMeta('twitter:description', descricao, false);
  pfMeta('twitter:image', opts.image, false);
}

/* ============================================================
   DADOS ESTRUTURADOS (JSON-LD) POR ITEM
   ------------------------------------------------------------
   Injeta/substitui um único <script type="application/ld+json">
   no <head> com o schema.org do item atual (Article, NewsArticle
   ou SportsEvent, conforme a página). Mesma ressalva do pfSEO:
   ajuda o Google (executa JS ao indexar), não ajuda robôs de
   preview de compartilhamento (não rodam JS).
   ============================================================ */
function pfJSONLD(obj) {
  if (!obj) return;
  var id = 'pf-jsonld-item';
  var antigo = document.getElementById(id);
  if (antigo) antigo.remove();
  var script = document.createElement('script');
  script.type = 'application/ld+json';
  script.id = id;
  script.textContent = JSON.stringify(obj);
  document.head.appendChild(script);
}

/* ============================================================
   PAGE_VIEW MANUAL COM ROTULO CORRETO (GA4)
   ------------------------------------------------------------
   evento.html, noticia.html e dica.html resolvem o item pelo id de
   forma assincrona (pfLista/pfParceiro). O page_view AUTOMATICO que
   o gtag dispara no gtag('config',...) injetado pelo Netlify sai
   ANTES disso, sempre com o titulo generico do template ("Evento |
   PaceFly" etc), por isso o Realtime do GA4 mostrava quase tudo sob
   o mesmo rotulo generico em vez do nome de cada evento/noticia/dica.
   Essas 3 paginas desligam esse automatico no proprio <head>
   (gtag('set',{send_page_view:false})) e chamam esta funcao uma
   unica vez, manualmente, quando o rotulo certo ja e conhecido.
   'rotulo' e so o texto que aparece no relatorio do GA4 (ex.: "Evento
   | Ho Ho Run 2026"); nao muda a <title> real da pagina, a URL
   canonica nem nenhum outro dado enviado. Nao mexe na contagem total
   de visualizacoes: continua exatamente 1 page_view por carregamento,
   so que com o rotulo certo em vez do generico.
   ============================================================ */
function pfPageView(rotulo, url) {
  try {
    if (typeof gtag === 'function') {
      gtag('event', 'page_view', { page_title: rotulo, page_location: url || location.href });
    }
  } catch (e) {}
}

/* pfNoIndex(): marca a pagina atual como "noindex" para buscadores.
   Usada nos estados de "conteudo nao encontrado" (evento, dica, noticia,
   historico de prova): a pagina responde 200 (e um site estatico, nao da
   pra devolver um 404 de verdade so com JS), mas sem isso o conteudo que
   sobra e so um titulo + link, o que o Google As vezes classifica como
   "Soft 404" e deixa a pagina indexada por engano. Adicionado em
   17/12/2026 apos relatorio do Search Console (31 paginas em Soft 404). */
function pfNoIndex() {
  try {
    if (document.querySelector('meta[name="robots"]')) { return; }
    var m = document.createElement('meta');
    m.name = 'robots';
    m.content = 'noindex';
    document.head.appendChild(m);
  } catch (e) {}
}

if (typeof window !== "undefined") {
  window.pfTexto = pfTexto;
  window.pfAplicar = pfAplicar;
  window.pfLista = pfLista;
  window.pfParceiro = pfParceiro;
  window.PACEFLY_EVENTOS = PACEFLY_EVENTOS;
  window.PACEFLY_NOTICIAS = PACEFLY_NOTICIAS;
  window.PACEFLY_DICAS = PACEFLY_DICAS;
  window.PACEFLY_CIDADE = PACEFLY_CIDADE;
  window.pfImg = pfImg;
  window.pfSEO = pfSEO;
  window.pfJSONLD = pfJSONLD;
  window.pfPageView = pfPageView;
  window.pfNoIndex = pfNoIndex;
}
