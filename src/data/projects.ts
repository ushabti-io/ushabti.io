// One place for every project's copy and status. Status lines go stale:
// update them here when a project releases.

export type Glyph = 'feather' | 'locus' | 'gateway' | 'writ' | 'ammit' | 'deben' | 'deck';

export interface Link {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  name: string;
  glyph: Glyph;
  /** CSS custom property that holds the product accent. */
  accent: string;
  /** Card line, under 80 characters. */
  line: string;
  /** Short status chip for the card. */
  status: string;
  /** Longer, honest status for the project page. */
  statusNote: string;
  /** Heading over the feature list: "What it does" or "What it will do". */
  featuresHeading: string;
  features: string[];
  tryIt?: { note: string; code: string };
  links: Link[];
  license?: string;
}

export const projects: Project[] = [
  {
    slug: 'ushabti',
    name: 'ushabti',
    glyph: 'feather',
    accent: '--product-ushabti',
    line: 'DevOps agents that watch infrastructure and act only through a safety gate.',
    status: 'Pre-release, 0.1.0.dev4 on PyPI',
    statusNote:
      'Pre-release. The safety gate, the audit log, and the Prometheus and Kubernetes implements work against real systems. The Proxmox implements are tested only against a fake client; they have not run against a live host yet.',
    featuresHeading: 'What it does',
    features: [
      'Watches the systems you point it at and compares what it sees to a description of healthy.',
      'Asks a model what to do when the two differ: Anthropic models, or any OpenAI-compatible endpoint such as Ollama or vLLM.',
      'Every write passes the weighing, a safety gate, before it runs. By default nothing runs at all: it records what it would have done.',
      'Papyrus, an append-only audit log, records each verdict before the action it allows.',
      'Runs one agent on its own, several side by side, or many under an overseer.',
    ],
    tryIt: {
      note: 'One ushabti in solo mode with Docker Compose and the fake model. It needs no API key and no cluster, and it changes nothing.',
      code: `git clone https://github.com/ushabti-io/ushabti.git && cd ushabti
export USHABTI_ADMIN_TOKEN="$(openssl rand -hex 32)"
docker compose -f deploy/compose/solo.yaml up --build --detach
curl http://127.0.0.1:8080/healthz`,
    },
    links: [
      { label: 'GitHub', href: 'https://github.com/ushabti-io/ushabti' },
      { label: 'Safety model', href: 'https://github.com/ushabti-io/ushabti/blob/main/docs/safety.md' },
      { label: 'PyPI', href: 'https://pypi.org/project/ushabti/' },
    ],
    license: 'Apache 2.0',
  },
  {
    slug: 'locus',
    name: 'locus',
    glyph: 'locus',
    accent: '--product-locus',
    line: 'Hierarchical Markdown memory for AI agents, served over MCP.',
    status: '0.10.0 on PyPI as locus-mcp',
    statusNote: 'Released. 0.10.0 is on PyPI as locus-mcp.',
    featuresHeading: 'What it does',
    features: [
      'Stores memory as a palace of Markdown: each directory is a room, read on demand.',
      'An agent reads INDEX.md first, then opens only the room it needs, so context windows stay small.',
      'Session logs accumulate until consolidation merges them into canonical files.',
      'Ships as an MCP server, Claude Code skills, a Python Agent SDK entrypoint, and CLI tools for recall, lint, audit and signing.',
    ],
    tryIt: {
      note: 'Install, create a palace from the packaged example, and run the MCP server.',
      code: `pip install locus-mcp
locus init ~/.locus
locus-mcp --palace ~/.locus`,
    },
    links: [
      { label: 'GitHub', href: 'https://github.com/ushabti-io/locus' },
      { label: 'Wiki', href: 'https://github.com/ushabti-io/locus/wiki' },
      { label: 'PyPI', href: 'https://pypi.org/project/locus-mcp/' },
    ],
    license: 'MIT',
  },
  {
    slug: 'systemone-gateway',
    name: 'systemone-gateway',
    glyph: 'gateway',
    accent: '--product-gateway',
    line: 'One local endpoint for decision models.',
    status: '0.1.0',
    statusNote: 'Version 0.1.0. Real model runs need an Apple Silicon Mac; the test suite runs anywhere against a fake upstream.',
    featuresHeading: 'What it does',
    features: [
      'Serves one API, POST /v1/systemone; each request picks its model by name, and GET /v1/models lists them.',
      'Routes to servers that already speak System One: Unsloth Studio, llama-server in router mode, KnowLine, glide-mlx, kev.serve and oMLX.',
      'Launches those servers on demand, and wraps models that ship inference code but no server.',
      'Binds to 127.0.0.1 by default, with a local-only dashboard.',
    ],
    tryIt: {
      note: 'On an Apple Silicon Mac. Use "model": "mock" to try the API without loading anything.',
      code: `uv sync
cp models.example.yaml models.yaml
uv run systemone-gateway --config models.yaml   # http://127.0.0.1:8700`,
    },
    links: [
      { label: 'GitHub', href: 'https://github.com/ushabti-io/systemone-gateway' },
      { label: 'Spec', href: 'https://github.com/ushabti-io/systemone-gateway/blob/main/docs/SPEC.md' },
    ],
    license: 'Apache 2.0',
  },
  {
    slug: 'writ',
    name: 'writ',
    glyph: 'writ',
    accent: '--product-writ',
    line: 'Writes the docs a coding agent works from, then reviews its work against them.',
    status: 'Pre-release; Stage 0 in progress',
    statusNote:
      'Pre-release. The specification is baselined as spec-v1.2, and Stage 0, the core CLI, is being built. Nothing is usable yet.',
    featuresHeading: 'What it will do',
    features: [
      'One request form, three levels: Relaxed asks for three fields; Normal and Strict ask for more and hold the agent to more.',
      'Seven built-in templates produce the governing documents the level needs, as plain Markdown.',
      'The agent proposes a plan you accept before it can modify files.',
      'When the work has to deviate from the plan, the agent proposes a change and waits.',
      'Reviews are short fixed questions with a closed set of answers, so a verdict is never free text.',
      'One static binary per OS and architecture. It never commits, and never edits or deletes your existing documents.',
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/ushabti-io/writ' }],
    license: 'MIT or Apache 2.0',
  },
  {
    slug: 'ammit',
    name: 'ammit',
    glyph: 'ammit',
    accent: '--product-ammit',
    line: 'Pull request review with a model that runs on your own machine.',
    status: '0.1.0',
    statusNote:
      'Version 0.1.0, installed from GitHub; it is not on PyPI. GitHub is the only code host it supports today.',
    featuresHeading: 'What it does',
    features: [
      'Reviews a working tree or a GitHub pull request with any OpenAI-compatible server: llama-server, Ollama, LM Studio, vLLM, or a router in front of them.',
      'Sizes the review to the change: a docs-only PR gets a docs check in a few minutes; a large change to sensitive paths gets every pass.',
      'Checks facts without a model: links and anchors that do not resolve, paths that do not exist, docs still naming an old version, a missing CHANGELOG entry.',
      'Refuses a router\'s auto model, so your code does not fail over to a cloud provider, and flags any reply served by a different model.',
      'ammit watch reviews new pull requests from authors you trust, on a launchd or systemd timer.',
      'ammit eval turns review comments already left on your past PRs into an answer key and scores each model against it.',
    ],
    tryIt: {
      note: 'Python 3.10 or later, standard library only. Point it at your server, then review the working tree. The dev pass never posts.',
      code: `uv tool install git+https://github.com/ushabti-io/ammit
export REVIEW_BASE_URL=http://localhost:8080/v1
export REVIEW_MODEL=<your model id>
ammit dev`,
    },
    links: [{ label: 'GitHub', href: 'https://github.com/ushabti-io/ammit' }],
    license: 'Apache 2.0',
  },
  {
    slug: 'deben',
    name: 'deben',
    glyph: 'deben',
    accent: '--product-deben',
    line: 'Benchmarks local models on your own tasks before they get real work.',
    status: 'Pre-release; nothing new run yet',
    statusNote:
      'Pre-release. The suites and past results are copied in and imported into one table, and the runner plans jobs with --dry-run. Nothing new has been run with it yet.',
    featuresHeading: 'What it will do',
    features: [
      'One manifest of every local model build: format, path, role (chat or decision), tier and draft files.',
      'One runner for every suite: speed, speculative decoding, knowledge, use-case tasks, code review and decision models.',
      'One results table, with past results imported and tagged so new runs never overwrite them.',
      'Measures each model on its fastest engine and config, and records the engine version.',
      'Never benchmarks through a router\'s auto model, so a run cannot fail over to another provider.',
    ],
    tryIt: {
      note: 'Plan every job for the models on disk. A dry run loads nothing.',
      code: `git clone https://github.com/ushabti-io/deben.git && cd deben
uv sync
uv run python -m deben.run --dry-run`,
    },
    links: [{ label: 'GitHub', href: 'https://github.com/ushabti-io/deben' }],
    license: 'Apache 2.0',
  },
  {
    slug: 'sigil',
    name: 'sigil',
    glyph: 'deck',
    accent: '--product-sigil',
    line: 'Stream Deck plugins for your dev environment, cloud and AI agents.',
    status: 'Coming soon',
    statusNote: 'Coming soon. Nothing is released yet.',
    featuresHeading: 'What it will do',
    features: [
      'sigil-env: keys for terminals, editors and workspaces.',
      'sigil-infra: status and safe actions on clusters and hosts.',
      'sigil-agents: keys for local and remote models and agents.',
      'Each plugin installs on its own, and every key follows one design, so a page of keys from different plugins reads as one set.',
    ],
    links: [],
  },
];
