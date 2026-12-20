-- ÉTAPE 15 — NUMÉROTATION CONTINUE  ⚠️ PAS ENCORE APPLIQUÉE
-- À coller dans Supabase → SQL Editor → Run.
--
-- Pourquoi : une séquence Postgres ne revient pas en arrière. Un essai annulé
-- consomme quand même un numéro et laisse un trou dans la série, ce que
-- l'article 242 nonies A du CGI n'autorise pas pour les factures.
-- On remplace donc la séquence par un calcul « dernier numéro + 1 » pris sous
-- verrou : plus aucun trou, même en cas d'erreur ou de deux émissions simultanées.
-- Les factures et les avoirs ont chacun leur propre série.

alter table invoices alter column number drop identity if exists;
alter table quotes   alter column number drop identity if exists;

create or replace function trg_invoice_number() returns trigger
language plpgsql security definer set search_path to 'public' as $$
begin
  if new.number is null then
    perform pg_advisory_xact_lock(hashtext('num:invoices:'||coalesce(new.kind,'facture')));
    select coalesce(max(number),0)+1 into new.number
      from invoices where kind = coalesce(new.kind,'facture');
  end if;
  return new;
end $$;

create or replace function trg_quote_number() returns trigger
language plpgsql security definer set search_path to 'public' as $$
begin
  if new.number is null then
    perform pg_advisory_xact_lock(hashtext('num:quotes'));
    select coalesce(max(number),0)+1 into new.number from quotes;
  end if;
  return new;
end $$;

drop trigger if exists set_invoice_number on invoices;
create trigger set_invoice_number before insert on invoices
  for each row execute function trg_invoice_number();

drop trigger if exists set_quote_number on quotes;
create trigger set_quote_number before insert on quotes
  for each row execute function trg_quote_number();

create unique index if not exists invoices_serie_numero on invoices(kind, number);
create unique index if not exists quotes_numero on quotes(number);
