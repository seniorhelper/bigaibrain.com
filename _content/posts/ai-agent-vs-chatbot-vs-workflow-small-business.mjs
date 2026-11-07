export default {
  slug: 'ai-agent-vs-chatbot-vs-workflow-small-business',
  title: 'AI agent vs workflow vs chatbot: what a small business needs',
  description: 'Anthropic draws a clear line between workflows and agents. Here is what that means for a small business deciding what to build or buy.',
  date: '2026-11-07',
  answer: `A workflow follows steps you wrote ahead of time. An agent decides its own steps and tools as it goes. Anthropic's advice is to use "the simplest solution possible" and add complexity only when needed, so most small businesses should start with a plain workflow or a single well-prompted AI call.`,
  body: `
<h2>The two definitions that matter</h2>
<p>In its engineering post <a href="https://www.anthropic.com/engineering/building-effective-agents" rel="noopener">Building Effective Agents</a>, Anthropic separates two things people often lump together as "agents":</p>
<ul>
<li><b>Workflows</b> are "systems where LLMs and tools are orchestrated through predefined code paths."</li>
<li><b>Agents</b> are systems where "LLMs dynamically direct their own processes and tool usage," keeping control over how they finish the task.</li>
</ul>
<p>"Chatbot" isn't Anthropic's term, so here is our plain-English version: a chatbot answers questions in a conversation. It may sit inside a workflow or be the front of an agent, but chatting is the interface, not the architecture.</p>
<h2>Which one fits what</h2>
<p>Anthropic says workflows suit well-defined tasks that need predictability, while agents suit open-ended problems where the number of steps can't be predicted ahead of time. It also notes agentic systems usually trade latency and cost for better task performance, and that for many applications optimizing a single LLM call with retrieval and examples is "usually enough."</p>
<table>
<thead><tr><th>Small business task</th><th>Likely fit</th></tr></thead>
<tbody>
<tr><td>Answer common questions from your own FAQ</td><td>Single AI call with your content (a chatbot)</td></tr>
<tr><td>New lead form arrives, then draft a reply for you to approve</td><td>Workflow with fixed steps</td></tr>
<tr><td>Research a vendor across several sources and summarize</td><td>Agent, because the steps vary</td></tr>
</tbody>
</table>
<p>The table is our reading of Anthropic's principle applied to common jobs, not something the post says directly.</p>
<h2>Three questions before you spend money</h2>
<ol>
<li><b>Can you write the steps down?</b> If yes, you want a workflow. It's cheaper, faster and easier to debug.</li>
<li><b>What's the worst thing it could do wrong?</b> An agent that can send email or touch payments needs limits and a human approval step.</li>
<li><b>Can you see what it did?</b> Anthropic's three principles for agents are to keep the design simple, make the agent's planning steps visible, and invest in clear tool documentation and testing.</li>
</ol>
<h2>Our take</h2>
<p>Be wary of anyone selling "a full AI agent" for a job a form and an email template would do. Start small, measure whether it saves real time, and add autonomy only where the task truly needs it. Next, learn how agents connect to your tools: <a href="/blog/mcp-explained-for-small-business-owners/">MCP explained</a>.</p>
`,
  sources: [
    { name: 'Anthropic: Building effective agents', url: 'https://www.anthropic.com/engineering/building-effective-agents' },
  ],
};
