export interface PdfBook {
  id: string;
  title: string;
  coverSrc: string;
  /**
   * ID do arquivo no Google Drive (trecho após `/file/d/` na URL de compartilhamento).
   * Quando preenchido, gera automaticamente os links de leitura no navegador e download direto.
   */
  driveFileId?: string;
  /** URL customizada para abrir o PDF no navegador (sobrescreve `driveFileId`). */
  viewUrl?: string;
  /** URL customizada para download direto do PDF (sobrescreve `driveFileId`). */
  downloadUrl?: string;
}

export const GOOGLE_DRIVE_BOOKS_FOLDER_URL =
  'https://drive.google.com/drive/folders/1Mp6Zfhq-peIYlo9Js0wYRX2DnRjFYyUj?usp=sharing';

export function getBookViewUrl(book: PdfBook): string {
  if (book.viewUrl) return book.viewUrl;
  if (book.driveFileId) {
    return `https://drive.google.com/file/d/${book.driveFileId}/view`;
  }
  return GOOGLE_DRIVE_BOOKS_FOLDER_URL;
}

export function getBookDownloadUrl(book: PdfBook): string | undefined {
  if (book.downloadUrl) return book.downloadUrl;
  if (book.driveFileId) {
    return `https://drive.google.com/uc?export=download&id=${book.driveFileId}`;
  }
  return undefined;
}

export const pdfBooks: PdfBook[] = [

  {
    id: '200-teaticas-da-conscienciologia',
    title: '200 Teáticas da Conscienciologia',
    coverSrc: '/booksPDF/CAPA/200-Teaticas-da-Conscienciologia.jpeg',
    driveFileId: '1FUB3Z24Vvkewb2aoVzjvtjnUMxX7Bsoz',
  },

  {
    id: '700-experimentos-da-conscienciologia',
    title: '700 Experimentos da Conscienciologia',
    coverSrc: '/booksPDF/CAPA/700-Experimentos-da-Conscienciologia.png',
    driveFileId: '1r8O2YkTZFB37AdhOZDPTZ8x9BCYvPvYe',
  },

  {
    id: 'conscienciograma',
    title: 'Conscienciograma',
    coverSrc: '/booksPDF/CAPA/Conscienciograma.jpg',
    driveFileId: '1dmpmY-Pn61WM4E1qjFigko2lvNp9WYhB',
  },
  {
    id: 'dicionario-de-argumentos-da-conscienciologia',
    title: 'Dicionário de Argumentos da Conscienciologia',
    coverSrc: '/booksPDF/CAPA/Dicionario de Argumentos da Conscienciologia.png',
    driveFileId: '1uPamG_9FLW8hUxttexgtDNfXfG3uEGQ4',
  },
  {
    id: 'dicionario-de-neologismos',
    title: 'Dicionário de Neologismos',
    coverSrc: '/booksPDF/CAPA/Dicionario de Neologismos.png',
    driveFileId: '1N4BDr2BC6991Kmfe1GD0SmLOW3Dp94DS',
  },
  {
    id: 'enciclopedia-da-conscienciologia',
    title: 'Enciclopédia da Conscienciologia',
    coverSrc: '/booksPDF/CAPA/Enciclopedia-da-Conscienciologia-9a-edicao.png',
    driveFileId: '1QxrsBPGDusaxTsEG7tdHRKS6ZNRIuea1',
  },
  {
    id: 'homo-sapiens-pacificus',
    title: 'Homo Sapiens Pacificus',
    coverSrc: '/booksPDF/CAPA/livro-homosapiens-pacificus-600x600-1.jpg',
    driveFileId: '14EGHc3SHXNhj7cEiRXnFI8JIGCxZp-Be',
  },
  {
    id: 'homo-sapiens-reurbanisatus',
    title: 'Homo Sapiens Reurbanisatus',
    coverSrc: '/booksPDF/CAPA/Homo-Sapiens-Reurbanisatus.jpg',
    driveFileId: '1oiyv37KU4grnhGr-e5F7FRP6nuWbghur',
  },
  {
    id: 'lexico-de-ortopensatas',
    title: 'Léxico de Ortopensatas',
    coverSrc: '/booksPDF/CAPA/Lexico-de-Ortopensatas-2-ed--1024x640.png',
    driveFileId: '1wm4lk0XoJpWS5wVkiCkV3ypBjD5sZDtp',
  },
  {
    id: 'manual-da-dupla-evolutiva',
    title: 'Manual da Dupla Evolutiva',
    coverSrc: '/booksPDF/CAPA/Manual da Dupla.jpg',
    driveFileId: '1flmfbOqIdAV6mW2jT7iuv464VX-iJiiO',
  },
  {
    id: 'manual-da-tenepes',
    title: 'Manual da Tenepes',
    coverSrc: '/booksPDF/CAPA/Manual da Tenepes.png',
    driveFileId: '1kbs7K7Zm8n-hcD8zgql_qTw0LpEUhUiN',
  },
  {
    id: 'manual-dos-megapensenes-trivocabulares',
    title: 'Manual dos Megapensenes Trivocabulares',
    coverSrc: '/booksPDF/CAPA/Capa-Megapensene-Trivocabular-1024x1024.png',
    driveFileId: '1MGjHDbWWfcAu1tN56ttZd-k4UPpFMGxR',
  },

  {
    id: 'nossa-evolucao',
    title: 'Nossa Evolução',
    coverSrc: '/booksPDF/CAPA/Nossa-Evolucao-capa-1030x1536.jpg',
    driveFileId: '1Kpxpmv-GYbO4286ImbzYOgF_lgjtk_9O',
  },
  {
    id: 'o-que-e-a-conscienciologia',
    title: 'O que é a Conscienciologia',
    coverSrc: '/booksPDF/CAPA/o-que-e-a-Conscienciologia-2.jpg',
    driveFileId: '1ixIPvQFdCVItTgjdZH8DHrW95VF00WtM',
  },
  {
    id: 'projeciologia',
    title: 'Projeciologia',
    coverSrc: '/booksPDF/CAPA/Projeciologia-10ed.png',
    driveFileId: '165T71LoQccH_cc3p3z-c-E4hN5dFUuh1',
  },
  {
    id: 'projecoes-da-consciencia',
    title: 'Projeções da Consciência',
    coverSrc: '/booksPDF/CAPA/projecoes-1.jpg',
    driveFileId: '1TNNDpTBc1nKwE55ED5qcaE6t6y7Zx2x2',
  },
  {
    id: 'temas-da-conscienciologia',
    title: 'Temas da Conscienciologia',
    coverSrc: '/booksPDF/CAPA/Temas-da-Conscienciologia.jpg',
    driveFileId: '1HZ38yYy3qMJtV03NRfz_vJYhfOYQgy5K',
  },
  {
    id: 'zefiro-a-paraidentidade-intermissiva-de-waldo-vieira',
    title: 'Zéfiro: A Paraidentidade Intermissiva de Waldo Vieira',
    coverSrc: '/booksPDF/CAPA/Zefiro-A-Paraidentidade-Intermissiva-de-Waldo-Vieira-1068x1400.png',
    driveFileId: '',
  },
];
