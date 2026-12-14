<!--
--------------------------------
Visitor Management System
Version 0.1.7
File: PRODUCTION_ARCHITECTURE_DEBIAN13.md
Copyright: BigJ @2026
--------------------------------
-->

# Tuotantoarkkitehtuuri – Debian 13

## Yleiskuva

```text
Vierailijan tabletti ─┐
                      ├─ HTTPS ─> Nginx ─> FastAPI (127.0.0.1:8000)
Isännän selain ───────┘                         │
                                               └─> yrityksen PostgreSQL
```

Nginx palvelee kahta staattista käyttöliittymää ja välittää `/api/`-pyynnöt
FastAPIlle. PostgreSQL on yrityksen erikseen ylläpitämä palvelu. Tämä on
tuotantoon hyväksytty asennustapa; Dockeria ei saa käyttää.

## Komponentit

| Osa | Sijainti | Käyttötarkoitus |
|---|---|---|
| FastAPI | `/opt/visitor-management`, systemd-palvelu `visitor-management` | API ja tietokantatoiminnot |
| Nginx | Debianin paketit, malliasetukset `infrastructure/nginx/` | Staattiset käyttöliittymät ja API-välitys |
| Kioski | `/var/www/visitor-kiosk` | Vierailijoiden käyttöliittymä |
| Isäntäportaali | `/var/www/host-portal` | Vierailu- ja kioskilokitiedot |
| PostgreSQL | Yrityksen DBA:n määrittämä palvelin | Migraatioilla luotavat sovelluksen taulut |

## Vastuut ja yhteydet

Yrityksen IT/DBA luo tyhjän `"Visitor_Management"`-tietokannan,
`visitor_app`-tunnuksen, verkko-oikeudet, DNS:n, TLS:n, varmistukset ja
valvonnan. Asennuspaketin Alembic-migraatiot luovat tietokannan sovelluksen
taulut `public`-skeemaan. Sovelluksen nykyinen toteutus käyttää samaa
tietokantatunnusta migraatioihin ja normaalikäyttöön.

Palomuurissa sallitaan käyttäjiltä HTTPS vain yrityksen määrittelemillä
nimillä. Sovelluspalvelin tarvitsee ulospäin yhteyden vain yrityksen
PostgreSQL-palvelimeen määritellyssä TCP-portissa. FastAPI ei kuuntele
ulkoisessa verkkoliittymässä.

## Käyttöönottovaiheet

1. DBA luo tietokannan, roolin ja tarvittaessa `pgcrypto`-laajennuksen.
2. IT asentaa ZIP-paketin ja määrittää
   `/etc/visitor-management/visitor-management.env`.
3. IT ajaa `install/run-migrations.sh` ja asentaa TLS:llä suojatun Nginx-
   konfiguraation.
4. IT käynnistää systemd-palvelun ja hyväksymistestaa käyttöliittymät sekä
   tietokantaan tallentuvat tiedot.

Yksityiskohtaiset komennot ovat [asennusohjeessa](../INSTALL.md).

## Tuotantorajoitteet

- Sovelluksessa ei ole tunnistautumista tai roolipohjaisia käyttöoikeuksia.
- Migraation NDA on esimerkkiteksti ja isäntätiedot pitää lisätä erikseen.
- Vierailijoiden henkilötietoja ja allekirjoituskuvia sisältävän tietokannan
  varmistukset ja säilytysajat on sovittava ennen käyttöönottoa.
- Sisäverkon käyttörajauksesta ja HTTPS:stä huolimatta sovellusta ei pidä
  julkaista internetiin ennen tunnistautumisen lisäämistä.
