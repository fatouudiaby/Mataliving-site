import "server-only";

export type ContactMessage = { name: string; email: string; phone: string | null; body: string };

export type AccountRequest = {
  lastName: string;
  firstName: string;
  email: string;
  phone: string;
  planId: string;
};

/** « demo » : rien n'est enregistré, et le formulaire le dit au visiteur. */
export type Delivery = "sent" | "demo";

/*
 * Point de branchement de Supabase : ces deux fonctions écriront dans
 * « contact_messages » et « account_requests ». Les écrans n'auront pas à changer.
 */
export async function saveContactMessage(message: ContactMessage): Promise<Delivery> {
  void message;
  return "demo";
}

export async function saveAccountRequest(request: AccountRequest): Promise<Delivery> {
  void request;
  return "demo";
}
