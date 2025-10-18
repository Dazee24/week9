// === WAR CARD GAME ===
// Two players draw cards from a shuffled deck
// Higher card wins the round and earns a point
// Most points after all cards are played wins

// === Deck Class ===
// Responsible for creating and shuffling a standard 52-card deck
class Deck {
    constructor() {
        this.deck = [];  // Array to store all cards in the deck
        this.ranks = ["Ace", "2", "3", "4", "5", "6", "7", "8", "9", "10", "Jack", "Queen", "King"];
        this.suits = ["Hearts", "Diamonds", "Clubs", "Spades"];
    }

    // Creates a full deck by combining each suit with each rank
    createDeck() {
        for (let i = 0; i < this.suits.length; i++) {
            for (let j = 0; j < this.ranks.length; j++) {
                let card = {
                    name: `${this.ranks[j]} of ${this.suits[i]}`, // e.g., "King of Hearts"
                    value: j + 1 // Value used to compare cards (Ace = 1, ..., King = 13)
                };
                this.deck.push(card);
            }
        }
    }

    // Randomizes the order of cards using Fisher-Yates shuffle
    shuffleDeck() {
        for (let i = this.deck.length - 1; i > 0; i--) {
            let j = Math.floor(Math.random() * (i + 1));
            [this.deck[i], this.deck[j]] = [this.deck[j], this.deck[i]];
        }
    }
}

// === Game Class ===
// Manages the game logic, players, and gameplay flow
class Game {
    constructor() {
        // Define player objects with name, score, and hand of cards
        this.player1 = {
            name: 'Player 1',
            score: 0,
            hand: []
        };
        this.player2 = {
            name: 'Player 2',
            score: 0,
            hand: []
        };
    }

    // Main method to run the game
    playGame() {
        // Step 1: Create and shuffle the deck
        const deck = new Deck();         // Instantiate deck
        deck.createDeck();               // Build 52-card deck
        deck.shuffleDeck();              // Shuffle it

        // Step 2: Deal the cards equally to both players
        while (deck.deck.length !== 0) {
            this.player1.hand.push(deck.deck.shift());  // Deal one card to Player 1
            this.player2.hand.push(deck.deck.shift());  // Deal one card to Player 2
        }

        // Step 3: Play one round for each card
        for (let i = 0; i < this.player1.hand.length; i++) {
            const card1 = this.player1.hand[i];
            const card2 = this.player2.hand[i];

            // Compare card values and award points
            if (card1.value > card2.value) {
                this.player1.score++;
                console.log(`
                P1 Card: ${card1.name}
                P2 Card: ${card2.name}
                Player 1 wins this round!
                Score: P1 = ${this.player1.score}, P2 = ${this.player2.score}
                `);
            } else if (card2.value > card1.value) {
                this.player2.score++;
                console.log(`
                P1 Card: ${card1.name}
                P2 Card: ${card2.name}
                Player 2 wins this round!
                Score: P1 = ${this.player1.score}, P2 = ${this.player2.score}
                `);
            } else {
                // Tie: no points awarded
                console.log(`
                P1 Card: ${card1.name}
                P2 Card: ${card2.name}
                It's a tie! No points awarded.
                Score: P1 = ${this.player1.score}, P2 = ${this.player2.score}
                `);
            }
        }

        // Step 4: Determine and display final winner
        if (this.player1.score > this.player2.score) {
            console.log('🎉 Player 1 wins the game!');
        } else if (this.player2.score > this.player1.score) {
            console.log('🎉 Player 2 wins the game!');
        } else {
            console.log('🤝 The game ends in a tie!');
        }
    }
}

// === Start the Game ===
const game = new Game();
game.playGame();
