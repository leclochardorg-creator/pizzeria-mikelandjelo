# 🚀 Deployment Guide

## Pre nego što pošalješ klijentu

### 1. Lokalni Test ✅

```bash
npm install
npm run dev
```

Proveri:
- ✅ Sve sekcije se učitavaju
- ✅ Animacije rade
- ✅ Click-to-call dugmad funkcionišu
- ✅ Tab sistem u meniju radi
- ✅ Carousel pizze radi
- ✅ Sve slike se prikazuju

### 2. Mobile Test 📱

```bash
# Proveri IP
ipconfig  # Windows
ifconfig  # Mac/Linux

# Na telefonu otvori
http://192.168.X.X:3000
```

Proveri:
- ✅ Responsive layout
- ✅ Touchable elements
- ✅ Scroll performance
- ✅ Images load properly

### 3. Production Build Test

```bash
npm run build
npm start
```

Proveri da nema grešaka tokom build-a.

## Deploy na Vercel (Besplatno!)

### Opcija A: Vercel Dashboard (Najlakše)

1. **Kreiraj GitHub Repo**
   ```bash
   git init
   git add .
   git commit -m "Pizzeria Mikelandjelo website v2"
   git branch -M main
   git remote add origin https://github.com/USERNAME/pizzeria-mikelandjelo.git
   git push -u origin main
   ```

2. **Vercel Deploy**
   - Idi na [vercel.com](https://vercel.com)
   - Sign in sa GitHub
   - Klikni "New Project"
   - Import GitHub repo
   - Klikni "Deploy"
   - ✅ GOTOVO!

3. **Dobićeš URL**
   ```
   https://pizzeria-mikelandjelo.vercel.app
   ```

### Opcija B: Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
```

## Custom Domain (Opciono)

Ako klijent ima domen (npr. pizzeriamikelandjelo.rs):

1. U Vercel dashboard → Settings → Domains
2. Dodaj custom domain
3. Update DNS records kod registrara:
   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

## Environment Variables

Trenutno nisu potrebne! Ali ako budeš dodavao API keys:

1. Vercel Dashboard → Settings → Environment Variables
2. Dodaj KEY=VALUE
3. Redeploy

## Auto Deploy Setup ✨

Nakon prvog deploya, svaki `git push` automatski deploya!

```bash
# Promeni nešto
git add .
git commit -m "Update menu prices"
git push

# Vercel automatski deploya! 🚀
```

## Presentation za Klijenta 📊

Pošalji klijentu:

1. **Live URL:** https://pizzeria-mikelandjelo.vercel.app
2. **Screenshots:**
   - Desktop view
   - Mobile view (iPhone/Android)
   - Tablet view
3. **Features List:**
   - ✅ Full responsive design
   - ✅ Click-to-call integration
   - ✅ Instagram link
   - ✅ Interactive menu
   - ✅ Pizza carousel
   - ✅ Smooth animations
   - ✅ SEO optimized
   - ✅ Fast loading

## Maintenance

### Update Cene
1. Edit `components/Menu.js`
2. Commit & push
3. Auto deploy!

### Update Radno Vreme
1. Edit `components/Contact.js`
2. Commit & push
3. Auto deploy!

### Dodaj Nove Pizze
1. Edit `components/Menu.js` i `components/SignaturePizzas.js`
2. Commit & push
3. Auto deploy!

## Troubleshooting

### Build Error
```bash
# Clear cache
rm -rf .next
npm run build
```

### Image Not Loading
- Check image URL
- Check Next.js config (next.config.js)
- Make sure domain is in remotePatterns

### Deployment Failed
- Check build logs in Vercel dashboard
- Fix errors locally first
- Push again

---

**Pro Tip:** Napravi `staging` branch za testiranje pre nego šalješ na production!
