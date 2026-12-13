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
    "retiradaKit": "Dias 10 e 11 de dezembro de 2026; horário e local ainda a serem informados pela organização.",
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
    "largada": "Alles Park Pomerode, Av. 21 de Janeiro, 2300, Centro, às 19h30 (Corrida Kids a partir das 18h30)",
    "organizador": "FTA Sports",
    "edicao": "3ª edição",
    "distancias": ["10 km", "5 km", "Kids"],
    "descricao": "Terceira edição da Alles Park Night Run, organizada pela FTA Sports, no Alles Park, em Pomerode. Percursos de 10 km e 5 km, com largada às 19h30, além de Corrida Kids a partir das 18h30.",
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
    "retiradaKit": "11 e 12 de dezembro (sexta e sábado), das 10h às 18h, na Igreja Matriz São José, Rua Otto Eduardo Lepper, 336, Serra Alta; também no dia da prova (13/12), das 4h30 às 6h30, no local de largada.",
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
    // Fonte: regulamento oficial KM Eventos (eventos.km.esp.br/kmsports/evento/corrida-de-verao-clinica-bem-estar/regulamento), conferido em 12/12/2026.
  {
    "id": "corrida-verao-clinica-bem-estar",
    "nome": "Corrida de Verão Clínica Bem Estar",
    "dia": "10",
    "mes": "01",
    "mesTxt": "JAN",
    "ano": 2027,
    "dataExtenso": "10 de janeiro de 2027",
    "cidade": "São Francisco do Sul, SC",
    "largada": "Avenida Atlântica, 1344, Enseada, às 7h (aquecimento às 6h50); Corrida Kids às 9h",
    "organizador": "KM Eventos",
    "edicao": "Edição 2027",
    "distancias": ["5 km", "3 km", "Caminhada 3 km", "Kids"],
    "descricao": "Corrida de verão organizada pela KM Eventos no bairro Enseada, em São Francisco do Sul, com largada às 7h para os percursos de 5 km e 3 km (corrida e caminhada) e Corrida Kids às 9h. Lote atual: R$ 97 com camisa ou R$ 82 sem camisa nas distâncias adultas; Kids R$ 52,90. Retirada de kit ainda sem data e local definidos pela organização; quem vier de outra cidade pode retirar no próprio dia, a partir das 6h. Percurso ainda sem mapa divulgado; hidratação ao longo do trajeto.",
    "oficialUrl": "https://eventos.km.esp.br/kmsports/evento/corrida-de-verao-clinica-bem-estar"
  },
    // Fonte: ticketsports.com.br/e/1a-corrida-do-fritz-87974 (local e horário); valores e lotes corroborados por duas fontes independentes (jlle.net e guiadacorrida.com.br), conferido em 12/12/2026. Organizador não confirmado na fonte oficial, por isso não incluído. prazoInscricaoDia/Mes/Ano anterior (10/12/2026) já estava vencido e fechava a inscrição por engano; removido.
  {
    "id": "corrida-do-fritz",
    "nome": "1ª Corrida do Fritz",
    "dia": "17",
    "mes": "01",
    "mesTxt": "JAN",
    "ano": 2027,
    "dataExtenso": "17 de janeiro de 2027",
    "cidade": "Joinville, SC",
    "largada": "Câmara de Vereadores de Joinville, Av. Hermann August Lepper, 1100, Saguaçu, às 7h; caminhada de 4 km às 7h05; Corrida Kids às 8h",
    "edicao": "1ª edição",
    "distancias": ["8 km", "4 km"],
    "descricao": "Primeira edição da Corrida do Fritz, com largada às 7h na Câmara de Vereadores de Joinville (Av. Hermann August Lepper, 1100, Saguaçu) e percursos de 8 km e 4 km; caminhada de 4 km às 7h05 e Corrida Kids às 8h. Lote atual: R$ 129 com camisa ou R$ 95 sem camisa; Kids R$ 50. Retirada de kit ainda não divulgada pela organização. Percurso ainda sem mapa oficial; hidratação no km 2 (4 km) e nos km 2, 4, 6 e chegada (8 km).",
    "oficialUrl": "https://www.ticketsports.com.br/e/1a-corrida-do-fritz-87974"
  },
    // Fonte: regulamento oficial KM Eventos (eventos.km.esp.br/kmsports/evento/corrida-do-jec-2027/regulamento), conferido em 12/12/2026. prazoInscricaoDia/Mes/Ano anterior (10/12/2026) já estava vencido e fechava a inscrição por engano; removido.
  {
    "id": "corrida-do-jec",
    "nome": "Corrida do JEC 2027",
    "dia": "24",
    "mes": "01",
    "mesTxt": "JAN",
    "ano": 2027,
    "dataExtenso": "24 de janeiro de 2027",
    "cidade": "Joinville, SC",
    "largada": "Arena Joinville, Rua Inácio Bastos, 1084, Bucarein, às 6h; Corrida Kids a partir das 7h",
    "organizador": "KM Eventos",
    "edicao": "Edição 2027",
    "distancias": ["7 km", "3,5 km", "Kids"],
    "descricao": "Corrida organizada pela KM Eventos com largada às 6h na Arena Joinville (Rua Inácio Bastos, 1084, Bucarein) e percursos de 7 km e 3,5 km, além de Corrida Kids a partir das 7h. Tempo limite de prova: 1 hora. Lote atual: R$ 118 com camisa ou R$ 95 sem camisa; Kids R$ 65. Retirada de kit a divulgar pela organização, até a semana do evento; também pode ser retirado por terceiros com protocolo de inscrição e documento com foto. Percurso ainda não divulgado pela organização; hidratação a cada 3 km e na chegada.",
    "oficialUrl": "https://eventos.km.esp.br/kmsports/evento/corrida-do-jec-2027"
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
    // Fonte: ticketsports.com.br/e/3a-corrida-de-sao-jose-88255 (data, local, inscrições abertas), conferido em 12/12/2026. Organizador citado por agregador (guiadacorrida) mas não confirmado na fonte oficial; não incluído.
  {
    "id": "corrida-de-sao-jose",
    "nome": "3ª Corrida de São José",
    "dia": "31",
    "mes": "01",
    "mesTxt": "JAN",
    "ano": 2027,
    "dataExtenso": "31 de janeiro de 2027",
    "cidade": "Rio Negrinho, SC",
    "largada": "Seminário São José, Rua do Seminário, 245; horário de largada a divulgar pela organização",
    "edicao": "3ª edição",
    "distancias": ["10 km", "5 km", "3 km"],
    "descricao": "Terceira edição da Corrida de São José, em Rio Negrinho, com largada no Seminário São José (Rua do Seminário, 245) e percursos de 10 km, 5 km e 3 km. Inscrições abertas na Ticket Sports; horário de largada, valores, lotes, retirada de kit e percurso ainda não divulgados pela organização.",
    "oficialUrl": "https://www.ticketsports.com.br/e/3a-corrida-de-sao-jose-88255"
  },
    // Fonte: roadrunners.run/evento/2027-corre-89/, conferido em 12/12/2026. prazoInscricaoDia/Mes/Ano anterior (15/02/2027) marcava uma virada de lote, não um fechamento real de inscrição confirmado; removido por segurança.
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
    "descricao": "Primeira edição da Corre, 89, organizada pela 42K Assessoria Esportiva, com largada no Mercado Municipal de Joinville às 6h para os percursos de 10 km e 5 km, e Corrida Kids a partir das 7h30. Valor varia por lote e por opção com ou sem camisa, com reajustes em etapas até fevereiro de 2027. Retirada de kit ainda não agendada; organização informa que os detalhes saem até 10 dias antes da prova. Percurso ainda sem mapa detalhado no regulamento; hidratação a cada 2,5 km e na chegada.",
    "oficialUrl": "https://site.ticketsports.com.br/Inscricao/categoria.aspx?__idEvento=88854&origem=novo-site&lang=en-US"
  },
    // Fonte: regulamento oficial KM Eventos (eventos.km.esp.br/kmsports/evento/32-meia-maratona-de-joinville/regulamento), conferido em 12/12/2026. prazoInscricaoDia/Mes/Ano anterior (15/12/2026) marcava a virada de lote, não o fechamento real das inscrições; removido para não encerrar a página indevidamente (ver CONTEXTO.md).
  {
    "id": "meia-maratona-joinville-32",
    "nome": "32ª Meia Maratona de Joinville",
    "dia": "14",
    "mes": "03",
    "mesTxt": "MAR",
    "ano": 2027,
    "dataExtenso": "14 de março de 2027",
    "cidade": "Joinville, SC",
    "largada": "Expocentro Edmundo Doubrawa, Avenida José Vieira, 315, América, às 5h30 (21 km) e 6h (5 km); aquecimento às 5h15",
    "organizador": "KM Eventos",
    "edicao": "32ª edição",
    "distancias": ["21 km", "5 km"],
    "descricao": "32ª edição da tradicional Meia Maratona de Joinville, organizada pela KM Eventos, com largada no Expocentro Edmundo Doubrawa: 21 km às 5h30 e 5 km às 6h; premiação às 8h. Lote atual (2º lote): R$ 124,90 com camisa ou R$ 104,90 sem camisa; o lote sobe em 16/12 (3º lote, valores mais altos). Retirada de kit apenas no dia da prova, das 4h às 5h15, no Expocentro; não há envio por correio. Percurso ainda sem mapa oficial divulgado; hidratação nos km 3, 6, 9, 12 e 18, com isotônico no km 15 e na chegada.",
    "oficialUrl": "https://eventos.km.esp.br/kmsports/evento/32-meia-maratona-de-joinville"
  },
    // Fonte: roadrunners.run/evento/2027-1-meia-maratona-de-schroeder/ (organizador e percurso), conferido em 12/12/2026. A página oficial de inscrição (Sprinta) é renderizada via JavaScript e não expôs valores, lote ou retirada de kit nesta checagem.
  {
    "id": "meia-maratona-de-schroeder",
    "nome": "1ª Meia Maratona de Schroeder",
    "dia": "20",
    "mes": "03",
    "mesTxt": "MAR",
    "ano": 2027,
    "dataExtenso": "20 e 21 de março de 2027",
    "cidade": "Schroeder, SC",
    "largada": "Local exato de largada a divulgar pela organização; sábado (20/03), corrida rústica de 5 km e 10 km; domingo (21/03), prova de 21 km",
    "organizador": "Conecta Eventos",
    "edicao": "1ª edição",
    "distancias": ["21 km", "10 km", "5 km"],
    "descricao": "Primeira edição da Meia Maratona de Schroeder, disputada em dois dias: no sábado, corrida rústica de 5 km e 10 km, mais Corrida Kids; no domingo, a meia maratona de 21 km, no asfalto, com 150 m de ganho acumulado, passando por pontos da história da cidade. Valores, lotes, retirada de kit e mapa detalhado do percurso ainda não divulgados pela organização.",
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
  },
  {
    "id": "corrida-de-natal-coas-park-porto-uniao-2026",
    "nome": "3ª Corrida de Natal Coas Park",
    "dia": "13",
    "mes": "12",
    "mesTxt": "DEZ",
    "ano": 2026,
    "dataExtenso": "13 de dezembro de 2026",
    "cidade": "Porto União, SC",
    "largada": "Coas Bike Park, Rua Brigadeiro Eduardo Gomes, s/n, km 8, às 8h30 (concentração às 8h)",
    "organizador": "Coas Bike Park, ACORVALI e Capis Sports",
    "edicao": "3ª edição",
    "distancias": [
      "6 km (rústica, trail)"
    ],
    "descricao": "Terceira edição da Corrida de Natal Coas Park, prova rústica de 6 km com 220 m de subida acumulada e tempo limite de 1h45, passando por um túnel ferroviário no Coas Bike Park, em Porto União.",
    "oficialUrl": "https://app.assessocor.online/evento/trail-run-de-natal/944",
    "retiradaKit": "12 de dezembro (sábado), das 9h às 16h, na Loja Via Brasil Esportes, Rua Siqueira Campos, nº 33, Centro, Porto União; atletas de outros municípios também podem retirar no dia da prova (13/12), até 30 minutos antes da largada, na secretaria da prova.",
    "prazoInscricaoDia": "11",
    "prazoInscricaoMes": "12",
    "prazoInscricaoAno": 2026
  }
];



const PACEFLY_NOTICIAS = [
{
    id: "ho-ho-run-joinville-resultados-2026",
    categoria: "5ª Ho Ho Run Joinville",
    titulo: "Luciano Manfio vence a Ho Ho Run e emenda a terceira vitória em três semanas no Norte de SC",
    resumo: "A 5ª Ho Ho Run reuniu corredores no Centro de Joinville na noite deste domingo, 6 de dezembro, com largada às 20h. No masculino, Luciano Manfio venceu os 5 km com 15min44s, sua terceira vitória em três semanas depois de já ter vencido a Corrida dos Bombeiros Voluntários e a Speed Life Run. No feminino, Keidyane Mary foi a campeã, com 19min13s.",
    dataTxt: "6 de dezembro de 2026",
    local: "Joinville, SC",
    imagem: "https://images.pexels.com/photos/17789396/pexels-photo-17789396.jpeg?auto=compress&cs=tinysrgb&w=1200",
    fonteNome: "Number Esportes (organização da prova)",
    fonteUrl: "https://www.nataldejoinville.com.br/atracoes/corrida-ho-ho-run/",
    corpo: [
      "A 5ª Ho Ho Run teve largada às 20h deste domingo, 6 de dezembro, na Arena de Prova, na Rua Rio Branco, no Centro de Joinville, dentro da programação oficial do Natal da cidade. A prova principal teve 5 km de percurso, além da Corrida Kids, que saiu antes, às 18h30, e da categoria Kangoo.",
      "No masculino, Luciano Manfio venceu com 15min44s, à frente de Arnaldo Franklin da Silva Rosedo (16min32s) e Vitor Estivalet de Souza (16min57s), líder geral do ranking PaceFly, que folgou no pelotão sem comprometer sua ponta na classificação da temporada. Paulo Belarmino da Silveira Neto e Weverton Luiz Lopes completaram as primeiras posições, respectivamente em quarto e quinto.",
      "É a terceira vitória de Luciano Manfio em três semanas: ele também tinha vencido os 9 km da 6ª Corrida Bombeiros Voluntários, em Joinville, em 15 de novembro (30min19s), e os 10 km da 2ª Corrida Speed Life Run, em Barra Velha, em 29 de novembro (35min39s). Três distâncias diferentes, três provas da região, três vitórias seguidas.",
      "No feminino, Keidyane Mary foi a campeã com 19min13s, seguida por Rafah Galdino (19min24s) e Bruna Macedo (20min01s), com Mariana Coelho Strutzel e Gisleine Regina Stuckel completando as cinco primeiras posições.",
      "Criada em 2022 e organizada pela Number Esportes, a Ho Ho Run é tradicionalmente a última corrida de rua do calendário de Joinville a cada ano, com a próxima prova na cidade marcada só para janeiro, na 1ª Corrida do Fritz, dia 17. Mais informações sobre a 5ª edição estão disponíveis na página oficial do Natal de Joinville."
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
    id: "maratona-de-valencia-2026-resultados",
    categoria: "Maratona de Valência 2026",
    titulo: "Agnes Ngetich vence a Maratona de Valência na estreia na distância, mas chuva tira o recorde mundial e o prêmio de 1 milhão de euros",
    resumo: "A queniana Agnes Ngetich venceu a Maratona de Valência neste domingo, 6 de dezembro, em sua estreia na distância, com 2h15min31s. A prova, que tinha o recorde mundial feminino (2h09min56s) na mira e um prêmio de 1 milhão de euros para quem o batesse, foi disputada sob chuva, vento e frio, e nenhum recorde caiu. No masculino, o etíope Tesfaye Deriba venceu com 2h03min11s, seu melhor tempo na carreira.",
    dataTxt: "6 de dezembro de 2026",
    local: "Valência, Espanha",
    imagem: "https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg?auto=compress&cs=tinysrgb&w=1200",
    fonteNome: "Maratón Valencia (cobertura da prova)",
    fonteUrl: "https://runningvalencia.com/actualidad/maraton-valencia-2026-resultados/",
    corpo: [
      "A 46ª Maratona de Valência, uma das provas de rótulo Platinum da World Athletics, teve largada neste domingo, 6 de dezembro, às 8h15 (horário local), na Cidade das Artes e das Ciências. Era a primeira vez que a organização mirava abertamente o recorde mundial feminino, de 2h09min56s, com a Fundação Trinidad Alfonso oferecendo 1 milhão de euros a quem o batesse. Chuva, vento e frio ao longo do percurso afastaram esse objetivo.",
      "No feminino, a queniana Agnes Ngetich venceu com 2h15min31s, na estreia na distância depois de já ser campeã mundial de cross-country e de meia maratona. Ela passou a metade do percurso junto com a etíope Fotyen Tesfay, apontada como a favorita ao recorde, em 1h04min55s, e abriu vantagem a partir do quilômetro 25, quando a chuva piorou. Tesfay esmoreceu no fim e terminou em 5º. Nenhum recorde mundial, de percurso ou da Espanha caiu na prova.",
      "No masculino, o etíope Tesfaye Deriba, ex-especialista em 3.000 m com obstáculos e sem favoritismo antes da prova, venceu com 2h03min11s, melhor marca pessoal, 5 segundos à frente de Nibret Melak. Os favoritos Yomif Kejelcha e John Korir, atual campeão da prova, haviam desistido por lesão antes do domingo, e o queniano Alexander Mutiso abandonou por volta do quilômetro 25 após escorregar na pista molhada.",
      "Os vencedores de cada naipe receberam 80 mil euros em prêmios, o teto da tabela da organização. A prova teve 36.500 inscritos, em nove ondas de largada entre 8h15 e 9h35, e reuniu cerca de 17.800 corredores em sua primeira vez em Valência e quase 7.000 estreantes na distância da maratona, segundo a organização.",
      "Mais informações e a classificação completa estão disponíveis na cobertura da prova feita pela imprensa esportiva espanhola."
    ]
  },
{
    id: "strava-year-in-sport-2026-forca-no-brasil",
    categoria: "Strava · Year in Sport 2026",
    titulo: "Treino de força já é a 2ª atividade mais registrada por quem corre no Brasil, segundo o Strava",
    resumo: "O relatório anual Year in Sport do Strava, divulgado em 1º de dezembro, mostra o Brasil como o segundo maior mercado do aplicativo no mundo, atrás só dos Estados Unidos, com mais de 19 milhões de usuários brasileiros. Entre eles, o treino de força já é a segunda atividade mais registrada, atrás apenas da corrida, e os clubes de corrida cresceram 52% no país ao longo de 2026.",
    dataTxt: "1 de dezembro de 2026",
    local: "",
    imagem: "https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg?auto=compress&cs=tinysrgb&w=1200",
    fonteNome: "Bloomberg Línea",
    fonteUrl: "https://www.bloomberglinea.com.br/2026/12/01/com-4-bi-de-atividades-no-ano-strava-usa-avanco-do-esporte-em-negocio-para-marcas/",
    corpo: [
      "O Strava divulgou em 1º de dezembro seu relatório anual Year in Sport 2026, com números de atividades registradas no aplicativo ao longo do ano. Segundo a reportagem da Bloomberg Línea, o Brasil é o segundo maior mercado do Strava no mundo, atrás só dos Estados Unidos, com mais de 19 milhões de usuários no país.",
      "Entre os brasileiros no aplicativo, o treino de força ficou em segundo lugar entre as atividades mais registradas, atrás apenas da corrida. As caminhadas também cresceram: alta de 51% no Brasil ao longo do ano, acima da média mundial de 42%.",
      "Um dado que interessa direto a quem corre em grupo: os clubes de corrida cadastrados no Strava cresceram 52% no Brasil em 2026, depois de já terem multiplicado por 8,6 em 2025, segundo o mesmo levantamento. O relatório também mostra que 44% dos usuários brasileiros experimentaram um esporte novo ao longo do ano.",
      "Vitor Rocha, que lidera o Strava for Business na América Latina, disse à Bloomberg Línea que essa divisão do aplicativo cresce cerca de 60% ao ano na região.",
      "Fonte: reportagem da Bloomberg Línea de 1º de dezembro de 2026, com dados do relatório Year in Sport 2026 do Strava."
    ]
  },
];

/* DICAS_ULTIMA_ROTACAO: 2026-12-06
   As 6 dicas são trocadas por completo a cada 2 semanas.
   Ao rodar a rotação, atualize a data acima. */
const PACEFLY_DICAS = [
  {
    id: "treinar-durante-as-festas-de-fim-de-ano",
    categoria: "Planejamento",
    titulo: "Como manter o treino em dia durante as festas de fim de ano",
    resumo: "Entre ceia, viagem e a agenda social mais cheia de dezembro, o treino costuma ser a primeira coisa a sair do lugar. Pequenos ajustes ajudam a chegar em janeiro sem perder o que foi construído ao longo do ano.",
    imagem: "https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg?auto=compress&cs=tinysrgb&w=1200",
    corpo: [
      "Dezembro naturalmente aperta a agenda, e tentar manter o mesmo volume de treino de outros meses costuma gerar mais frustração do que resultado. Um treino mais curto, mas feito, vale bem mais do que esperar o dia perfeito para treinar com calma e acabar não treinando nada.",
      "Treinar mais cedo pela manhã, antes dos compromissos da família e das festas começarem, costuma ser o horário que menos sofre mudança de última hora nessa época do ano, mesmo para quem não é dessa rotina no resto do ano.",
      "Vale trocar o dia ou o horário do treino dentro da semana em vez de insistir sempre no mesmo horário fixo. Adaptar a rotina à agenda cheia de dezembro é diferente de abandonar o treino, e geralmente garante mais consistência no mês inteiro.",
      "Depois de uma ceia ou almoço mais pesado, o corpo ainda está digerindo por algumas horas, então treinar bem em seguida tende a render pouco e pesar no estômago. Esperar um intervalo maior antes de calçar o tênis costuma funcionar melhor do que treinar com pressa logo depois de comer.",
      "Não é um mês para cobrar desempenho de si mesmo: um dezembro mais leve, com menos treinos mas sem parar de vez, já cumpre o papel de manter a base para o ano que chega, com provas como a Corrida da Virada ACORDE, em Blumenau, e a 1ª Corrida do Fritz, já em janeiro, logo no horizonte."
    ]
  },
  {
    id: "protecao-solar-para-treinar-no-verao",
    categoria: "Equipamento",
    titulo: "Proteção solar para treinar sem queimar no verão",
    resumo: "Com o sol mais forte do verão e várias provas de dezembro acontecendo à noite, proteger a pele nos treinos de luz do dia vira parte do equipamento, não um detalhe opcional.",
    imagem: "https://images.pexels.com/photos/2404056/pexels-photo-2404056.jpeg?auto=compress&cs=tinysrgb&w=1200",
    corpo: [
      "Protetor solar resistente à água e ao suor, aplicado cerca de 30 minutos antes de sair de casa, dá tempo do produto fazer efeito antes do primeiro contato com o suor do treino, diferente de passar em cima da hora de calçar o tênis.",
      "Em treinos mais longos, vale reaplicar o protetor a cada duas horas aproximadamente, principalmente em áreas mais expostas como nuca, orelhas e ombros, que costumam ficar de fora do cuidado do rosto.",
      "Boné ou viseira, somados a um óculos escuro com proteção UV, reduzem a exposição direta do sol no rosto e nos olhos, e ajudam também a enxergar melhor em dias de sol forte, sem o incômodo de ficar semicerrando os olhos o treino inteiro.",
      "Roupas leves e de cor clara refletem mais calor do que tecidos escuros, e alguns tecidos esportivos já vêm com proteção UV própria, uma opção a mais para quem treina boa parte do ano sob o sol direto da região.",
      "Quem está treinando ou vai disputar uma das provas noturnas de dezembro, como a Ho Ho Run, a Night Run Jaraguá ou a Alles Park Night Run, tem menos exposição ao sol na prova em si, mas o cuidado continua valendo para os treinos de corrida feitos de dia."
    ]
  },
  {
    id: "hidratacao-com-isotonicos-no-calor-extremo",
    categoria: "Nutrição",
    titulo: "Quando vale trocar água por isotônico nos treinos de calor extremo",
    resumo: "Em treinos mais longos sob o calor de dezembro, suar bastante também significa perder sódio e outros eletrólitos que a água pura não repõe. Saber quando vale a pena um isotônico ajuda a treinar com mais segurança.",
    imagem: "https://images.pexels.com/photos/18408962/pexels-photo-18408962.jpeg?auto=compress&cs=tinysrgb&w=1200",
    corpo: [
      "O suor carrega água, mas também sódio e outros eletrólitos, e quanto mais forte o calor e mais longo o treino, maior essa perda. Para treinos curtos, de até uma hora, a água pura costuma repor bem o que o corpo perde.",
      "Já em treinos mais longos, acima de uma hora, ou em dias de calor mais intenso mesmo em distâncias menores, um isotônico ajuda a repor o sódio perdido no suor, o que a água sozinha não faz, e reduz o risco de cãibra por desequilíbrio de eletrólitos.",
      "Sinais como cãibra recorrente, sensação de fraqueza fora do normal ou enjoo no meio do treino, mesmo bebendo bastante água, podem indicar que só água não está sendo suficiente para repor o que o calor está tirando do corpo.",
      "Vale testar o isotônico nos treinos, nunca estrear um produto novo direto numa prova, para o corpo se acostumar ao sabor e à digestão da bebida sem surpresa no dia que importa.",
      "Com o calor de dezembro e os treinos mais longos de quem está se preparando para as provas do início do ano, prestar atenção na hidratação deixa de ser só sobre beber água e passa a incluir também repor o que o suor leva embora."
    ]
  },
  {
    id: "seguranca-nas-corridas-noturnas-de-dezembro",
    categoria: "Segurança",
    titulo: "Segurança nos treinos e provas noturnas de dezembro",
    resumo: "Dezembro reúne várias provas de corrida noturna na região, como a Ho Ho Run, a Night Run Jaraguá e a Alles Park Night Run. Treinar à noite também virou rotina para fugir do calor do dia, e alguns cuidados de visibilidade fazem diferença.",
    imagem: "https://images.pexels.com/photos/17789396/pexels-photo-17789396.jpeg?auto=compress&cs=tinysrgb&w=1200",
    corpo: [
      "Roupas ou acessórios com faixas refletivas ajudam motoristas a enxergar o corredor de longe, principalmente em ruas sem boa iluminação, e custam bem menos do que o risco de um treino sem nenhuma visibilidade extra à noite.",
      "Escolher um percurso já conhecido e bem iluminado, de preferência correndo acompanhado, reduz o risco tanto de acidente de trânsito quanto de imprevisto no próprio percurso, algo mais difícil de notar à noite do que de dia.",
      "Correr de frente para o trânsito, pelo acostamento ou calçada quando não houver, dá mais tempo de reação tanto para o corredor quanto para o motorista perceber um ao outro a tempo.",
      "A sensação térmica mais amena da noite pode enganar: o esforço pode parecer mais leve, mas a visibilidade reduzida pega mais tempo de reação para evitar buracos, guias e outros obstáculos do percurso.",
      "Com várias provas noturnas no calendário de dezembro, da Ho Ho Run em Joinville até a Alles Park Night Run em Pomerode, os treinos noturnos das próximas semanas são uma boa oportunidade de testar esses cuidados antes da largada oficial de cada uma."
    ]
  },
  {
    id: "definir-metas-para-o-ano-novo-na-corrida",
    categoria: "Planejamento",
    titulo: "Definir metas de corrida para o ano novo sem exagerar",
    resumo: "A virada do ano é um gatilho natural para metas novas, e correr não foge disso. Com o calendário de 2027 da região já bem adiantado no site da PaceFly, vale transformar a vontade de treinar mais numa meta específica e possível de acompanhar.",
    imagem: "https://images.pexels.com/photos/5319384/pexels-photo-5319384.jpeg?auto=compress&cs=tinysrgb&w=1200",
    corpo: [
      "Uma meta mais específica, como concluir os 21 km numa prova com data marcada, orienta o treino de um jeito que uma meta genérica, como \"correr mais em 2027\", não consegue. O calendário da região, já com provas como a 32ª Meia Maratona de Joinville em março, ajuda a escolher essa data de referência.",
      "Para quem pretende aumentar a distância, o salto ideal é gradual: sair direto dos 5 km para os 21 km costuma gerar lesão por excesso de carga nova, enquanto um aumento mais devagar, de prova em prova, dá tempo do corpo se adaptar.",
      "Acompanhar a meta por mais do que só a distância total ajuda a enxergar o progresso: ritmo médio, constância das semanas de treino e como o corpo responde ao esforço contam tanto quanto o número de quilômetros somados no mês.",
      "O entusiasmo de início de ano é real, mas também é quando mais gente se machuca por treinar demais rápido demais. Vale incluir dias de descanso na meta desde o início, não como algo a cortar se sobrar tempo.",
      "Com boa parte do calendário de 2027 do Norte de Santa Catarina já no site da PaceFly, dá para montar essa meta com antecedência, escolhendo a prova certa em vez de se inscrever de última hora quando o lote mais barato já passou."
    ]
  },
  {
    id: "evitar-lesoes-em-semanas-com-varias-provas",
    categoria: "Saúde",
    titulo: "Evitar lesão numa época com várias provas seguidas",
    resumo: "Dezembro concentra várias provas na região em poucas semanas, e corredores mais animados acabam disputando mais de uma seguida. Sem descanso suficiente entre elas, o risco de lesão por acúmulo de fadiga aumenta.",
    imagem: "https://images.pexels.com/photos/28766046/pexels-photo-28766046.jpeg?auto=compress&cs=tinysrgb&w=1200",
    corpo: [
      "O corpo não recupera totalmente de uma prova em poucos dias, mesmo que a sensação de cansaço pareça ter passado. Disputar uma segunda prova forte antes dessa recuperação completa soma fadiga em cima de fadiga, o que aumenta o risco de lesão.",
      "Nem toda prova da sequência precisa ser disputada no limite: escolher uma como objetivo principal e encarar as demais num ritmo mais tranquilo, quase como treino, ajuda a aproveitar o calendário cheio sem pagar o preço do acúmulo de esforço.",
      "Dor muscular comum tende a diminuir de um dia para o outro; dor que persiste, piora ou se concentra numa articulação específica, como joelho ou tornozelo, é sinal de atenção redobrada antes da próxima largada, não de \"malhar através da dor\".",
      "Um pouco de fortalecimento e mobilidade nas semanas de mais provas ajuda a sustentar as articulações que mais sofrem o impacto repetido da corrida, um cuidado que costuma ficar de lado justamente quando a agenda está mais cheia.",
      "Com Night Run Jaraguá, Corrida de Natal de Brusque e Alles Park Night Run todas no mesmo fim de semana (12/12), mais a Corrida Ailos Civia em São Bento do Sul (13/12), a Corrida de Natal de Apiúna (20/12) e a Corrida da Virada ACORDE (31/12), vale escolher com calma quais dessas valem o esforço máximo."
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
