# ---------------------------------------------------------------------------
# Atividade 2 - Escrita e Validacao de Teste (Teste de Caixa Branca)
#
# A funcao saque() representa uma operacao de retirada de dinheiro em uma
# conta bancaria. Ela tenta, nesta ordem:
#   1) retirar o valor do saldo disponivel;
#   2) se o saldo nao for suficiente, tentar usar o limite de credito;
#   3) se nenhuma das duas opcoes cobrir o valor pedido, o saque falha.
#
# Esta e exatamente a funcao fornecida no roteiro da atividade, sem
# alteracoes na logica original.
# ---------------------------------------------------------------------------
def saque(valor, saldo, limite_credito):
    status = False

    if valor <= saldo:
        saldo = saldo - valor
        status = True
    elif valor <= limite_credito:
        limite_credito = limite_credito - valor
        status = True

    return status, saldo, limite_credito


# ---------------------------------------------------------------------------
# Teste de cobertura de codigo: para testar a funcao saque() com a tecnica
# de caixa branca, e preciso garantir que TODOS os caminhos possiveis do
# codigo sejam percorridos pelo menos uma vez. Olhando o grafo de fluxo de
# controle (Atividade 1), existem 3 caminhos possiveis a partir do no de
# decisao "valor <= saldo?" e do no de decisao "valor <= limite_credito?":
#
#   Caminho A: valor <= saldo                      -> saque pelo saldo
#   Caminho B: valor > saldo  e valor <= limite     -> saque pelo credito
#   Caminho C: valor > saldo  e valor > limite      -> saque nao realizado
#
# Por isso foram criados 3 casos de teste abaixo, um para cada caminho,
# cada um com seus proprios valores de saldo/limite_credito/valor.
# ---------------------------------------------------------------------------


def imprimir_resultado(nome_caso, caminho_testado, valor, saldo_inicial,
                        limite_inicial, esperado):
    status, saldo_final, limite_final = saque(valor, saldo_inicial, limite_inicial)
    resultado_bateu = "SIM" if status == esperado else "NAO"

    print(f"--- {nome_caso} ---")
    print(f"Caminho testado   : {caminho_testado}")
    print(f"Entrada           : valor={valor}, saldo={saldo_inicial}, limite_credito={limite_inicial}")
    print(f"Resultado esperado: status={esperado}")
    print(f"Resultado obtido  : status={status}, saldo_final={saldo_final}, limite_final={limite_final}")
    print(f"Teste passou?     : {resultado_bateu}")
    print()


# Caso 1: o valor pedido cabe no saldo (caminho "if valor <= saldo")
imprimir_resultado(
    nome_caso="Caso de teste 1",
    caminho_testado="valor <= saldo (saque realizado pelo saldo)",
    valor=800,
    saldo_inicial=1000,
    limite_inicial=500,
    esperado=True,
)

# Caso 2: o valor passa do saldo, mas cabe no limite de credito
# (caminho "elif valor <= limite_credito")
imprimir_resultado(
    nome_caso="Caso de teste 2",
    caminho_testado="valor > saldo e valor <= limite_credito (saque realizado pelo credito)",
    valor=600,
    saldo_inicial=300,
    limite_inicial=1000,
    esperado=True,
)

# Caso 3: o valor passa do saldo E do limite de credito
# (nenhuma das duas condicoes e satisfeita -> status continua False)
imprimir_resultado(
    nome_caso="Caso de teste 3",
    caminho_testado="valor > saldo e valor > limite_credito (saque nao realizado)",
    valor=1000,
    saldo_inicial=300,
    limite_inicial=200,
    esperado=False,
)
