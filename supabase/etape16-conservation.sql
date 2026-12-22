-- ÉTAPE 16 — DURÉES DE CONSERVATION (RGPD)  ⚠️ PAS ENCORE APPLIQUÉE
-- À coller dans Supabase → SQL Editor → Run.
--
-- Pourquoi : le RGPD interdit de garder des données personnelles « au cas où ».
-- La politique de confidentialité annonce des durées ; ce script les applique
-- tout seul, chaque nuit à 3 h, sans que vous ayez à y penser :
--   • demandes de compte refusées : effacées 6 mois après la réponse ;
--   • messages du formulaire de contact : effacés 3 ans après leur envoi.
-- Les devis, factures et comptes clients ne sont pas concernés.

create or replace function purge_donnees_expirees() returns void
language sql security definer set search_path = public as $$
  delete from account_requests
   where status = 'refusee' and processed_at < now() - interval '6 months';
  delete from contact_messages
   where created_at < now() - interval '3 years';
$$;
revoke all on function purge_donnees_expirees() from public, anon, authenticated;

select cron.unschedule('purge-rgpd') where exists (select 1 from cron.job where jobname = 'purge-rgpd');
select cron.schedule('purge-rgpd', '0 3 * * *', 'select purge_donnees_expirees()');
