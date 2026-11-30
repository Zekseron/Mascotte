# Cronologia delle versioni

Tutte le versioni di Mascotte, dalla più recente. Ogni versione ha la sua pagina con i pacchetti nelle [release di GitHub](https://github.com/Zekseron/Mascotte/releases). Fino alla 0.10.2 Mac e Windows a volte sono uscite in momenti diversi: accanto a ogni versione è indicato per quali sistemi è disponibile.

## Non ancora rilasciato

- Nessuna modifica dopo la 0.10.3.

## 0.10.3 — in preparazione · Windows e Mac

- **Invio diretto a Codex e Claude.** Premendo Invio il messaggio parte subito, senza finestra di conferma, anche con un fotogramma allegato e in modalità Agente. Solo il secondo parere mostra prima cosa partirebbe.
- **Colori di Luma più precisi.** Corrette le zone che non prendevano il colore scelto o lo prendevano sbagliato: braccio alzato in `celebrate`, manica in `working`, spalla, colletto e bretella in `reading` e `writing`, onde sonore e capelli dietro la spalla in `listening`, lente e mano in `look`, bordo esterno della figura. Tolti quattro riquadri bianchi nelle pose sedute.
- **Viso di Luma in `writing`.** Occhi uguali a quelli di `reading`: iridi della giusta grandezza e viso allineato alla testa.

## 0.10.2 — 26 novembre 2026 · Windows e Mac

- **Porta degli eventi occupata.** Se un altro programma usa già la porta 8766, Mascotte ne sceglie un'altra (8767, 8768 o una libera indicata dal sistema) e gli hook la trovano da soli.
- **Diagnostica più chiara** sulla porta usata e sul programma che occupa la 8766.
- Su Windows arrivano anche il fumetto, le sveglie nel fumetto e la Diagnostica delle versioni 0.10.0 e 0.10.1.

## 0.10.1 — 25 novembre 2026 · Mac

- **Diagnostica** (Impostazioni → Diagnostica → Controlla): notifiche, firma, permessi, hook, accessi a Claude e Codex, con «Come si fa» e la guida [PROBLEMI.md](PROBLEMI.md). «Copia resoconto» prepara un testo con soli esiti.
- **Nessun avviso perso:** se una notifica di sistema non parte, il promemoria arriva nel fumetto o nella chat.
- **Avvisi di Claude e Codex nel fumetto** (facoltativi): fine turno e attesa, distinti per sessione.

## 0.10.0 — 24 novembre 2026 · Mac

- **Fumetto della mascotte** per promemoria, sveglie e conferme, al posto delle notifiche di sistema.
- **Sveglia dal fumetto** con «Ferma» e «Rimanda 5 minuti».
- Scelta fra fumetto e notifiche di sistema in Impostazioni → Sveglie e promemoria.

## 0.9.9 — 19 novembre 2026 · Windows e Mac

- **Registro locale degli errori** (`errori.log`), senza testi personali, che resta sul computer.
- Conferma di aggiornamento più precisa, estrazione ZIP più affidabile su Windows (anche da PowerShell 7), chiusura più pulita.
- Codice principale riorganizzato in parti più piccole, senza cambiare il comportamento.

## 0.9.8 — 18 novembre 2026 · Windows e Mac

- **Windows recupera le funzioni Mac dalla 0.9.3:** «apri …» per app, cartelle e file e colori delle mascotte.
- **Colori di Luma:** colletto, giacca intera, polsini, borsa e cintura corretti.

## 0.9.7 — 16 novembre 2026 · Mac

- Colori di Luma: ciocche della testa nelle pose sedute, pieghe e ombre visibili anche con colori molto saturi.

## 0.9.6 — 16 novembre 2026 · Mac

- Colori di Luma: maniche, polsini, cintura, borsa, bocca, collo e dita nella parte giusta; libro, blocco e meccanismo restano del loro colore.

## 0.9.5 — 16 novembre 2026 · Mac

- **Colori delle mascotte** in Impostazioni → Mascotte → Colori, per Luma, Rosso e le mascotte personali con mappa delle parti.
- Tolti i riquadri bianchi di Luma seduta.

## 0.9.4 — 16 novembre 2026 · Mac

- «apri …» trova anche le app web installate dal browser; con Codex o Claude, se non trova nulla lo dice Mascotte invece di passare la richiesta al servizio.

## 0.9.3 — 16 novembre 2026 · Mac

- **«apri …» per app, cartelle e file** con qualsiasi IA scelta, gestito sul computer senza inviare la richiesta a Codex o Claude. Programmi, installer e script non vengono mai aperti.

## 0.9.2 — 11 novembre 2026 · Windows e Mac

- Chat vuota con saluto ed esempi cliccabili; la chat ricorda posizione e dimensioni; Esc torna alla chat.
- Anteprima della finestra prima di osservarla e miniatura dal vivo durante l'osservazione.

## 0.9.1 — 9 novembre 2026 · Windows e Mac

- **Feedback e suggerimenti** dalle Impostazioni, in italiano o inglese.
- Versione e revisione della build in Impostazioni → Aggiornamenti.
- Il controllo aggiornamenti cerca il pacchetto del sistema in uso anche quando l'ultima release riguarda l'altra piattaforma.

## 0.9.0 — 7 novembre 2026 · Windows e Mac

- Prima release pubblica: mascotte animata che reagisce a Claude Code e Codex, micro chat con Codex, Claude e IA locale, note, promemoria e sveglie, cartelle visibili, osservazione di una finestra, hook, aggiornamenti dall'app.
- Anteprima della **modalità Agente** per Codex e Claude ([AGENTI.md](AGENTI.md)).
