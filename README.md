# Aura & Ink Fullstack A to Z
Angular 19 + Express + Neon Postgres + Cloudinary + Razorpay
1 Neon: neon.tech project, DATABASE_URL copy
2 Cloudinary: dashboard keys
3 Razorpay: test keys
Backend: cd backend; cp .env.example .env; npm i; npm run dev (4000, tables auto-create+seed)
Frontend: cd frontend; npm i; npm start (4200)
Admin: footer Studio Login, password ADMIN_PASSWORD default studio2026
Deploy backend Render/Railway, frontend Vercel/Netlify. environment.ts me apiUrl backend URL, .env FRONTEND_URL frontend URL.
Admin controls: products+Cloudinary photo+price, content, testimonials, orders, inquiries.


## Angular Version
Frontend Angular 19.2 par hai (Node 18.19+ / 20+ chahiye). Check: npx ng version
Agar purana node_modules hai to delete karke fresh npm install karo.
