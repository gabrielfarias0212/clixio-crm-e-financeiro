import { supabase } from "@/integrations/supabase/client";

export interface PortalTransaction {
  amount: number;
  date: string | null;
  description: string | null;
  type: string;
}

export interface PortalPayment {
  amount: number;
  dueDate: string | null;
  date: string | null;
  paymentStatus: string | null;
  notes: string | null;
}

export interface PortalClient {
  id: string;
  name: string;
  coupleName?: string;
  weddingDate?: string | null;
  contractValue?: number;
  status?: string;
  workflowStage?: string;
  portalDeadline?: string | null;
  portalMessage?: string | null;
  contractLink?: string | null;
  hasAlbum?: boolean;
  weddingPhotographed?: boolean;
  backupCompleted?: boolean;
  curationCompleted?: boolean;
  previasSent?: boolean;
  inEditing?: boolean;
  linkSent?: boolean;
  boxDelivered?: boolean;
  semEntregaFisica?: boolean;
  // actual received payments (financial module)
  transactions?: PortalTransaction[];
  hasPreWedding?: boolean;
  deliveryLink?: string | null;
  portalCoverUrl?: string | null;
  guestToken?: string | null;
  preWeddingDeliveryLink?: string | null;
  // planned installments
  payments?: PortalPayment[];
}

export interface PortalStudio {
  name: string;
  avatarUrl?: string | null;
  website?: string | null;
  phone?: string | null;
}

/** "Ailton Silva Lima e Sinara Ledur de Castro" -> "Ailton e Sinara" (só para exibição). */
export function shortCoupleName(full?: string | null): string {
  const txt = (full ?? "").trim();
  if (!txt) return "";
  const parts = txt.split(/\s+(?:e|&|\+)\s+/i).map(x => x.trim().split(/\s+/)[0]).filter(Boolean);
  return parts.join(" e ");
}

export type PortalResult =
  | { status: "ok"; client: PortalClient; studio: PortalStudio; financeLocked: boolean }
  | { status: "pin_required"; coupleName: string; studioName: string; avatarUrl: string | null }
  | { status: "wrong_pin"; attemptsLeft: number; coupleName: string; studioName: string; avatarUrl: string | null }
  | { status: "locked"; minutes: number; coupleName: string; studioName: string; avatarUrl: string | null }
  | { status: "not_found" };

export async function fetchPortalData(token: string, pin?: string): Promise<PortalResult> {
  const { data, error } = await supabase.functions.invoke("client-portal", { body: { token, pin } });
  if (error || !data) return { status: "not_found" };
  if (data.status && data.status !== "ok") {
    return {
      status: data.status,
      attemptsLeft: data.attempts_left ?? 0,
      minutes: data.minutes ?? 15,
      coupleName: data.couple_name ?? "",
      studioName: data.studio_name ?? "",
      avatarUrl: data.avatar_url ?? null,
    } as PortalResult;
  }
  if (!data.client) return { status: "not_found" };
  const client = data.client;
  const transactions = data.transactions;
  const payments = data.payments;
  const profile = data.profile;

  return {
    status: "ok",
    financeLocked: !!data.finance_locked,
    client: {
      id: client.id,
      name: client.name,
      coupleName: client.couple_name ?? undefined,
      weddingDate: client.wedding_date,
      contractValue: client.contract_value,
      status: client.status,
      workflowStage: client.workflow_stage ?? undefined,
      portalDeadline: client.portal_deadline,
      portalMessage: client.portal_message,
      contractLink: client.contract_link,
      hasAlbum: client.has_album ?? false,
      weddingPhotographed: client.wedding_photographed ?? false,
      backupCompleted: client.backup_completed ?? false,
      curationCompleted: client.curation_completed ?? false,
      previasSent: client.previas_sent ?? false,
      inEditing: client.in_editing ?? false,
      linkSent: client.link_sent ?? false,
      boxDelivered: client.box_delivered ?? false,
      semEntregaFisica: client.sem_entrega_fisica ?? false,
      hasPreWedding: client.has_pre_wedding ?? false,
      deliveryLink: client.delivery_link ?? null,
      portalCoverUrl: client.portal_cover_url ?? null,
      guestToken: client.guest_token ?? null,
      preWeddingDeliveryLink: client.pre_wedding_delivery_link ?? null,
      transactions: (transactions ?? []).map(t => ({
        amount: Number(t.amount),
        date: t.date,
        description: t.description,
        type: t.type,
      })),
      payments: (payments ?? []).map(p => ({
        amount: Number(p.amount),
        dueDate: p.due_date,
        date: p.date,
        paymentStatus: p.payment_status,
        notes: p.notes,
      })),
    },
    studio: {
      name: profile?.company_name || profile?.name || "Fotografia",
      avatarUrl: profile?.avatar_url ?? null,
      website: profile?.website ?? null,
      phone: profile?.phone ?? null,
    },
  };
}

export interface GuestData {
  coupleName: string;
  weddingDate: string | null;
  deliveryLink: string | null;
  coverUrl: string | null;
  studioName: string;
  avatarUrl: string | null;
  phone: string | null;
}

export async function fetchGuestData(guestToken: string): Promise<GuestData | null> {
  const { data, error } = await supabase.functions.invoke("client-portal", { body: { guest_token: guestToken } });
  if (error || !data?.guest) return null;
  const g = data.guest;
  return {
    coupleName: g.couple_name ?? "",
    weddingDate: g.wedding_date ?? null,
    deliveryLink: g.delivery_link ?? null,
    coverUrl: g.cover_url ?? null,
    studioName: g.studio_name ?? "Fotografia",
    avatarUrl: g.avatar_url ?? null,
    phone: g.phone ?? null,
  };
}
