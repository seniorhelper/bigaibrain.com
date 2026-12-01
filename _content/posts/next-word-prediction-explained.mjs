export default {
  slug: 'next-word-prediction-explained',
  title: 'Next word prediction explained for curious kids',
  description: 'How AI predicts the next word: odds, context, tokens and the creativity dial, in plain English, with a free game to try it yourself.',
  date: '2026-12-01',
  updated: '2026-12-01',
  answer: `A language model reads the text so far and gives every possible next piece of text a probability, like "the" 30%, "a" 12%, and so on. It then picks one, adds it to the text, and repeats. Chatbots are this one trick run over and over, which is also why they can sound sure and still be wrong.`,
  body: `
<h2>What does "predicting the next word" actually mean?</h2>
<p>Finish this sentence in your head: "Peanut butter and ___". Most people say "jelly" without thinking. You didn't look anything up. You used what you have seen and heard before, and your brain offered a favorite guess. Next word prediction is that same move done by a computer, at huge scale.</p>
<p>The <a href="https://developers.google.com/machine-learning/resources/intro-llms" rel="noopener">Google introduction to large language models</a> describes a language model as a system that predicts what comes next in a piece of text. That is the whole job. Everything a chatbot writes, from a bedtime story to a homework hint, is produced one small piece at a time, each piece chosen by asking "what is likely to come next?"</p>
<h2>Does the AI pick one word or a whole list?</h2>
<p>A list. This is the part most people don't expect. The model does not hold a single answer; it holds a score for every option it knows. Turn those scores into percentages and you get odds, which statisticians call a probability distribution.</p>
<p>Here is a small made-up example for the start of a sentence, "The cat sat on the ___":</p>
<ul>
<li><b>mat</b>: 40%</li>
<li><b>floor</b>: 20%</li>
<li><b>couch</b>: 15%</li>
<li><b>roof</b>: 5%</li>
<li><b>moon</b>: 0.1%</li>
<li>everything else shares the rest</li>
</ul>
<p>These numbers are invented to show the idea, not measured from any real model. The shape is what matters: a few likely words near the top, a long tail of unlikely ones, and every option still has some chance.</p>
<h2>Why does context change the odds?</h2>
<p>The model never guesses in a vacuum. It looks at the words before the blank, called the context. Change the context and the odds change with it.</p>
<p>Take "The cat sat on the ___" versus "The astronaut floated near the ___". The first points toward mat and couch; the second points toward ship, station or window. Same blank, different clues, different list.</p>
<p>Context is also why a model can keep a story straight. If your story already says the cat is named Biscuit, "Biscuit" becomes a much more likely thing to appear later. The standard textbook on this subject, <a href="https://web.stanford.edu/~jurafsky/slp3/" rel="noopener">Speech and Language Processing by Jurafsky and Martin</a> (free from Stanford), builds the idea up from simple word-counting models to modern neural ones, and the core question stays the same: given what came before, what is likely next?</p>
<h2>Are the pieces really words?</h2>
<p>Not always. Most chatbots chop text into pieces called <a href="/blog/what-is-a-token-in-ai/">tokens</a>. A token can be a whole common word, part of a longer word, or a single character. So "predicting the next word" is a friendly shortcut for "predicting the next token." Big AI Brain, our from-scratch AI, goes the smallest route and predicts one character at a time, which makes it easy to watch.</p>
<h2>How does the AI choose from the list?</h2>
<p>There are two simple strategies, and the difference explains a lot of AI behavior.</p>
<ol>
<li><b>Always take the top choice.</b> Reliable, but repetitive and a bit dull. Ask it the same thing twice and you get the same answer.</li>
<li><b>Roll weighted dice.</b> Pick randomly, but give likelier options more of the dice. "mat" gets chosen about four times in ten; "moon" almost never, but sometimes.</li>
</ol>
<p>The setting that tunes this is usually called <b>temperature</b>, or in our game, the creativity dial. Low temperature squeezes the odds toward the favorite, so the AI plays it safe. High temperature flattens the odds, so unusual words get a real shot. Too low and it repeats itself; too high and it writes nonsense. Developer documentation for many models lists temperature as a setting you can turn up or down for exactly this reason.</p>
<h2>A worked example: three rolls of the dice</h2>
<p>Start with "The cat sat on the" and use our made-up odds above.</p>
<ul>
<li><b>Dial turned low:</b> the AI picks "mat" nearly every time. Result: "The cat sat on the mat."</li>
<li><b>Dial in the middle:</b> sometimes "mat", sometimes "floor" or "couch". Result: "The cat sat on the couch."</li>
<li><b>Dial turned high:</b> "roof" and "moon" climb the list. Result: "The cat sat on the moon." Funny, creative, and not very likely true.</li>
</ul>
<p>Notice nothing about the AI changed between the three. Only how boldly it picked from the same list.</p>
<h2>Why does it make mistakes?</h2>
<p>Because it is choosing what is <i>likely</i>, not checking what is <i>true</i>. If a wrong answer looks like the sort of thing that usually follows, it can score well. Three common causes:</p>
<ul>
<li><b>Thin knowledge.</b> If the model rarely saw a topic, its odds are fuzzy and spread out.</li>
<li><b>Lucky dice.</b> Even a good list has unlikely options, and the dice sometimes land on them.</li>
<li><b>Confident tone.</b> Fluent sentences are what it is good at, so wrong answers can sound as smooth as right ones.</li>
</ul>
<p>That is a good reason to teach kids a simple habit: when an AI tells you a fact, ask "how would we check that?" Wikipedia's article on <a href="https://en.wikipedia.org/wiki/Large_language_model" rel="noopener">large language models</a> is a decent next stop for adults who want the technical background and the known limitations.</p>
<h2>How can kids try this themselves?</h2>
<p>Our free game, <a href="/game/">Out-guess the AI</a>, lets you and a tiny AI guess the next word or letter of a sentence. After each guess you can see the AI's odds, then slide the creativity dial and watch the list reshape. Playing a few rounds teaches more than reading about it, and it works well as a ten-minute parent and child activity or a classroom warm-up.</p>
<p>Some questions to ask while you play:</p>
<ul>
<li>When did the AI's top guess beat yours, and when did you win?</li>
<li>What happens to the odds when you add one more word of context?</li>
<li>At what dial setting does the sentence stop making sense?</li>
</ul>
<p>If you want to see how a from-scratch model gets better at this over time, our lesson on <a href="/learn/how-the-brain-predicts-text/">how the brain predicts text</a> walks through it one step at a time.</p>
<h2>The short version to remember</h2>
<p>A chatbot reads, scores every possible next piece, picks one, and repeats. Context shapes the scores, the dial shapes the pick, and nothing in the process checks the facts. Once children see that, AI stops being magic and becomes something they can reason about, question and use well.</p>
`,
  sources: [
    { name: 'Google for Developers: Introduction to large language models', url: 'https://developers.google.com/machine-learning/resources/intro-llms' },
    { name: 'Jurafsky and Martin, Speech and Language Processing (Stanford)', url: 'https://web.stanford.edu/~jurafsky/slp3/' },
    { name: 'Wikipedia: Large language model', url: 'https://en.wikipedia.org/wiki/Large_language_model' },
  ],
};
