-- For customers who have none of the listed methods. On from the start.
INSERT INTO "PaymentMethod" ("id", "name", "category", "enabled", "details", "position") VALUES
('pm-other', 'Other', 'Other', true, 'Tell us which payment method you have. We will send you the payment details for it by email.', 999)
ON CONFLICT DO NOTHING;
