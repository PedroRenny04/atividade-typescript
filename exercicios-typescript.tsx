// Exercício 1 - Calcular IMC
function calcularIMC(peso: number, altura: number): number {
  return peso / (altura * altura);
}


// Exercício 2 - Formatar Nome
function formatarNome(nome: string, sobrenome?: string): string {
  if (sobrenome) {
    return `${nome} ${sobrenome}`;
  }
  return nome;
}


// Exercício 3 - Verificar Maioridade
function verificarMaioridade(idade: number): boolean {
  return idade >= 18;
}


// Exercício 4 - Interface Produto
interface Produto {
  id: number;
  nome: string;
  preco: number;
  descricao?: string;
}

function formatarProduto(produto: Produto): string {
  return `${produto.nome} - R$ ${produto.preco}`;
}


// Exercício 5 - Filtrar Números Pares
function filtrarPares(numeros: number[]): number[] {
  return numeros.filter((n) => n % 2 === 0);
}


// Exercício 6 - Converter Temperatura
type UnidadeTemperatura = "celsius" | "fahrenheit";

function converterTemperatura(
  valor: number,
  unidade: UnidadeTemperatura
): number {

  if (unidade === "celsius") {
    return (valor * 9 / 5) + 32;
  }

  return (valor - 32) * 5 / 9;
}


// Exercício 7 - Contar Ocorrências (Genérico)
function contarOcorrencias<T>(array: T[], elemento: T): number {
  let contador = 0;

  for (let item of array) {
    if (item === elemento) {
      contador++;
    }
  }

  return contador;
}


// Exercício 8 - Interface Aluno
interface Aluno {
  nome: string;
  notas: number[];
  matricula: string;
}

function calcularMedia(aluno: Aluno): number {
  let soma = 0;

  for (let nota of aluno.notas) {
    soma += nota;
  }

  return soma / aluno.notas.length;
}


// Exercício 9 - Resposta de API Genérica
type ApiResponse<T> = {
  sucesso: boolean;
  dados: T | null;
  erro: string | null;
};

interface Usuario {
  id: number;
  nome: string;
  email: string;
}

function buscarUsuarios(): ApiResponse<Usuario[]> {

  const usuarios: Usuario[] = [
    { id: 1, nome: "Ana", email: "ana@email.com" },
    { id: 2, nome: "Carlos", email: "carlos@email.com" }
  ];

  return {
    sucesso: true,
    dados: usuarios,
    erro: null
  };
}


// Exercício 10 - Lista de Tarefas
import { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";

interface Tarefa {
  id: number;
  titulo: string;
  concluida: boolean;
}

interface ListaTarefasProps {
  tarefas: Tarefa[];
  onToggle: (id: number) => void;
}

export default function ListaTarefas({ tarefas, onToggle }: ListaTarefasProps) {

  const [filtro, setFiltro] = useState<"todas" | "pendentes" | "concluidas">("todas");

  const tarefasFiltradas = tarefas.filter((tarefa) => {

    if (filtro === "pendentes") return !tarefa.concluida;

    if (filtro === "concluidas") return tarefa.concluida;

    return true;
  });

  return (
    <View>
      {tarefasFiltradas.map((tarefa) => (
        <TouchableOpacity key={tarefa.id} onPress={() => onToggle(tarefa.id)}>
          <Text>
            {tarefa.concluida ? "✔️" : "⬜"} {tarefa.titulo}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}