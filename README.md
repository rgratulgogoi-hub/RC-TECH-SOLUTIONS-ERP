# RC TECH SOLUTIONS ERP

A responsive, GitHub Pages-ready UI prototype for RC Tech Solutions ERP.

## What is included
- Responsive desktop and mobile navigation
- Dashboard with sample operational metrics and activity
- 15 ERP module navigation entries
- Sample data tables for service jobs, assignments, billing, inventory, CRM, AMC, purchase/sales, feedback, HR, accounting, warranty, assets, reports, users and branches
- Table filtering and CSV export for the displayed sample datasets
- PostgreSQL starter schema at `database/schema.sql`

## Important prototype limits
This is a front-end prototype. It does not connect to a database, authenticate users, store real records, send messages, generate legally valid GST invoices, or run payroll. All visible records are fictional sample data. No button is presented as a live backend operation.

## Publish on GitHub Pages (free)
1. Create a GitHub account if needed.
2. Create a new public repository, for example `rc-tech-solutions-erp`.
3. Upload `index.html`, `styles.css`, `app.js`, and the `database` folder.
4. In repository Settings → Pages, select Deploy from a branch.
5. Choose `main` and `/ (root)`, then Save.
6. GitHub will provide the published URL. No paid service is required for a public repository under standard GitHub Pages usage.

Do not put passwords, customer personal data, API keys, or confidential company information in this public repository.

## Suggested production architecture
- Frontend: React or the current static UI upgraded to a component-based app.
- Database: PostgreSQL.
- Backend/API: authenticated server-side API with validation and audit logging.
- Authentication: secure session-based login; never store plain-text passwords.
- Authorization: role- and branch-scoped access policies.
- Files: private object storage for invoices, job photos and documents.
- Backups: scheduled encrypted database backups.

A free-tier backend may have usage limits and can change its terms. Do not connect or deploy any paid service without explicit approval.

## Development phases
1. Approve UI and module workflows.
2. Finalize database entities, fields, relationships and access rules.
3. Implement authentication, branch/role permissions and audit logs.
4. Build service jobsheets and technician assignment first.
5. Add GST/non-GST billing, inventory and purchase/sales.
6. Add CRM, AMC, warranty and customer feedback.
7. Add accounting, HR/payroll, assets and reports.
8. Test calculations, permissions, mobile layout, backups and recovery.
9. Deploy only after explicit approval.

## Before production
GST invoice numbering, tax calculation, accounting rules, payroll, retention, privacy and access controls must be reviewed against the company's actual requirements and applicable Indian rules.
