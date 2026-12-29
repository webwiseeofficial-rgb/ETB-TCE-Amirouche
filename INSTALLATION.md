# Tableau de bord
1. Créez un projet sur supabase.com.
2. SQL Editor : collez tout `supabase.sql`, puis Run (une seule fois).
3. Authentication > Users > Add user (e-mail + mot de passe, « Auto Confirm »).
4. SQL Editor : `insert into admins select id from auth.users where email='VOTRE_EMAIL';`
5. Project Settings > API : copiez l’URL et la clé « anon » dans `assets/js/config.js` (jamais la clé service_role).
6. Redéployez le site, puis ouvrez `/admin/`.
