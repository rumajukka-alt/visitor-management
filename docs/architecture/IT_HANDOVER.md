<!--
--------------------------------
Visitor Management System
Version 0.1.7
File: IT_HANDOVER.md
Copyright: BigJ @2026
--------------------------------
-->

# Visitor Management System – luovutus yrityksen IT:lle

## Käyttötarkoitus

Vierailijakioski, NDA:n hyväksyntä ja sähköinen allekirjoitus sekä kevyt
isäntäportaali. Debian 13 -palvelin ajaa FastAPI-backendiä ja Nginxiä.
Tietokanta on yrityksen ylläpitämä PostgreSQL, ei sovelluksen mukana tuleva
PostgreSQL-palvelin.

## Paketin sisältö

ZIP toimitetaan lähdekoodivarastosta komennolla
`.\install\create-it-package.ps1`. Se sisältää:

- FastAPI-backendin ja Python-riippuvuudet
- Alembic-migraatiot ja niiden käyttämät SQL-skeemat
- valmiit kioskin ja isäntäportaalin web-rakennelmat
- käyttöliittymien lähdekoodit uudelleenrakennusta varten
- Debian/systemd- ja Nginx-asetukset sekä asennusohjeet

ZIP ei sisällä yrityksen tunnuksia, `.env`-tiedostoja, Git-historiaa,
Node/Pythonin kehitysriippuvuuksia eikä testitietoja.

## Palvelin ja verkkoyhteydet

- Käyttöjärjestelmä: Debian 13
- Python 3 ja `python3-venv`; Nginx
- FastAPI kuuntelee vain osoitteessa `127.0.0.1:8000`
- Nginx palvelee kioskia ja isäntäportaalia sekä välittää `/api/`-pyynnöt
  FastAPIlle
- Käyttäjäselaimet tarvitsevat HTTPS-yhteyden yrityksen DNS-nimiin
- Sovelluspalvelimelta tarvitaan verkkoyhteys PostgreSQL-palvelimeen
  TCP-portissa 5432 (tai DBA:n ilmoittamassa portissa)

IT toimittaa DNS-nimet, TLS-varmenteen ja sallitut palomuurisäännöt. Nginx-
mallit ovat aluksi HTTP-konfiguraatioita; TLS pitää ottaa käyttöön yrityksen
hyväksymällä tavalla ennen tuotantokäyttöä.

## Tietokanta ja skeema

Suositeltu tietokanta on sovellukselle varattu `"Visitor_Management"` ja
käyttäjä `visitor_app`. DBA luo ensin tietokannan ja käyttäjän sekä antaa
käyttäjälle oikeuden luoda sovelluksen taulut `public`-skeemaan. Sovelluksen
Alembic-migraatiot luovat varsinaisen skeeman (`0001`–`0004`) ja alkutiedot.
Ne luovat myös PostgreSQLin `pgcrypto`-laajennuksen, ellei DBA asenna sitä
valmiiksi. Lisätiedot ja komennot ovat [asennusohjeessa](../INSTALL.md).

Yhteystiedot asetetaan palvelimella tiedostoon
`/etc/visitor-management/visitor-management.env`:

```env
DB_HOST=postgres.company.local
DB_PORT=5432
DB_NAME=Visitor_Management
DB_USER=visitor_app
DB_PASSWORD=<salainen>
VISITOR_RETENTION_DAYS=365
```

`VISITOR_RETENTION_DAYS` määrittää allekirjoituksesta laskettavan
henkilötietojen säilytysajan päivinä. Oletusarvo on 365 päivää; vanhentuneet
vierailijatiedot anonymisoidaan palvelun käynnistyessä ja sen jälkeen
vuorokauden välein.

Migraatiot ajetaan asennuspaketin `install/run-migrations.sh`-skriptillä
ennen systemd-palvelun käynnistämistä. Sovellus käyttää samaa tunnusta
migraatioissa ja normaalissa ajossa; nykyinen toteutus edellyttää siksi
taulujen luontioikeutta. Erillistä vain luku-/kirjoitusoikeuksin ajettavaa
runtime-tunnusta ei tällä hetkellä tueta.

DBA vastaa varmistuksista, palautusharjoituksista, valvonnasta ja tietojen
säilytyksestä. Tietokanta sisältää vierailijoiden henkilötietoja sekä
allekirjoituskuvia.

## Ennen tuotantokäyttöä

- Korvaa migraation mukana tuleva esimerkin NDA hyväksytyllä yrityksen
  tekstillä.
- Lisää yrityksen isännät; niitä ei luoda automaattisesti.
- Varmista HTTPS, tietokantayhteys, varmistukset ja käyttörajaus.
- Testaa vierailijan rekisteröinti, NDA, allekirjoitus, uloskirjaus sekä
  isäntäportaalin tiedot.

## Tärkeä rajoite

Sovelluksessa ei ole tunnistautumista eikä käyttöoikeuksien hallintaa.
Isäntäportaali näyttää henkilötietoja ja allekirjoitustietoja. Nykyistä
versiota saa käyttää vain rajatussa, yrityksen hyväksymässä sisäverkossa;
sitä ei pidä julkaista internetiin. HTTPS ei korvaa puuttuvaa
tunnistautumista.

Versio: 0.1.7
