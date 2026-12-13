"""
PaceFly — Gerador do JSON do ranking para o site
=================================================
Converte o CSV do ranking de corredores em assets/ranking_2026.json, que é o
arquivo que a página rankings.html consome para a busca por nome.

USO
---
    python gerar_json_ranking.py "CAMINHO\\DO\\ranking_corredores_norte_sc_2026.csv"

    # com o indicador de subida e queda:
    python gerar_json_ranking.py "ranking.csv" "historico_posicoes_norte_sc_2026.csv"

O segundo arquivo é opcional. Quando informado, o script compara a posição atual
com a da apuração anterior e grava o campo "v" (variação) de cada atleta, que o
site mostra como ▲2, ▼1, = ou NOVO. Sem ele, a coluna Variação fica vazia.

Se você não passar o caminho, o script procura o CSV nos lugares mais prováveis
(pasta atual, pasta do projeto, subpasta ranking-corredores-norte-sc).

O QUE ELE FAZ
-------------
1. Lê o CSV, detectando automaticamente o separador (vírgula ou ponto e vírgula)
   e as colunas de nome, pontos, posição e número de corridas.
2. Ordena por pontos (maior primeiro) e recalcula a posição, caso o CSV não traga.
3. Escreve assets/ranking_2026.json com todos os atletas.
4. Mostra um resumo para você conferir antes de publicar.

O JSON fica com chaves curtas de propósito, para o arquivo baixar rápido no
celular: p = posição, n = nome, pt = pontos, c = corridas.
"""

import csv, json, sys, os, re, unicodedata
from pathlib import Path
from collections import defaultdict

AQUI = Path(__file__).parent.resolve()
SAIDA = AQUI / "assets" / "ranking_2026.json"
RANKINGS_HTML = AQUI / "rankings.html"
OG_RANKING_HTML = AQUI / "og-ranking.html"

# Metadados da apuração. Atualize a cada nova rodada.
# A lista de provas aparece na página, na seção de transparência. Ela responde
# a pergunta que mais gera desconfiança: "corri, por que não estou aqui?".
META = {
    "atualizado_em": "13/12/2026",
    "temporada": 2026,
    "total_provas": 37,
    "total_participacoes": 30651,
    "periodo_coberto": "14 de junho a 13 de dezembro de 2026",
    "provas": [
        "Meia Maratona Quiriri · 14/06 · Joinville",
        "12ª Corrida do 8º BPM · 21/06 · Joinville",
        "Jaraguá Night Race 150 Anos · 27/06 · Jaraguá do Sul",
        "Desafio 60 Anos CBVJGS · 04/07 · Jaraguá do Sul",
        "Corrida HUPI · 05/07 · Joinville",
        "Massaranduba Night Run · 11/07 · Massaranduba",
        "Live! Run XP · 12/07 · Joinville",
        "1ª Corrida do Colono · 18/07 · Joinville",
        "Circuito Angeloni · 19/07 · Jaraguá do Sul",
        "RunFest Cidade das Águas · 19/07 · Joinville",
        "2ª Menegotti Run Together · 02/08 · Jaraguá do Sul",
        "Circuito de Corridas Unimed, etapa Joinville · 02/08 · Joinville",
        "Corrida Tigre 85 Anos · 16/08 · Joinville",
        "Circuito Banco do Brasil · 23/08 · Joinville",
        "2ª Corrida com o Senhor Bom Jesus · 23/08 · Guaramirim",
        "Circuito de Corridas Unimed · 30/08 · Jaraguá do Sul",
        "Barra Run · 13/09 · Barra Velha",
        "Corridas do Bem SESI Saúde · 13/09 · Jaraguá do Sul",
        "4º Desafio Drogaria Catarinense · 19/09 · Joinville",
        "Live! Run XP, etapa Jaraguá do Sul · 27/09 · Jaraguá do Sul",
        "Sports + Run · 11/10 · Jaraguá do Sul",
        "Gutbrau Oktober Run · 18/10 · Joinville",
        "2ª Corrida dos Bombeiros Voluntários · 18/10 · São Francisco do Sul",
        "Maratona Internacional de Pomerode · 18/10 · Pomerode",
        "Circuito Maria's Run · 24/10 · Guaramirim",
        "2ª Corrida da Matriz Oxford · 24/10 · São Bento do Sul",
        "1ª Maratona de Joinville · 01/11 · Joinville",
        "10ª Meia Maratona de Piracity · 08/11 · Joinville",
        "6ª Crevisc em Movimento · 08/11 · Guaramirim",
        "Corrida da Matriz São Judas Tadeu · 08/11 · Jaraguá do Sul",
        "6ª Corrida Bombeiros Voluntários · 15/11 · Joinville",
        "2ª Corrida Speed Life Run · 29/11 · Barra Velha",
        "5ª Corrida Proma · 06/12 · Jaraguá do Sul",
        "Ho Ho Run · 06/12 · Joinville",
        "2ª Night Run – Natal Jaraguá · 12/12 · Jaraguá do Sul",
        "Corrida Ailos Civia pela Cooperação, edição São Bento do Sul · 13/12 · São Bento do Sul",
        "3ª Alles Park Night Run · 12/12 · Pomerode",
    ],
    # Setas de subida e queda voltam a True: o snapshot de 07/09 ja nasceu com
    # o calculo correto (posicao geral derivada do tempo), entao a comparacao
    # com a apuracao de hoje (13/09) e limpa, sem o problema de metodologia
    # que zerou as setas na rodada anterior.
    "usar_historico": True,
}

# A fonte correta é o arquivo de multicorridas: ele já traz só quem tem 2 provas
# ou mais, que é a regra do doc 08 para aparecer no ranking publicado.
BASE_ONEDRIVE = Path.home() / "OneDrive" / "Business" / "Ranking corredores"
CANDIDATOS = [
    BASE_ONEDRIVE / "ranking_multicorridas_norte_sc_2026.csv",
    BASE_ONEDRIVE / "ranking-corredores-norte-sc" / "ranking_multicorridas_norte_sc_2026.csv",
    AQUI / "ranking_multicorridas_norte_sc_2026.csv",
    Path.cwd() / "ranking_multicorridas_norte_sc_2026.csv",
]

# Mínimo de provas para entrar no ranking publicado (doc 08, item 7).
MIN_CORRIDAS = 2


def achar_csv():
    if len(sys.argv) > 1:
        p = Path(sys.argv[1])
        if p.exists():
            return p
        print(f"[ERRO] Caminho informado nao existe: {p}")
        sys.exit(1)
    for c in CANDIDATOS:
        if c.exists():
            return c
    print("[ERRO] Nao encontrei o CSV do ranking. Passe o caminho como argumento:")
    print('       python gerar_json_ranking.py "C:\\caminho\\ranking_corredores_norte_sc_2026.csv"')
    sys.exit(1)


def sem_acento(s):
    return "".join(c for c in unicodedata.normalize("NFD", s or "")
                   if unicodedata.category(c) != "Mn").lower().strip()


def achar_coluna(cabecalho, *palavras):
    """Encontra a coluna cujo nome contem alguma das palavras dadas."""
    for i, col in enumerate(cabecalho):
        c = sem_acento(col)
        for p in palavras:
            if p in c:
                return i
    return None


def ler_historico(caminho):
    """Lê o CSV de posições da apuração anterior e devolve {nome_normalizado: posicao}."""
    p = Path(caminho)
    if not p.exists():
        print(f"[AVISO] Historico nao encontrado: {p}. A coluna Variacao ficara vazia.")
        return {}
    bruto = p.read_text(encoding="utf-8-sig", errors="replace")
    amostra = bruto[:4000]
    sep = ";" if amostra.count(";") > amostra.count(",") else ","
    linhas = [l for l in csv.reader(bruto.splitlines(), delimiter=sep)
              if any(str(x).strip() for x in l)]
    if not linhas:
        return {}
    cab = linhas[0]
    i_n = achar_coluna(cab, "nome", "atleta", "corredor")
    # Prioriza a coluna do ranking geral, se houver mais de uma de posicao.
    # Cuidado com "or" aqui: indice 0 e falsy, entao a checagem e explicita.
    i_p = achar_coluna(cab, "posgeral", "geral")
    if i_p is None:
        i_p = achar_coluna(cab, "posicao", "pos", "colocacao", "rank")
    i_d = achar_coluna(cab, "data")
    if i_n is None or i_p is None:
        print(f"[AVISO] Nao localizei nome/posicao no historico. Colunas: {cab}")
        return {}

    # Se o historico for da MESMA apuracao que estamos publicando, comparar
    # daria "=" para todo mundo e "novo" para o resto. Melhor nao mostrar seta
    # nenhuma do que mostrar uma seta que nao significa nada.
    if i_d is not None and len(linhas) > 1 and len(linhas[1]) > i_d:
        data_hist = (linhas[1][i_d] or "").strip()
        if data_hist and data_hist == META.get("atualizado_em"):
            print(f"[AVISO] O historico e da mesma data da apuracao atual ({data_hist}).")
            print("        Sem apuracao anterior para comparar, a coluna Variacao fica")
            print("        vazia. As setas passam a aparecer na proxima atualizacao.")
            return {}
    mapa = {}
    for l in linhas[1:]:
        if len(l) <= max(i_n, i_p):
            continue
        nome = (l[i_n] or "").strip()
        pos = para_int(l[i_p])
        if nome and pos:
            mapa[sem_acento(nome)] = pos
    print(f"[OK] Historico anterior: {len(mapa)} atletas para comparacao")
    return mapa


def ler_historico_por_sexo(caminho):
    """Le o mesmo CSV de historico, mas devolve a posicao DENTRO DO SEXO de
    cada atleta na apuracao anterior ({nome_normalizado: posicaoNoSexo}).

    Existe porque a pagina do site renumera Masculino e Feminino cada um a
    partir de 1 (ve iniciar() em rankings.html), mas a seta de variacao
    reaproveitava a mesma comparacao do ranking Geral nas tres abas — a
    posicao ficava certa por categoria, a seta nao. Descoberto pelo gestor em
    13/09/2026 ao notar que a mesma seta aparecia em Geral, Masculino e
    Feminino para o mesmo atleta, mesmo a posicao dentro de cada categoria
    tendo mudado de forma diferente. As colunas posMasc/posFem ja existem no
    historico (gravadas por recalcular_ranking.py); so faltava uma segunda
    leitura usando-as em vez de posGeral.
    """
    p = Path(caminho)
    if not p.exists():
        return {}
    bruto = p.read_text(encoding="utf-8-sig", errors="replace")
    amostra = bruto[:4000]
    sep = ";" if amostra.count(";") > amostra.count(",") else ","
    linhas = [l for l in csv.reader(bruto.splitlines(), delimiter=sep)
              if any(str(x).strip() for x in l)]
    if not linhas:
        return {}
    cab = linhas[0]
    i_n = achar_coluna(cab, "nome", "atleta", "corredor")
    i_pm = achar_coluna(cab, "posmasc")
    i_pf = achar_coluna(cab, "posfem")
    i_d = achar_coluna(cab, "data")
    if i_n is None or (i_pm is None and i_pf is None):
        # Historico antigo, de antes das colunas posMasc/posFem existirem.
        # Sem elas nao ha como saber a posicao por sexo da rodada passada;
        # a seta por categoria fica vazia ate o proximo snapshot ter as
        # colunas (jah e o caso a partir de 02/09/2026).
        return {}

    if i_d is not None and len(linhas) > 1 and len(linhas[1]) > i_d:
        data_hist = (linhas[1][i_d] or "").strip()
        if data_hist and data_hist == META.get("atualizado_em"):
            return {}

    mapa = {}
    for l in linhas[1:]:
        if len(l) <= i_n:
            continue
        nome = (l[i_n] or "").strip()
        if not nome:
            continue
        pos = None
        if i_pm is not None and len(l) > i_pm:
            pos = para_int(l[i_pm])
        if pos is None and i_pf is not None and len(l) > i_pf:
            pos = para_int(l[i_pf])
        if pos:
            mapa[sem_acento(nome)] = pos
    print(f"[OK] Historico anterior (por sexo): {len(mapa)} atletas para comparacao")
    return mapa


def normalizar_sexo(v):
    """Aceita F/M, FEM/MASC, FEMININO/MASCULINO, MULHER/HOMEM. Devolve 'F', 'M' ou None."""
    s = sem_acento(str(v or "")).strip()
    if not s:
        return None
    if s.startswith("f") or s.startswith("mulher"):
        return "F"
    if s.startswith("m") and not s.startswith("mulher"):
        return "M"
    if s.startswith("h"):
        return "M"
    return None


def para_int(v):
    if v is None:
        return None
    v = str(v).strip().replace(".", "").replace(",", ".")
    v = "".join(ch for ch in v if ch.isdigit() or ch == ".")
    if not v:
        return None
    try:
        return int(float(v))
    except ValueError:
        return None


def formatar_milhar(n):
    """Formata inteiro com ponto de milhar (padrao pt-BR), igual ao
    toLocaleString('pt-BR') que rankings.html usa no JavaScript."""
    s = str(int(n))
    partes = []
    while len(s) > 3:
        partes.insert(0, s[-3:])
        s = s[:-3]
    partes.insert(0, s)
    return ".".join(partes)


def sincronizar_reserva_rankings_html(meta, atletas_final):
    """Mantem em dia o texto de reserva do rankings.html: os 2 numeros e a
    data que aparecem no HTML estatico (visiveis por uma fracao de segundo
    antes do JavaScript rodar) e o objeto RESERVA (usado so se o fetch do
    JSON falhar). Nenhum dos dois era regravado sozinho, entao iam ficando
    cada vez mais desatualizados (corrigido manualmente em 13/09/2026;
    a partir de agora e automatico a cada rodada deste script).

    So grava rankings.html se os 4 trechos esperados forem encontrados
    exatamente uma vez cada e o resultado continuar com chaves balanceadas.
    Se a pagina tiver sido redesenhada e algum trecho nao bater mais, a
    funcao desiste sem tocar no arquivo e avisa no console; o restante do
    script (a geracao do JSON, que ja aconteceu antes desta chamada)
    continua valendo normalmente.
    """
    if not RANKINGS_HTML.exists():
        print(f"[AVISO] rankings.html nao encontrado em {RANKINGS_HTML}; pulei a sincronizacao da reserva.")
        return

    try:
        with open(RANKINGS_HTML, "r", encoding="utf-8", newline="") as f:
            texto = f.read()
    except Exception as e:
        print(f"[AVISO] Nao consegui ler rankings.html ({type(e).__name__}: {e}); pulei a sincronizacao da reserva.")
        return

    total_fmt = formatar_milhar(meta["total_atletas"])
    provas_fmt = str(meta["total_provas"])
    data_fmt = meta["atualizado_em"]

    top10 = atletas_final[:10]
    linhas_top10 = ",\n".join(
        f'    {{p:{a["p"]},n:{json.dumps(a["n"], ensure_ascii=False)},pt:{a["pt"]}}}'
        for a in top10
    )
    novo_bloco_reserva = (
        f"// Reserva: Top 10 da apuração de {data_fmt}\n"
        f"const RESERVA = {{\n"
        f'  atualizado_em:{json.dumps(data_fmt, ensure_ascii=False)}, '
        f'total_atletas:{meta["total_atletas"]}, total_provas:{meta["total_provas"]},\n'
        f"  atletas:[\n{linhas_top10}\n  ]\n"
        f"}};"
    )

    padrao_total = re.compile(r'(<b id="stTotal">)[^<]*(</b>)')
    padrao_provas = re.compile(r'(<b id="stProvas">)[^<]*(</b>)')
    padrao_data = re.compile(r'(<span class="rkl-atualizado" id="rklAtualizado">)Atualizado em [^<]*(</span>)')
    padrao_reserva = re.compile(r'// Reserva:.*?\nconst RESERVA = \{.*?\n\};', re.DOTALL)

    novo_texto, n1 = padrao_total.subn(rf'\g<1>{total_fmt}\g<2>', texto)
    novo_texto, n2 = padrao_provas.subn(rf'\g<1>{provas_fmt}\g<2>', novo_texto)
    novo_texto, n3 = padrao_data.subn(rf'\g<1>Atualizado em {data_fmt}\g<2>', novo_texto)
    # A substituicao do bloco RESERVA usa uma funcao (nao uma string com
    # backreferences), porque nome de atleta pode conter "\" ou outro
    # caractere que o motor de regex interpretaria como grupo de captura.
    novo_texto, n4 = padrao_reserva.subn(lambda m: novo_bloco_reserva, novo_texto)

    contagens = [n1, n2, n3, n4]
    if contagens != [1, 1, 1, 1]:
        print(f"[AVISO] rankings.html parece ter mudado de estrutura (trechos encontrados: {contagens},"
              " esperado [1, 1, 1, 1]).")
        print("        Por seguranca, NAO mexi em rankings.html desta vez. Atualize a reserva")
        print("        manualmente ou revise esta funcao se a pagina foi redesenhada.")
        return

    if novo_texto.count("{") != texto.count("{") or novo_texto.count("}") != texto.count("}"):
        print("[AVISO] A substituicao do bloco RESERVA desbalanceou chaves. Por seguranca,")
        print("        NAO gravei rankings.html. Confira manualmente.")
        return

    if novo_texto == texto:
        print("[OK] rankings.html ja estava com a reserva em dia, nada para gravar.")
        return

    # Backup simples antes de gravar, para comparar ou reverter na hora.
    backup = RANKINGS_HTML.with_name(RANKINGS_HTML.name + ".bak")
    try:
        with open(backup, "w", encoding="utf-8", newline="") as f:
            f.write(texto)
    except Exception as e:
        print(f"[AVISO] Nao consegui gravar o backup ({type(e).__name__}: {e}); prossegui mesmo assim.")

    # Grava por arquivo temporario + troca atomica: nunca deixa rankings.html
    # pela metade se a gravacao for interrompida no meio.
    tmp = RANKINGS_HTML.with_name(RANKINGS_HTML.name + ".tmp")
    try:
        with open(tmp, "w", encoding="utf-8", newline="") as f:
            f.write(novo_texto)
        os.replace(tmp, RANKINGS_HTML)
    except Exception as e:
        print(f"[ERRO] Falha ao gravar rankings.html ({type(e).__name__}: {e}). O arquivo original nao foi tocado.")
        try:
            if tmp.exists():
                tmp.unlink()
        except Exception:
            pass
        return

    print(f"[OK] rankings.html atualizado: reserva e numeros estaticos agora refletem {data_fmt}")
    print(f"     ({total_fmt} atletas, {provas_fmt} provas, Top 10 sincronizado). Backup em {backup.name}.")


def sincronizar_og_ranking_html(meta):
    """Mantem em dia os tres numeros gravados no card de compartilhamento
    og-ranking.html (classificados, provas apuradas e participacoes), que
    viram a imagem 1200x630 exibida ao mandar o link do ranking no WhatsApp.
    Esses numeros eram escritos a mao e nunca regravados a cada rodada, entao
    desatualizavam: em 14/10/2026 o card ainda mostrava 847 classificados e 11
    provas, de uma apuracao bem antiga, enquanto a apuracao vigente ja tinha
    2.375 e 21. A partir de agora este script os sincroniza sozinho, no mesmo
    espirito da sincronizar_reserva_rankings_html.

    Atencao: isto atualiza so o HTML do card. A imagem PNG em si
    (assets/og-ranking.png) continua sendo gerada pelo gerar_og_ranking.bat,
    que tira um print do og-ranking.html. Depois desta rodada, rode tambem o
    gerar_og_ranking.bat para a imagem refletir os numeros novos.

    So grava se os 3 trechos esperados forem encontrados exatamente uma vez
    cada. Se o card tiver sido redesenhado e algum trecho nao bater mais, a
    funcao desiste sem tocar no arquivo e avisa no console; o restante do
    script continua valendo normalmente.
    """
    if not OG_RANKING_HTML.exists():
        print(f"[AVISO] og-ranking.html nao encontrado em {OG_RANKING_HTML}; pulei a sincronizacao do card.")
        return

    try:
        with open(OG_RANKING_HTML, "r", encoding="utf-8", newline="") as f:
            texto = f.read()
    except Exception as e:
        print(f"[AVISO] Nao consegui ler og-ranking.html ({type(e).__name__}: {e}); pulei a sincronizacao do card.")
        return

    classif_fmt = formatar_milhar(meta["total_atletas"])
    provas_fmt = str(meta["total_provas"])
    part_fmt = formatar_milhar(meta["total_participacoes"])

    padrao_classif = re.compile(r'(<div class="stat"><b>)[^<]*(</b><small>classificados</small></div>)')
    padrao_provas = re.compile(r'(<div class="stat"><b>)[^<]*(</b><small>provas apuradas</small></div>)')
    padrao_part = re.compile(r'(<div class="stat"><b>)[^<]*(</b><small>participações</small></div>)')

    novo_texto, n1 = padrao_classif.subn(rf'\g<1>{classif_fmt}\g<2>', texto)
    novo_texto, n2 = padrao_provas.subn(rf'\g<1>{provas_fmt}\g<2>', novo_texto)
    novo_texto, n3 = padrao_part.subn(rf'\g<1>{part_fmt}\g<2>', novo_texto)

    contagens = [n1, n2, n3]
    if contagens != [1, 1, 1]:
        print(f"[AVISO] og-ranking.html parece ter mudado de estrutura (trechos encontrados: {contagens},"
              " esperado [1, 1, 1]).")
        print("        Por seguranca, NAO mexi em og-ranking.html desta vez. Atualize os numeros")
        print("        manualmente ou revise esta funcao se o card foi redesenhado.")
        return

    if novo_texto == texto:
        print("[OK] og-ranking.html ja estava com os numeros em dia, nada para gravar.")
        print("     (lembre de rodar gerar_og_ranking.bat para regerar a imagem PNG.)")
        return

    backup = OG_RANKING_HTML.with_name(OG_RANKING_HTML.name + ".bak")
    try:
        with open(backup, "w", encoding="utf-8", newline="") as f:
            f.write(texto)
    except Exception as e:
        print(f"[AVISO] Nao consegui gravar o backup do card ({type(e).__name__}: {e}); prossegui mesmo assim.")

    tmp = OG_RANKING_HTML.with_name(OG_RANKING_HTML.name + ".tmp")
    try:
        with open(tmp, "w", encoding="utf-8", newline="") as f:
            f.write(novo_texto)
        os.replace(tmp, OG_RANKING_HTML)
    except Exception as e:
        print(f"[ERRO] Falha ao gravar og-ranking.html ({type(e).__name__}: {e}). O arquivo original nao foi tocado.")
        try:
            if tmp.exists():
                tmp.unlink()
        except Exception:
            pass
        return

    print(f"[OK] og-ranking.html atualizado: card agora reflete {meta['atualizado_em']}")
    print(f"     ({classif_fmt} classificados, {provas_fmt} provas, {part_fmt} participacoes).")
    print(f"     IMPORTANTE: rode gerar_og_ranking.bat para a imagem PNG refletir esses numeros. Backup em {backup.name}.")


def main():
    origem = achar_csv()
    print(f"[OK] Lendo: {origem}")

    historico = {}
    historico_sexo = {}
    if not META.get("usar_historico", True):
        print("[INFO] Setas de variacao desligadas nesta rodada")
        print("       (usar_historico = False no META do topo do arquivo).")
    elif len(sys.argv) > 2:
        historico = ler_historico(sys.argv[2])
        historico_sexo = ler_historico_por_sexo(sys.argv[2])
    else:
        # O ANTERIOR vem primeiro de proposito. O recalcular_ranking.py grava
        # nele o snapshot da apuracao passada antes de sobrescrever o oficial,
        # entao ele e a comparacao correta mesmo quando o recalculo ja rodou.
        # O oficial fica de reserva, para bases antigas que ainda nao tem o
        # ANTERIOR gravado.
        candidatos = [
            origem.parent / "historico_posicoes_ANTERIOR_norte_sc_2026.csv",
            origem.parent / "historico_posicoes_norte_sc_2026.csv",
        ]
        auto = next((c for c in candidatos if c.exists()), None)
        if auto:
            print(f"[OK] Historico encontrado automaticamente: {auto.name}")
            historico = ler_historico(auto)
            historico_sexo = ler_historico_por_sexo(auto)
        else:
            print("[INFO] Sem historico de posicoes. A coluna Variacao ficara vazia.")
            print("       Passe o caminho como 2o argumento para ativar as setas.")

    bruto = origem.read_text(encoding="utf-8-sig", errors="replace")
    amostra = bruto[:4000]
    sep = ";" if amostra.count(";") > amostra.count(",") else ","
    print(f"[OK] Separador detectado: '{sep}'")

    linhas = list(csv.reader(bruto.splitlines(), delimiter=sep))
    linhas = [l for l in linhas if any(str(x).strip() for x in l)]
    if not linhas:
        print("[ERRO] CSV vazio.")
        sys.exit(1)

    cab = linhas[0]
    print(f"[OK] Cabecalho: {cab}")

    i_nome = achar_coluna(cab, "nome", "atleta", "corredor")
    i_pts = achar_coluna(cab, "ponto", "pts", "score", "total")
    i_pos = achar_coluna(cab, "posicao", "pos", "colocacao", "rank")
    i_cor = achar_coluna(cab, "corrida", "prova", "participac", "qtd")
    i_sex = achar_coluna(cab, "sexo", "genero", "gener", "categoria_sexo", "naipe")
    i_melhor = achar_coluna(cab, "melhorpos", "melhor")

    if i_nome is None or i_pts is None:
        print("[ERRO] Nao localizei as colunas de nome e/ou pontos.")
        print(f"       Colunas encontradas: {cab}")
        print("       Renomeie o cabecalho ou ajuste as palavras-chave em achar_coluna().")
        sys.exit(1)

    print(f"[OK] Colunas: nome={cab[i_nome]} | pontos={cab[i_pts]}"
          + (f" | posicao={cab[i_pos]}" if i_pos is not None else "")
          + (f" | corridas={cab[i_cor]}" if i_cor is not None else "")
          + (f" | sexo={cab[i_sex]}" if i_sex is not None else ""))

    if i_cor is None:
        print("[AVISO] Nao achei a coluna com o numero de corridas. A coluna 'Provas'")
        print("        do site vai ficar sem valor. Renomeie a coluna no CSV para")
        print("        algo com 'corridas' ou 'provas' e rode de novo.")
    if i_sex is None:
        print("[AVISO] Nao achei a coluna de sexo. As abas Feminino e Masculino ficam")
        print("        ocultas no site e so o ranking Geral aparece. Renomeie a coluna")
        print("        para algo com 'sexo' ou 'genero' e rode de novo.")

    atletas = []
    ignorados = 0
    cortados = 0
    for l in linhas[1:]:
        if len(l) <= max(i_nome, i_pts):
            ignorados += 1
            continue
        nome = (l[i_nome] or "").strip()
        pts = para_int(l[i_pts])
        if not nome or pts is None:
            ignorados += 1
            continue
        reg = {"n": nome, "pt": pts}
        if i_cor is not None and len(l) > i_cor:
            c = para_int(l[i_cor])
            # Regra do doc 08: quem tem menos de 2 provas nao entra no publicado
            if c is not None and c < MIN_CORRIDAS:
                cortados += 1
                continue
            if c:
                reg["c"] = c
        if i_sex is not None and len(l) > i_sex:
            s = normalizar_sexo(l[i_sex])
            if s:
                reg["s"] = s
        if i_melhor is not None and len(l) > i_melhor:
            m = para_int(l[i_melhor])
            if m:
                reg["_melhor"] = m
        atletas.append(reg)

    if not atletas:
        print("[ERRO] Nenhum atleta valido lido do CSV.")
        sys.exit(1)

    # Ordenacao conforme os criterios de desempate do doc 08:
    #   pontos (maior) > numero de corridas (maior) > melhor colocacao (menor)
    # O 3o e o 4o criterio (tempo na maior distancia e data da ultima corrida)
    # nao estao nesta base, entao o nome entra como ultimo desempate para a
    # ordem ficar estavel entre execucoes.
    atletas.sort(key=lambda a: (
        -a["pt"],
        -a.get("c", 0),
        a.get("_melhor", 9999),
        sem_acento(a["n"]),
    ))

    # O snapshot anterior cobre todos os classificados ou so o topo das listas?
    # Isso muda o significado de um atleta ausente dele: se cobria todo mundo,
    # ausente = estreante; se cobria so o Top 20, ausente nao diz nada e o
    # certo e nao mostrar seta nenhuma.
    historico_completo = bool(historico) and len(historico) >= len(atletas) * 0.8
    if historico and not historico_completo:
        print(f"[AVISO] O historico anterior tem {len(historico)} atletas para "
              f"{len(atletas)} classificados.")
        print("        A seta vai aparecer so para quem estava nele. Os demais")
        print("        ficam sem indicador, em vez de serem marcados como NOVO")
        print("        indevidamente. Grave o proximo snapshot com todos os")
        print("        classificados para resolver isso na proxima apuracao.")

    # Mesma checagem de cobertura do historico geral, mas para o historico por
    # sexo: sem isso um snapshot antigo (sem posMasc/posFem) marcaria todo
    # mundo como "novo" dentro da categoria, o que nao e verdade.
    n_por_sexo = defaultdict(int)
    for a in atletas:
        if a.get("s") in ("M", "F"):
            n_por_sexo[a["s"]] += 1
    historico_sexo_completo = bool(historico_sexo) and \
        len(historico_sexo) >= sum(n_por_sexo.values()) * 0.8
    if historico_sexo and not historico_sexo_completo:
        print(f"[AVISO] O historico por sexo tem {len(historico_sexo)} atletas "
              f"para {sum(n_por_sexo.values())} classificados com sexo. A seta")
        print("        por categoria (Masculino/Feminino) vai aparecer so para")
        print("        quem estava nele.")

    # Posicao renumerada de 1 a N entre os classificados. A base traz a
    # colocacao geral entre TODOS que correram na regiao, o que deixaria
    # buracos na tabela (42 e depois 60) e faria alguem ser 60o num ranking
    # de 731. Aqui o numero passa a significar posicao entre os publicados.
    #
    # A pagina do site (rankings.html/iniciar()) renumera Masculino e
    # Feminino cada um a partir de 1 quando monta as abas — isso ja estava
    # certo. O que faltava era a SETA de variacao acompanhar essa renumeracao:
    # ate 13/09/2026 a mesma seta do ranking Geral era reaproveitada nas tres
    # abas, entao o atleta podia ter subido no Masculino e a seta mostrar uma
    # queda que so aconteceu no Geral (por causa de mulheres entrando na
    # frente dele, por exemplo). Por isso cada atleta carrega aqui tanto a
    # variacao geral (`v`) quanto a variacao dentro do proprio sexo (`vs`),
    # calculada com o mesmo contador usado pela pagina.
    pos_sexo_atual = defaultdict(int)
    final = []
    for i, a in enumerate(atletas, 1):
        reg = {"p": i, "n": a["n"], "pt": a["pt"]}
        if "c" in a:
            reg["c"] = a["c"]
        if "s" in a:
            reg["s"] = a["s"]
        if historico:
            anterior = historico.get(sem_acento(a["n"]))
            if anterior:
                # Posicao menor e melhor, entao subir significa anterior - atual
                reg["v"] = anterior - reg["p"]
            elif historico_completo:
                # So podemos afirmar "NOVO" quando o snapshot anterior cobria
                # todo mundo. Se ele cobria so o topo, ausencia nao prova nada.
                reg["v"] = "novo"
        if a.get("s") in ("M", "F"):
            pos_sexo_atual[a["s"]] += 1
            p_sexo = pos_sexo_atual[a["s"]]
            if historico_sexo:
                anterior_sexo = historico_sexo.get(sem_acento(a["n"]))
                if anterior_sexo:
                    reg["vs"] = anterior_sexo - p_sexo
                elif historico_sexo_completo:
                    reg["vs"] = "novo"
        final.append(reg)
    print(f"[OK] Posicoes renumeradas de 1 a {len(final)} entre os classificados.")

    saida = dict(META)
    saida["total_atletas"] = len(final)
    saida["atletas"] = final

    SAIDA.parent.mkdir(parents=True, exist_ok=True)
    SAIDA.write_text(json.dumps(saida, ensure_ascii=False, separators=(",", ":")),
                     encoding="utf-8")

    sincronizar_reserva_rankings_html(saida, final)
    sincronizar_og_ranking_html(saida)

    kb = SAIDA.stat().st_size // 1024
    n_f = sum(1 for a in final if a.get("s") == "F")
    n_m = sum(1 for a in final if a.get("s") == "M")
    n_c = sum(1 for a in final if a.get("c"))
    print(f"\n{'='*58}")
    print(f"Gerado: {SAIDA}")
    print(f"Atletas: {len(final)}   |   Ignorados: {ignorados}   |   Tamanho: {kb} KB")
    if cortados:
        print(f"Fora do publicado (menos de {MIN_CORRIDAS} provas): {cortados}")
    print(f"Feminino: {n_f}   |   Masculino: {n_m}   |   Com nº de provas: {n_c}")
    if historico:
        subiu = sum(1 for a in final if isinstance(a.get("v"), int) and a["v"] > 0)
        caiu = sum(1 for a in final if isinstance(a.get("v"), int) and a["v"] < 0)
        novos = sum(1 for a in final if a.get("v") == "novo")
        print(f"Subiram: {subiu}   |   Cairam: {caiu}   |   Novos no ranking: {novos}")
    print(f"Atualizado em: {META['atualizado_em']}  (edite META no topo se mudar)")
    print(f"{'='*58}")
    print("\nTop 5 para conferencia:")
    for a in final[:5]:
        print(f"  {a['p']:>3}º  {a['n']:<42} {a['pt']:>4} pts")
    print("\nAbra rankings.html no navegador e busque um nome para validar.")


if __name__ == "__main__":
    try:
        main()
    except SystemExit:
        raise
    except Exception as e:
        print(f"\n[ERRO INESPERADO] {type(e).__name__}: {e}")
    # Segura a janela aberta quando o script e rodado com duplo clique,
    # senao o console fecha antes de dar tempo de ler o resultado.
    try:
        input("\nPressione Enter para fechar...")
    except EOFError:
        pass
