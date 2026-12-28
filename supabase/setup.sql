-- Sahaay: creates the FAQ table. All text is FICTIONAL demo data.
-- Run once in Supabase: SQL Editor > New query > paste all of this > Run.
-- Running it again is safe: it won't add duplicates or undo your edits.

create table if not exists public.faqs (
  id bigint generated always as identity primary key,
  sort_order integer not null unique,
  question text not null,
  answer text not null
);

-- Visitors may read FAQs, but not add, change or delete them.
alter table public.faqs enable row level security;
revoke all on table public.faqs from anon, authenticated;
grant select on table public.faqs to anon, authenticated;

drop policy if exists "Anyone can read FAQs" on public.faqs;
create policy "Anyone can read FAQs" on public.faqs
  for select to anon, authenticated using (true);

insert into public.faqs (sort_order, question, answer) values
  (1, 'How do I track my order?',
   'Open "My Orders" and choose the order. You will see its status, from Packed to Shipped to Delivered.'),
  (2, 'Can I return a product?',
   'Yes. Most items can be returned within 10 days of delivery if they are unused and in the original box.'),
  (3, 'When will I get my refund?',
   'Refunds usually reach your original payment method 5 to 7 working days after we receive the return.')
on conflict (sort_order) do nothing;
