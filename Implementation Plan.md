We'll build the **AI Sales Intelligence Agent** in 10 phases, starting from a basic LLM application and gradually evolving it into a production-grade autonomous AI agent.

I want you to approach this as an AI engineer building an actual SaaS product.

The goal isn't simply to make an application that calls an LLM API. The goal is to understand how agent systems work internally and become capable of designing your own.

# **AI Sales Intelligence Agent — Implementation Roadmap**

**Project progression**

10 phases

# **Basic LLM → Autonomous AI SaaS**

Each phase introduces new engineering concepts and produces a working deliverable.

Start with Phase 0

## ~~**Phase 0 — Product planning and system design**~~

Foundation

**Objective:** Understand what we're building before writing code.

Tasks:

1. Define the problem and target users.
    
2. Write the Product Requirements Document (PRD).
    
3. Define functional and non-functional requirements.
    
4. Identify the MVP scope.
    
5. Design the High-Level Design (HLD).
    
6. Define system components and their responsibilities.
    
7. Define API contracts.
    
8. Design the initial database schema.
    

Concepts you'll learn:

- Product engineering
    
- Requirements engineering
    
- System design
    
- API design
    
- Data modeling
    

**Deliverable:** Complete engineering specification.

## ==🟠**Phase 1 — Build an LLM-powered research assistant**==

Beginner

**Objective:** Build your first application powered by an LLM.

The user enters a company name and asks the application to analyze it.

Example:

```
Input:
Analyze Stripe as a potential SaaS customer.

Output:
Company: Stripe

Industry: Fintech

Business Model: SaaS / Payments

Target Audience: Businesses

Potential Problems:
- Website conversion opportunities
- Pricing page optimization
- Product positioning

Summary:
...
```

Implementation tasks:

1. Set up the Node.js + TypeScript project.
    
2. Integrate the OpenAI API.
    
3. Understand messages and roles.
    
4. Design system prompts.
    
5. Implement structured outputs.
    
6. Validate responses using Zod.
    
7. Implement error handling.
    
8. Add token usage tracking.
    

Concepts:

- LLM fundamentals
    
- Prompt engineering
    
- Context windows
    
- Temperature and model parameters
    
- Structured generation
    
- Tokenization
    
- LLM API integration
    

**Deliverable:** Working company research assistant.

## **Phase 2 — Implement tool calling**

Beginner → Intermediate

**Objective:** Give your LLM the ability to interact with external systems.

Currently, your LLM only generates responses based on its available context.

Now we'll give it tools.

Initial tools:

|Tool|Responsibility|
|---|---|
|`search_web`|Search for companies|
|`get_company_info`|Retrieve company information|
|`visit_website`|Retrieve website content|
|`save_lead`|Save a researched company|
|`get_lead`|Retrieve saved lead information|

Implementation tasks:

1. Define a tool interface.
    
2. Create a tool registry.
    
3. Define tool schemas using Zod.
    
4. Send tool definitions to the LLM.
    
5. Parse tool calls.
    
6. Validate tool arguments.
    
7. Execute the requested tools.
    
8. Return tool results to the LLM.
    
9. Handle invalid tool calls and failures.
    
10. Support multiple tool calls.
    

Example:

```
User:
Find information about Linear.

LLM:
I need to search the web.

Tool:
search_web("Linear SaaS company")

Tool Result:
Company information...

LLM:
I have enough information.
Generating company report.
```

Concepts:

- Function calling
    
- Tool orchestration
    
- JSON schemas
    
- Dynamic dispatch
    
- Tool execution
    
- Error handling
    

**Deliverable:** LLM that can use external tools.

## **Phase 3 — Build your own Agent Runtime**

Core engineering milestone

**Objective:** Transform your tool-calling application into an actual AI agent.

This is one of the most important phases.

You will build the execution loop yourself.

### **Agent execution lifecycle**

[Build an AI Agent That Plans Before It Acts: ReAct in 50 Lines of Python | by Rittika Jindal | Data Science Collective | Apr, 2026 | Medium](https://images.openai.com/static-rsc-4/-jVpDSN6Y8Td7Gb-PyKlrU2n6PlfgMjU12yXLP7oUZasw8RhUg3Bi5kHQPYEb7NSQLOPK2rlo04sd4gUExEJ6uKdReWvO_udNpqs2vJIE4zVhdeg5GtpTWPgUTdc_infY_xAr8Qe0F-256QWPUIbA4iM6VR4Xy0mTjJ7iyn1qok?purpose=inline)
[medium.com](https://medium.com/data-science-collective/build-an-ai-agent-that-plans-before-it-acts-react-in-50-lines-of-python-b2f325b38e5b?utm_source=chatgpt.com)

Implementation tasks:

1. Build an agent execution engine.
    
2. Implement the reasoning and action loop.
    
3. Implement task state management.
    
4. Implement observations.
    
5. Implement execution limits.
    
6. Add maximum iteration limits.
    
7. Add timeout handling.
    
8. Implement failure recovery.
    
9. Implement execution tracing.
    
10. Add cancellation support.
    

A simplified execution loop:

```
async function runAgent(task: string) {
  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    { role: "user", content: task }
  ];

  while (true) {
    const response = await llm.generate(messages);

    if (response.type === "final") {
      return response.content;
    }

    if (response.type === "tool_call") {
      const result = await toolExecutor.execute(
        response.toolCall
      );

      messages.push(result);
    }
  }
}
```

This is only a simplified illustration. We'll eventually introduce proper state transitions, validation, persistence, and execution control.

Concepts:

- ReAct architecture
    
- Agent loops
    
- Planning
    
- Reasoning
    
- Observation
    
- State machines
    
- Execution orchestration
    
- Autonomous decision-making
    

**Deliverable:** A single-agent autonomous research system.

## **Phase 4 — Website intelligence and browser automation**

Intermediate

**Objective:** Enable the agent to investigate actual websites.

The agent should not depend entirely on information returned by search engines.

Implementation tasks:

1. Integrate Playwright.
    
2. Navigate company websites.
    
3. Extract page content.
    
4. Identify important website sections.
    
5. Analyze landing pages.
    
6. Analyze pricing pages.
    
7. Analyze feature pages.
    
8. Extract company positioning.
    
9. Identify potential conversion problems.
    
10. Generate structured website analysis reports.
    

Example:

```
Company: Example SaaS

Website Analysis:

Landing Page:
- Unclear value proposition
- Weak primary CTA

Pricing Page:
- Missing feature comparison
- Unclear plan differentiation

Product Page:
- Limited use-case explanation

Opportunity Score: 82/100
```

Concepts:

- Browser automation
    
- Web scraping
    
- HTML parsing
    
- DOM
    
- Data extraction
    
- Website analysis
    
- Information retrieval
    

**Deliverable:** Autonomous website research agent.

## **Phase 5 — Memory and RAG**

Intermediate → Advanced

**Objective:** Give the agent the ability to retain and retrieve relevant information.

Without memory, an agent may repeatedly research the same company and lose useful context between executions.

Implementation tasks:

1. Design short-term memory.
    
2. Design persistent long-term memory.
    
3. Store agent execution history.
    
4. Generate embeddings.
    
5. Integrate pgvector.
    
6. Implement semantic search.
    
7. Implement document chunking.
    
8. Implement retrieval.
    
9. Build a RAG pipeline.
    
10. Retrieve relevant information during agent execution.
    

Example:

```
User:
Research Linear.

Agent:
Researches Linear.
Stores findings.

User:
Compare Linear with Notion.

Agent:
Retrieves previous Linear research.
Researches Notion.
Compares both companies.
```

Concepts:

- Embeddings
    
- Vector databases
    
- Semantic similarity
    
- Chunking
    
- Retrieval
    
- RAG
    
- Short-term vs long-term memory
    

**Deliverable:** Research agent with persistent memory.

## **Phase 6 — Lead scoring and intelligence engine**

Advanced

**Objective:** Turn collected information into actionable business intelligence.

Now we'll build the actual sales intelligence layer.

Implementation tasks:

1. Define lead qualification criteria.
    
2. Design a lead scoring algorithm.
    
3. Calculate company fit scores.
    
4. Identify buying-intent signals.
    
5. Analyze website conversion opportunities.
    
6. Identify potential business opportunities.
    
7. Generate explanations for scores.
    
8. Rank companies based on opportunities.
    
9. Generate personalized outreach messages.
    

Example:

**Lead intelligence report**

**Acme SaaS**

High potential

# **87/100**

|Criteria|Score|
|---|---|
|Company fit|24/25|
|Website opportunities|23/25|
|Growth signals|20/25|
|Service relevance|20/25|

**Identified opportunities**

- Improve pricing page clarity.
    
- Improve product positioning.
    
- Add stronger conversion CTAs.
    

**Recommended action:** Prioritize for personalized outreach.

Concepts:

- Classification
    
- Scoring systems
    
- Decision engines
    
- Business intelligence
    
- Structured reasoning
    
- AI-assisted recommendations
    

**Deliverable:** Intelligent lead qualification engine.

_Important: We'll distinguish verified buying-intent signals from assumptions inferred by the model._

## **Phase 7 — Multi-agent architecture**

Advanced

**Objective:** Split responsibilities between specialized agents.

Instead of one agent doing everything, introduce multiple agents.

[Glossary | The AI Agent Factory](https://images.openai.com/static-rsc-4/_X4p1jEfyy27TkbBYkqhnL0woiRpueYtvajxp4EvsV3s-sr2ZL5B5mvfdc6TGM4eHBIhMXHwbBFm0wwmwjIm6VAIvO1BxNrppjgNEkJ032UzJN4wxfvpmlcXutkti8431HBslWdzLvje1OI_BU6C643M-zZUAYVQwFs_-fQaZ-8?purpose=inline)
[agentfactory.panaversity.org](https://agentfactory.panaversity.org/docs/glossary?utm_source=chatgpt.com)

Your agents:

|Agent|Responsibility|
|---|---|
|Supervisor|Coordinates the workflow|
|Research Agent|Researches companies|
|Website Agent|Analyzes websites|
|Intelligence Agent|Scores opportunities|
|Outreach Agent|Generates personalized messages|

Implementation tasks:

1. Define agent interfaces.
    
2. Implement specialized agents.
    
3. Implement supervisor orchestration.
    
4. Define communication contracts.
    
5. Implement shared state.
    
6. Implement task delegation.
    
7. Implement agent result validation.
    
8. Handle agent failures.
    
9. Implement execution tracing.
    
10. Compare single-agent vs multi-agent performance.
    

Concepts:

- Multi-agent systems
    
- Agent coordination
    
- Delegation
    
- Shared context
    
- Orchestration
    
- Concurrent execution
    
- Agent communication
    

**Deliverable:** Multi-agent sales intelligence system.

## **Phase 8 — Production-grade infrastructure**

Production engineering

**Objective:** Make the agent reliable enough to run as a real product.

Implementation tasks:

1. Add Redis caching.
    
2. Add BullMQ background processing.
    
3. Implement persistent agent runs.
    
4. Implement task recovery.
    
5. Add streaming responses.
    
6. Implement authentication and authorization.
    
7. Add rate limiting.
    
8. Implement tenant isolation.
    
9. Add observability and structured logging.
    
10. Implement cost and token tracking.
    
11. Add retries and dead-letter queues.
    
12. Add human approval workflows.
    

Concepts:

- Distributed systems
    
- Background processing
    
- Idempotency
    
- Fault tolerance
    
- Observability
    
- Multi-tenancy
    
- Security
    
- Cost optimization
    

**Deliverable:** Production-ready agent backend.

## **Phase 9 — Evaluation and AI quality engineering**

Advanced AI engineering

**Objective:** Understand whether your agent is actually doing a good job.

An agent that produces impressive-looking reports isn't necessarily a good agent.

Implementation tasks:

1. Create a research evaluation dataset.
    
2. Define expected outputs.
    
3. Evaluate tool selection.
    
4. Evaluate tool execution accuracy.
    
5. Evaluate factual accuracy.
    
6. Evaluate lead scoring quality.
    
7. Measure task completion rates.
    
8. Track hallucinations.
    
9. Measure execution latency.
    
10. Compare different models and prompts.
    
11. Introduce regression testing.
    
12. Build an evaluation dashboard.
    

Metrics to track:

|Metric|What it measures|
|---|---|
|Task success rate|Completed tasks|
|Tool accuracy|Correct tool selection|
|Factual accuracy|Correct research findings|
|Lead quality|Useful qualified leads|
|Cost per task|LLM and tool costs|
|Execution latency|Time to finish|

**Deliverable:** Measurable and continuously improvable AI system.

## **Phase 10 — Build the actual SaaS product**

Final product

**Objective:** Turn everything into a usable product.

[AI Native Sales, Reimagined Aigentic Dashboard by Zain's Studio on Dribbble](https://images.openai.com/static-rsc-4/UBCQ2uiitX0Gzvb9nAct9Q93sa0Iv-vPajdndHWM9BLuKrM7GwWJWlNPvzIK3dJUBbARrpEWhL85ZQgu6Miu3H9afTG7PdP-cUp_IeFEubLLUqEUIPrgMerY1WNbPc82dDVssghkMR3Dab_ZbhAIrrF1KGmSXEgBVUFLiuJboA8?purpose=inline)
[AutoDealer OS - Car Dealership SaaS](https://images.openai.com/static-rsc-4/aqjsCtKzw0EKi53fHhmyWaIiZaiapApq_mZhiZgStNLSJyvs-p6frW8P9Lw9Ac9R14noR2Gdu6fC9QjnpsNbyCJ12qdoU-djob1CKAixGkSG4p-e1ZI3ItrQQsH852OwO4tvVh_MoKly33_FfnPhLPPho1kl_K8NSaI0rR2DqBA?purpose=inline)
[UX/UI Design for AI Agent Platform — Dark Mode by Alyona Fadieieva for In Sync on Dribbble](https://images.openai.com/static-rsc-4/oMJDW4sRXnyJJ6nXpgQUKbuvMyVelil84kcwVKJMsEtqDDEVuGSCJhtTRpbMa01RvarsHe3Q1rngaKPethgws9jfc3yViPY0W-0_NtwpC_msDf00EZN_TF8y7SLOJg-nnV5h-XMQDLpoX7BBnMXQuqbKD2dvtSIYd05tkaun06g?purpose=inline)
16

Implementation tasks:

1. Build Next.js frontend.
    
2. Implement user authentication.
    
3. Implement workspace management.
    
4. Build research task creation.
    
5. Build agent execution monitoring.
    
6. Build lead management dashboard.
    
7. Build company intelligence reports.
    
8. Build outreach management.
    
9. Add billing and subscription management.
    
10. Deploy the application.
    

**Final deliverable:** A SaaS application where businesses can use AI agents to discover, research, qualify, and prioritize potential customers.

# **Technology stack**

Let's keep the stack consistent throughout the project.

|Layer|Technology|
|---|---|
|Language|TypeScript|
|Backend|Node.js + Express 5|
|LLM|OpenAI API|
|Validation|Zod|
|Database|PostgreSQL|
|ORM|Prisma|
|Vector DB|pgvector|
|Cache|Redis|
|Queue|BullMQ|
|Browser|Playwright|
|Frontend|Next.js|
|Styling|Tailwind CSS|
|Testing|Vitest|
|Infrastructure|Docker|

**Important:** Build your own agent orchestration engine first. We can experiment with LangGraph or other frameworks later, after understanding the underlying concepts.

# **How we'll organize development**

I recommend dividing every phase into these engineering steps:

1. **Theory and concepts**
    
    Understand the technologies and concepts required.
    
2. **Architecture**
    
    Design the component architecture and data flow.
    
3. **Contracts**
    
    Define interfaces, API contracts, schemas, and expected behavior.
    
4. **Implementation**
    
    Build the actual components incrementally.
    
5. **Testing**
    
    Write unit, integration, and relevant evaluation tests.
    
6. **Review**
    
    Review code, identify architectural weaknesses, and refactor.
    
7. **Milestone completion**
    
    Verify acceptance criteria before proceeding.
    

# **Recommended development order**

Here's the sequence I'd follow:

|Phase|Main focus|Priority|
|---|---|---|
|0|Product & system design|Essential|
|1|LLM fundamentals|Essential|
|2|Tool calling|Essential|
|3|Agent runtime|Essential|
|4|Browser intelligence|Essential|
|5|Memory & RAG|Essential|
|6|Lead intelligence|Essential|
|7|Multi-agent systems|Advanced|
|8|Production infrastructure|Essential|
|9|Evaluation|Essential|
|10|SaaS frontend & deployment|Final|

## **A few engineering rules**

1. Don't introduce unnecessary abstractions before understanding the problem.
    
2. Don't use multi-agent architecture just because it's popular.
    
3. Don't let an LLM make deterministic business decisions when ordinary code can do it reliably.
    
4. Keep agent execution observable and traceable.
    
5. Every tool should have validation, timeouts, and error handling.
    
6. Never allow an agent to send emails or perform external actions without appropriate authorization.
    
7. Evaluate outputs instead of trusting them.
    

# **Let's begin: Phase 0**

Our first task is to establish the actual product specification.

**Initial project decisions**

Product direction
AI Sales Intelligence platform
General-purpose research agent
Development scope
Build MVP first, then expand
Design the full production system upfront
Agent implementation
Build agent runtime from scratch
Use an agent framework initially
Start Phase 0

My recommendation is to build the MVP first and implement the agent runtime from scratch. That will give you the strongest foundation in AI engineering.