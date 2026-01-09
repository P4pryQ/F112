# Nazwa projektu
Opinie hotelów

## Opis projektu
Projekt to aplikacja służąca do zarządzania opiniami o hotelach. Umożliwia przeglądanie, dodawanie, edytowanie i sortowanie opinii, a także filtrowanie ich według różnych kryteriów. Projekt z użyciem Express i MongoDB.

## Funkcjonalności 
- dodawanie opinii
- usuwanie opinii
- przeglądanie opinii
- edytowanie opinii
- sortowanie opinii
- filtrowanie opinii 

## Instrukcja instalacji i uruchomienia
- pobierz projekt
- przejdź do katalogu projektu
- zainicjalizuj projekt - npm init -y
- zainstaluj zależności - npm install express, npm install mongodb, npm install ejs
- zainstaluj Docker
- uruchom Mongo - docker run -d -p 27017:27017 --name mongo mongo:7
- uruchom projekt - npm start

## EndPointy
- GET    /
- GET    /opinions
- GET    /add
- POST   /add
- POST   /delete/:id
- GET    /edit/:id
- POST   /edit/:id
- GET    /preview/:id


## Technologie
- Node.js
- Express
- MongoDB
- Docker
- ejs

## Licencja
Projekt jest udostępniony na licencji MIT.

MIT License

Copyright (c) 2025 Patryk Jencki

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## Autorzy
Jencki Patryk