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

export async function fetchPortalData(token: string): Promise<{ client: PortalClient; studio: PortalStudio } | null> {
  const { data, error } = await supabase.functions.invoke("client-portal", { body: { token } });
  if (error || !data?.client) return null;
  const client = data.client;
  const transactions = data.transactions;
  const payments = data.payments;
  const profile = data.profile;

  return {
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
