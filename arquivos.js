// =====================================================
// Organizador de arquivos - 🎓 Pasta da faculdade
// =====================================================

// 1. Cria um array chamado arquivos com 12 nomes de arquivos
let arquivos = [
  "foto_viagem.png",
  "relatorio_2026.pdf",
  "trabalho_html.zip",
  "slide_aula01.pdf",
  "foto_formatura.jpg",
  "anotacoes_classe.txt",
  "foto_pet.png",
  "planilha_notas.xlsx",
  "trabalho_js.zip",
  "dissertacao_final.docx",
  "slide_prova.pdf",
  "audio_entrevista.mp3"
];

// 2. Utiliza endsWith() junto com filter() para listar apenas
//    os arquivos de um tipo (neste caso, .pdf)
const arquivosPdf = arquivos.filter(arquivo => arquivo.endsWith(".pdf"));

// 3. Utiliza startsWith() junto com filter() para listar apenas
//    os arquivos que começam com um prefixo (neste caso, "foto")
const arquivosFoto = arquivos.filter(arquivo => arquivo.startsWith("foto"));

// 4. Utiliza includes() para verificar se existe um arquivo
//    com determinado nome na lista
const arquivoBuscado = "anotacoes_classe.txt";

if (arquivos.includes(arquivoBuscado)) {
  console.log(`✅ O arquivo "${arquivoBuscado}" está na lista.`);
} else {
  console.log(`❌ O arquivo "${arquivoBuscado}" NÃO está na lista.`);
}

// Testando também um arquivo que não existe
const arquivoAusente = "foto_formatura.png";

if (arquivos.includes(arquivoAusente)) {
  console.log(`✅ O arquivo "${arquivoAusente}" está na lista.`);
} else {
  console.log(`❌ O arquivo "${arquivoAusente}" NÃO está na lista.`);
}

// 5. Exibe no console o resultado de cada filtro
console.log("\n📄 Arquivos PDF (" + arquivosPdf.length + " itens):");
console.log(arquivosPdf);

console.log("\n🖼️ Arquivos que começam com 'foto' (" + arquivosFoto.length + " itens):");
console.log(arquivosFoto);
