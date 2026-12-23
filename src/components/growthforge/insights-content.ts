export type InsightBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string };

export type Insight = {
  slug: string;
  category: 'Positioning' | 'Experience' | 'Growth' | 'Analytics' | 'Strategy' | 'Design';
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  author: string;
  featured?: boolean;
  cover: string;
  blocks: InsightBlock[];
  takeaways: string[];
};

export const insights: Insight[] = [
  {
    slug: 'positioning-before-promotion',
    category: 'Positioning',
    title: 'Positioning before promotion: why clarity beats volume',
    excerpt: 'More attention cannot repair an unclear offer. Build a position people can recognise, remember, and choose before investing in louder promotion.',
    readTime: '6 min read',
    date: 'November 2026',
    author: 'GrowthForge Strategy',
    featured: true,
    cover: '/growthforge/work-pixzen.webp',
    blocks: [
      { type: 'paragraph', text: 'When growth slows, the instinct is often to publish more, spend more, or enter another channel. Sometimes that is the right move. Often, though, the business is asking promotion to solve a problem that starts earlier: a potential customer cannot quickly tell what the company is for, why it is different, or whether it is meant for them. More reach then distributes the same uncertainty to more people. Positioning is not a slogan exercise. It is the practical work of making a choice easier.' },
      { type: 'heading', text: 'Find the decision hiding inside the category' },
      { type: 'paragraph', text: 'A category label is useful for orientation, but it rarely explains why a buyer should prefer one provider over another. Start with the decision the customer is trying to make. What are they trying to improve, avoid, or finally get under control? What makes that decision difficult? The answer should come from real conversations, sales questions, support requests, and the alternatives buyers compare, not from an internal brainstorm about what sounds distinctive.' },
      { type: 'paragraph', text: 'Then define the specific context where your offer is most useful. That can include a type of organisation, a stage of change, a constraint, or a particular job to be done. Specificity is not the same as excluding every other customer. It gives the right people a reason to lean in and gives the team a basis for deciding which claims, features, and channels deserve attention.' },
      { type: 'list', items: ['Name the customer and situation in plain language.', 'Describe the progress they want, not just the service you provide.', 'Identify a credible difference that matters during their decision.', 'State what you will not claim or prioritise.'] },
      { type: 'heading', text: 'Make the difference concrete and provable' },
      { type: 'paragraph', text: 'A useful position connects a customer need to a distinct way of meeting it. "Personal service" and "innovative solutions" are not differences until a buyer can see what they mean in practice. Explain the operating choice behind the promise: a focused scope, a particular sequence of work, a product designed around a demanding workflow, or a way of making decisions that reduces friction. The mechanism makes the claim tangible.' },
      { type: 'paragraph', text: 'Evidence should reinforce the claim without inflating it. Show the process, the interface, the people, or the decisions that support the experience. If you do not have strong proof yet, narrow the promise to what you can reliably deliver and build evidence as you work. Trust grows when the story and the actual experience match.' },
      { type: 'heading', text: 'Turn positioning into a working filter' },
      { type: 'paragraph', text: 'Positioning earns its keep when it changes daily choices. Use it to review a landing page, qualify an opportunity, plan a campaign, and decide whether a proposed feature belongs. If a piece of communication could describe almost any competitor, it probably needs a more specific customer, problem, or point of view. If a lead is outside the intended context, the team can respond deliberately rather than bending the offer on the spot.' },
      { type: 'paragraph', text: 'A simple internal brief can keep the work consistent: who it is for, what they need, what makes the offer relevant, how the difference works, and what proof is available. Treat that brief as a decision tool, not a script. The customer language will vary by channel, but the underlying choice should remain recognisable.' },
      { type: 'heading', text: 'Promote the clearest version first' },
      { type: 'paragraph', text: 'Before increasing volume, put the positioning in front of a small number of people who resemble the intended buyer. Ask them to explain the offer back to you, describe what they would compare it with, and point to anything that feels vague. Do not ask only whether they like the wording; approval is weaker evidence than comprehension. Use the confusion to improve the offer and its explanation, then test it in real sales and marketing contexts.' },
      { type: 'paragraph', text: 'Promotion amplifies a choice that is already understandable. When the position is clear, each channel can do its own job without inventing a new identity. The result is not guaranteed growth, but a more coherent basis for earning attention and learning from it. Start with clarity, then let reach work harder.' }
    ],
    takeaways: ['Define the customer situation before choosing a headline.', 'Make differentiation visible through a credible operating choice.', 'Use positioning to filter product, sales, and channel decisions.', 'Test for comprehension before increasing promotional volume.']
  },
  {
    slug: 'website-that-explains-itself',
    category: 'Experience',
    title: 'A website that explains itself',
    excerpt: 'A strong website does not make visitors decode the business. It answers the next useful question and makes the next step feel proportionate.',
    readTime: '6 min read',
    date: 'October 2026',
    author: 'GrowthForge Experience',
    cover: '/growthforge/work-wander.webp',
    blocks: [
      { type: 'paragraph', text: 'A website is often treated as a collection of pages to fill: a home page, a services page, a few proof points, and a contact form. Visitors do not experience it as a sitemap. They arrive with a question, partial context, and limited patience. A useful site recognises that uncertainty and resolves it in a sensible order. It says what the organisation does, who it helps, why the work is credible, and what to do next without requiring a guided tour.' },
      { type: 'heading', text: 'Write for the visitor who has not met you' },
      { type: 'paragraph', text: 'Teams tend to describe themselves through their internal structure: capabilities, departments, methodology, and preferred terminology. A first-time visitor is more likely to be asking whether this is relevant to a problem they already understand. Lead with the customer situation and the outcome you help create. Introduce your method after the visitor knows why it matters. This is not about simplifying the work; it is about sequencing the explanation so the detail has somewhere to land.' },
      { type: 'paragraph', text: 'A useful test is to show the first screen to someone unfamiliar with the organisation. Ask what they think the business does, who might use it, and what they would expect to find next. If they answer with your internal service labels but cannot describe the value, the page is naming components rather than explaining the offer. Rewrite the message before adding decoration or more sections.' },
      { type: 'heading', text: 'Build a path from orientation to confidence' },
      { type: 'paragraph', text: 'Not every visitor needs the same depth. Some need a quick confirmation; others need to assess risk, compare options, or bring a colleague into the decision. The page should support these different levels without forcing everyone through the same sales pitch. Give the visitor a clear summary first, then offer useful depth: how the work happens, what it includes, what it does not include, and what a first conversation can resolve.' },
      { type: 'list', items: ['Orientation: what the offer is and who it is for.', 'Relevance: which problem or situation it addresses.', 'Confidence: what the approach looks like and why it is credible.', 'Action: a next step with a clear expectation.'] },
      { type: 'paragraph', text: 'Navigation should reflect the questions visitors have, not the team chart. Labels such as "Services" can help, but a page still needs to explain how the options differ and when each is appropriate. If several offers overlap, describe the boundary between them. Clear boundaries reduce the feeling that a visitor must already know the right answer before asking for help.' },
      { type: 'heading', text: 'Make proof answer a real objection' },
      { type: 'paragraph', text: 'Proof is more useful when it answers a concern than when it merely signals that the company is successful. A process diagram can show how uncertainty is managed. A sample deliverable can make the quality bar visible. A team biography can explain relevant judgement. A testimonial, where available and approved, can describe what changed for a customer. Choose evidence that supports the promise on the page rather than placing generic proof in a decorative strip.' },
      { type: 'paragraph', text: 'Be precise about what evidence demonstrates. A polished portfolio image may show craft, but not necessarily the effect of the work. A list of capabilities may show breadth, but not the ability to coordinate them. State the context and contribution honestly. If results depend on factors outside your control, make that clear instead of implying a guaranteed outcome.' },
      { type: 'heading', text: 'Make the next step feel safe' },
      { type: 'paragraph', text: 'A call to action is a small promise about what happens after the click. "Get in touch" is familiar, but a visitor may still wonder whether they are about to receive a hard sell or be asked to prepare a detailed brief. Explain what the first interaction is for, who will respond, and what information is useful. Keep the form proportionate to the decision. Ask for enough context to respond well, not every detail the team might eventually need.' },
      { type: 'paragraph', text: 'Then check the experience on a phone, with a keyboard, and at a realistic reading pace. Make headings meaningful out of context, use readable contrast, and ensure controls are easy to identify. The site should explain itself in the moments when a person is scanning, distracted, or using assistive technology. That is not a finishing touch; it is part of the explanation.' },
      { type: 'paragraph', text: 'A self-explanatory website does not answer every question on one page. It helps people understand where they are, what is relevant, and how to learn more. When the sequence is sound, visual design can strengthen the message instead of compensating for its absence.' }
    ],
    takeaways: ['Lead with the visitor situation before internal service terminology.', 'Sequence pages from orientation to confidence and action.', 'Use evidence to answer specific concerns, not as decoration.', 'Explain the commitment behind every call to action.']
  },
  {
    slug: 'content-system-that-compounds',
    category: 'Strategy',
    title: 'Build a content system that compounds',
    excerpt: 'Consistent publishing is not a strategy on its own. Build a repeatable system around customer questions, useful expertise, and deliberate reuse.',
    readTime: '6 min read',
    date: 'September 2026',
    author: 'GrowthForge Content',
    cover: '/growthforge/work-agentify.webp',
    blocks: [
      { type: 'paragraph', text: 'Content plans often begin with a calendar and end with a backlog of half-finished ideas. The missing piece is usually not creativity. It is a system that connects what the business knows to what an audience needs, then makes the work sustainable to produce and improve. A compounding content system creates assets that remain useful, reveal new questions, and help the next piece become clearer. It does not mean publishing endlessly or pretending every article will perform forever.' },
      { type: 'heading', text: 'Start with questions that matter to a decision' },
      { type: 'paragraph', text: 'A topic can attract attention without helping the business or its audience move forward. Begin with questions customers ask while they are diagnosing a problem, comparing approaches, evaluating risk, or preparing to act. Sales and support teams can often point to these questions quickly. Listen for the moment behind the wording: what are people trying to decide, and what would help them make that decision with more confidence?' },
      { type: 'paragraph', text: 'Group related questions into a small set of themes that match the organisation\'s expertise and offer. A theme should be broad enough to support several useful treatments but specific enough to guide a reader toward a coherent understanding. For example, a theme about choosing a service model might include trade-offs, warning signs, implementation questions, and ways to assess fit. It should not be a loose bucket for anything vaguely related to the industry.' },
      { type: 'heading', text: 'Give every piece a job and a reader' },
      { type: 'paragraph', text: 'Before drafting, write a short brief: intended reader, question, useful conclusion, evidence available, and the action or next question the piece should support. This prevents an article from becoming a tour of everything the team knows. It also helps decide the right format. A detailed guide may suit a complicated decision; a concise checklist may be better when the audience needs to prepare for a conversation.' },
      { type: 'list', items: ['One defined audience and situation.', 'One question the piece will answer well.', 'A point of view supported by experience or evidence.', 'A useful next step that does not interrupt the reader.'] },
      { type: 'paragraph', text: 'Expertise is not a substitute for evidence. Distinguish what you have directly observed from what you infer, and say when a recommendation depends on context. If a subject requires specialist review, involve that person before publication. A clear limitation is more useful than a broad claim that sounds authoritative but cannot be defended.' },
      { type: 'heading', text: 'Design production around real capacity' },
      { type: 'paragraph', text: 'A process needs an owner, a decision-maker, and a realistic path from idea to publication. Define who contributes subject knowledge, who shapes the argument, who checks accuracy, and who approves the final version. Keep review rounds focused. One pass for substance and one for clarity can be more productive than asking every stakeholder to rewrite the same draft according to personal preference.' },
      { type: 'paragraph', text: 'Build in a place to record source material: customer questions, internal explanations, product details, and lessons from delivery. That repository reduces repeated interviews and makes it easier to spot gaps. It also protects quality when a contributor is unavailable. The goal is not to automate judgement, but to make good judgement easier to apply consistently.' },
      { type: 'heading', text: 'Reuse the thinking, not just the wording' },
      { type: 'paragraph', text: 'A substantial piece can become a short email, a sales discussion guide, a social post, or an update to a relevant service page. Reuse works when each format is adapted to the context. Pulling a sentence from an article into a social graphic is distribution; translating its central idea into an answer a salesperson can use is also operational value. Keep the original source available so the derivatives do not drift into contradiction.' },
      { type: 'paragraph', text: 'Review older work when the offer, terminology, or customer questions change. Some pieces need a small clarification; others should be combined, redirected, or retired. Treat maintenance as part of the editorial plan, not as an admission that publishing failed. Reliable information earns more trust than a large archive left to age without care.' },
      { type: 'paragraph', text: 'A durable system is modest enough to keep running and deliberate enough to teach the organisation. Start with the questions closest to customer decisions, publish at a pace the team can sustain, and make learning visible. Over time, the catalogue becomes more than a set of pages: it becomes a shared, testable account of how the business helps.' }
    ],
    takeaways: ['Choose topics from real customer decisions and recurring questions.', 'Give each piece a clear reader, job, and defensible point of view.', 'Assign ownership and reviews that fit actual team capacity.', 'Adapt useful thinking across channels and maintain the source material.']
  },
  {
    slug: 'paid-ads-after-product-market-fit',
    category: 'Growth',
    title: 'Paid ads after product-market fit: scale with discipline',
    excerpt: 'Paid media can accelerate a proven offer, but it cannot make a weak customer proposition reliable. Establish the operating conditions before raising spend.',
    readTime: '6 min read',
    date: 'August 2026',
    author: 'GrowthForge Growth',
    cover: '/growthforge/work-future.webp',
    blocks: [
      { type: 'paragraph', text: 'Paid advertising is attractive because it appears controllable: choose an audience, set a budget, launch creative, and watch the response. The control is real but incomplete. A campaign can create visits without creating durable demand, and an efficient acquisition cost can still hide poor retention, weak margins, or a sales process that cannot keep up. After a product has found a meaningful fit with customers, paid media can help extend what is working. The task is to scale the conditions, not just the spend.' },
      { type: 'heading', text: 'Define what is already working' },
      { type: 'paragraph', text: 'Before opening a new campaign, describe the customer and use case where the product consistently delivers value. What problem brought people in? What do successful customers understand before buying? Which objections are resolvable, and which indicate a poor fit? These answers keep targeting and creative anchored to the offer rather than to a platform\'s convenient audience labels.' },
      { type: 'paragraph', text: 'Use the business model to define a meaningful acquisition boundary. Consider contribution after delivery costs, the quality of retained customers, sales effort, and the time required to realise value. The appropriate threshold varies by company and can change as the product or operating model changes. A platform-reported conversion is a signal, not a business outcome. Agree on what counts before the campaign creates pressure to reinterpret it.' },
      { type: 'heading', text: 'Separate learning from expansion' },
      { type: 'paragraph', text: 'A campaign should answer a question. One test might explore whether a different problem framing is clearer; another might compare two landing-page explanations for the same audience. Change a limited number of meaningful variables at a time, and decide in advance what result would justify continuing, revising, or stopping. If creative, audience, offer, and destination all change together, the response is difficult to interpret.' },
      { type: 'list', items: ['State the customer hypothesis in ordinary language.', 'Choose a primary business outcome and a diagnostic signal.', 'Set a review point and a decision rule before launch.', 'Document what changed so learning can be reused.'] },
      { type: 'paragraph', text: 'Do not confuse a test with proof of a universal truth. Short-run results can reflect timing, channel conditions, or the people who happened to see the message. Look for consistency with sales conversations and product behaviour. When the signal is ambiguous, the sensible response may be to improve measurement or narrow the test rather than declare a winner.' },
      { type: 'heading', text: 'Keep the message and destination connected' },
      { type: 'paragraph', text: 'An ad makes an expectation. The landing page has to fulfil it quickly. Carry the same customer problem, promise, and terminology through the click, then provide enough detail to assess fit. If the ad promotes a specific use case but the destination opens with a broad catalogue, the visitor must do extra interpretation. That gap is a product and experience issue as much as a media issue.' },
      { type: 'paragraph', text: 'Creative should make the offer recognisable, not merely interruptive. Show how the product works, what decision it improves, or what a first step involves. Use claims the company can support. Strong creative can invite attention, but clarity helps the right audience self-select and gives the team cleaner feedback about the offer.' },
      { type: 'heading', text: 'Scale the operation with the campaign' },
      { type: 'paragraph', text: 'More demand puts pressure on fulfilment, onboarding, customer support, and sales response. Agree on capacity and handoffs before expanding reach. If people wait too long for an answer or receive an experience different from the promise, media efficiency becomes a misleading comfort. The campaign and the operating team are one system from the customer\'s point of view.' },
      { type: 'paragraph', text: 'Review performance across the path, not only inside the advertising account. Compare lead quality, completed sales, customer activation, and delivery feedback where those signals are available and responsibly connected. Keep definitions consistent between marketing and finance. If tracking cannot support a reliable conclusion, state the uncertainty instead of presenting a precise-looking dashboard as certainty.' },
      { type: 'paragraph', text: 'Paid growth works best as a disciplined extension of product understanding. Protect the offer that customers value, use campaigns to learn where and how it resonates, and increase investment only when the business can interpret the results and serve the demand. Scale is a decision made repeatedly, not a setting switched once.' }
    ],
    takeaways: ['Anchor campaigns in a specific customer and proven use case.', 'Set business thresholds and decision rules before launch.', 'Keep the ad promise and landing experience aligned.', 'Scale delivery capacity and measurement alongside media investment.']
  },
  {
    slug: 'measure-what-moves-the-business',
    category: 'Analytics',
    title: 'Measure what moves the business',
    excerpt: 'A useful measurement plan connects customer behaviour to decisions. Replace dashboard accumulation with a small, trusted set of signals and clear ownership.',
    readTime: '6 min read',
    date: 'July 2026',
    author: 'GrowthForge Analytics',
    cover: '/growthforge/work-genova.webp',
    blocks: [
      { type: 'paragraph', text: 'A business can collect more data than it can responsibly use. New dashboards often add visibility without improving decisions: the same chart is discussed, definitions differ between teams, and nobody is sure what action follows a change. Measurement becomes useful when it connects an important business question to observable behaviour, a trustworthy source, and an owner who can respond. The point is not to track everything. It is to reduce avoidable uncertainty.' },
      { type: 'heading', text: 'Start with a decision, not a metric' },
      { type: 'paragraph', text: 'Ask what decision the team needs to make and what information could change it. A leadership team deciding where to invest needs different evidence from a product team diagnosing an onboarding obstacle. If a number cannot influence a choice, it may still be useful context, but it should not be presented as the central measure of progress.' },
      { type: 'paragraph', text: 'Work backwards from the outcome the business cares about. Identify the customer actions that plausibly contribute to it, and then identify the behaviours the team can influence. This chain should be explicit. A page view may indicate exposure; it does not, by itself, establish intent or value. A completed form may show response; it does not necessarily show fit. Metrics need interpretation in context.' },
      { type: 'heading', text: 'Use a balanced set of signals' },
      { type: 'paragraph', text: 'A single headline metric can conceal important trade-offs. Pair an outcome measure with leading indicators and guardrails. For example, a growth team might monitor qualified demand alongside response time and customer activation. The exact measures depend on the business, but the principle is stable: observe whether the desired result is occurring, whether the process is moving in a useful direction, and whether quality is being damaged along the way.' },
      { type: 'list', items: ['Outcome: what business or customer result should improve?', 'Driver: what behaviour might contribute to that result?', 'Guardrail: what must not deteriorate as the team acts?', 'Context: what conditions help explain the observed change?'] },
      { type: 'paragraph', text: 'Do not label an indicator as a cause simply because it moves at the same time as an outcome. It is a hypothesis about a relationship until the team has stronger reason to believe otherwise. This distinction does not make the metric useless. It makes the conversation more honest and helps direct further investigation.' },
      { type: 'heading', text: 'Make definitions and ownership visible' },
      { type: 'paragraph', text: 'A metric needs a plain-language definition, a source, a reporting cadence, and an owner. Clarify what is included and excluded, when the value is considered final, and who can investigate a discrepancy. If marketing counts a qualified lead differently from sales, the disagreement is not a dashboard bug; it is an operational definition that needs resolution.' },
      { type: 'paragraph', text: 'Data quality is part of the measurement plan. Check that tracking reflects the real customer journey, that consent and privacy requirements are respected, and that the implementation is maintained when the site or product changes. Record known blind spots. A transparent limitation is safer than false precision, especially when leaders use a number to allocate resources or assess performance.' },
      { type: 'heading', text: 'Build a meeting around action' },
      { type: 'paragraph', text: 'A review should make the next decision easier. Begin with the question, look at the smallest useful set of measures, note what changed, and distinguish observation from explanation. Then agree on an action, an owner, and what evidence will show whether the action helped. If there is no decision to make, the team may need a different cadence or a different audience for that report.' },
      { type: 'paragraph', text: 'Keep a short decision log. It records why a change was made, what the team expected, and what happened afterward. This helps prevent repeated debates and gives future colleagues context that a chart cannot provide. It also makes it easier to revisit a belief when new evidence challenges it.' },
      { type: 'paragraph', text: 'Good analytics does not remove judgement. It gives judgement a sturdier footing. Choose measures that answer real questions, explain their limits, and connect each review to a decision someone owns. A smaller measurement system that people trust will usually serve the business better than an impressive collection nobody can act on.' }
    ],
    takeaways: ['Choose metrics only after clarifying the decision they support.', 'Balance outcomes with leading signals and quality guardrails.', 'Document definitions, data limitations, and accountable owners.', 'Use review meetings to make and record specific decisions.']
  },
  {
    slug: 'brand-consistency-without-boredom',
    category: 'Design',
    title: 'Brand consistency without boredom',
    excerpt: 'Consistency is not repetition. Create a recognisable design system with enough flexibility to meet different audiences and moments.',
    readTime: '6 min read',
    date: 'June 2026',
    author: 'GrowthForge Design',
    cover: '/growthforge/work-pixzen.webp',
    blocks: [
      { type: 'paragraph', text: 'Brand consistency is often reduced to a narrow checklist: use the approved colours, place the logo correctly, and select the designated typeface. Those rules matter, but they do not make a brand coherent on their own. A company can follow every visual rule and still sound different on each channel or leave people unsure what it stands for. Equally, a team that treats consistency as exact repetition can make useful communication feel mechanical. The goal is recognisable character, expressed appropriately.' },
      { type: 'heading', text: 'Separate the anchors from the variables' },
      { type: 'paragraph', text: 'Start by identifying the elements that should remain stable: the central promise, point of view, verbal character, core visual cues, and standards of care. These are the anchors people can learn to recognise. Then identify what can change to fit a context: format, image subject, message emphasis, layout density, or level of detail. Without this distinction, teams either lock everything down or make every execution from scratch.' },
      { type: 'paragraph', text: 'A useful brand system explains why a rule exists. "Use this colour" is less actionable than "this colour signals the primary action and must remain legible against its background." The explanation helps people make sound choices in new situations, including cases the original guideline did not anticipate. Rules should protect meaning and usability, not merely preserve a designer\'s preference.' },
      { type: 'heading', text: 'Create a small set of expressive principles' },
      { type: 'paragraph', text: 'Principles can guide work across visual and verbal channels. A brand might be direct but not abrupt, optimistic but not ungrounded, or technically capable without making every message sound like documentation. Translate each principle into examples and boundaries. Show what it looks like in a headline, an interface, a social post, and a response when something goes wrong.' },
      { type: 'list', items: ['Define a recognisable voice and the limits of that voice.', 'Show how visual hierarchy changes with the communication task.', 'Specify accessibility and readability standards as non-negotiables.', 'Provide examples that illustrate intent, not only approved layouts.'] },
      { type: 'paragraph', text: 'Examples need room for interpretation. If every example is treated as a template, the system will copy the surface while missing the reason behind it. Explain what should stay consistent and what the creator is free to adapt. That makes it easier to produce work that feels related without looking like a duplicate.' },
      { type: 'heading', text: 'Design for the situation, not the channel label' },
      { type: 'paragraph', text: 'A social post, a sales presentation, and a product interface have different jobs, even if they share a channel or audience. A system should respond to the task: reassure, explain, invite, guide, or help someone recover from an error. When the task changes, the layout and tone may need to change too. Consistency comes from the same underlying judgement, not from forcing the same composition everywhere.' },
      { type: 'paragraph', text: 'Build reusable components where repetition improves clarity and speed, such as navigation, forms, content cards, and common messages. Keep room for distinctive editorial or campaign work when a standard component would weaken the idea. A design system is a tool for making coherent choices, not a prohibition on making new ones.' },
      { type: 'heading', text: 'Let variation earn its place' },
      { type: 'paragraph', text: 'Variation is useful when it serves a clear purpose: reaching a different audience, making a complex idea easier to understand, or giving a major message room to stand out. Before changing a visual or verbal convention, ask what the change helps the audience notice or do. If the answer is only that the team wants something fresh, look for a more meaningful source of distinctiveness.' },
      { type: 'paragraph', text: 'Review the system through actual work rather than only through the guideline document. Gather examples across teams, identify where interpretation is drifting, and ask whether the rule is unclear, the asset is missing, or the work has a legitimate need to differ. Sometimes inconsistency reveals a process problem; sometimes it reveals that the system has not kept pace with the organisation.' },
      { type: 'paragraph', text: 'A living brand system makes the familiar dependable and the new possible. Establish a few strong anchors, explain the judgement behind them, and give teams examples that leave room to respond to context. That is how a brand becomes recognisable without sounding or looking as if it has only one thing to say.' }
    ],
    takeaways: ['Define stable brand anchors separately from adaptable elements.', 'Explain the intent behind rules so teams can apply them in new contexts.', 'Build reusable components for clarity, not as a ban on originality.', 'Review real work to distinguish drift from useful evolution.']
  }
];

export function getInsight(slug: string): Insight | undefined {
  return insights.find(i => i.slug === slug);
}
