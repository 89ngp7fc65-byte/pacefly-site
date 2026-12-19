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
    "historicoId": "maratona-internacional-de-pomerode",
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
    // Fonte: página oficial de inscrição da Number Esportes (gruposnumber.ultranocode.com.br), conferida em 16/12/2026, conferido em 16/12/2026.
  {
    "id": "3a-corrida-da-guarda-municipal-2027",
    "nome": "3ª Corrida da Guarda Municipal",
    "dia": "08",
    "mes": "03",
    "mesTxt": "MAR",
    "ano": 2027,
    "dataExtenso": "8 de março de 2027",
    "cidade": "Joinville, SC",
    "largada": "Mercado Municipal de Joinville, Av. Dr. Paulo Medeiros, S/N, Centro, às 20h30 (corrida e caminhada de 5,5 km); Corrida Kids às 20h",
    "organizador": "Number Esportes e Km Eventos, pela Associação dos Guardas Municipais de Joinville (AGMJ)",
    "edicao": "3ª edição",
    "distancias": ["5,5 km", "Caminhada 5,5 km", "Kids"],
    "descricao": "A 3ª Corrida da Guarda Municipal de Joinville acontece na segunda-feira, 8 de março de 2027, com largada no Mercado Municipal de Joinville. Corrida e caminhada têm 5,5 km, às 20h30, além da Corrida Kids às 20h. Realização da Associação dos Guardas Municipais de Joinville (AGMJ), com organização da Number Esportes e Km Eventos. Percurso plano e asfaltado pela região central; tempo máximo de prova de 1 hora.",
    "oficialUrl": "https://gruposnumber.ultranocode.com.br/corrida-publica/3-corrida-da-guarda-municipal-2027",
    "prazoInscricaoDia": "12",
    "prazoInscricaoMes": "02",
    "prazoInscricaoAno": 2027
  },
];



const PACEFLY_NOTICIAS = [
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
    id: "night-run-natal-jaragua-2026-resultados",
    categoria: "2ª Night Run Natal Jaraguá",
    titulo: "Night Run Natal Jaraguá reúne 825 concluintes em Jaraguá do Sul, com maioria feminina",
    resumo: "A 2ª Night Run Natal Jaraguá, disputada em Jaraguá do Sul no sábado, 12 de dezembro, fechou com 825 concluintes e maioria de mulheres no pelotão. Nos 5 km, os títulos ficaram com Hellison Elton do Nascimento e Ana Claudia de Moura.",
    dataTxt: "12 de dezembro de 2026",
    local: "Jaraguá do Sul, SC",
    imagem: "https://images.pexels.com/photos/17789396/pexels-photo-17789396.jpeg?auto=compress&cs=tinysrgb&w=1200",
    fonteNome: "Km Eventos e ACORJS (organização da prova)",
    fonteUrl: "https://eventos.km.esp.br/kmsports/evento/2-night-run-natal-jaragua",
    corpo: [
      "A 2ª Night Run Natal Jaraguá foi disputada no sábado, 12 de dezembro, em Jaraguá do Sul, e fechou a noite com 825 concluintes, segundo o resultado oficial publicado pela organização. A prova teve duas distâncias, 5 km e 2,5 km, em clima de Natal e com largada noturna, formato que virou marca registrada das corridas de dezembro no norte de Santa Catarina.",
      "A maior parte do pelotão correu os 5 km, com 669 concluintes, enquanto os 2,5 km somaram 156 chegadas. O dado que mais chama atenção é a composição do pelotão: 493 mulheres cruzaram a linha de chegada, cerca de 60% do total de concluintes.",
      "Nos 5 km, a vitória masculina ficou com Hellison Elton do Nascimento, que completou o percurso em 16min26s. Entre as mulheres, a campeã foi Ana Claudia de Moura, com 19min58s. São tempos fortes para uma prova noturna de fim de temporada, disputada em dezembro, quando boa parte dos corredores já está em ritmo de fechamento de ano.",
      "Para quem acompanha o PaceFly Ranking, a prova conta: Jaraguá do Sul é um dos municípios elegíveis da temporada 2026, e os 5 km estão entre as distâncias que pontuam, ao lado de 10, 15, 21 e 42 km. Já os 2,5 km não pontuam, porque a distância fica fora dessa lista. Quem correu os 5 km em Jaraguá do Sul e já tinha outra prova elegível no ano entra ou sobe na classificação.",
      "As corridas noturnas de Natal fecham o calendário regional de dezembro, e a Night Run Natal Jaraguá mostrou que o formato segue forte fora de Joinville também."
    ]
  },
{
    id: "alles-park-night-run-pomerode-2026-resultados",
    categoria: "3ª Alles Park Night Run",
    titulo: "Alles Park Night Run tem 1.528 concluintes na 3ª edição, em Pomerode",
    resumo: "A 3ª Alles Park Night Run foi disputada no sábado, 12 de dezembro, em Pomerode, com provas de 5 km e 10 km. A prova somou 1.528 concluintes, 1.022 nos 5 km e 506 nos 10 km, segundo a cronometragem eletrônica oficial lida em 13 de dezembro.",
    dataTxt: "12 de dezembro de 2026",
    local: "Pomerode, SC",
    imagem: "https://images.pexels.com/photos/28766046/pexels-photo-28766046.jpeg?auto=compress&cs=tinysrgb&w=1200",
    fonteNome: "FTA Sports (organização da prova)",
    fonteUrl: "https://www.pomerode.sc.gov.br/cidadao/pagina/calendario-de-eventos",
    corpo: [
      "A 3ª Alles Park Night Run foi disputada no sábado, 12 de dezembro, em Pomerode, com largada principal às 19h30 em frente ao Alles Park e Corrida Kids a partir das 18h30, nos percursos de 5 km e 10 km, organizada pela FTA Sports.",
      "Segundo a cronometragem eletrônica oficial da prova, lida em 13 de dezembro de 2026, a Alles Park Night Run somou 1.528 concluintes, 1.022 nos 5 km e 506 nos 10 km. Das 1.528 pessoas que cruzaram a linha de chegada, 846 eram mulheres e 682 homens.",
      "Nos 5 km, a classificação geral aponta Jair Haskel e Hannek Dias como primeiros colocados. Nos 10 km, os líderes são Marinilso Mendes e Simoni Gabriel.",
      "Pomerode é um dos municípios elegíveis do PaceFly Ranking, e tanto os 5 km quanto os 10 km estão entre as distâncias que pontuam na temporada 2026, ao lado de 15, 21 e 42 km; a confirmação da lista final deve refletir na classificação assim que sair."
    ]
  },
{
    id: "corrida-sao-silveira-barueri-2026-resultados",
    categoria: "50ª Corrida São Silveira",
    titulo: "Quenianos vencem a 50ª Corrida São Silveira em Barueri, com brasileiro no pódio",
    resumo: "A Corrida São Silveira completou 50 edições no domingo, 13 de dezembro, em Barueri, na Grande São Paulo, com vitórias quenianas nos 7,5 km. Vestus Cheboi Chemjor venceu entre os homens com 21min59s, seguido pelo ugandense Jonathan Akankwasa e pelo brasileiro Fabio de Jesus Correia, terceiro colocado. Entre as mulheres, Vivian Jeptanui Kiplagati venceu com 26min25s.",
    dataTxt: "13 de dezembro de 2026",
    local: "Barueri, SP",
    imagem: "https://images.pexels.com/photos/17789396/pexels-photo-17789396.jpeg?auto=compress&cs=tinysrgb&w=1200",
    fonteNome: "Hora de S. Paulo",
    fonteUrl: "https://horasp.com.br/quenianos-vencem-a-50a-corrida-sao-silveira-em-barueri/",
    corpo: [
      "A Corrida São Silveira completou 50 edições no domingo, 13 de dezembro de 2026, em Barueri, na Grande São Paulo, com prova de 7,5 km e caminhada de 3,8 km.",
      "No masculino, o queniano Vestus Cheboi Chemjor venceu com 21min59s, à frente do ugandense Jonathan Akankwasa, com 22min09s, e do brasileiro Fabio de Jesus Correia, que completou o pódio em 22min24s.",
      "No feminino, a também queniana Vivian Jeptanui Kiplagati venceu com 26min25s, seguida por Caroline Alves Dias, com 27min13s, e Jaciane Barroso de Jesus, com 27min36s.",
      "A prova é uma das mais tradicionais do calendário paulista em distância curta, com 50 edições completadas neste domingo e disputa de nível internacional, com atletas do Quênia e de Uganda no pódio ao lado de brasileiros."
    ]
  },
{
    id: "maratona-de-valencia-2026-resultados",
    categoria: "Maratona de Valência 2026",
    titulo: "Marina Richwin faz 2h30min54 em Valência e entra no top 4 histórico do Brasil",
    resumo: "No domingo, 6 de dezembro, a brasileira Marina Richwin completou a Maratona de Valência, na Espanha, em 2h30min54, recorde pessoal e quarta melhor marca de uma brasileira na história da maratona em percursos válidos para recorde. O resultado colocou Marina na liderança do Ranking Brasileiro de 2026, à frente de Jéssica Ladeira, que fez 2h35min28 na mesma prova.",
    dataTxt: "6 de dezembro de 2026",
    local: "Valência, Espanha",
    imagem: "https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg?auto=compress&cs=tinysrgb&w=1200",
    fonteNome: "Contra Relógio",
    fonteUrl: "https://contrarelogio.com.br/marina-richwin-faz-2h30min54-em-valencia-e-assume-a-lideranca-do-ranking-brasileiro/",
    corpo: [
      "No domingo, 6 de dezembro de 2026, a brasileira Marina Richwin completou a Maratona de Valência, na Espanha, em 2h30min54, melhor marca pessoal e um recorde pessoal 5min13s mais rápido que os 2h36min07 que ela tinha feito na mesma prova em 2025.",
      "O tempo coloca Marina Richwin na quarta melhor marca da história de uma brasileira na maratona, em percursos elegíveis para recorde, atrás apenas de Adriana Aparecida da Silva (2h29min17, Tóquio, 2012), Carmem de Oliveira (2h29min34, Nagoia, 1996) e Márcia Narloch (2h29min59, Hamburgo, 2003).",
      "O resultado também colocou Marina na liderança do Ranking Brasileiro de Maratona de 2026, à frente de Jéssica Ladeira, que fez 2h35min28 na mesma prova e também bateu seu recorde pessoal. As duas despontam na disputa pelas vagas femininas do Brasil para a maratona dos Jogos Pan-Americanos de Lima, marcada para 25 de julho de 2027.",
      "A prova foi vencida pelo etíope Tesfaye Deriba, com 2h03min11s, e pela queniana Agnes Ngetich, com 2h15min31s na estreia dela na distância, disputada sob chuva, vento e frio."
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
