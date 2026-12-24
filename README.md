# Bingo Patterns

A little helper for bingo nights. It shows which winning patterns are still up for grabs, so nobody has to ask "wait, are the corners still in?" for the fifth time.

Bingo is more fun with creative patterns: corners, both diagonals, a heart, a magic number every player picks for themselves. Keeping track of six of them at once gets out of hand quickly, so this does it for you.

Demo: https://hannesjuurma.github.io/bingo-patterns/

## Screenshots of the application

<table>
  <tr>
    <td align="center" width="50%">
      <b>Setting up</b><br><br>
      <img src="screenshots/setup.png" width="360" alt="List of the patterns in the game and how many can win each">
    </td>
    <td align="center" width="50%">
      <b>Ready-made shapes</b><br><br>
      <img src="screenshots/shapes.png" width="360" alt="Grid of ready-made shapes to choose from">
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <b>During the game</b><br><br>
      <img src="screenshots/game.png" width="360" alt="Coloured tickets showing the patterns that are still open">
    </td>
    <td align="center" width="50%">
      <b>Somebody won!</b><br><br>
      <img src="screenshots/win.png" width="360" alt="A heart pattern filling the screen, with confetti and the word Gone">
    </td>
  </tr>
</table>

## How our bingo night goes

1. Print the cards with my [Bingo Card Generator](https://hannesjuurma.github.io/bingo-card-generator/).
2. Draw the numbers with [Let's Play Bingo](https://letsplaybingo.io/) on 2/3 of the screen.
3. Keep this open on the other 1/3 and put it all on the TV.
4. Somebody shouts "Bingo!", tap the pattern and enjoy the confetti.

It supports both Estonian and English and the switch is in the top left corner. If you tap the wrong pattern, there's an undo button.

## Picking patterns by the number of gifts

Not sure which patterns to play? Before the game, press **Pick patterns by gifts** on the patterns screen and say how many gifts you have. It picks a mix where the wins are spread over the whole game, so the prizes don't all go at the end.

- **Shuffle** gives you another mix.
- The pin keeps a pattern in the mix when you shuffle. Full card is pinned at the start.
- **Use these** puts the mix on the patterns screen, where you can still change everything.

Somebody brought another gift? **One more gift** adds a win where the wait would be the longest. It works in the middle of a game too.

## Shortcuts during a game

| Key        | What it does                                                |
| ---------- | ----------------------------------------------------------- |
| `1` to `9` | Marks a win on that open pattern, counted from the top left |
| `Z`        | Undo                                                        |
| `Esc`      | Skips the celebration or closes the screen in setup         |

On the patterns screen, drag the handle on the left of a row to change the order or select the handle and press the up and down arrows.

The floating window needs Chrome, Edge or Firefox on a computer. In other browsers its button is hidden.

## Run it locally

Open `index.html` in a browser. To run it the way it will work online (including offline use after the first visit), serve the folder:

```sh
npx serve .
```

## Where things are

| File        | What it holds                                                                 |
| ----------- | ----------------------------------------------------------------------------- |
| `app.js`    | Everything the page does. Words, shapes and starting patterns are at the top. |
| `style.css` | Colours and layout                                                            |
| `sw.js`     | Offline use                                                                   |
| `fonts/`    | Roboto Condensed, under the SIL Open Font License (`fonts/OFL.txt`)           |

To change the patterns every game starts with, edit `DEFAULTS` in `app.js`. To add a ready-made shape, add it to `SHAPES` and give it a name in both languages in `WORDS`.
