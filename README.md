# radekjerman.cz

Web Radka Jermana – grafický designér (identita, obaly, digitální design).

## Struktura

```
index.html                       web (jeden soubor, vše vložené uvnitř)
CNAME                            vlastní doména pro GitHub Pages (radekjerman.cz)
robots.txt, sitemap.xml          SEO
nahledovky/
  nahledovka_web.png / .svg      náhled pro sdílení webu (og:image), tmavá, bílé logo
  nahledovka_portfolio.png / .svg  náhled portfolia, bílá, tmavé logo
```

## Nasazení (GitHub Pages)

1. Nahraj **obsah** této složky do kořene repozitáře (ne samotný zip).
2. Repozitář → Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)`.
3. Custom domain: `radekjerman.cz` (soubor `CNAME` už to nastavuje), zapni *Enforce HTTPS*.
4. DNS u registrátora: A záznamy na `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.

Náhled při sdílení odkazuje na `https://radekjerman.cz/nahledovky/nahledovka_web.png`.
