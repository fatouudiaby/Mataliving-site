-- VÉRIFICATION DE SÉCURITÉ : lecture seule, ne modifie rien.
-- À coller dans Supabase → SQL Editor → Run, puis exporter le résultat.
--
-- Le code du site ne protège rien à lui seul : la clé publique permet à n'importe qui
-- d'appeler la base directement. Seules les règles listées ici séparent les clients.

with tables as (
  select c.oid, c.relname, c.relrowsecurity
  from pg_class c join pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'public' and c.relkind in ('r', 'p')
), roles(r) as (values ('anon'), ('authenticated'))

select '1. Table sans RLS (doit être vide)' as controle, relname::text as objet, '' as detail
from tables where not relrowsecurity
union all
select '2. Règle d''accès', schemaname || '.' || tablename || ' / ' || policyname,
  cmd || ' ; rôles ' || array_to_string(roles, ',') ||
  ' ; using ' || coalesce(qual, '-') || ' ; check ' || coalesce(with_check, '-')
from pg_policies where schemaname in ('public', 'storage')
union all
select '3. Colonnes modifiables', t.relname || ' / ' || r,
  string_agg(a.attname, ', ' order by a.attnum)
from tables t cross join roles
join pg_attribute a on a.attrelid = t.oid and a.attnum > 0 and not a.attisdropped
where has_column_privilege(r, t.oid, a.attnum, 'UPDATE')
group by t.relname, r
union all
select '4. Déclencheur', t.relname::text, pg_get_triggerdef(g.oid) || E'\n' || p.prosrc
from pg_trigger g join tables t on t.oid = g.tgrelid join pg_proc p on p.oid = g.tgfoid
where not g.tgisinternal
union all
select '5. Fonction à droits élevés', p.proname || '(' || pg_get_function_identity_arguments(p.oid) || ')',
  'anon ' || has_function_privilege('anon', p.oid, 'EXECUTE') ||
  ' ; authenticated ' || has_function_privilege('authenticated', p.oid, 'EXECUTE') ||
  ' ; ' || coalesce(array_to_string(p.proconfig, ','), 'SANS search_path') || E'\n' || p.prosrc
from pg_proc p join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public' and p.prosecdef
union all
select '6. Espace de fichiers', id::text,
  case when public then 'PUBLIC (doit être privé)' else 'privé' end
from storage.buckets
union all
select '7. Vue (ignore la RLS sans security_invoker)', c.relname::text,
  coalesce(array_to_string(c.reloptions, ','), 'SANS security_invoker')
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind = 'v'
order by 1, 2;
