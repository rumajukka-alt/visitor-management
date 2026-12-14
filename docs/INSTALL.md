<!--
--------------------------------
Visitor Management System
Version 0.1.7
File: INSTALL.md
Copyright: BigJ @2026
--------------------------------
-->

# Visitor Management System – asennus Debian 13:lle

Tämä ohje koskee palvelinta, jossa sovellus käyttää yrityksen ylläpitämää
PostgreSQL-palvelinta. Sovellus ei luo yrityksen PostgreSQL-palvelinta eikä
tietokantaa: IT luo tyhjän tietokannan ja sovelluksen käyttäjän, minkä jälkeen
Alembic-migraatiot luovat sovelluksen taulut ja alkutiedot.

## Sisältö ja edellytykset

Asennuspaketti sisältää backendin, tietokantamigraatiot, nginx-asetusten
mallit sekä valmiiksi käännetyt käyttöliittymät. Kohdepalvelimella ei tarvita
Node.js:ää eikä Git:iä.

Tarvitaan:

- Debian 13 ja sudo-oikeudet
- yhteys yrityksen PostgreSQL-palvelimeen portissa 5432 (tai IT:n ilmoittamassa portissa)
- yrityksen DNS-nimet ja TLS-varmenne molemmille käyttöliittymille
- PostgreSQL-tietokanta ja tunnus, joilla migraatiot voivat luoda taulut

## 1. PostgreSQL-valmistelu (yrityksen IT/DBA)

Suositeltu ratkaisu on sovellukselle varattu tietokanta `Visitor_Management`
ja käyttäjä `visitor_app`. Nimi on kirjainkoon suhteen tarkka, joten
PostgreSQLissä tietokanta luodaan lainausmerkeissä.

DBA luo roolin ja tyhjän tietokannan esimerkiksi seuraavasti (vaihda
salasanapaikkamerkki ennen komentojen suorittamista):

```sql
CREATE ROLE visitor_app LOGIN PASSWORD '<DBA:n luoma vahva salasana>';
CREATE DATABASE "Visitor_Management"
    OWNER visitor_app
    ENCODING 'UTF8';
```

Komennot suoritetaan erillisinä komentoina, ei transaktion sisällä.
Migraatio käyttää PostgreSQLin `pgcrypto`-laajennusta UUID-tunnisteisiin.
Jos sovellustunnuksella ei ole oikeutta asentaa laajennusta, DBA asentaa sen
tietokantaan:

```sql
\connect "Visitor_Management"
CREATE EXTENSION IF NOT EXISTS pgcrypto;
```

Jos tietokanta on jo olemassa tai sitä jaetaan muiden sovellusten kanssa,
DBA:n tulee erikseen rajata käyttöoikeudet ja varmistaa `public`-skeeman
luontioikeudet. Sovelluksen nykyinen migraatio luo taulut `public`-skeemaan;
se käyttää samaa tunnusta sekä migraatioihin että sovelluksen ajoon.

## 2. Palvelimen valmistelu ja paketin purku

Pura ZIP turvalliseen väliaikaiseen kansioon palvelimella. Paketin juuren
tulee sisältää `install/`, `backend/`, `database/` ja `apps/`-hakemistot.

```sh
sudo apt update
sudo apt install -y python3 python3-venv nginx
sudo bash install/install-debian13.sh
```

Asennusskripti asentaa ohjelman hakemistoon `/opt/visitor-management`,
käyttöliittymät Nginxille, luo erillisen `visitor`-palvelutunnuksen sekä
virtuaaliympäristön ja systemd-palvelumäärityksen. Se ei käynnistä palvelua
eikä muuta PostgreSQL-palvelinta.

## 3. Tietokantayhteyden määritys ja migraatiot

Muokkaa palvelimella root-oikeuksin tiedostoa
`/etc/visitor-management/visitor-management.env`:

```sh
sudoedit /etc/visitor-management/visitor-management.env
```

Täytä DBA:n antamat arvot:

```env
DB_HOST=postgres.company.local
DB_PORT=5432
DB_NAME=Visitor_Management
DB_USER=visitor_app
DB_PASSWORD=<DBA:n luoma vahva salasana>
VISITOR_RETENTION_DAYS=365
```

`VISITOR_RETENTION_DAYS` määrittää, kuinka monen päivän kuluttua
allekirjoituksesta kävijän nimi, yritys, yhteystiedot, allekirjoituskuva ja
allekirjoitukseen liittyvä IP-osoite anonymisoidaan. Oletusarvo on 365 päivää.
Kehitysympäristössä voit asettaa arvoksi `2` testataksesi anonymisointia.
Palvelu tarkistaa vanhentuneet tiedot käynnistyessään ja sen jälkeen
vuorokauden välein; muutoksen jälkeen palvelu pitää käynnistää uudelleen.

Pidä salasanassa shell- ja systemd-yhteensopiva merkistö (esimerkiksi
kirjaimet, numerot, `_` ja `-`), älä tallenna sitä lähdekoodiin tai lähetä
suojaamattomassa sähköpostissa. Ympäristötiedoston oikeudet asetetaan
asennuksessa vain rootin ja `visitor`-ryhmän luettaviksi.

Tarkista, että palvelimelta on tietokantayhteys ja aja migraatiot ennen
palvelun käynnistämistä:

```sh
sudo bash /opt/visitor-management/install/run-migrations.sh
```

Migraatiot luovat sovelluksen taulut ja esimerkin NDA-sisällön. Esimerkin NDA
ei ole hyväksytty yrityksen sopimusteksti; korvaa se hyväksytyillä
suomen-, englannin- ja ruotsinkielisillä teksteillä ja lisää isäntien tiedot
ennen tuotantokäyttöä. Sovellus ei lisää yrityksen isäntiä automaattisesti.

## 4. Nginx, DNS ja HTTPS

Muokkaa tiedostoista
`/opt/visitor-management/infrastructure/nginx/visitor-management.conf` ja
`host-portal.conf` yrityksen oikeat DNS-nimet ja varmista, että TLS päätetään
joko Nginxissä tai yrityksen hyväksymässä edessä olevassa käänteisessä
välityspalvelimessa. Nykyiset mallit kuuntelevat HTTP-porttia 80; ne eivät
itsessään ota HTTPS:ää käyttöön.

Kun DNS ja TLS-asetukset ovat valmiit, asenna Nginx-mallit:

```sh
cd /opt/visitor-management
sudo bash install/install-nginx.sh
```

Varmista, että reitit `/api/...` välitetään paikalliseen FastAPI-palveluun
osoitteessa `127.0.0.1:8000`. Nginx-malli poistaa `/api/`-etuliitteen
välityksessä, mikä vastaa backendin reittejä.

## 5. Palvelun käynnistys ja tarkistus

```sh
sudo systemctl daemon-reload
sudo systemctl enable --now visitor-management
sudo systemctl status visitor-management
curl http://127.0.0.1:8000/
```

Lokit:

```sh
sudo journalctl -u visitor-management -n 100 --no-pager
```

Tarkista lisäksi yrityksen DNS-nimillä, että kiosk, isäntäportaali ja API
toimivat HTTPS:n kautta. Tee hyväksymistestaus kioskilla ja varmista
PostgreSQListä, että vierailu ja allekirjoitus tallentuvat.

## Turvallisuus ja tuotantoon siirtyminen

Nykyisessä sovelluksessa ei ole käyttäjän tunnistautumista eikä
käyttöoikeuksien hallintaa. Isäntäportaali sisältää henkilötietoja ja
allekirjoitustietoja. Rajaa käyttö vain yrityksen hyväksyttyyn verkkoon ja
älä julkaise palvelua internetiin ennen erillistä tunnistautumisratkaisua ja
turvallisuusarviointia. Käytä HTTPS:ää, valvo lokeja ja sopikaa DBA:n kanssa
tietokannan varmistuksista sekä tietojen säilytysajasta.

Päivityksessä ota ensin tietokannasta varmistus, asenna uusi paketti ja aja
`run-migrations.sh` ennen palvelun uudelleenkäynnistystä. Älä poista tai
ylikirjoita ympäristötiedostoa päivityksen yhteydessä.

## ZIP-paketin luominen Windowsissa

Lähdekoodivarastossa suorita PowerShellissä:

```powershell
.\install\create-it-package.ps1
```

Skripti rakentaa molemmat käyttöliittymät ja luo ZIP-tiedoston kansioon
`releases/`. Se ei sisällytä `.env`-tiedostoja, Git-tietoja,
`node_modules`-hakemistoja eikä testiaineistoa. Tarkista silti paketti ja
sen sisältö ennen toimittamista yrityksen IT:lle.
