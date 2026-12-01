/* Big AI Brain: "Out-guess the AI" (Dec 2026). No libraries, no network.
   A tiny honest language model lives in this file: it counts which word (or letter) follows which
   in the practice book below, then guesses with probabilities. Every round it is rebuilt WITHOUT the
   sentence you are playing, so it has never seen that sentence. Exactly how chatbots work, just tiny.
   Levels: 1 next word, 2 next letter (how Big AI Brain itself reads), 3 the creativity dial (temperature). */
(function () {
  "use strict";
  var root = document.getElementById("game");
  if (!root) return;
  var RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function ev(n, p) { try { window.gtag && gtag("event", n, p || {}); } catch (e) {} }
  function $(s, r) { return (r || root).querySelector(s); }
  function h(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function shuffle(a, rnd) { rnd = rnd || Math.random; for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pct(p) { return p >= 0.995 ? "100%" : p < 0.01 ? "<1%" : Math.round(p * 100) + "%"; }

  /* ---------- the practice book (what the tiny model "trained" on) ---------- */
  var BOOK = [
    "the cat sat on the mat", "the cat sat on the rug", "the dog sat on the mat", "the dog ran to the park",
    "the dog ran to the door", "the cat ran up the tree", "the bird flew up to the tree", "the bird sang a song",
    "birds fly in the sky", "fish swim in the sea", "fish swim in the lake", "frogs jump in the pond",
    "the sun is hot and bright", "the moon is bright at night", "the stars come out at night", "the sky is blue today",
    "the grass is green", "snow is cold and white", "rain falls from the clouds", "plants need water and light",
    "i like to eat apples", "i like to eat pizza", "i like to play outside", "i like to read books",
    "we like to play games", "we like to read books at night", "she likes to draw pictures", "he likes to ride his bike",
    "can i have a glass of water", "can i have a cookie please", "can we go to the park", "can we play a game",
    "thank you very much", "thank you for the cookie", "good morning to you", "good night and sleep tight",
    "once upon a time there was a dragon", "once upon a time there was a king", "once upon a time there was a little robot",
    "the little robot wanted to learn", "the robot learned to read", "the robot learned to count",
    "the brain eats facts and jokes", "the brain grows new neurons", "the brain studies every night",
    "a robot is a machine that can move", "a computer is a machine that follows code", "code is a list of steps",
    "an ai guesses what comes next", "an ai learns from examples", "an ai can make mistakes", "always check what an ai says",
    "two plus two is four", "three plus three is six", "ten minus one is nine", "five plus five is ten",
    "red and blue make purple", "red and yellow make orange", "blue and yellow make green",
    "the earth goes around the sun", "the moon goes around the earth", "water boils when it is hot", "ice melts when it is warm",
    "my favorite color is blue", "my favorite color is green", "my favorite food is pizza", "my favorite animal is a dog",
    "it is time to go to bed", "it is time to go to school", "it is time to eat lunch", "it is time to play",
    "we go to school in the morning", "we eat lunch at noon", "we sleep at night", "we brush our teeth at night",
    "peanut butter and jelly", "salt and pepper", "bread and butter", "rock and roll",
    "how are you today", "how old are you", "what is your name", "what time is it",
    "the train goes down the track", "the car goes down the road", "the boat floats on the water", "the plane flies in the sky",
    "a cow says moo", "a dog says woof", "a cat says meow", "a duck says quack",
    "the library has many books", "the teacher reads a book to the class", "the class learns about the sun",
    "bees make honey", "cows make milk", "hens lay eggs", "trees make oxygen for us to breathe",
    "the big brown dog ran to the park", "the little cat sat in the sun", "the happy kids ran to the park",
    "please wash your hands", "please be kind to others", "please share your toys", "please say thank you"
  ];
  var SAMPLES = ["the", "a", "once", "the little", "i like", "we", "the brain", "an ai"];

  /* ---------- tiny n-gram model ---------- */
  function wordModel(sentences) {
    var uni = {}, bi = {}, tri = {}, total = 0;
    sentences.forEach(function (s) {
      var w = ["<s>", "<s>"].concat(s.split(" "), ["</s>"]);
      for (var i = 2; i < w.length; i++) {
        uni[w[i]] = (uni[w[i]] || 0) + 1; total++;
        var b = w[i - 1], t = w[i - 2] + " " + w[i - 1];
        (bi[b] = bi[b] || {})[w[i]] = (bi[b][w[i]] || 0) + 1;
        (tri[t] = tri[t] || {})[w[i]] = (tri[t][w[i]] || 0) + 1;
      }
    });
    function norm(c) { var s = 0, k, o = []; for (k in c) s += c[k]; for (k in c) o.push({ w: k, p: c[k] / s }); return o.sort(function (a, b) { return b.p - a.p; }); }
    return {
      // returns [{w,p}], how the brain decided ("3 words" / "1 word" / "guessing")
      next: function (prev2, prev1) {
        var t = tri[prev2 + " " + prev1];
        if (t) return { list: norm(t), how: "it looked at the last two words" };
        if (bi[prev1]) return { list: norm(bi[prev1]), how: "it only knew the last word" };
        return { list: norm(uni).filter(function (o) { return o.w !== "</s>"; }), how: "it had no clue, so it picked common words" };
      }
    };
  }
  function charModel(text, order) {
    var tab = {};
    for (var i = 0; i < text.length; i++) {
      for (var k = 0; k <= order; k++) {
        if (i - k < 0) break;
        var ctx = k + ":" + text.slice(i - k, i);
        (tab[ctx] = tab[ctx] || {})[text[i]] = (tab[ctx][text[i]] || 0) + 1;
      }
    }
    return function (context) {
      for (var k = Math.min(order, context.length); k >= 0; k--) {
        var c = tab[k + ":" + context.slice(context.length - k)];
        if (c) {
          var s = 0, x, o = []; for (x in c) s += c[x]; for (x in c) o.push({ w: x, p: c[x] / s });
          return { list: o.sort(function (a, b) { return b.p - a.p; }), k: k };
        }
      }
      return { list: [{ w: " ", p: 1 }], k: 0 };
    };
  }

  /* ---------- shared UI ---------- */
  var scoreYou = $("#gYou"), scoreAI = $("#gAI"), roundEl = $("#gRound"), board = $("#gBoard"), lessonEl = $("#gLesson");
  var you = 0, ai = 0, round = 0, ROUNDS = 8, level = 1, busy = false;
  function setScore() { scoreYou.textContent = you; scoreAI.textContent = ai; roundEl.textContent = Math.min(round, ROUNDS) + " / " + ROUNDS; }
  function bars(list, highlight, title) {
    var wrap = h("div", "g-bars"); wrap.appendChild(h("p", "g-bars-t", title || "The brain's odds"));
    list.slice(0, 5).forEach(function (it, i) {
      var row = h("div", "g-bar" + (it.w === highlight ? " hit" : ""));
      var lab = h("span", "g-bar-l", it.w === " " ? "space" : it.w === "</s>" ? "(end)" : it.w);
      var track = h("span", "g-bar-t"), fill = h("i"); track.appendChild(fill);
      var val = h("span", "g-bar-v", pct(it.p));
      row.appendChild(lab); row.appendChild(track); row.appendChild(val); wrap.appendChild(row);
      setTimeout(function () { fill.style.width = Math.max(2, it.p * 100) + "%"; }, RM ? 0 : 60 + i * 90);
    });
    return wrap;
  }
  function lesson(title, body) { lessonEl.innerHTML = ""; lessonEl.appendChild(h("b", null, title)); lessonEl.appendChild(h("p", null, body)); lessonEl.hidden = false; }
  var LESSONS = {
    1: ["What just happened?", "The brain counted which word usually comes after the last two words in its practice book, then turned the counts into odds. Chatbots do exactly this, just with billions of examples and a neural network instead of a count table. They are not looking anything up. They are predicting."],
    2: ["This is how Big AI Brain reads", "The real Big AI Brain plays this letter game all night: it looks at the last 32 characters and guesses the next one. With a few letters it is often wrong. With more context it gets sharper. That is why longer questions usually get better answers."],
    3: ["The creativity dial is called temperature", "Low temperature always picks the most likely next word, so the brain sounds safe but repeats itself. High temperature picks unlikely words more often, so it gets creative, then silly, then makes things up. Making things up confidently is what people call an AI hallucination."]
  };

  /* ---------- level 1: next word ---------- */
  function playWord() {
    var rnd = Math.random, s = BOOK[Math.floor(rnd() * BOOK.length)], words = s.split(" ");
    if (words.length < 4) return playWord();
    var model = wordModel(BOOK.filter(function (x) { return x !== s; }));
    var pos = 2 + Math.floor(rnd() * (words.length - 2));
    var p2 = pos >= 2 ? words[pos - 2] : "<s>", p1 = words[pos - 1], answer = words[pos];
    var pred = model.next(p2, p1), aiGuess = pred.list[0].w;
    var opts = [answer]; pred.list.forEach(function (o) { if (opts.length < 3 && opts.indexOf(o.w) < 0 && o.w !== "</s>") opts.push(o.w); });
    var pool = shuffle(["park", "moon", "pizza", "robot", "blue", "night", "book", "tree", "water", "song", "game", "sun"].slice());
    while (opts.length < 4) { var d = pool.pop(); if (opts.indexOf(d) < 0) opts.push(d); }
    shuffle(opts);
    board.innerHTML = "";
    var sent = h("p", "g-sentence"); sent.setAttribute("aria-live", "polite");
    words.slice(0, pos).forEach(function (w) { sent.appendChild(h("span", "g-w", w)); });
    var blank = h("span", "g-blank", "?"); sent.appendChild(blank);
    board.appendChild(sent);
    board.appendChild(h("p", "g-ask", "What word comes next? The brain is guessing too."));
    var row = h("div", "g-opts");
    opts.forEach(function (o) {
      var b = h("button", "g-opt", o); b.type = "button";
      b.addEventListener("click", function () { if (busy) return; busy = true; reveal(o); });
      row.appendChild(b);
    });
    board.appendChild(row);
    function reveal(pick) {
      round++;
      var youOk = pick === answer, aiOk = aiGuess === answer;
      if (youOk) you++; if (aiOk) ai++; setScore();
      blank.textContent = answer; blank.className = "g-blank done";
      words.slice(pos + 1).forEach(function (w) { sent.appendChild(h("span", "g-w dim", w)); });
      [].forEach.call(row.children, function (b) { b.disabled = true; if (b.textContent === answer) b.classList.add("right"); else if (b.textContent === pick) b.classList.add("wrong"); });
      var res = h("div", "g-result");
      res.appendChild(h("p", "g-verdict", (youOk ? "You got it! " : "Not this time. ") + (aiOk ? "The brain guessed \"" + aiGuess + "\" and got it" + (youOk ? " too." : " right.") : "The brain guessed \"" + (aiGuess === "</s>" ? "(the end)" : aiGuess) + "\" and missed.")));
      res.appendChild(bars(pred.list, answer, "The brain's odds (" + pred.how + ")"));
      if (!aiOk && pred.list[0].p >= 0.6) res.appendChild(h("p", "g-ask", "The brain was " + pct(pred.list[0].p) + " sure and still wrong. Sounding confident is not the same as being right. Big AIs do this too."));
      board.appendChild(res);
      next(res);
    }
  }

  /* ---------- level 2: next letter ---------- */
  function playLetter() {
    var s = BOOK[Math.floor(Math.random() * BOOK.length)];
    var text = BOOK.filter(function (x) { return x !== s; }).join(". ") + ".";
    var model = charModel(text, 4);
    var start = Math.min(s.length - 2, 3 + Math.floor(Math.random() * Math.max(1, s.length - 6)));
    var shown = s.slice(0, start), answer = s[start];
    var pred = model(shown), aiGuess = pred.list[0].w;
    var opts = [answer]; pred.list.forEach(function (o) { if (opts.length < 3 && opts.indexOf(o.w) < 0) opts.push(o.w); });
    var abc = shuffle("aeioustrnlhdcmpgbywk ".split(""));
    while (opts.length < 4) { var d = abc.pop(); if (opts.indexOf(d) < 0) opts.push(d); }
    shuffle(opts);
    board.innerHTML = "";
    var sent = h("p", "g-sentence mono"); sent.appendChild(h("span", "g-w", shown.replace(/ /g, " ")));
    var blank = h("span", "g-blank", "?"); sent.appendChild(blank); board.appendChild(sent);
    board.appendChild(h("p", "g-ask", "Next letter? (\"space\" means the word ends.)"));
    var row = h("div", "g-opts");
    opts.forEach(function (o) {
      var b = h("button", "g-opt mono", o === " " ? "space" : o); b.type = "button"; b.dataset.v = o;
      b.addEventListener("click", function () { if (busy) return; busy = true; reveal(o); });
      row.appendChild(b);
    });
    board.appendChild(row);
    function reveal(pick) {
      round++;
      var youOk = pick === answer, aiOk = aiGuess === answer;
      if (youOk) you++; if (aiOk) ai++; setScore();
      blank.textContent = answer === " " ? "␣" : answer; blank.className = "g-blank done";
      sent.appendChild(h("span", "g-w dim", s.slice(start + 1).replace(/ /g, " ")));
      [].forEach.call(row.children, function (b) { b.disabled = true; if (b.dataset.v === answer) b.classList.add("right"); else if (b.dataset.v === pick) b.classList.add("wrong"); });
      var res = h("div", "g-result");
      res.appendChild(h("p", "g-verdict", (youOk ? "Nice! " : "Close! ") + "The brain looked at the last " + pred.k + " letter" + (pred.k === 1 ? "" : "s") + " and " + (aiOk ? "got it right." : "guessed wrong.")));
      res.appendChild(bars(pred.list, answer, "The brain's odds for the next letter"));
      board.appendChild(res);
      next(res);
    }
  }

  /* ---------- level 3: creativity dial ---------- */
  function playTemp() {
    board.innerHTML = "";
    var model = wordModel(BOOK);
    var wrap = h("div", "g-temp");
    var lab = h("label", "g-temp-l"); lab.htmlFor = "gTemp";
    var val = h("b", null, "1.0"); lab.appendChild(document.createTextNode("Creativity dial (temperature): ")); lab.appendChild(val);
    var slider = h("input"); slider.type = "range"; slider.id = "gTemp"; slider.min = "0.1"; slider.max = "3"; slider.step = "0.1"; slider.value = "1";
    var marks = h("div", "g-temp-marks"); ["safe", "balanced", "creative", "silly"].forEach(function (m) { marks.appendChild(h("span", null, m)); });
    var go = h("button", "btn btn-pink", "Make the brain write"); go.type = "button";
    var out = h("div", "g-gen"); out.setAttribute("aria-live", "polite");
    wrap.appendChild(lab); wrap.appendChild(slider); wrap.appendChild(marks); wrap.appendChild(go); wrap.appendChild(out);
    board.appendChild(wrap);
    slider.addEventListener("input", function () { val.textContent = (+slider.value).toFixed(1); });
    var made = 0;
    go.addEventListener("click", function () {
      var T = +slider.value, start = SAMPLES[Math.floor(Math.random() * SAMPLES.length)].split(" ");
      var w = ["<s>", "<s>"].concat(start), weird = 0;
      for (var i = 0; i < 14; i++) {
        var p = model.next(w[w.length - 2], w[w.length - 1]).list;
        if (T > 1.6) { // very hot: some chance to jump to a random word anywhere in the book
          var u = model.next("~", "~").list; if (Math.random() < (T - 1.6) / 3) { p = u; weird++; }
        }
        var ws = p.map(function (o) { return Math.pow(o.p, 1 / T); }), sum = ws.reduce(function (a, b) { return a + b; }, 0), r = Math.random() * sum, k = 0;
        while (k < ws.length - 1 && (r -= ws[k]) > 0) k++;
        if (p[k].p < 0.2) weird++;
        if (p[k].w === "</s>") break;
        w.push(p[k].w);
      }
      var line = h("p", "g-line"); line.textContent = w.slice(2).join(" ") + ".";
      var tag = h("span", "g-tag", T < 0.6 ? "safe and samey" : T < 1.4 ? "sounds normal" : weird > 2 ? "making things up!" : "creative");
      line.appendChild(tag);
      out.insertBefore(line, out.firstChild);
      while (out.children.length > 6) out.removeChild(out.lastChild);
      made++; ev("game_generate", { temperature: T });
      if (made === 3) lesson(LESSONS[3][0], LESSONS[3][1]);
      if (made === 3) finishNote();
    });
    roundEl.textContent = "free play";
  }

  /* ---------- flow ---------- */
  var nextBtn = $("#gNext");
  function next(res) {
    if (round === 2) lesson(LESSONS[level][0], LESSONS[level][1]);
    nextBtn.hidden = false;
    nextBtn.textContent = round >= ROUNDS ? "See who won" : "Next round";
    nextBtn.focus({ preventScroll: true });
    if (!RM && res.scrollIntoView) { var r = res.getBoundingClientRect(); if (r.bottom > innerHeight) res.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
  }
  nextBtn.addEventListener("click", function () {
    nextBtn.hidden = true; busy = false;
    if (round >= ROUNDS) return finish();
    (level === 1 ? playWord : playLetter)();
  });
  function finish() {
    ev("game_finish", { level: level, you: you, ai: ai });
    board.innerHTML = "";
    var w = you > ai ? "You beat the AI!" : you === ai ? "It's a tie!" : "The AI won this time.";
    var box = h("div", "g-final");
    box.appendChild(h("p", "g-final-t", w));
    box.appendChild(h("p", "g-final-s", "You " + you + " · Brain " + ai + " (out of " + ROUNDS + ")"));
    box.appendChild(h("p", null, you >= ai
      ? "Humans are great at guessing because you know what sentences MEAN. The brain only knows what usually comes next."
      : "The brain wins when sentences follow common patterns. That's its only trick, and it's a powerful one."));
    var row = h("div", "g-opts");
    var again = h("button", "btn btn-pink", "Play again"); again.type = "button"; again.addEventListener("click", function () { start(level); });
    var up = h("button", "btn", level < 3 ? "Next level →" : "Back to level 1"); up.type = "button"; up.addEventListener("click", function () { start(level < 3 ? level + 1 : 1); });
    var share = h("button", "btn", "Share score"); share.type = "button";
    share.addEventListener("click", function () {
      var t = "I scored " + you + " vs the AI's " + ai + " in the Big AI Brain guessing game. Can you beat it?", u = "https://www.bigaibrain.com/game/";
      if (navigator.share) navigator.share({ title: "Out-guess the AI", text: t, url: u }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(t + " " + u).then(function () { share.textContent = "Copied!"; });
      ev("share", { method: "game" });
    });
    row.appendChild(again); row.appendChild(up); row.appendChild(share); box.appendChild(row);
    board.appendChild(box);
    finishNote();
  }
  function finishNote() { var n = $("#gAfter"); if (n) n.hidden = false; }
  function start(lv) {
    level = lv; you = 0; ai = 0; round = 0; busy = false; lessonEl.hidden = true; nextBtn.hidden = true;
    [].forEach.call(root.querySelectorAll(".g-level"), function (b) { b.setAttribute("aria-pressed", String(+b.dataset.level === lv)); });
    root.setAttribute("data-level", lv);
    setScore();
    ev("game_start", { level: lv });
    if (lv === 3) playTemp(); else (lv === 1 ? playWord : playLetter)();
  }
  [].forEach.call(root.querySelectorAll(".g-level"), function (b) { b.addEventListener("click", function () { start(+b.dataset.level); }); });
  start(1);
})();
