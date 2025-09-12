@echo off
cd "C:\Users\janha\health project\hfp-healthgram"
git pull origin dev
pnpm install
pnpm build
pm2 restart hfp-healthgram
