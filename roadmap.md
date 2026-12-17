# SWIFT TECH roadmap

## Content
- [x] Replace photos on About Us, Student Hub and Academy with structured information and enquiry steps.

## Images
- [x] Make product images comfortable in dark mode and show people without cropping.
- [x] Add the owner's ten additional component and tool photos to components, projects and matching shop categories.
- [x] Use SWIFT TECH's own workshop photos on every page; stock and third-party images removed.
- Product-specific galleries await real product listings; no fictional products or prices were added.

## Supabase
- [x] Owner connected their own Supabase project.
- [x] Database foundation applied: profiles, user_roles, contact_inquiries (3 tables, 9 policies, RLS on).
- [x] Super Admin established: swifttechtz@gmail.com holds the admin role.
- [x] Sign-up / sign-in / reset password work; a new account always gets the student role only.
- [x] Contact form saves messages into contact_inquiries.
- [x] Role checks tested live: a student cannot open /admin, /staff or /staff-login.

## Waiting on a decision
- [ ] Employee invitations: how should staff be added — admin invites by email, or the owner creates accounts in Supabase?

## Decided
- Super Admin email: swifttechtz@gmail.com (the owner's own account; never granted by public sign-up).
- Roles are admin / staff / student, held in their own table so no account can raise its own role.

## In progress
- [ ] Employee invitations, roles and permissions screens for the admin dashboard.
- [ ] Connect shop, projects and academy pages to real database records.

## Ready to do
- [ ] Publish the site (not published yet).
- [ ] Replace the header search box with a real product search once products exist.
- [ ] Wire the cart icon in the header to whatever the cart becomes.

## Current state
- 19 pages live, including login, sign-up, reset password, staff login, admin and staff dashboards.
- Sign-in, roles and the contact form are connected to the owner's Supabase project.
- Catalogue structure is still static in src/lib/catalog.ts — no products, prices or stock yet.
- English and Swahili switch from the header.
