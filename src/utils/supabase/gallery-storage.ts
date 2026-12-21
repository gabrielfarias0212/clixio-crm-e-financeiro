import { supabase } from "@/integrations/supabase/client";

const BUCKET = "proofing-photos";

/**
 * Apaga TODOS os arquivos de uma galeria no Storage (originais, thumbnails e capa),
 * listando a pasta `${galleryId}/` em vez de depender das linhas do banco.
 * Chame ANTES de apagar a galeria/cliente (a permissão do Storage depende da galeria existir).
 * Retorna false se algum arquivo não pôde ser removido.
 */
export async function deleteGalleryFiles(galleryId: string): Promise<boolean> {
  let ok = true;
  // lista em lotes até esvaziar a pasta
  for (let i = 0; i < 20; i++) {
    const { data: files, error } = await supabase.storage.from(BUCKET).list(galleryId, { limit: 1000 });
    if (error) { console.error("Erro ao listar arquivos da galeria:", error); return false; }
    const paths = (files ?? []).filter(f => f.id).map(f => `${galleryId}/${f.name}`);
    if (!paths.length) break;
    const { error: rmError } = await supabase.storage.from(BUCKET).remove(paths);
    if (rmError) { console.error("Erro ao remover arquivos da galeria:", rmError); ok = false; break; }
  }
  return ok;
}

/** Apaga os arquivos de todas as galerias de um cliente (usar antes de excluir o cliente). */
export async function deleteClientGalleryFiles(clientId: string): Promise<void> {
  const { data: galleries } = await supabase.from("proofing_galleries").select("id").eq("client_id", clientId);
  for (const g of galleries ?? []) await deleteGalleryFiles(g.id);
}
