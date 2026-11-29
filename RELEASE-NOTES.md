# Mascotte 0.10.2 — Windows e Mac

Disponibile per **Windows x64** e **Mac Apple Silicon**. Su Windows questa versione porta anche il fumetto con gli avvisi e i promemoria, le sveglie e la Diagnostica introdotti nelle versioni 0.10.0 e 0.10.1.

## Correzione

- **Porta degli eventi occupata da un altro programma.** Per ricevere gli avvisi degli hook di Claude Code e Codex, Mascotte apre una porta solo sul computer, di solito la 8766. Se un altro programma la sta già usando, prima Mascotte non riceveva più gli eventi e la mascotte smetteva di reagire. Ora sceglie da sola un'altra porta: 8767 o 8768, altrimenti una porta libera indicata dal sistema (sempre nell'intervallo 49152–65535, mai porte di servizi come SSH o HTTPS). Gli hook la trovano da soli: non devi fare nulla.
- **Diagnostica più chiara.** In **Impostazioni → Diagnostica**, la voce «Ricezione degli eventi» dice quale porta usa Mascotte e, se la 8766 era occupata, da quale programma. Spiegazione in [PROBLEMI.md](https://github.com/Zekseron/Mascotte/blob/main/PROBLEMI.md#eventi).

## Verifiche

- Test automatici su macOS, Windows e Linux a ogni modifica (355).
- Prove sul Mac: 8766 occupata da un'altra copia di Mascotte (riserva 8767), 8766–8768 tutte occupate (porta scelta dal sistema), avvisi di un hook reale arrivati in entrambi i casi, Diagnostica con il nome del programma che occupa la porta.

- Prove su Windows: ZIP e installer NSIS, aggiornamento locale dalla 0.9.9, fumetto e sveglie, Diagnostica, porta di riserva e avvisi da sessioni reali di Codex e Claude.

## Aggiornamento

- In Mascotte per Windows o Mac, apri **Impostazioni → Controlla aggiornamenti**.
- Su Windows, usa `Mascotte-Setup-0.10.2-x64.exe` oppure estrai tutto lo ZIP `Mascotte-Windows-0.10.2-x64.zip`. [Guida Windows](https://github.com/Zekseron/Mascotte/blob/main/WINDOWS.md)
- Su Mac, scarica `Mascotte-Mac-0.10.2-arm64.zip`, estrailo e sposta `Mascotte.app` in Applicazioni. Il pacchetto usa la firma locale di Mascotte. [Guida all'installazione](https://github.com/Zekseron/Mascotte/blob/main/LEGGIMI.md)
