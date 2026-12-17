delete from public.user_roles where user_id = (select id from auth.users where email = 'eliyabavuma@gmail.com');
insert into public.user_roles (user_id, role) select id, 'admin' from auth.users where email = 'eliyabavuma@gmail.com';
