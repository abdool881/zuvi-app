-- Safe to run: everything is rolled back at the end.
begin;

insert into auth.users (id) values
  ('00000000-0000-0000-0000-00000000000a'),
  ('00000000-0000-0000-0000-00000000000b'),
  ('00000000-0000-0000-0000-00000000000c');

set local role authenticated;

select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-00000000000a"}', true);
select public.create_business('10000000-0000-0000-0000-00000000000a', 'Shop A');
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-00000000000b"}', true);
select public.create_business('10000000-0000-0000-0000-00000000000b', 'Shop B');

do $$
declare n int;
begin
  -- owner B cannot read or change Shop A
  select count(*) into n from public.businesses where name = 'Shop A';
  assert n = 0, 'B can read A';
  select count(*) into n from public.members;
  assert n = 1, 'B can read other members';
  update public.businesses set name = 'x' where id = '10000000-0000-0000-0000-00000000000a';
  get diagnostics n = row_count;
  assert n = 0, 'B can change A';
  -- owner cannot change their own plan or add members directly
  begin
    update public.businesses set plan = 'business';
    raise 'plan was changed';
  exception when insufficient_privilege then null;
  end;
  begin
    insert into public.members (business_id, user_id, role, created_by) values
      ('10000000-0000-0000-0000-00000000000a', auth.uid(), 'owner', auth.uid());
    raise 'member was inserted';
  exception when insufficient_privilege then null;
  end;
end $$;

reset role;
insert into public.members (business_id, user_id, role, created_by) values
  ('10000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-00000000000c', 'staff',
   '00000000-0000-0000-0000-00000000000a');
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"00000000-0000-0000-0000-00000000000c"}', true);

do $$
declare n int;
begin
  select count(*) into n from public.businesses;
  assert n = 1, 'staff should see only their shop';
  update public.businesses set name = 'x';
  get diagnostics n = row_count;
  assert n = 0, 'staff can change the shop';
end $$;

rollback;
select 'security tests passed' as result;
