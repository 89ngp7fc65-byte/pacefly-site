/* ============================================================
   PaceFly | Base de dados (eventos + notícias)
   ------------------------------------------------------------
   COMO EDITAR:
   - EVENTOS: array PACEFLY_EVENTOS. Cada prova é um objeto { }.
     "id" é usado na URL (evento.html?id=SEU-ID): minúsculas,
     hífens, sem espaços/acentos.
   - Para adicionar prova: copie um bloco { ... }, cole no fim
     da lista e troque os valores.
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
    "id": "ho-ho-run-joinville",
    "nome": "Ho Ho Run",
    "dia": "06",
    "mes": "12",
    "mesTxt": "DEZ",
    "ano": 2026,
    "dataExtenso": "6 de dezembro de 2026",
    "cidade": "Joinville, SC",
    "largada": "Arena de Prova, Rua Rio Branco, 229, Centro, às 20h (Corrida Kids às 18h30)",
    "organizador": "Number Esportes",
    "edicao": "Edição 2026",
    "distancias": ["5 km", "Kids", "Kangoo"],
    "descricao": "Corrida noturna de Natal que integra a programação oficial de Natal da Prefeitura de Joinville, com percurso de 5 km pelo Centro, além de Corrida Kids e categoria Kangoo. Todos os participantes que concluírem a prova recebem medalha. Página de inscrição da organização sem inscrição ativa no momento (conferido em 29/11/2026).",
    "oficialUrl": "https://gruposnumber.ultranocode.com.br/i/ho-ho-run-joinville-2026-2026?g=2549c330456b45b6a6383955621ac2cc",
    "inscricoesEncerradas": true
  },
  {
    "id": "corrida-rustica-trentina-rio-dos-cedros",
    "nome": "2ª Corrida Rústica Trentina",
    "dia": "06",
    "mes": "12",
    "mesTxt": "DEZ",
    "ano": 2026,
    "dataExtenso": "6 de dezembro de 2026",
    "cidade": "Rio dos Cedros, SC",
    "largada": "Pavilhão da Festa Trentina, Rua Trento, às 7h30",
    "organizador": "KW Eventos Esportivos",
    "edicao": "2ª edição",
    "distancias": ["5 km"],
    "descricao": "Segunda edição da Corrida Rústica Trentina, no Centro de Eventos de Rio dos Cedros, com largada no Pavilhão da Festa Trentina, na Rua Trento, e percurso de 5 km. A prova, que seria em outubro, teve a data alterada pela organização para 6 de dezembro.",
    "oficialUrl": "https://www.kweventosesportivos.com.br/evento/corrida-rustica-trentina-2026",
    "prazoInscricaoDia": "26",
    "prazoInscricaoMes": "11",
    "prazoInscricaoAno": 2026
  },
  {
    "id": "corrida-proma-jaragua-do-sul",
    "nome": "5ª Corrida Proma",
    "dia": "06",
    "mes": "12",
    "mesTxt": "DEZ",
    "ano": 2026,
    "dataExtenso": "6 de dezembro de 2026",
    "cidade": "Jaraguá do Sul, SC",
    "largada": "Local exato a definir pela organização; largada principal às 6h e largada kids às 7h30",
    "organizador": "Sesi Jaraguá do Sul",
    "edicao": "5ª edição",
    "distancias": ["10 km", "5 km", "Caminhada 5 km", "Kids"],
    "descricao": "Quinta edição da Corrida Proma, organizada pelo Sesi Jaraguá do Sul, com largada principal às 6h e largada kids às 7h30. Os percursos são de 10 km, 5 km e caminhada de 5 km, com kit de camiseta, número de peito, chip e medalha. A retirada de kits acontece em 5 de dezembro, das 8h às 15h, na sede do Sesi Jaraguá do Sul, na Rua Walter Marquardt, 835, bairro Barra do Rio Molha. O local exato da largada ainda não foi divulgado pela organização.",
    "oficialUrl": "https://www.movnow.com.br/eventos/235-corrida-proma-2026",
    "prazoInscricaoDia": "29",
    "prazoInscricaoMes": "11",
    "prazoInscricaoAno": 2026
  },
  {
    "id": "12a-corrida-de-natal-blumenau",
    "nome": "12ª Corrida de Natal",
    "dia": "06",
    "mes": "12",
    "mesTxt": "DEZ",
    "ano": 2026,
    "dataExtenso": "6 de dezembro de 2026",
    "cidade": "Blumenau, SC",
    "largada": "Shopping Park Europeu, às 18h (Corrida Kids às 17h)",
    "organizador": "DTO Sports",
    "edicao": "12ª edição",
    "distancias": ["10 km", "5 km", "Kids"],
    "descricao": "Décima segunda edição da Corrida de Natal de Blumenau, organizada pela DTO Sports, com largada às 18h no Shopping Park Europeu e Corrida Kids às 17h. Percursos de 10 km e 5 km.",
    "oficialUrl": "https://app.sprinta.com.br/event/733996ada0628e858e"
  },
  {
    "id": "3a-corrida-do-pelznickel-guabiruba",
    "nome": "3ª Corrida do Pelznickel",
    "dia": "06",
    "mes": "12",
    "mesTxt": "DEZ",
    "ano": 2026,
    "dataExtenso": "6 de dezembro de 2026",
    "cidade": "Guabiruba, SC",
    "largada": "Prefeitura Municipal de Guabiruba, às 6h30",
    "organizador": "DTO Sports",
    "edicao": "3ª edição",
    "distancias": ["10 km", "5 km", "Caminhada 3 km", "Kids"],
    "descricao": "Terceira edição da Corrida do Pelznickel, organizada pela DTO Sports, com largada às 6h30 em frente à Prefeitura Municipal de Guabiruba. Percursos de 10 km e 5 km, além de caminhada de 3 km e Corrida Kids.",
    "oficialUrl": "https://app.sprinta.com.br/event/733996ab3c4e33def6"
  },
  {
    "id": "1a-ampe-run-picarras",
    "nome": "1ª Ampe Run",
    "dia": "06",
    "mes": "12",
    "mesTxt": "DEZ",
    "ano": 2026,
    "dataExtenso": "6 de dezembro de 2026",
    "cidade": "Balneário Piçarras, SC",
    "largada": "Parque Linear do Itacolomi, na divisa com Barra Velha, às 6h",
    "edicao": "1ª edição",
    "distancias": ["10 km", "5 km", "Kids"],
    "descricao": "Primeira edição da Ampe Run, com largada às 6h no Parque Linear do Itacolomi, na divisa entre Balneário Piçarras e Barra Velha. Percursos de 10 km e 5 km, além de Corrida Kids.",
    "oficialUrl": "https://www.ticketsports.com.br/e/1%C2%AA+AMPE+RUN+PI%C3%87ARRAS+-+SC-88874",
    "prazoInscricaoDia": "29",
    "prazoInscricaoMes": "11",
    "prazoInscricaoAno": 2026
  },
  {
    "id": "eco-run-navegantes",
    "nome": "Eco Run Navegantes",
    "dia": "06",
    "mes": "12",
    "mesTxt": "DEZ",
    "ano": 2026,
    "dataExtenso": "6 de dezembro de 2026",
    "cidade": "Navegantes, SC",
    "largada": "Rua José Gaya, às 7h",
    "edicao": "Edição 2026",
    "distancias": ["10 km", "5 km"],
    "descricao": "Corrida com largada às 7h na Rua José Gaya, em Navegantes, com percursos de 10 km e 5 km.",
    "oficialUrl": "https://www.runningland.com.br/eco-run-navegantes-2026"
  },
  {
    "id": "2a-night-run-natal-jaragua",
    "nome": "2ª Night Run Natal Jaraguá",
    "dia": "12",
    "mes": "12",
    "mesTxt": "DEZ",
    "ano": 2026,
    "dataExtenso": "12 de dezembro de 2026",
    "cidade": "Jaraguá do Sul, SC",
    "largada": "Via Verde, às 18h30",
    "organizador": "Km Eventos e ACORJS",
    "edicao": "2ª edição",
    "distancias": ["5 km", "2,5 km"],
    "descricao": "Segunda edição da Night Run Natal, organizada pela Km Eventos e pela ACORJS, com largada às 18h30 na Via Verde, em Jaraguá do Sul. Percursos de 5 km e 2,5 km.",
    "oficialUrl": "https://eventos.km.esp.br/kmsports/evento/2-night-run-natal-jaragua",
    "prazoInscricaoDia": "04",
    "prazoInscricaoMes": "12",
    "prazoInscricaoAno": 2026
  },
  {
    "id": "2a-corrida-de-natal-de-brusque",
    "nome": "2ª Corrida de Natal de Brusque",
    "dia": "12",
    "mes": "12",
    "mesTxt": "DEZ",
    "ano": 2026,
    "dataExtenso": "12 de dezembro de 2026",
    "cidade": "Brusque, SC",
    "largada": "RiverMall, às 17h30",
    "edicao": "2ª edição",
    "distancias": ["10 km", "5 km", "3 km", "Caminhada 3 km"],
    "descricao": "Segunda edição da Corrida de Natal de Brusque, com largada às 17h30 no RiverMall. Percursos de 10 km, 5 km e 3 km, além de caminhada de 3 km.",
    "oficialUrl": "https://www.ticketsports.com.br/e/2%C2%AA+CORRIDA+DE+NATAL+DE+BRUSQUE-88428",
    "prazoInscricaoDia": "03",
    "prazoInscricaoMes": "12",
    "prazoInscricaoAno": 2026
  },
  {
    "id": "3a-alles-park-night-run-pomerode",
    "nome": "3ª Alles Park Night Run",
    "dia": "12",
    "mes": "12",
    "mesTxt": "DEZ",
    "ano": 2026,
    "dataExtenso": "12 de dezembro de 2026",
    "cidade": "Pomerode, SC",
    "largada": "Alles Park; horário a confirmar pela organização (18h30 ou 19h30, conforme a página oficial)",
    "organizador": "FTA Sports",
    "edicao": "3ª edição",
    "distancias": ["10 km", "5 km", "Kids"],
    "descricao": "Terceira edição da Alles Park Night Run, organizada pela FTA Sports, em Pomerode. Percursos de 10 km e 5 km, além de Corrida Kids.",
    "oficialUrl": "https://www.ticketsports.com.br/e/3%C2%AA+ALLES+PARK+NIGHT+RUN-88234",
    "prazoInscricaoDia": "06",
    "prazoInscricaoMes": "12",
    "prazoInscricaoAno": 2026
  },
  {
    "id": "corrida-ailos-civia-sao-bento-do-sul-2026",
    "nome": "3ª Corrida Ailos Civia pela Cooperação",
    "dia": "13",
    "mes": "12",
    "mesTxt": "DEZ",
    "ano": 2026,
    "dataExtenso": "13 de dezembro de 2026",
    "cidade": "São Bento do Sul, SC",
    "largada": "Igreja Matriz São José, Rua Otto Eduardo Lepper, 336, às 6h30",
    "organizador": "Ailos",
    "edicao": "3ª edição",
    "distancias": [
      "5 km",
      "Caminhada 3 km",
      "Kids"
    ],
    "descricao": "Terceira edição da Corrida Ailos Civia pela Cooperação, com largada às 6h30 na Igreja Matriz São José, em São Bento do Sul. Corrida de 5 km, caminhada de 3 km e corrida kids, com limite de 500 inscritos.",
    "oficialUrl": "https://www.ticketsports.com.br/e/corrida-ailos-civia-pela-cooperacao-edicao-sao-bento-do-sul-87819",
    "prazoInscricaoDia": "08",
    "prazoInscricaoMes": "12",
    "prazoInscricaoAno": 2026
  },
  {
    "id": "4a-corrida-de-natal-de-apiuna",
    "nome": "4ª Corrida de Natal",
    "dia": "20",
    "mes": "12",
    "mesTxt": "DEZ",
    "ano": 2026,
    "dataExtenso": "20 de dezembro de 2026",
    "cidade": "Apiúna, SC",
    "largada": "Às 6h30",
    "edicao": "4ª edição",
    "distancias": ["10 km", "5 km", "Caminhada 3 km"],
    "descricao": "Quarta edição da Corrida de Natal de Apiúna, com largada às 6h30. Percursos de 10 km e 5 km, além de caminhada de 3 km.",
    "oficialUrl": "https://www.ticketsports.com.br/e/4%C2%AA+CORRIDA+DE+NATAL+DE+API%C3%9ANA-88216",
    "prazoInscricaoDia": "06",
    "prazoInscricaoMes": "12",
    "prazoInscricaoAno": 2026
  },
  {
    "id": "corrida-da-virada-acorde-blumenau",
    "nome": "6ª Corrida da Virada ACORDE",
    "dia": "31",
    "mes": "12",
    "mesTxt": "DEZ",
    "ano": 2026,
    "dataExtenso": "31 de dezembro de 2026",
    "cidade": "Blumenau, SC",
    "largada": "Prefeitura Municipal de Blumenau, Praça Vitor Konder, 2, Centro, às 6h30",
    "organizador": "KW Eventos Esportivos",
    "edicao": "6ª edição",
    "distancias": ["8 km", "Caminhada 3 km", "Kids"],
    "descricao": "Sexta edição da Corrida da Virada ACORDE, tradicional prova de Réveillon de Blumenau, com largada às 6h30 na Praça Vitor Konder, em frente à Prefeitura Municipal. Percursos de 8 km e caminhada de 3 km, com inscrição gratuita para crianças de 2 a 13 anos na Corrida Kids.",
    "oficialUrl": "https://www.kweventosesportivos.com.br/evento/vi-corrida-da-virada-acorde-2026"
  },
  {
    "id": "corrida-verao-clinica-bem-estar",
    "nome": "Corrida de Verão Clínica Bem Estar",
    "dia": "10",
    "mes": "01",
    "mesTxt": "JAN",
    "ano": 2027,
    "dataExtenso": "10 de janeiro de 2027",
    "cidade": "São Francisco do Sul, SC",
    "largada": "Avenida Atlântica, 1344, Enseada; horário de largada a divulgar pela organização",
    "organizador": "KM Eventos",
    "edicao": "Edição 2027",
    "distancias": ["5 km", "3 km", "Caminhada 3 km", "Kids"],
    "descricao": "Corrida de verão organizada pela KM Eventos no bairro Enseada, em São Francisco do Sul, com percursos de 5 km e 3 km, além de caminhada de 3 km e Corrida Kids. Horário de largada ainda a ser divulgado pela organização.",
    "oficialUrl": "https://eventos.km.esp.br/kmsports/evento/corrida-de-verao-clinica-bem-estar"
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
    "largada": "Câmara de Vereadores de Joinville, às 7h",
    "edicao": "1ª edição",
    "distancias": ["8 km", "4 km"],
    "descricao": "Primeira edição da Corrida do Fritz, com largada às 7h na Câmara de Vereadores de Joinville e percursos de 8 km e 4 km. A organização da prova ainda não foi divulgada; a página de inscrição já está disponível.",
    "oficialUrl": "https://www.ticketsports.com.br/e/1a-corrida-do-fritz-87974",
    "prazoInscricaoDia": "10",
    "prazoInscricaoMes": "12",
    "prazoInscricaoAno": 2026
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
    "largada": "Arena Joinville, Rua Inácio Bastos, Bucarein; horário de largada a divulgar pela organização",
    "organizador": "KM Eventos",
    "edicao": "Edição 2027",
    "distancias": ["7 km", "3,5 km", "Kids"],
    "descricao": "Corrida organizada pela KM Eventos com largada na Arena Joinville, no bairro Bucarein, e percursos de 7 km e 3,5 km, além de Corrida Kids. Horário de largada ainda a ser divulgado pela organização.",
    "oficialUrl": "https://eventos.km.esp.br/kmsports/evento/corrida-do-jec-2027",
    "prazoInscricaoDia": "10",
    "prazoInscricaoMes": "12",
    "prazoInscricaoAno": 2026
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
    "largada": "Estação Ferroviária de Marcílio Dias, às 6h",
    "organizador": "Nikki Sports",
    "edicao": "2ª edição",
    "distancias": ["21 km", "5 km"],
    "descricao": "Segunda edição da Meia Maratona de Canoinhas, organizada pela Nikki Sports, com largada às 6h na Estação Ferroviária de Marcílio Dias. Percursos de 21 km e 5 km, com limite de 450 vagas.",
    "oficialUrl": "https://www.ticketsports.com.br/e/2%C2%AA+MEIA+MARATONA+DE+CANOINHAS+-88027",
    "prazoInscricaoDia": "17",
    "prazoInscricaoMes": "01",
    "prazoInscricaoAno": 2027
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
    "largada": "Horário de largada previsto para as 6h30; local exato a divulgar pela organização",
    "edicao": "3ª edição",
    "distancias": ["10 km", "5 km", "3 km"],
    "descricao": "Terceira edição da Corrida de São José, em Rio Negrinho, com largada prevista para as 6h30 e percursos de 10 km, 5 km e 3 km. Organização e inscrições ainda não foram divulgadas.",
    "infoIndisponivel": "Inscrições ainda não divulgadas pela organização"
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
    "largada": "Mercado Municipal de Joinville, Avenida Dr. Paulo Medeiros, Centro, às 6h (Corrida Kids às 7h30)",
    "organizador": "42K Assessoria Esportiva",
    "edicao": "1ª edição",
    "distancias": ["10 km", "5 km", "Kids"],
    "descricao": "Primeira edição da Corre, 89, organizada pela 42K Assessoria Esportiva, com largada no Mercado Municipal de Joinville às 6h para os percursos de 10 km e 5 km, e Corrida Kids a partir das 7h30.",
    "oficialUrl": "https://site.ticketsports.com.br/Inscricao/categoria.aspx?__idEvento=88854&origem=novo-site&lang=en-US",
    "prazoInscricaoDia": "15",
    "prazoInscricaoMes": "02",
    "prazoInscricaoAno": 2027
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
    "largada": "Expocentro Edmundo Doubrawa, Avenida José Vieira, 315, América; horário de largada a divulgar pela organização",
    "organizador": "KM Eventos",
    "edicao": "32ª edição",
    "distancias": ["21 km", "5 km"],
    "descricao": "32ª edição da tradicional Meia Maratona de Joinville, organizada pela KM Eventos, com largada no Expocentro Edmundo Doubrawa e percursos de 21 km e 5 km. Inscrições no 2º lote (até 15/12, conforme a página oficial, com valor reajustado em relação ao 1º lote, encerrado em 23/11); horários de largada e retirada de kits serão divulgados na semana do evento.",
    "oficialUrl": "https://eventos.km.esp.br/kmsports/evento/32-meia-maratona-de-joinville",
    "prazoInscricaoDia": "15",
    "prazoInscricaoMes": "12",
    "prazoInscricaoAno": 2026
  },
  {
    "id": "meia-maratona-de-schroeder",
    "nome": "1ª Meia Maratona de Schroeder",
    "dia": "20",
    "mes": "03",
    "mesTxt": "MAR",
    "ano": 2027,
    "dataExtenso": "20 e 21 de março de 2027",
    "cidade": "Schroeder, SC",
    "largada": "Sábado (20/03): corrida rústica de 5 km e 10 km, no asfalto; domingo (21/03): prova de 21 km, no asfalto; local exato de largada a divulgar pela organização",
    "organizador": "Conecta Eventos",
    "edicao": "1ª edição",
    "distancias": ["21 km", "10 km", "5 km"],
    "descricao": "Primeira edição da Meia Maratona de Schroeder, disputada em dois dias: no sábado, corrida rústica de 5 km e 10 km, mais Corrida Kids; no domingo, a meia maratona de 21 km, com 150 m de ganho acumulado, percurso que passa por pontos da história da cidade.",
    "oficialUrl": "https://app.sprinta.com.br/event/3946956abfeb728b55d"
  },
  {
    "id": "meia-internacional-balneario-camboriu",
    "nome": "Meia Internacional de Balneário Camboriú",
    "dia": "17",
    "mes": "04",
    "mesTxt": "ABR",
    "ano": 2027,
    "dataExtenso": "17 e 18 de abril de 2027",
    "cidade": "Balneário Camboriú, SC",
    "largada": "Local e horário de largada a divulgar pela organização",
    "edicao": "Edição 2027",
    "distancias": ["21 km", "10 km", "5 km"],
    "descricao": "Edição 2027 da Meia Internacional de Balneário Camboriú, com percursos de 21 km, 10 km e 5 km ao longo do fim de semana de 17 e 18 de abril. Organização e inscrições ainda não foram divulgadas.",
    "infoIndisponivel": "Inscrições ainda não abertas"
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
    "largada": "Parque de Eventos Valmor Nardes; horário de largada a divulgar",
    "edicao": "Edição 2027",
    "distancias": ["A confirmar"],
    "descricao": "Nova meia maratona interestadual entre Rio Negro (PR) e Mafra (SC), com largada prevista no Parque de Eventos Valmor Nardes. Distâncias, organização e inscrições ainda não foram divulgadas.",
    "infoIndisponivel": "Detalhes ainda não divulgados pela organização"
  },
  {
    "id": "revezamento-10-milhas-morro-azul",
    "nome": "Revezamento 10 Milhas Morro Azul",
    "dia": "25",
    "mes": "04",
    "mesTxt": "ABR",
    "ano": 2027,
    "dataExtenso": "25 de abril de 2027",
    "cidade": "Timbó, SC",
    "largada": "Morro Azul; horário de largada a divulgar",
    "edicao": "Edição 2027",
    "distancias": ["19 km (equipe)", "16 km (equipe)"],
    "descricao": "Revezamento em equipe pelo Morro Azul, em Timbó, com percursos de 16 km e 19 km disputados em dupla ou equipe. Organização e inscrições ainda não foram divulgadas.",
    "infoIndisponivel": "Inscrições ainda não divulgadas"
  },
  {
    "id": "meia-internacional-florianopolis",
    "nome": "Meia Internacional de Florianópolis",
    "dia": "02",
    "mes": "05",
    "mesTxt": "MAI",
    "ano": 2027,
    "dataExtenso": "2 de maio de 2027",
    "cidade": "Florianópolis, SC",
    "largada": "Local e horário de largada a divulgar pela organização",
    "edicao": "Edição 2027",
    "distancias": ["21 km", "10 km", "5 km"],
    "descricao": "Edição 2027 da Meia Internacional de Florianópolis, com percursos de 21 km, 10 km e 5 km. Organização e inscrições ainda não foram divulgadas.",
    "infoIndisponivel": "Inscrições ainda não abertas"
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
    "largada": "Local e horário de largada a divulgar pela organização",
    "edicao": "Edição 2027",
    "distancias": ["42 km", "21 km", "5 km"],
    "descricao": "Edição 2027 da 42K de Floripa, com percursos de 42 km, 21 km e 5 km. Organização e inscrições ainda não foram divulgadas.",
    "infoIndisponivel": "Inscrições ainda não abertas"
  },
  {
    "id": "corrida-verde-blumenau",
    "nome": "2ª Corrida Verde",
    "dia": "06",
    "mes": "06",
    "mesTxt": "JUN",
    "ano": 2027,
    "dataExtenso": "6 de junho de 2027",
    "cidade": "Blumenau, SC",
    "largada": "Local e horário de largada a divulgar pela organização",
    "edicao": "2ª edição",
    "distancias": ["10 km", "5 km"],
    "descricao": "Segunda edição da Corrida Verde, em Blumenau, com percursos de 10 km e 5 km. Organização e inscrições ainda não foram divulgadas.",
    "infoIndisponivel": "Inscrições ainda não abertas"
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
    "largada": "Local e horário de largada a divulgar pela organização",
    "edicao": "8ª edição",
    "distancias": ["21 km", "10 km", "5 km"],
    "descricao": "8ª edição da Meia Maratona de Timbó, com percursos de 21 km, 10 km e 5 km. Organização e inscrições ainda não foram divulgadas.",
    "infoIndisponivel": "Inscrições ainda não abertas"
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
    "largada": "Local e horário de largada a divulgar pela organização",
    "edicao": "29ª edição",
    "distancias": ["A confirmar"],
    "descricao": "29ª edição da Maratona Internacional de Blumenau, tradicional prova do Vale do Itajaí. As distâncias de 2027, a organização e as inscrições ainda não foram divulgadas.",
    "infoIndisponivel": "Distâncias e inscrições de 2027 ainda não divulgadas"
  },
  {
    "id": "maratona-internacional-de-floripa-2027",
    "nome": "Maratona Internacional de Floripa",
    "dia": "29",
    "mes": "08",
    "mesTxt": "AGO",
    "ano": 2027,
    "dataExtenso": "29 de agosto de 2027",
    "cidade": "Florianópolis, SC",
    "largada": "Local e horário de largada a divulgar pela organização",
    "edicao": "Edição 2027",
    "distancias": ["42 km", "21 km", "5 km"],
    "descricao": "Edição 2027 da Maratona Internacional de Floripa, com percursos de 42 km, 21 km e 5 km. Organização e inscrições ainda não foram divulgadas.",
    "infoIndisponivel": "Inscrições ainda não abertas"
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
    "largada": "Pórtico Turístico Sul, Acesso Jorge Lacerda, 821, Centro; chegada no Pavilhão de Eventos Municipal, Avenida 21 de Janeiro, 2.700, Centro. Sábado (23/10): 6 km; domingo (24/10): 21 km e 42 km",
    "organizador": "Corre Brasil Marketing Esportivo",
    "edicao": "Edição 2027",
    "distancias": ["42 km", "21 km", "6 km"],
    "descricao": "Maratona Internacional de Pomerode 2027, disputada em dois dias na cidade de tradição alemã do Vale do Itajaí: sábado com os 6 km, domingo com as provas de 21 km e 42 km, além de corrida kids. Retirada de kit na sexta-feira (22/10), no Pavilhão de Eventos Municipal.",
    "oficialUrl": "https://www.vemcorrer.com/evento/397-maratona-internacional-de-pomerode-2027"
  }
];



const PACEFLY_NOTICIAS = [
{
    id: "ho-ho-run-joinville-historico-5a-edicao-2026",
    categoria: "5ª Ho Ho Run Joinville",
    titulo: "Ho Ho Run chega à 5ª edição e já é a corrida que fecha o ano das provas de rua em Joinville",
    resumo: "A Ho Ho Run, corrida noturna de Natal que integra a programação oficial do Natal de Joinville, chega à 5ª edição em 6 de dezembro. Criada em 2022, a prova de 5 km cresceu a cada ano: de 1.049 concluintes em 2024 para 1.079 em 2025, com maioria feminina crescente (58% e depois 61% do pelotão). No calendário de provas da cidade, costuma ser a última corrida de rua do ano em Joinville.",
    dataTxt: "6 de dezembro de 2026",
    local: "Joinville, SC",
    imagem: "https://images.pexels.com/photos/17789396/pexels-photo-17789396.jpeg?auto=compress&cs=tinysrgb&w=1200",
    fonteNome: "Number Esportes (organização da prova)",
    fonteUrl: "https://www.nataldejoinville.com.br/atracoes/corrida-ho-ho-run/",
    corpo: [
      "A Ho Ho Run chega à 5ª edição neste ano, com largada marcada para domingo, 6 de dezembro, na Arena de Prova, na Rua Rio Branco, no Centro de Joinville. A prova integra a programação oficial do Natal de Joinville e tem percurso principal de 5 km, além da Corrida Kids e da categoria Kangoo. Todos os participantes que concluírem a prova principal recebem medalha.",
      "Criada em 2022, a corrida é organizada pela Number Esportes e cresceu a cada edição. Em 2023, na 2ª edição, a Prefeitura de Joinville estimava reunir cerca de mil corredores na noite de 3 de dezembro daquele ano. Em 2024, na 3ª edição, a prova confirmou 1.049 concluintes somando as três modalidades: 1.010 na corrida principal de 5 km (587 mulheres e 423 homens), 20 na categoria Kangoo e 19 na 5 km adaptada, segundo o resultado oficial divulgado pela organização da prova. Os melhores tempos da 5 km principal naquele ano foram 16min12s no masculino e 19min36s no feminino. Em 2025, na 4ª edição, a prova cresceu de novo: 1.079 concluintes na 5 km, com 658 mulheres e 421 homens. Os melhores tempos de 2025 foram 16min25s no masculino e 20min17s no feminino.",
      "Chama atenção a maioria feminina na 5 km principal, que não só se mantém como cresce: 58% do pelotão em 2024 e 61% em 2025, numa prova que mistura esporte com o clima natalino da cidade: trajeto pelo Centro decorado para o Natal, fantasias temáticas no pelotão e largada à noite, bem diferente da maioria das corridas de rua da região, normalmente disputadas de manhã cedo.",
      "Para quem mora em Joinville, a Ho Ho Run também carrega um significado simbólico: no calendário de provas de rua da própria cidade, costuma ser a última antes da virada do ano, com a corrida seguinte dentro de Joinville só em janeiro, na 1ª Corrida do Fritz, dia 17. Virou, para boa parte do pelotão joinvilense, a corrida que fecha o ano antes do Réveillon.",
      "A página de inscrição da 5ª edição, na plataforma da própria Number Esportes, não estava com inscrições ativas na checagem mais recente, em 29 de novembro. Mais informações sobre valores, lotes e retirada de kit devem ser divulgadas pela organização na página oficial do evento."
    ]
  },
{
    id: "corrida-speed-life-run-barra-velha-resultados-2026",
    categoria: "2ª Corrida Speed Life Run",
    titulo: "2ª Corrida Speed Life Run reúne 960 corredores em Barra Velha, e Luciano Manfio vence pela segunda vez em 15 dias",
    resumo: "A 2ª Corrida Speed Life Run levou 960 corredores às ruas de Barra Velha neste domingo, 29 de novembro, nos percursos de 10 km e 5 km à beira-mar, com mulheres somando 55% dos concluintes. No masculino dos 10 km, Luciano Manfio venceu pela segunda vez em 15 dias: ele também tinha vencido os 9 km da Corrida dos Bombeiros Voluntários, em Joinville, no dia 15 de novembro.",
    dataTxt: "29 de novembro de 2026",
    local: "Barra Velha, SC",
    imagem: "https://images.pexels.com/photos/28766046/pexels-photo-28766046.jpeg?auto=compress&cs=tinysrgb&w=1200",
    fonteNome: "Speed Life Run (organização da prova)",
    fonteUrl: "https://www.ticketsports.com.br/e/2-corrida-speed-life-run-85505",
    corpo: [
      "A 2ª Corrida Speed Life Run teve largada na Praça Lauro Loyola, em Barra Velha, neste domingo, 29 de novembro, com os 10 km às 7h e os 5 km e a caminhada de 3 km às 7h05, segundo a programação divulgada pela organização. Ao todo, 960 corredores completaram as duas distâncias, num percurso à beira-mar e perto da lagoa da cidade.",
      "As mulheres somaram 527 das 960 pessoas que cruzaram a linha de chegada, 54,9% do total. A maioria feminina apareceu sobretudo nos 5 km, onde elas foram 416 das 712 concluintes (58,4%); nos 10 km, os homens foram maioria, 137 das 248 pessoas (55,2%).",
      "Nos 10 km, Luciano Manfio venceu com 35min39s, seguido por Oscar Alejandro Cordoba (36min44s) e Jorge Nestor Pereira (36min59s). No feminino da mesma distância, Tatiana Gomes liderou com 39min30s, à frente de Pamela Policarpo (44min57s) e Erica Koaski (46min00s).",
      "É a segunda vitória de Luciano Manfio em 15 dias: ele também tinha vencido os 9 km da 6ª Corrida Bombeiros Voluntários, em Joinville, no dia 15 de novembro, com 30min19s, segundo o resultado oficial publicado pela organização daquela prova.",
      "Nos 5 km, Guilherme Machado Lopes fechou em primeiro com 18min18s, à frente de Luiz Fernando Chaves de Oliveira (18min35s) e Edilson Ferreira de Araujo Neto (18min36s). No feminino, Bruna Macedo Teixeira venceu com 22min35s, seguida por Maria da Glória Marinho Melo Ferreira (22min50s) e Patrícia de Oliveira (23min51s).",
      "A prova, organizada pela Speed Life Run, também teve corrida kids, premiação e uma versão virtual para corredores de fora da cidade. Mais informações sobre a 2ª Corrida Speed Life Run estão disponíveis na página oficial do evento, no Ticket Sports."
    ]
  },
{
    id: "maratona-monumental-de-brasilia-2026-resultados",
    categoria: "Brasil \u00b7 Maratona de Bras\u00edlia",
    titulo: "Maratona de Bras\u00edlia conquista Permit Ouro in\u00e9dito e tem brasileiras da mesma faixa et\u00e1ria dividindo o p\u00f3dio feminino",
    resumo: "A 7\u00aa edi\u00e7\u00e3o da Maratona Monumental de Bras\u00edlia conquistou o Permit Ouro da Confedera\u00e7\u00e3o Brasileira de Atletismo, a categoria mais alta para provas de rua na dist\u00e2ncia, e reuniu corredores de mais de 40 pa\u00edses neste domingo, 22 de novembro. No p\u00f3dio feminino, as duas primeiras colocadas vieram da mesma faixa et\u00e1ria (45-49 anos); no masculino, Jonailton Franca da Cruz venceu com 5 minutos de vantagem, uma diferen\u00e7a rara numa maratona.",
    dataTxt: "22 de novembro de 2026",
    local: "Bras\u00edlia, DF",
    imagem: "https://images.pexels.com/photos/2461982/pexels-photo-2461982.jpeg?auto=compress&cs=tinysrgb&w=1200",
    fonteNome: "Ruta Running",
    fonteUrl: "https://rutarunning.com/noticias/resultados-maraton-brasilia-2026/",
    corpo: [
      "A 7\u00aa edi\u00e7\u00e3o da Maratona Monumental de Bras\u00edlia reuniu corredores de todos os estados brasileiros e de mais de 40 pa\u00edses neste domingo, 22 de novembro, com largada dos 42,195 km \u00e0s 5h e da meia maratona \u00e0s 6h, na Esplanada dos Minist\u00e9rios. A prova deste ano conquistou o Permit Ouro da Confedera\u00e7\u00e3o Brasileira de Atletismo, a categoria mais alta concedida pela entidade para provas de rua na dist\u00e2ncia da maratona, al\u00e9m do selo da World Athletics e medi\u00e7\u00e3o certificada pela AIMS.",
      "No masculino, o brasileiro Jonailton Franca da Cruz, da categoria 35-39 anos, venceu com 2h26min00s, cruzando a linha de chegada com 5 minutos de vantagem sobre o segundo colocado, uma diferen\u00e7a ampla para uma maratona. Andre Luiz Silva Antonio ficou em segundo, com 2h31min00s, e Alex Ivo de Aguiar em terceiro, com 2h31min35s, apenas 35 segundos atr\u00e1s.",
      "No feminino, a vit\u00f3ria ficou com Marily dos Santos, da categoria 45-49 anos, que fechou os 42 km em 3h11min23s. Rosimeri da Costa Mota, tamb\u00e9m da categoria 45-49 anos, foi a segunda colocada, com 3h15min49s: as duas primeiras do p\u00f3dio geral feminino vieram da mesma faixa et\u00e1ria, um resultado pouco comum numa maratona.",
      "O evento, que tamb\u00e9m teve provas de 5 km e 10 km no s\u00e1bado (21/11), \u00e9 o \u00fanico representante brasileiro no Mega Finisher, circuito que re\u00fane cinco maratonas de capitais sul-americanas, e contou com uma feira esportiva de tr\u00eas dias no P\u00e1tio Brasil Shopping. Mais informa\u00e7\u00f5es e a classifica\u00e7\u00e3o completa est\u00e3o dispon\u00edveis no site da Ruta Running e no site oficial da Maratona Monumental de Bras\u00edlia."
    ]
  },
{
    id: "maratona-internacional-de-maringa-2026-resultados",
    categoria: "Brasil · Maratona Internacional de Maringá",
    titulo: "Quenianos vencem a elite dos 21 km, mas brasileiros fecham o pódio quase colados na estreia da Maratona de Maringá",
    resumo: "A estreia da Maratona Internacional de Maringá reuniu cerca de 12 mil inscritos neste fim de semana (21 e 22 de novembro), com premiaão de R$ 33 mil para a elite dos 21 km, valor comparável ao de provas consolidadas no calendário nacional. Os quenianos Vestus Cheboi Chemjor e Naum Jepchirchir venceram a elite masculina e feminina, mas os brasileiros Joel Ferreira Júnior e Tatiane Raquel da Silva cruzaram a linha poucos segundos atrás, completando o pódio.",
    dataTxt: "21 e 22 de novembro de 2026",
    local: "Maringá, PR",
    imagem: "https://images.pexels.com/photos/2524739/pexels-photo-2524739.jpeg?auto=compress&cs=tinysrgb&w=1200",
    fonteNome: "AL1 Notícias",
    fonteUrl: "https://al1.com.br/noticias/esporte/212484-quenianos-vencem-a-elite-dos-21-km-e-brasileiros-completam-o-podio-da-maratona-internacional-de-maringa-conheca-os-vencedores",
    corpo: [
      "A primeira edição da Maratona Internacional de Maringá (MIM) reuniu cerca de 12 mil inscritos no fim de semana de 21 e 22 de novembro, com provas de 5 km e 21 km no sábado e 10 km e 42 km no domingo, além de uma ‘maratoninha’ infantil. A organização, a Voa Esportes, apostou numa premiaão de R$ 33 mil para os campeões da elite dos 21 km — valor que os organizadores compararam ao de provas já consolidadas no calendário nacional — na tentativa de firmar Maringá como destino de turismo esportivo. Uma tempestade atingiu a cidade na noite de sábado, e a organização precisou resolver problemas de última hora antes da largada.",
      "Na elite masculina dos 21 km, o queniano Vestus Cheboi Chemjor venceu com 1h05min51s. O brasileiro Joel Ferreira Júnior foi o segundo colocado, com 1h08min33s, e Jose Roberto Pereira de Jesus completou o pódio em terceiro, com 1h09min07s. Na elite feminina, a queniana Naum Jepchirchir venceu com 1h16min29s, e a brasileira Tatiane Raquel da Silva ficou a apenas 19 segundos, em segundo lugar, com 1h16min48s.",
      "A prova de 42 km, disputada no domingo, teve entre os inscritos da elite o maratonista olímpico Franck Caldeira, que correu ao lado de atletas amadores, e dois quenianos e etiopíanos em estreia em competições no Brasil, segundo a organização. José Márcio Leão, campeão da Maratona de Guaratuba seis meses antes, também disputou a prova em busca de uma segunda vitória no ano.",
      "Entre as histórias da prova, a maringaense Juliana Mewes completou os 5 km no nono mês de gravidez, acompanhada do pai do bebê, e disse já ter corrido uma meia maratona no início da gestação. Mais informações e a classificação completa estão disponíveis no site da AL1 Notícias."
    ]
  },
{
    id: "rock-n-roll-quito-2026-resultados",
    categoria: "Mundo \u00b7 Rock 'n' Roll Quito",
    titulo: "Rock 'n' Roll Running Series estreia no Equador com meia maratona disputada a quase 3.000 m de altitude",
    resumo: "A Rock 'n' Roll Running Series, circuito conhecido por combinar quil\u00f4metros com m\u00fasica ao vivo, estreou em Quito neste domingo, com a meia maratona chegando na Plaza San Francisco a 2.850 metros de altitude, uma exig\u00eancia extra que n\u00e3o existe em provas ao n\u00edvel do mar. O local Gerson Tulcanazo venceu o masculino por apenas 6 segundos, e Susana Quinteros Esp\u00edn foi a campe\u00e3 feminina.",
    dataTxt: "22 de novembro de 2026",
    local: "Quito, Equador",
    imagem: "https://images.pexels.com/photos/5319384/pexels-photo-5319384.jpeg?auto=compress&cs=tinysrgb&w=1200",
    fonteNome: "Ruta Running",
    fonteUrl: "https://rutarunning.com/noticias/resultados-rock-n-roll-quito-2026/",
    corpo: [
      "A Rock 'n' Roll Running Series, circuito conhecido por combinar quil\u00f4metros com m\u00fasica ao vivo ao longo do percurso, estreou em Quito neste domingo, 22 de novembro, com provas de 10 km e 21 km (meia maratona). A largada da meia maratona foi \u00e0s 6h30, no norte da capital equatoriana, com chegada na Plaza San Francisco, no Centro Hist\u00f3rico, a 2.850 metros de altitude.",
      "No masculino, venceu Gerson Tulcanazo, corredor local de 35 anos, com 1h15min02s, tamb\u00e9m campe\u00e3o da categoria 35-39 anos. A disputa pelo p\u00f3dio foi decidida nos detalhes: Seamus Fraser ficou em segundo, a apenas 6 segundos, e Joaqu\u00edn L\u00f3pez em terceiro, a 29 segundos do vencedor, os tr\u00eas primeiros em suas respectivas faixas et\u00e1rias.",
      "No feminino, a vit\u00f3ria ficou com Susana Quinteros Esp\u00edn, tamb\u00e9m de Quito, que fechou a prova em 1h24min02s, vencendo ainda a categoria 30-34 anos.",
      "A altitude de Quito, quase 3.000 metros acima do n\u00edvel do mar, torna cada quil\u00f4metro mais exigente do que em provas ao n\u00edvel do mar, segundo a organiza\u00e7\u00e3o. Mais informa\u00e7\u00f5es e a classifica\u00e7\u00e3o completa est\u00e3o dispon\u00edveis no site da Ruta Running."
    ]
  },
];

/* DICAS_ULTIMA_ROTACAO: 2026-11-22
   As 6 dicas são trocadas por completo a cada 2 semanas.
   Ao rodar a rotação, atualize a data acima. */
const PACEFLY_DICAS = [
  {
    id: "planejar-temporada-de-corridas-2027",
    categoria: "Planejamento",
    titulo: "Como planejar sua temporada de corridas para 2027",
    resumo: "Com boa parte do calendário de 2027 do Norte de Santa Catarina já confirmado no site da PaceFly, dezembro é um bom momento para escolher a prova objetivo do ano que vem e montar o treino com antecedência, em vez de se inscrever de última hora.",
    imagem: "https://images.pexels.com/photos/5319384/pexels-photo-5319384.jpeg?auto=compress&cs=tinysrgb&w=1200",
    corpo: [
      "Com boa parte das provas de 2027 da região já confirmadas no calendário, dezembro é um bom momento para planejar a temporada do ano que vem com calma, em vez de se inscrever de última hora quando a prova já está com o lote de inscrição mais caro ou até esgotado.",
      "O primeiro passo é escolher uma prova de referência, aquela que vai organizar o treino dos meses anteriores, e não necessariamente a mais próxima no calendário. Provas como a 32ª Meia Maratona de Joinville, em março, ou a Meia Maratona de Schroeder, no mesmo mês, já têm data e inscrição abertas e dão tempo suficiente de preparo para quem está nos 5 km ou nos 10 km hoje.",
      "Depois da prova de referência, vale escolher uma ou duas provas de calendário, usadas como treino em ritmo de prova ao longo da preparação, sem a pressão de bater um tempo. Isso ajuda a testar estratégia de hidratação, calçado e ritmo antes do dia que realmente importa.",
      "Montar o cronograma de treino de trás para frente, a partir da data da prova de referência, evita semanas apertadas demais perto do evento. Quem pretende migrar de distância, como sair dos 10 km para os 21 km, se beneficia especialmente de começar esse planejamento com alguns meses de antecedência.",
      "Por fim, vale revisar a lista de provas periodicamente: novas datas e links de inscrição continuam sendo confirmados ao longo do verão, então o calendário de 2027 no site da PaceFly tende a crescer nos próximos meses."
    ]
  },
  {
    id: "recuperacao-pos-prova-nos-dias-seguintes",
    categoria: "Saúde",
    titulo: "Recuperação pós-prova: o que fazer nos dias seguintes à linha de chegada",
    resumo: "Com a Corrida Bombeiros Voluntários recém disputada e a Speed Life Run, a Proma e a Ho Ho Run ainda por vir, vale lembrar que os dias depois da linha de chegada fazem parte do treino tanto quanto a prova em si.",
    imagem: "https://images.pexels.com/photos/28766046/pexels-photo-28766046.jpeg?auto=compress&cs=tinysrgb&w=1200",
    corpo: [
      "A linha de chegada marca o fim do esforço da prova, mas não o fim do trabalho do corpo: nas primeiras 24 a 48 horas depois, os músculos ainda estão se recuperando do impacto repetido da corrida, mesmo que a sensação de cansaço pareça ter passado rápido.",
      "Nesse período, uma caminhada leve ou um treino bem curto e tranquilo ajuda a manter a circulação sem forçar os músculos ainda sensíveis, o que costuma funcionar melhor do que ficar completamente parado ou, no outro extremo, voltar direto ao treino forte do dia a dia.",
      "Dormir bem nas noites seguintes à prova pesa mais do que qualquer recurso extra de recuperação, porque é durante o sono profundo que o corpo repara boa parte do tecido muscular que trabalhou na corrida.",
      "Vale também prestar atenção a qualquer dor que não vem diminuindo com os dias, principalmente em articulações como joelho e tornozelo. Dor muscular comum tende a melhorar de forma constante; dor que persiste ou piora depois de alguns dias merece avaliação, em vez de ser tratada como cansaço normal.",
      "Para quem já tem outra prova marcada em poucas semanas, como a Proma ou a Ho Ho Run em dezembro, a recuperação completa da prova anterior é o que garante treino de qualidade até a próxima largada, em vez de acumular cansaço de uma corrida para a outra."
    ]
  },
  {
    id: "ajustar-o-ritmo-no-calor-intenso",
    categoria: "Técnica",
    titulo: "Ajustar o ritmo no calor intenso sem perder a forma",
    resumo: "Treinar no mesmo ritmo do inverno em pleno calor de dezembro é um dos jeitos mais comuns de forçar demais o corpo sem perceber. Pequenos ajustes no ritmo e no horário protegem o desempenho nos próximos meses.",
    imagem: "https://images.pexels.com/photos/2461982/pexels-photo-2461982.jpeg?auto=compress&cs=tinysrgb&w=1200",
    corpo: [
      "O calor por si só já exige mais do corpo: o coração trabalha mais para ajudar a dissipar o calor pela pele, então o mesmo ritmo que parecia confortável no inverno pode ficar bem mais pesado num dia de verão, mesmo sem nenhuma mudança no condicionamento.",
      "Em vez de insistir no tempo por quilômetro de outros meses, vale guiar o treino pela sensação de esforço: se o ritmo de sempre está exigindo muito mais do que o normal num dia de calor, reduzir o passo é ajuste, não desistência.",
      "Treinar mais cedo de manhã ou mais tarde à noite, fugindo do sol mais forte entre 11h e 16h, ajuda a manter um ritmo mais próximo do habitual com menos risco. Quando esse horário não é possível, encurtar o treino em troca de manter a intensidade costuma valer mais do que manter a distância toda sob o sol mais forte.",
      "Os primeiros dias de uma onda de calor costumam ser os mais arriscados, porque o corpo ainda não se adaptou à temperatura mais alta. Depois de uma ou duas semanas treinando no calor, essa adaptação melhora naturalmente, e o mesmo esforço passa a parecer mais leve.",
      "Sinais como tontura, calafrio mesmo no calor ou parada repentina de suar pedem parar o treino na hora e buscar sombra e água, não esperar o fim do percurso planejado. Ajustar o ritmo ao calor é o que permite treinar com consistência até a próxima prova do calendário."
    ]
  },
  {
    id: "alimentacao-antes-do-treino-no-calor",
    categoria: "Nutrição",
    titulo: "O que comer antes do treino em dias de calor",
    resumo: "Treinar em jejum ou com o estômago muito pesado pesa mais no calor do que em dias frescos. Pequenos ajustes na refeição antes do treino ajudam a render melhor nos dias mais quentes do fim de ano.",
    imagem: "https://images.pexels.com/photos/18408962/pexels-photo-18408962.jpeg?auto=compress&cs=tinysrgb&w=1200",
    corpo: [
      "Em dias de calor, o corpo já está ocupado regulando a temperatura, e isso deixa menos energia disponível para digerir uma refeição pesada ao mesmo tempo em que corre. Por isso, uma refeição mais leve antes do treino costuma funcionar melhor no verão do que no inverno.",
      "Carboidratos de fácil digestão, como banana, pão branco ou um punhado de frutas secas, fornecem energia rápida sem pesar no estômago, e podem ser consumidos de 30 a 60 minutos antes de um treino mais curto.",
      "Para treinos mais longos, vale antecipar a refeição principal para uma ou duas horas antes de sair, dando tempo da digestão avançar antes do esforço. Alimentos muito gordurosos ou com excesso de fibra demoram mais para digerir e tendem a causar desconforto justamente nos dias mais quentes.",
      "A hidratação começa antes do treino, não só durante: beber água com calma ao longo da manhã ou da tarde que antecede o treino deixa o corpo em melhores condições de suar e se refrigerar desde o primeiro quilômetro.",
      "Treinar completamente em jejum no calor forte aumenta o risco de tontura e queda de energia no meio do percurso. Testar diferentes combinações de horário e alimento nos treinos, nunca no dia da prova, é o jeito mais seguro de descobrir o que funciona melhor para cada corredor."
    ]
  },
  {
    id: "escolher-o-tenis-certo-para-o-verao",
    categoria: "Equipamento",
    titulo: "Escolher o tênis certo para treinar no verão",
    resumo: "Calor, suor e, às vezes, chuva de verão mudam as exigências do calçado de treino. Alguns pontos simples ajudam a escolher ou adaptar o tênis para os meses mais quentes do ano.",
    imagem: "https://images.pexels.com/photos/2404056/pexels-photo-2404056.jpeg?auto=compress&cs=tinysrgb&w=1200",
    corpo: [
      "O pé incha um pouco mais em dias de calor, então o mesmo tênis que serve perfeitamente no inverno pode ficar mais apertado no verão. Vale testar o calçado num horário mais quente do dia antes de decidir pelo número, em vez de provar só pela manhã, quando o pé costuma estar menos inchado.",
      "Cabedais com mais tela e ventilação ajudam o pé a respirar e secar mais rápido depois de um treino de calor ou de uma chuva de verão repentina, reduzindo o risco de bolha por excesso de umidade dentro do calçado.",
      "Meias sintéticas ou técnicas, que secam mais rápido que o algodão, continuam valendo tanto para dias de calor quanto para dias de chuva, já que ajudam a manter o pé mais seco por mais tempo durante o treino.",
      "Ter dois pares de tênis para alternar entre os treinos, mesmo que pareça desnecessário, dá tempo de cada par secar e descomprimir o amortecimento entre um uso e outro, o que ajuda tanto no conforto quanto na vida útil do calçado nos meses de treino mais frequente.",
      "Qualquer troca de tênis, mesmo dentro da mesma marca, merece alguns treinos curtos de adaptação antes de ser usada numa prova. O verão, com mais provas no calendário da região, não é o melhor momento para estrear calçado sem teste prévio."
    ]
  },
  {
    id: "sono-e-descanso-recuperacao-fora-do-treino",
    categoria: "Saúde",
    titulo: "Sono e descanso: a recuperação que acontece fora do treino",
    resumo: "Treino, prova e alimentação ganham bastante atenção, mas o sono é onde boa parte da recuperação realmente acontece. Com a rotina mais cheia de dezembro se aproximando, vale proteger esse descanso de propósito.",
    imagem: "https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg?auto=compress&cs=tinysrgb&w=1200",
    corpo: [
      "É durante o sono mais profundo que o corpo libera boa parte dos hormônios responsáveis por reparar o músculo trabalhado no treino, o que faz da noite de sono uma peça do treino tão importante quanto o treino em si.",
      "Dormir menos do que o corpo precisa, mesmo que pareça compensado por um café antes do treino, costuma aparecer depois em forma de ritmo mais lento, sensação de esforço maior do que o normal e recuperação mais lenta entre um treino e outro.",
      "Manter um horário de dormir parecido todos os dias, inclusive nos fins de semana, ajuda o corpo a entrar em sono profundo mais rápido do que uma rotina que varia bastante de um dia para o outro, o que tende a ficar mais difícil justamente em dezembro, com festas e compromissos fora do comum.",
      "Treinos muito tarde da noite ou estimulantes como café perto da hora de dormir podem atrapalhar quem já tem dificuldade para pegar no sono, então vale observar se algum desses hábitos está competindo com o próprio descanso que o treino depende.",
      "Nas semanas de mais provas no calendário, como agora com Proma, Ho Ho Run e Corrida da Virada ACORDE se aproximando, dormir bem nas noites antes da prova rende mais do que qualquer ajuste de última hora no treino ou na alimentação."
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
}
