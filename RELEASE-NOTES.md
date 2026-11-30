# Mascotte 0.10.3 — Windows e Mac

Disponibile per **Windows x64** e **Mac Apple Silicon**. Cosa è cambiato in tutte le versioni: [CHANGELOG.md](https://github.com/Zekseron/Mascotte/blob/main/CHANGELOG.md).

## Novità

- **Invio diretto a Codex e Claude.** Premendo Invio il messaggio parte subito, senza la finestra di conferma, anche con un fotogramma allegato con «Allega fotogramma…» e in modalità Agente. Solo il **secondo parere** mostra ancora prima cosa partirebbe, perché lì scegli a quale servizio mandarlo. Dettagli su cosa viene inviato in [PRIVACY.md](https://github.com/Zekseron/Mascotte/blob/main/PRIVACY.md).

## Correzioni

- **Colori di Luma più precisi.** Zone che non prendevano il colore scelto, o lo prendevano sbagliato, sono state corrette in molte animazioni: braccio alzato mentre festeggia da seduta, manica mentre lavora, spalla, colletto e bretella mentre legge e scrive, onde sonore e capelli dietro la spalla mentre ascolta, lente e mano mentre osserva, sottile bordo arancione attorno alla figura.
- **Riquadri bianchi** tolti in quattro pose sedute (dietro la mano alzata e sopra la spalla).
- **Viso di Luma mentre scrive.** Gli occhi sono ora gli stessi di quando legge: iridi della giusta grandezza e viso allineato alla testa.

## Verifiche

- Test automatici su macOS, Windows e Linux a ogni modifica (355).
- Prove sul Mac: invio diretto con Codex e Claude, colori di Luma con tinte molto diverse dalle originali in tutte le animazioni segnalate, da seduta e in piedi.

## Aggiornamento

- In Mascotte per Windows o Mac, apri **Impostazioni → Controlla aggiornamenti**.
- Su Windows, usa `Mascotte-Setup-0.10.3-x64.exe` oppure estrai tutto lo ZIP `Mascotte-Windows-0.10.3-x64.zip`. [Guida Windows](https://github.com/Zekseron/Mascotte/blob/main/WINDOWS.md)
- Su Mac, scarica `Mascotte-Mac-0.10.3-arm64.zip`, estrailo e sposta `Mascotte.app` in Applicazioni. Il pacchetto usa la firma locale di Mascotte. [Guida all'installazione](https://github.com/Zekseron/Mascotte/blob/main/LEGGIMI.md)
