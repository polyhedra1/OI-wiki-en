author: cutekibry, woruo27, Backl1ght, c-forrest

**Game theory** is a branch of economics that primarily studies the various behaviors produced by individuals with competitive or adversarial natures under specific rules. Game theory focuses on the expected and actual behaviors of individuals in a game and studies their optimal strategies.

In layman's terms, game theory mainly studies how multiple players in a game choose their strategies.

## Basic Concepts

This section will briefly introduce some common concepts in game theory.

### Cooperative/Non-cooperative Games

A **cooperative game** refers to a game in which participants can form coalitions and cooperate with each other. In such games, uncooperative behavior by individuals is often punished by some external mechanism. In contrast, there is no such mechanism in a **non-cooperative game**, so participants either cannot form coalitions or must rely on credible threat mechanisms to maintain cooperation.

Compared to cooperative games, the study of non-cooperative games is more systematic and mature. All games discussed in this article are non-cooperative games.

### Symmetric/Asymmetric Games

In a **symmetric game**, different participants receive the same payoff for taking the same action; that is, the payoff depends only on the action itself, not on the identity of the actor. Games that do not satisfy this condition are called **asymmetric games**.

### Zero-sum/Non-zero-sum Games

Main page: [Zero-sum game](./zero-sum-game.md)

A **zero-sum game** refers to a game where the sum of the payoffs of all participants is always zero, regardless of the actions taken by each party. Typically, zero-sum games involve two participants, in which case one party's gain is necessarily the other's loss. Conversely, **non-zero-sum games** allow for mutual gains or losses among multiple parties, including **positive-sum games** and **negative-sum games**.

### Simultaneous/Sequential Games

In a **simultaneous game**, all participants make decisions simultaneously without knowing the choices of others. For example, Rock-Paper-Scissors is a typical simultaneous game. Such games are often represented by payoff matrices and usually do not involve the concept of time.

In contrast, a **sequential game** is one where participants act in turn. Note that the later actor can at least observe some of the actions of the earlier actors; otherwise, the order would be meaningless. Sequential games are usually depicted using game trees.

### Perfect/Imperfect Information Games

**Perfect information** means that participants are fully aware of all events that have occurred up to the moment they make a decision, including the initial state of the game. For example, chess and Go are games of perfect information; whereas Mahjong and poker are games of imperfect information because players cannot know the hands of others. Perfect information is usually used to describe sequential games; since players in simultaneous games cannot know the actions the other is about to take, simultaneous games are generally not considered games of perfect information.

### Complete/Incomplete Information Games

**Complete information** means that all participants have full knowledge of the game structure itself (including the available decisions and final payoffs for each party), and this information is common knowledge. In contrast, in games of incomplete information, certain elements of the game (such as an opponent's available decisions or payoff functions) are unknown to the participants.

It is worth noting that "complete information" and "perfect information" are two independent concepts and do not contain each other. For example, Mahjong is a game of complete information but imperfect information, as its rules and payoffs are public, but the information about the tiles is not transparent; while some games with hidden goals but fully public actions belong to games of perfect information but incomplete information.

## Combinatorial Game Theory

In competitive programming, the most common type of game is the **combinatorial game**. This term usually refers to games that are difficult to solve due to the massive number of states. Because general combinatorial games are quite complex, combinatorial game theory mainly focuses on the following types: games played by two people in turns, with perfect information and no random factors. Chess, Go, etc., are all typical combinatorial games.

### Impartial Games

Main page: [Impartial game](./impartial-game.md)

An **impartial game** refers to a combinatorial game that satisfies the following conditions:

-   In any given state, the actions available to all participants are exactly the same and depend only on the current state, regardless of their identity;
-   The same state in the game cannot be reached multiple times, the game ends when a participant cannot move, and the game must end in a finite number of steps without a draw.

Impartial games are always symmetric games.

### Partizan Games

Main page: [Partizan game](./partizan-game.md)

The concept opposite to an impartial game is a **partizan game**, where the actions a participant can take in a given state depend on their identity. Most board games (such as International Chess, Chinese Chess, Go, Gomoku, etc.) are partizan games because participants can only operate their own pieces.

### Normal/Misère Play Games

In combinatorial games, the winner is usually the last participant to take an action before the game ends. This is called a **normal play game**. Correspondingly, there is the **misère play game**, where the last participant to take an action before the game ends is the loser.

Both impartial and partizan games can be either normal or misère play games.

## References

-   [Game theory - Wikipedia](https://en.wikipedia.org/wiki/Game_theory)
-   [Combinatorial game theory - Wikipedia](https://en.wikipedia.org/wiki/Combinatorial_game_theory)
-   [Impartial game - Wikipedia](https://en.wikipedia.org/wiki/Impartial_game)
-   [Misère - Wikipedia](https://en.wikipedia.org/wiki/Mis%C3%A8re)
