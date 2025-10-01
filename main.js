 let bowling = {
    players: [
        { name: 'Livio', scores: [] },
        { name: 'Paola', scores: [] },
        { name: 'Filippo', scores: [] },
        { name: 'Giuseppe', scores: [] }
    ],

    // 1. Crea 10 punteggi casuali per ogni giocatore
    generaPunteggi: function() {
        this.players.forEach(player => {
            player.scores = []; // reset prima di rigenerare
            for (let i = 0; i < 10; i++) {
                let randomScore = Math.floor(Math.random() * (10 - 1 + 1) + 1);
                player.scores.push(randomScore);
            }
        });
        console.log("Punteggi generati per tutti i giocatori!");
    },

    // 2. Calcola il punteggio finale per ogni giocatore (somma dei 10 tiri)
    calcolaPunteggiFinali: function() {
        this.players.forEach(player => {
            player.finalScore = player.scores.reduce((a, b) => a + b, 0);
        });
        console.log(" Punteggi finali calcolati!");
    },

    // 3. Aggiungi un nuovo giocatore con punteggi casuali
    aggiungiGiocatore: function(nome) {
        let nuovoGiocatore = { name: nome, scores: [] };
        for (let i = 0; i < 10; i++) {
            let randomScore = Math.floor(Math.random() * (10 - 1 + 1) + 1);
            nuovoGiocatore.scores.push(randomScore);
        }
        this.players.push(nuovoGiocatore);
        console.log(`Giocatore ${nome} aggiunto con 10 punteggi casuali.`);
    },

    // 4. Determina il vincitore
    trovaVincitore: function() {
        this.calcolaPunteggiFinali(); // assicuriamoci che i punteggi siano aggiornati
        let vincitore = this.players.reduce((max, player) => 
            (player.finalScore > max.finalScore ? player : max)
        );
        console.log(`🏆 Il vincitore è ${vincitore.name} con ${vincitore.finalScore} punti!`);
    },

    // EXTRA: Classifica finale
    classificaFinale: function() {
        this.calcolaPunteggiFinali();
        let classifica = [...this.players].sort((a, b) => b.finalScore - a.finalScore);
        console.log("Classifica finale:");
        classifica.forEach((p, i) => {
            console.log(`${i + 1}. ${p.name} - ${p.finalScore} punti`);
        });
    }
};

// -----------------
// Esempio di utilizzo
// -----------------
bowling.generaPunteggi();        // Genera i punteggi iniziali
bowling.calcolaPunteggiFinali(); // Calcola i punteggi totali
bowling.classificaFinale();      // Mostra la classifica
bowling.aggiungiGiocatore("Marco"); // Aggiunge un nuovo giocatore
bowling.classificaFinale();      // Classifica aggiornata
bowling.trovaVincitore();        // Mostra il vincitore
