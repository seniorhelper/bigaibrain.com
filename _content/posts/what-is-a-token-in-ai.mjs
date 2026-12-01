export default {
  slug: 'what-is-a-token-in-ai',
  title: 'What is a token in AI? Plain-English guide',
  description: 'A token is the small piece of text an AI reads and writes. Tokens vs words vs characters, context windows and limits, with simple examples.',
  date: '2026-12-01',
  updated: '2026-12-01',
  answer: `A token is the small chunk of text an AI model reads and writes: sometimes a whole word, sometimes part of a word, sometimes a single character or punctuation mark. Models count their input, output and memory limits in tokens, not words. In English, a token is often roughly three-quarters of a word, but it varies.`,
  body: `
<h2>What is a token in AI?</h2>
<p>Computers don't read letters the way you do. Before a language model can work with a sentence, the sentence is chopped into pieces, and each piece is matched to a number the model understands. Those pieces are tokens. OpenAI's help article <a href="https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them" rel="noopener">What are tokens and how to count them</a> describes them as the pieces of words a model uses to process text, and notes that tokens can be whole words or smaller pieces.</p>
<p>Think of tokens as LEGO bricks for language. Common words are one big brick. Rare or long words are built from several smaller bricks. Spaces and punctuation get bricks too.</p>
<h2>Is a token the same as a word?</h2>
<p>No, and this trips up almost everyone. Here is an illustration. The exact splits depend on the model, so treat these as examples of the idea, not the output of any particular tool:</p>
<ul>
<li>"cat" might be one token.</li>
<li>"unbelievable" might be split into pieces like "un", "believ" and "able".</li>
<li>"Hello!" might be two tokens: "Hello" and "!".</li>
<li>A rare name or a long made-up word may break into many small pieces.</li>
</ul>
<p>The same help article gives a handy rule of thumb for ordinary English: one token is roughly four characters, or about three-quarters of a word. It is only a rule of thumb. Other languages, code, emoji and unusual spelling often use more tokens for the same amount of meaning.</p>
<h2>How does text get split into tokens?</h2>
<p>A step called tokenization does it. Many models learn their list of pieces from lots of text, keeping the pieces that appear often. One popular method, <a href="https://en.wikipedia.org/wiki/Byte-pair_encoding" rel="noopener">byte-pair encoding</a>, starts from tiny units and repeatedly merges the pairs that show up together most often, until it has a vocabulary of useful chunks. That is why "the" becomes one token while a rare word becomes several.</p>
<p>The finished list of pieces is the model's vocabulary. A model can only read and write pieces from its own list, and different models have different lists, so the same sentence can be a different number of tokens in different systems.</p>
<h2>Why does Big AI Brain read characters instead?</h2>
<p>Big AI Brain is a tiny AI built from scratch so families can watch it grow. We chose the simplest possible token: one character. Its list of pieces is just letters, digits, spaces and punctuation, and its job is to guess the next character.</p>
<p>The trade-offs are real:</p>
<ul>
<li><b>Good for learning.</b> With a few dozen pieces, you can see the odds for every option at once.</li>
<li><b>Good for new words.</b> A character reader can spell anything, even a word nobody has written before.</li>
<li><b>Slower for long text.</b> A sentence takes many more characters than words, so it takes more steps to write it.</li>
</ul>
<p>Larger commercial models use bigger chunks to cover more text per step. Same idea, different brick size. Our lesson on <a href="/learn/how-the-brain-predicts-text/">how the brain predicts text</a> shows the character version in action.</p>
<h2>What is a context window?</h2>
<p>A model can only look at a limited amount of text at once. That limit, counted in tokens, is the context window. Anthropic's documentation on <a href="https://docs.anthropic.com/en/docs/build-with-claude/context-windows" rel="noopener">context windows</a> describes it as all the text the model can look back on when generating a response, plus the response itself. Your question, earlier messages and the answer all share the same space.</p>
<p>Picture a desk with a fixed size. Everything the AI is thinking about has to fit on the desk. When the desk is full, older pages fall off the edge, or the app has to summarize them to make room. This is why a very long chat can seem to "forget" something you said at the start.</p>
<h2>A worked example: counting a tiny budget</h2>
<p>Suppose a pretend model has a window of 100 tokens. You paste in a story that takes 70 tokens. That leaves about 30 tokens of room, which is only a short reply, perhaps 20 or so words. Now suppose you also keep the chat going for several rounds. Each new message uses more of the 100, so eventually the oldest part no longer fits.</p>
<p>Real windows are far bigger than 100, and the exact size depends on the model, so check the documentation of the one you use. The arithmetic is identical, though: input plus output must fit inside the window.</p>
<h2>Why do tokens matter to people using AI?</h2>
<ul>
<li><b>Limits.</b> Long documents may not fit in one go. Splitting them up, or asking for a summary first, helps.</li>
<li><b>Cost.</b> Many AI services that charge developers do so per token, so longer prompts cost more. Free apps usually hide this, but the limit is still there.</li>
<li><b>Odd mistakes.</b> Because a model sees pieces rather than letters, tasks like counting the letters in a word can trip it up. It is reading bricks, not spelling.</li>
</ul>
<p>The Google glossary of machine learning terms, <a href="https://developers.google.com/machine-learning/glossary" rel="noopener">on Google for Developers</a>, is a good place to look up "token" and other terms as they come up.</p>
<h2>How can kids see tokens at work?</h2>
<p>Play <a href="/game/">Out-guess the AI</a>, our free game. You and a tiny AI guess the next word or letter, and you can see the AI's odds for each option. Seeing a short list of pieces with percentages next to them makes the idea of a token click much faster than a definition does. Try a short sentence first, then a longer one, and notice how the AI's confidence changes as it gets more context.</p>
`,
  sources: [
    { name: 'OpenAI Help: What are tokens and how to count them', url: 'https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them' },
    { name: 'Anthropic docs: Context windows', url: 'https://docs.anthropic.com/en/docs/build-with-claude/context-windows' },
    { name: 'Wikipedia: Byte-pair encoding', url: 'https://en.wikipedia.org/wiki/Byte-pair_encoding' },
    { name: 'Google for Developers: Machine learning glossary', url: 'https://developers.google.com/machine-learning/glossary' },
  ],
};
