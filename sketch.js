

let stars = [];
let particles = [];

function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent("scene");

  for (let i = 0; i < 100; i++) {
    stars.push({
      x: random(width),
      y: random(height),
      size: random(1, 3),
      alpha: random(80, 220)
    });
  }

  for (let i = 0; i < 35; i++) {
    particles.push({
      x: random(width),
      y: random(height),
      size: random(2, 5),
      speed: random(0.2, 0.7),
      alpha: random(50, 150)
    });
  }

  document
    .getElementById("startButton")
    .addEventListener("click", beginAdventure);
}

function draw() {
  clear();

  // Golden background glow
  noStroke();

  for (let i = 0; i < 8; i++) {
    fill(190, 151, 87, 5);
    ellipse(width / 2, height / 2, 250 + i * 75);
  }

  // Twinkling stars
  for (let star of stars) {
    let flicker = sin(frameCount * 0.03 + star.x) * 50;

    fill(230, 213, 174, star.alpha + flicker);
    circle(star.x, star.y, star.size);
  }

  // Floating golden particles
  for (let p of particles) {
    fill(211, 174, 107, p.alpha);
    circle(p.x, p.y, p.size);

    p.y -= p.speed;

    if (p.y < -10) {
      p.y = height + 10;
      p.x = random(width);
    }
  }
}

// ====================================
// OPENING
// ====================================

function beginAdventure() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">THE ARCHIVE HAS AWAKENED</p>

    <h1>An Invitation</h1>

    <p class="subtitle">
      Somewhere beyond the pages of forgotten history,
      an old archive waits to be discovered.
      <br><br>
      Five records have been lost.
      Their secrets remain untouched.
      <br><br>
      And someone has left you a message...
    </p>

    <button onclick="openFirstRecord()">
      Enter the Archive
    </button>

    <p class="footer-note">
      Every mystery begins with a single discovery.
    </p>
  `;
}

// ====================================
// RECORD I: THE IMPERIAL SECRET
// ====================================

function openFirstRecord() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">RECORD I — THE IMPERIAL SECRET</p>

    <h1>The Forbidden Palace</h1>

    <p class="subtitle">
      In the heart of ancient Beijing stands a palace
      filled with centuries of secrets.
      <br><br>
      Legend tells of 9,999½ rooms.
      The missing half was said to belong to heaven itself.
      <br><br>
      But something unusual has been written
      in the margin of this record...
    </p>

    <button onclick="showFirstPuzzle()">
      Examine the Clue
    </button>
  `;
}

function showFirstPuzzle() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">A MESSAGE IN THE MARGINS</p>

    <h1>The First Clue</h1>

    <p class="subtitle">
      "Some discoveries are not found in ancient rooms.
      Sometimes, they happen when a conversation
      makes you forget how quickly time passes."
      <br><br>
      What does the archivist believe is worth preserving?
    </p>

    <button onclick="checkFirstAnswer('treasure')">
      A hidden treasure
    </button>
    <br><br>

    <button onclick="checkFirstAnswer('conversation')">
      A good conversation
    </button>
    <br><br>

    <button onclick="checkFirstAnswer('crown')">
      An emperor's crown
    </button>
  `;
}

function checkFirstAnswer(answer) {
  if (answer === "conversation") {
    document.getElementById("game-screen").innerHTML = `
      <p class="eyebrow">RECORD I RECOVERED</p>

      <h1>A Small Discovery</h1>

      <p class="subtitle">
        Correct.
        <br><br>
        The archivist has written:
        <br><br>
        "Strange, isn't it? Some conversations
        become memories before you even realise it."
        <br><br>
        One record has been restored.
        Four remain hidden.
      </p>

      <button onclick="openSecondRecord()">
        Continue Exploring
      </button>
    `;
  } else {
    document.getElementById("game-screen").innerHTML = `
      <p class="eyebrow">NOT QUITE</p>

      <h1>Look Closer</h1>

      <p class="subtitle">
        The answer is hidden in the archivist's words.
        Perhaps try looking beyond material things.
      </p>

      <button onclick="showFirstPuzzle()">
        Try Again
      </button>
    `;
  }
}

// ====================================
// RECORD II: THE SUN GOD'S SECRET
// ====================================

function openSecondRecord() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">RECORD II — THE SUN GOD'S SECRET</p>

    <h1>The Egyptian Scroll</h1>

    <p class="subtitle">
      An ancient scroll has been discovered beneath
      the sands of Egypt.
      <br><br>
      Its faded illustrations show a great sun
      travelling across the sky.
      <br><br>
      The next secret belongs to the god of the sun.
    </p>

    <button onclick="showSecondPuzzle()">
      Unroll the Scroll
    </button>
  `;
}

function showSecondPuzzle() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">AN ANCIENT RIDDLE</p>

    <h1>The Sun God</h1>

    <p class="subtitle">
      Which Egyptian god was associated with the sun
      and its journey across the sky?
    </p>

    <button onclick="checkSecondAnswer('anubis')">
      Anubis
    </button>
    <br><br>

    <button onclick="checkSecondAnswer('ra')">
      Ra
    </button>
    <br><br>

    <button onclick="checkSecondAnswer('osiris')">
      Osiris
    </button>
  `;
}

function checkSecondAnswer(answer) {
  if (answer === "ra") {
    document.getElementById("game-screen").innerHTML = `
      <p class="eyebrow">RECORD II RECOVERED</p>

      <h1>A Brighter Discovery</h1>

      <p class="subtitle">
        Correct. The sun belongs to Ra.
        <br><br>
        The archivist has added another note:
        <br><br>
        "Some people have a way of making
        even an ordinary day feel a little brighter."
        <br><br>
        Two records restored.
        Three remain.
      </p>

      <button onclick="openThirdRecord()">
        Continue Exploring
      </button>
    `;
  } else {
    document.getElementById("game-screen").innerHTML = `
      <p class="eyebrow">NOT QUITE</p>

      <h1>Consult the Scroll</h1>

      <p class="subtitle">
        Think of the great sun travelling across the sky.
        Which god does the scroll describe?
      </p>

      <button onclick="showSecondPuzzle()">
        Try Again
      </button>
    `;
  }
}

// ====================================
// RECORD III: THE FORGOTTEN TOMB
// ====================================

function openThirdRecord() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">RECORD III — THE FORGOTTEN TOMB</p>

    <h1>Buried Secrets</h1>

    <p class="subtitle">
      Deep beneath an ancient landscape,
      an unopened tomb has been discovered.
      <br><br>
      Its walls are covered in symbols,
      maps and stories left behind by another age.
      <br><br>
      The archivist has left a question:
      <br><br>
      "What makes a discovery truly unforgettable?"
    </p>

    <button onclick="showThirdPuzzle()">
      Investigate the Tomb
    </button>
  `;
}

function showThirdPuzzle() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">THE ARCHAEOLOGIST'S QUESTION</p>

    <h1>A Hidden Favourite</h1>

    <p class="subtitle">
      Sometimes, the most interesting discoveries
      are the ones you never expected to make.
      <br><br>
      What does the archivist value most?
    </p>

    <button onclick="checkThirdAnswer('gold')">
      Finding something valuable
    </button>
    <br><br>

    <button onclick="checkThirdAnswer('unexpected')">
      Finding something unexpectedly meaningful
    </button>
    <br><br>

    <button onclick="checkThirdAnswer('fame')">
      Becoming famous for the discovery
    </button>
  `;
}

function checkThirdAnswer(answer) {
  if (answer === "unexpected") {
    document.getElementById("game-screen").innerHTML = `
      <p class="eyebrow">RECORD III RECOVERED</p>

      <h1>The Unexpected</h1>

      <p class="subtitle">
        Correct.
        <br><br>
        The archivist has written:
        <br><br>
        "Not every favourite thing is something
        you went looking for.
        Sometimes, it simply finds its way into your story."
        <br><br>
        Three records restored.
        Two remain.
      </p>

      <button onclick="openFourthRecord()">
        Follow the Trail
      </button>
    `;
  } else {
    document.getElementById("game-screen").innerHTML = `
      <p class="eyebrow">THE TOMB REMAINS SEALED</p>

      <h1>Think Again</h1>

      <p class="subtitle">
        The archivist is not interested in gold or fame.
        Look for the meaning behind the discovery.
      </p>

      <button onclick="showThirdPuzzle()">
        Try Again
      </button>
    `;
  }
}

// ====================================
// RECORD IV: THE HUNTER'S JOURNAL
// ====================================

function openFourthRecord() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">RECORD IV — THE HUNTER'S JOURNAL</p>

    <h1>Things That Go Bump</h1>

    <p class="subtitle">
      A hunter's journal has been recovered.
      Its pages contain strange creatures,
      forgotten legends and unusual investigations.
      <br><br>
      One particular entry has been underlined:
      <br><br>
      "Never investigate a creature
      without first learning its weakness."
    </p>

    <button onclick="showFourthPuzzle()">
      Open the Journal
    </button>
  `;
}

function showFourthPuzzle() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">FIELD NOTES — CLASSIFIED</p>

    <h1>The Hunter's Rule</h1>

    <p class="subtitle">
      The archivist has discovered an unusual creature.
      Before confronting it, what should a good hunter do?
    </p>

    <button onclick="checkFourthAnswer('attack')">
      Attack immediately
    </button>
    <br><br>

    <button onclick="checkFourthAnswer('research')">
      Research its origins and weaknesses
    </button>
    <br><br>

    <button onclick="checkFourthAnswer('ignore')">
      Pretend it does not exist
    </button>
  `;
}

function checkFourthAnswer(answer) {
  if (answer === "research") {
    document.getElementById("game-screen").innerHTML = `
      <p class="eyebrow">RECORD IV RECOVERED</p>

      <h1>A Hunter's Patience</h1>

      <p class="subtitle">
        Correct. Research before action.
        <br><br>
        The archivist has added a rather suspicious note:
        <br><br>
        "A certain someone has mastered the art
        of disappearing for three to four business days
        before replying to a message.
        <br><br>
        Perhaps even hunters need a little patience."
        <br><br>
        Four records restored.
        One final record remains.
      </p>

      <button onclick="openFifthRecord()">
        Unlock the Final Record
      </button>
    `;
  } else {
    document.getElementById("game-screen").innerHTML = `
      <p class="eyebrow">DANGEROUS ASSUMPTION</p>

      <h1>Not So Fast</h1>

      <p class="subtitle">
        Every good investigation begins with research.
        The journal suggests looking for the creature's weakness.
      </p>

      <button onclick="showFourthPuzzle()">
        Try Again
      </button>
    `;
  }
}

// ====================================
// RECORD V: THE UNWRITTEN CHAPTER
// ====================================

function openFifthRecord() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">RECORD V — THE UNWRITTEN CHAPTER</p>

    <h1>The Final Envelope</h1>

    <p class="subtitle">
      Four records have been restored.
      The archive is almost complete.
      <br><br>
      But the last document is different.
      There are no ancient symbols,
      no hidden tombs and no riddles.
      <br><br>
      Only an envelope, sealed by the archivist.
      <br><br>
      It has your name on it.
    </p>

    <button onclick="openFinalNote()">
      Open the Envelope
    </button>
  `;
}

// ====================================
// FINAL REVEAL: THE LETTER
// ====================================

function openFinalNote() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">THE LOST ARCHIVE — COMPLETE</p>

    <h1>A Note From the Archivist</h1>

    <div style="
      background: #e8dcc0;
      color: #302b24;
      padding: 30px 25px;
      margin: 25px 0;
      text-align: left;
      box-shadow: 0 5px 25px rgba(0,0,0,0.25);
      border: 1px solid #b99b6a;
      max-height: 55vh;
      overflow-y: auto;
    ">

      <p style="
        font-family: 'Cinzel', serif;
        font-size: 12px;
        letter-spacing: 2px;
        margin-bottom: 20px;
      ">
        TO YOU, DEAR FRIEND
      </p>

      <p style="
        font-size: 19px;
        line-height: 1.8;
      ">
        My dear friend, Ali <3,
        <br><br>

        If you've made it all the way here, then I suppose
        you've earned a little explanation from the person
        behind this archive.
        <br><br>

        I just wanted to say that I've genuinely enjoyed
        the time we've spent talking, laughing, sharing
        random thoughts, and exploring little corners
        of each other's worlds. I'm really grateful that
        our paths crossed, and even more grateful that
        I get to call you my friend.
        <br><br>

        And yes, even though waiting three to four
        business days for a reply seems to be a customary
        part of this friendship, I never really minded.
        Because, honestly, I looked forward to every
        message. Whether it was a random thought,
        an interesting theory, a silly joke, or a
        conversation about something completely
        unexpected, I enjoyed every bit of it.
        <br><br>

        I hope there are many more conversations waiting
        for us. More stories to exchange, more mysteries
        to investigate, more ridiculous things to laugh
        about, and more memories we haven't made yet.
        <br><br>

        But there's something else I want you to know.
        <br><br>

        Thank you for being there. Thank you for taking
        the time to explore little parts of my world
        with me, and for letting me explore yours.
        Somewhere along the way, without even realising
        it, our conversations helped me rediscover parts
        of myself that I thought I'd lost a long time ago.
        <br><br>

        I had forgotten what it felt like to be
        comfortable being myself, to enjoy the little
        things, and to appreciate the person I am.
        And somehow, through all our conversations,
        I started finding my way back to her.
        <br><br>

        I don't know if you realise how much that means
        to me, but I hope you do.
        <br><br>

        I'm genuinely glad I got to know you.
        I don't know what the future holds, but I do
        hope it holds many more conversations, adventures,
        and little moments of friendship.
        <br><br>

        So, thank you. For being you, for being my friend,
        and for becoming one of those unexpected
        discoveries I'll always be grateful for.
        <br><br>

        Until our next conversation (whenever that may be,
        also Happy New Year!! <3),
        <br><br>

        With warmth,
        <br>
        <strong>The Archivist ♡(also i'm not a nerd nor a kidd )</strong>
      </p>
    </div>

    <p class="footer-note">
      Some stories are worth continuing.
    </p>

    <button onclick="restartAdventure()">
      Revisit the Archive
    </button>
  `;
}

// ====================================
// RESTART
// ====================================

function restartAdventure() {
  document.getElementById("game-screen").innerHTML = `
    <p class="eyebrow">AN EXPLORER'S JOURNAL</p>

    <h1>The Lost Archive</h1>

    <p class="subtitle">
      Five forgotten records.
      Countless untold stories.
      One journey waiting to begin.
    </p>

    <button onclick="beginAdventure()">
      Begin Your Journey
    </button>

    <p class="footer-note">
      Some discoveries are worth the journey.
    </p>
  `;
}

// ====================================
// RESPONSIVE CANVAS
// ====================================

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
