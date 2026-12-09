# Sistema de Cadastro de Pacientes - Clínica Vida+


def cadastrar_paciente(pacientes):
    """
    Cadastra novo paciente no sistema.

    Args:
        pacientes: Lista de dicionários contendo pacientes cadastrados
    """
    print("\n--- CADASTRO DE PACIENTE ---")
    try:
        nome = input("Nome do paciente: ").strip()
        if not nome:
            print("Erro: Nome não pode ser vazio!")
            return

        idade = int(input("Idade: "))
        if idade < 0 or idade > 120:
            print("Erro: Idade deve estar entre 0 e 120 anos!")
            return

        telefone = input("Telefone: ").strip()
        if not telefone:
            print("Erro: Telefone não pode ser vazio!")
            return

        paciente = {
            'nome': nome,
            'idade': idade,
            'telefone': telefone
        }
        pacientes.append(paciente)
        print("\n✓ Paciente cadastrado com sucesso!")

    except ValueError:
        print("Erro: Idade deve ser um número inteiro válido!")
    except Exception as e:
        print(f"Erro inesperado ao cadastrar paciente: {e}")


def ver_estatisticas(pacientes):
    """
    Calcula e exibe estatísticas dos pacientes cadastrados.

    Args:
        pacientes: Lista de dicionários contendo pacientes cadastrados
    """
    if not pacientes:
        print("\nNenhum paciente cadastrado ainda!")
        return

    print("\n--- ESTATÍSTICAS DA CLÍNICA ---")
    total = len(pacientes)
    print(f"Total de pacientes cadastrados: {total}")

    soma_idades = sum(p['idade'] for p in pacientes)
    media = soma_idades / total
    print(f"Idade média dos pacientes: {media:.1f} anos")

    mais_novo = min(pacientes, key=lambda p: p['idade'])
    mais_velho = max(pacientes, key=lambda p: p['idade'])
    print(f"Paciente mais novo: {mais_novo['nome']} ({mais_novo['idade']} anos)")
    print(f"Paciente mais velho: {mais_velho['nome']} ({mais_velho['idade']} anos)")


def buscar_paciente(pacientes):
    """
    Busca paciente pelo nome (correspondência parcial case-insensitive).

    Args:
        pacientes: Lista de dicionários contendo pacientes cadastrados
    """
    if not pacientes:
        print("\nNenhum paciente cadastrado ainda!")
        return

    print("\n--- BUSCAR PACIENTE ---")
    nome_busca = input("Digite o nome do paciente: ").strip().lower()
    if not nome_busca:
        print("Erro: Nome de busca não pode ser vazio!")
        return

    encontrados = [p for p in pacientes if nome_busca in p['nome'].lower()]

    if not encontrados:
        print(f"\nNenhum paciente encontrado com o nome '{nome_busca}'")
    else:
        print(f"\n{len(encontrados)} paciente(s) encontrado(s):\n")
        for p in encontrados:
            print(f"Nome: {p['nome']}")
            print(f"Idade: {p['idade']} anos")
            print(f"Telefone: {p['telefone']}")
            print()


def listar_pacientes(pacientes):
    """
    Lista todos os pacientes cadastrados.

    Args:
        pacientes: Lista de dicionários contendo pacientes cadastrados
    """
    if not pacientes:
        print("\nNenhum paciente cadastrado ainda!")
        return

    print("\n--- LISTA DE PACIENTES ---")
    print(f"Total: {len(pacientes)} paciente(s)\n")
    for i, p in enumerate(pacientes, 1):
        print(f"{i}. {p['nome']}")
        print(f"   Idade: {p['idade']} anos")
        print(f"   Telefone: {p['telefone']}")
        print()


def exibir_menu():
    """Exibe menu principal do sistema."""
    print("\n" + "=" * 40)
    print("=== SISTEMA CLÍNICA VIDA+ ===")
    print("=" * 40)
    print("1. Cadastrar paciente")
    print("2. Ver estatísticas")
    print("3. Buscar paciente")
    print("4. Listar todos os pacientes")
    print("5. Sair")
    print("=" * 40)


def main():
    """Função principal que executa o sistema."""
    pacientes = []

    print("\n" + "*" * 40)
    print(" BEM-VINDO À CLÍNICA VIDA+")
    print(" Sistema de Cadastro de Pacientes")
    print("*" * 40)

    while True:
        exibir_menu()
        try:
            opcao = input("\nEscolha uma opção: ").strip()

            if opcao == '1':
                cadastrar_paciente(pacientes)
            elif opcao == '2':
                ver_estatisticas(pacientes)
            elif opcao == '3':
                buscar_paciente(pacientes)
            elif opcao == '4':
                listar_pacientes(pacientes)
            elif opcao == '5':
                print("\nEncerrando sistema...")
                print("Obrigado por utilizar o Sistema Clínica Vida+!")
                break
            else:
                print("\nOpção inválida! Por favor, escolha uma opção de 1 a 5.")

        except KeyboardInterrupt:
            print("\n\nSistema interrompido pelo usuário.")
            print("Encerrando...")
            break
        except Exception as e:
            print(f"\nErro inesperado no sistema: {e}")
            print("Tente novamente ou entre em contato com o suporte.")


if __name__ == "__main__":
    main()
