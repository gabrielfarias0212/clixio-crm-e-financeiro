import { supabase } from "@/integrations/supabase/client";

/**
 * Lança (ou desfaz) o pagamento das fotos extras de uma galeria:
 * - pagamento "pago" no cliente + entrada em wedding_transactions
 * - soma/subtrai o valor do contrato do cliente
 * Retorna false se algo falhou (nada fica pela metade).
 */
export async function syncExtrasPayment(opts: {
  clientId: string | null; clientName: string | null; galleryId: string;
  titulo: string | null; valor: number; paid: boolean;
}): Promise<boolean> {
  const { clientId, clientName, galleryId, titulo, valor, paid } = opts;
  if (!clientId) return true; // galeria sem cliente: só marca, não há onde lançar
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return false;
  const marker = `[galeria:${galleryId}]`;
  const nome = titulo || "Galeria";

  async function mudarContrato(delta: number) {
    const { data: cl } = await supabase.from("wedding_clients").select("contract_value").eq("id", clientId!).maybeSingle();
    await supabase.from("wedding_clients").update({ contract_value: Math.max(0, Number(cl?.contract_value ?? 0) + delta) }).eq("id", clientId!);
  }

  if (paid) {
    if (!(valor > 0)) return true;
    const { data: ja } = await supabase.from("wedding_payments").select("id").eq("client_id", clientId).ilike("notes", `%${marker}%`).limit(1);
    if (ja && ja.length > 0) return true; // já lançado
    const hoje = new Date().toISOString().slice(0, 10);
    const { data: pag, error: pErr } = await supabase.from("wedding_payments").insert({
      client_id: clientId, amount: valor, date: hoje, due_date: hoje, payment_status: "pago",
      notes: `Fotos extras — ${nome} ${marker}`, user_id: user.id,
    }).select("id").single();
    if (pErr || !pag) return false;
    const { error: tErr } = await supabase.from("wedding_transactions").insert({
      amount: valor, date: hoje, type: "entrada", category: "casamento",
      description: `${clientName ?? "Cliente"} — fotos extras (${nome})`,
      client_id: clientId, payment_id: pag.id, user_id: user.id,
    });
    if (tErr) { await supabase.from("wedding_payments").delete().eq("id", pag.id); return false; }
    await mudarContrato(valor);
    return true;
  }

  const { data: pags } = await supabase.from("wedding_payments").select("id, amount").eq("client_id", clientId).ilike("notes", `%${marker}%`);
  for (const pg of pags ?? []) {
    await supabase.from("wedding_transactions").delete().eq("payment_id", pg.id);
    await supabase.from("wedding_payments").delete().eq("id", pg.id);
    await mudarContrato(-Number(pg.amount));
  }
  return true;
}
