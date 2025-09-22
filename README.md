---
author: Lektion 1
date: MMMM dd, YYYY
paging: "%d / %d"
---

# Lektion 1

## Agenda

1. Introduktion
   1. Kursplan
   2. Omniway (planering, uppgifter, dokument)
   3. Frågeformulär
   4. GitHub organisation
2. Introduktion till React Native
3. Introduktion till TypeScript
4. Quiz frågor
5. Övning med handledning

---

# Introduktion till mobilutveckling

- Att bygga applikationer för mobiltelefoner
- Olika mobiler har olika storlekar
- Olika mobiler har olika operativsystem
- I mobil har vi tillgång till GPS och andra verktyg
- Exempel på mobil appar: Instagram, BankID, YouTube

---

# Introduktion till React Native

- Det är som React men för mobilutveckling
- Liknar vanlig React för det mesta
- Har vissa undantag för exempelvis HTML och CSS
- Sparar enormt med tid: en app -> flera mobiler

---

# Introduktion till Expo

- Ramverk för att snabbt komma igång och utveckla appar
- Kommer med många verktyg för snabbare utveckling
- Kommer med en app för att utveckla direkt mot mobil
- Har mycket och tydlig dokumentation ([https://docs.expo.dev](https://docs.expo.dev))

---

# Installation av Expo och nytt projekt

Expo är byggt på NodeJS:

```bash
# 1. Installera NodeJS
# 2. Installera npm (kommer med NodeJS)
# 3. Installera Expo CLI
npm install -g @expo/cli
# 4 Skapa en ny blank app
npx create-expo-app my-app --template blank-typescript
# 5. Navigera och starta app
cd my-app && npx expo start
```

---

# Introduktion till Expo i mobilen

Expo fungerar i webben för enkel utveckling. För realistisk utveckling finns det också för mobil.

1. Ladda ned Expo Go på iOS och Android
2. Skanna QR kod som visas i terminalen med kameran
3. Öppna upp projektet i appen och börja utveckla
4. Du kan behöva skapa ett Expo konto

---

# Quiz frågor

1. Vad är Expo Go?
2. Nämn en stor fördel med React Native
3. Vad är TypeScript?
4. Vad är syftet med TypeScript?
5. Vad är syntaxen för TypeScript variabler?
6. Hur fungerar styling i React Native?
7. Vad är React Native's primära layout teknik?

---

# Quiz svar

1. En mobilapplikation som kan användas som en live-server för React Native utveckling
2. Skriv koden en gång, kompilera till alla operativsystem
3. Ett superset av JavaScript som tillägger static-typing
4. Att hjälpa utvecklare hitta fel och skapa tydligare kod
5. `let variable: datatype = value`
6. React Native använder inline-styling och StyleSheet.create()
7. Flexbox
