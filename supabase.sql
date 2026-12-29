create table admins(user_id uuid primary key references auth.users on delete cascade);
create function is_admin() returns boolean language sql security definer set search_path=public as $$ select exists(select 1 from admins where user_id=auth.uid()) $$;
create table services(id bigint generated always as identity primary key,slug text,title text not null,description text default '',items text default '',image text default '',position int default 0,visible boolean default true);
create table projects(id bigint generated always as identity primary key,title text not null,description text default '',image text default '',photos text[] default '{}',url text default '',position int default 0,visible boolean default true);
create table contact(id int primary key default 1 check(id=1),whatsapp text,phone text,phone2 text,email text,address text);
create table events(id bigint generated always as identity primary key,type text not null check(type in('view','whatsapp','phone','email','form')),page text check(length(page)<200),created_at timestamptz default now());
alter table admins enable row level security;
alter table events enable row level security;
create policy add_event on events for insert with check(true);
create policy read_event on events for select using(is_admin());
do $$ declare t text; begin foreach t in array array['services','projects','contact'] loop
 execute format('alter table %I enable row level security',t);
 execute format('create policy pub on %I for select using(true)',t);
 execute format('create policy adm on %I for all using(is_admin()) with check(is_admin())',t);
end loop; end $$;
create function stats(days int) returns json language sql security invoker as $$
with e as(select * from events where created_at>now()-make_interval(days=>days))
select json_build_object(
'totals',(select coalesce(json_object_agg(type,n),'{}') from(select type,count(*) n from e group by type)a),
'pages',(select coalesce(json_agg(b),'[]') from(select page,count(*) n from e where type='view' group by page order by n desc limit 8)b),
'daily',(select coalesce(json_agg(c),'[]') from(select created_at::date d,count(*) n from e where type='view' group by 1 order by 1)c)) $$;
insert into storage.buckets(id,name,public) values('media','media',true);
create policy media_admin on storage.objects for all using(bucket_id='media' and is_admin()) with check(bucket_id='media' and is_admin());
insert into contact values(1,'+213 550 17 37 85','+213 770 17 37 85','+213 550 17 37 85','construction_amirouche@hotmail.fr',null);
insert into services(slug,title,description,items,image,position) values('batiment','Bâtiment','Construction neuve et rénovation, du gros œuvre aux finitions.','Fondations et béton armé
Maçonnerie
Second œuvre
Finitions
Réhabilitation','assets/img/batiment.jpg',0);
insert into services(slug,title,description,items,image,position) values('amenagement','Aménagement','Des espaces intérieurs et extérieurs pensés pour leur usage.','Logements et bureaux
Locaux commerciaux
Cloisons et faux plafonds
Revêtements et peinture
Aménagements extérieurs','assets/img/dressing.jpg',1);
insert into services(slug,title,description,items,image,position) values('genie-civil','Génie civil','Ouvrages et travaux de structure, de la préparation du terrain à la réception.','Ouvrages en béton armé
Murs de soutènement
Terrassement et plateformes
Voirie et réseaux divers
Assainissement','assets/img/chantier.jpg',2);
insert into services(slug,title,description,items,image,position) values('piscine','Construction de piscine','Piscines sur mesure, du terrassement aux finitions.','Étude et implantation
Terrassement et structure en béton armé
Étanchéité et revêtement
Filtration et plomberie
Plages et abords','assets/img/piscine.jpg',3);
insert into projects(title,description,image,url,position) values('Aménagement d’un appartement','Cuisine, salon, chambres, dressing et salle de bain.','assets/img/projets/appartement/01.jpg','projet-appartement.html',0);
insert into projects(title,description,image,url,position) values('Construction de piscines','Du coffrage au local technique.','assets/img/projets/piscines/01.jpg','projet-piscines.html',1);
insert into projects(title,description,image,url,position) values('Carrelage et décoration intérieure','Cloison, sols et modèles de carrelage.','assets/img/projets/carrelage/01.jpg','projet-carrelage.html',2);
insert into projects(title,description,image,url,position) values('Rénovation et modification d’un appartement AADL','Cloisons, chauffage au sol, enduits et carrelage.','assets/img/projets/aadl/08.jpg','projet-aadl.html',3);
