// Paste into script.google.com (not into GitHub)
const OWNER_EMAIL = "you@example.com"; // you get a copy of every signature

const RULES = [
  "Deck: 112 cards. Red, yellow, green and blue number cards (0–9), Skip, Reverse, Draw Two, Wild, Wild Draw Four, Wild Shuffle Hands and blank Wild Customizable cards.",
  "Players and deal: 2 to 10 players. Everyone gets 7 cards. The rest is the face-down draw pile.",
  "Start: Flip cards until a number card appears. The player left of the dealer goes first, and play moves left (clockwise).",
  "Your turn: Play one card that matches the top card’s color, number or symbol, or play a Wild. A Wild Draw Four has its own limit below. One card per turn, with no doubles or runs.",
  "Can’t or won’t play: Draw one card. You may play only that card, immediately, if it is legal. Otherwise your turn ends.",
  "Number cards: No special effect.",
  "Skip: The next player loses their turn.",
  "Reverse: Direction of play flips. With 2 players it acts as a Skip.",
  "Draw Two: The next player draws 2 and loses their turn.",
  "Wild: Choose any of the four colors. You may play it even if you could play something else.",
  "Wild Draw Four: Only legal if you hold no card of the current color. Matching numbers, symbols and Wilds don’t count. Choose a color; the next player draws 4 and loses their turn.",
  "Challenge: Only the player hit by a Wild Draw Four may challenge, before drawing. They alone see your hand. If you cheated, you draw 4 instead and they take their turn. If you were legal, they draw 6 and lose their turn.",
  "Wild Shuffle Hands: Gather all hands, shuffle, and deal them out one at a time starting on your left. Then choose the color. Play continues to your left in the current direction.",
  "Wild Customizable: Plays as an ordinary Wild. No invented powers.",
  "No stacking: Draw Two and Wild Draw Four penalties can never be added to, passed on or blocked.",
  "No jump-ins: Never play out of turn, even with an identical card.",
  "Calling UNO: You must say “UNO” when playing your second-to-last card. It’s the name of the game. If you don’t, draw 4 as soon as anyone points it out, any time before the round ends. This applies even if you’ve played your last card: your win does not count, you draw 4 and the round continues.",
  "Played means played: Once a card touches the discard pile it cannot be taken back.",
  "Illegal play: If noticed before the next turn starts, take the card back and draw 2. After that the play stands. An illegal Wild Draw Four is handled only by a challenge.",
  "Empty draw pile: Keep the top discard, shuffle the rest and make a new draw pile.",
  "Going out: The round ends when you play your last card, as long as you said “UNO” (see Calling UNO). A final Draw Two or Wild Draw Four is still drawn (and can be challenged). If a challenge succeeds, you have not gone out. A final Wild Shuffle Hands is played first; having no card left, you are still dealt in.",
  "Scoring: The round winner scores the cards left in other hands: numbers at face value; Skip, Reverse and Draw Two 20; Wild Shuffle Hands and Customizable 40; Wild and Wild Draw Four 50. First to 500 wins.",
  "Honesty: No peeking, showing hands, trading cards or secretly helping another player.",
  "Disputes: These written rules win. Anything not covered is decided by majority vote before play continues, and added here only between games."
];

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const name = String(d.name).replace(/[^\p{L}\p{M} .'-]/gu, "").slice(0, 60).trim();
    const email = String(d.email).trim();
    const sig = String(d.signature);
    if (!name || !/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(email) ||
        sig.indexOf("data:image/png;base64,") !== 0 || sig.length > 300000) {
      throw new Error("Invalid input");
    }
    const image = Utilities.newBlob(Utilities.base64Decode(sig.split(",")[1]), "image/png", "signature.png");
    const html = "<h2>The Family UNO Contract</h2><ol>" +
      RULES.map(r => "<li>" + r + "</li>").join("") +
      "</ol><p>Signed by <b>" + name + "</b> on " + new Date().toDateString() +
      "</p><img src='cid:sig' width='400'>";
    MailApp.sendEmail({
      to: email, cc: OWNER_EMAIL, subject: "Signed UNO contract: " + name,
      htmlBody: html, inlineImages: { sig: image }, attachments: [image]
    });
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: err.message });
  }
}

function reply(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
