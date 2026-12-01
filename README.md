# electrical-cars-uk-frontend
> Link do repozytorium zawierającego [backend](https://github.com/RexTi71/electrical-cars-uk-backend).
---
## Wymagania
- Node.js + npm.
- Uruchomiony backend (adres API jest skonfigurowany w `src/environments/environment.ts`).
---
## Uruchomienie lokalne
1. Zainstaluj zależności:
   ```bash
   npm install
   ```
2. Uruchom aplikację:  
   ```bash
   npm start
   ```
3. Aplikacja będzie dostępna pod adresem `http://localhost:4200/`.
---
## Najważniejsze decyzje

- **Rezerwowanie poprzez emaila** - zrezygnowałem z systemu logowania, żeby maksymalnie uprościć korzystanie z aplikacji. Wiąże się to z tym, że dostęp do listy rezerwacji nie jest chroniony hasłem i wystarcza sam adres e-mail (znając adres e-mail innej osoby, można podejrzeć i anulować jej rezerwacje).
- **Centralizacja adresu API w environment.ts** - łatwa zmiana środowiska bez modyfikowania zmiennych w kilku serwisach.
- **Użycie frameworka `Tailwind CSS`** - aby przyspieszyć proces projektowania layoutu strony.

---
## Dodatki
- Jasny i ciemny motyw
- Responsywny layout dla różnych szerokości ekranów.
- Globalny interceptor obsługujący blędy przy zapytaniach do backendu.
- Automatyczne testy (CI) na GitHub.
---
## Testy
Testy na froncie napisałem dla miejsc z logiką, w której łatwo o cichy błąd lub złą rezerwację:
- **Formularz rezerwacji** - logika dostępności godzin i walidacji formularza jest kluczowa dla rezerwacji, a pomyłka przy nakładaniu terminów prowadzi do błędnych slotów albo niepotrzebnych zapytań do backendu.
- **DateTimeFmtPipe** - konwersja stref czasowych i obsługa pustych wartości łatwo potrafią dać zły wynik bez rzucenia błędu, przez co użytkownik widziałby błędną godzinę.
