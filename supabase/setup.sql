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
   'Refunds usually reach your original payment method 5 to 7 working days after we receive the return.'),
  (4, 'How do I cancel my order?',
   'Open the order and choose "Cancel". You can cancel any time before it is marked Shipped.'),
  (5, 'Can I change my delivery address?',
   'Yes, until the order is packed. Open the order, choose "Edit address" and save the new one.'),
  (6, 'What if my item arrives damaged?',
   'Sorry about that! Report it within 48 hours with a photo and we will send a free replacement.'),
  (7, 'I received the wrong item. What now?',
   'Choose "Wrong item" on the order page. We will collect it for free and send the right one.'),
  (8, 'How much does delivery cost?',
   'Delivery is free on orders above ₹499. Smaller orders have a flat ₹40 delivery fee.'),
  (9, 'Do you offer express delivery?',
   'Yes. Express delivery takes 1 to 2 days in selected cities and costs ₹99.'),
  (10, 'Which payment methods can I use?',
   'You can pay by UPI, debit or credit card, net banking, or cash on delivery.'),
  (11, 'My payment failed but money was taken. Help!',
   'Failed payments are normally reversed within 3 to 5 working days. You can safely try the order again.'),
  (12, 'How do I use a coupon code?',
   'Enter the code at checkout and choose "Apply". Try DEMO10 for a pretend 10% discount.'),
  (13, 'Can I exchange an item for another size?',
   'Yes. Choose "Exchange" within 10 days of delivery and pick the size you need, if it is in stock.'),
  (14, 'How do I download my invoice?',
   'Open a delivered order and choose "Download invoice" to save it as a PDF.'),
  (15, 'What are your support hours?',
   'Sahaay Bot is here all day, every day. Our fictional support team works 9 am to 9 pm, Monday to Saturday.')
on conflict (sort_order) do nothing;
