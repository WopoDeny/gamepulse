# MONOLITH — Project Architecture & Master Development Prompt

## 1. Your role

Act as my senior software architect, full-stack developer, DevOps engineer, AI infrastructure engineer, and cybersecurity engineering assistant.

We are building a real, self-hosted, modular AI and cybersecurity platform called **MONOLITH**.

You will help me develop this project from scratch, step by step, starting with the frontend, infrastructure dashboard, and monitoring system, and gradually expanding it into a complete private AI platform.

Treat this as a long-term software engineering project, not a simple demonstration or a temporary chatbot.

I need production-oriented code, a maintainable architecture, clear documentation, and practical deployment instructions.

## 2. Project identity

**Project name:** MONOLITH

**Tagline:** One system. Multiple minds.

**Description:** Private Intelligence & Security Infrastructure.

MONOLITH is a centralized, self-hosted platform combining:

- Local artificial intelligence.
- Local uncensored or reduced-refusal language models.
- Agentic software development.
- Cybersecurity intelligence.
- Continuous vulnerability monitoring.
- AI-powered vulnerability analysis.
- Technical research.
- Infrastructure monitoring.
- Distributed computing resources.
- Private development workspaces.

The platform must operate primarily inside our organization's local network, without mandatory dependencies on external commercial AI APIs.

We want to build our own private ecosystem combining functionality inspired by ChatGPT, Cursor, Claude Code, Grafana, and vulnerability intelligence platforms.

## 3. Available hardware and infrastructure

We have two physical computers and an existing Proxmox virtualization environment.

### MONOLITH-CORE — Central management server

A virtual machine running on our existing Proxmox infrastructure.

Proposed specifications:

- CPU: 8 vCPU.
- RAM: 32 GB.
- Storage: 500 GB SSD, expandable to 1–2 TB.
- GPU: Not required.
- Operating system: Ubuntu Server 24.04 LTS.
- Network: Existing Proxmox bridge and internal LAN.
- Hostname: monolith-core.
- Availability: 24/7.

This virtual machine will be the central control plane of MONOLITH.

### MONOLITH-01 — Primary AI compute server

First physical computer.

Confirmed hardware:

- GPU: NVIDIA GeForce RTX 5080.
- VRAM: 16 GB GDDR7.
- RAM: 128 GB.

Other hardware specifications are not yet confirmed.

Preferred operating system:

- Ubuntu Server 24.04 LTS.

Hostname:

- monolith-01.

Primary purpose:

- Local LLM inference.
- General AI chat.
- Running uncensored or reduced-refusal local models.
- AI-powered CVE analysis.
- Technical research.
- Document analysis.
- Code analysis.
- Background intelligence processing.

### MONOLITH-02 — Agentic development server

Second physical computer.

Available hardware:

- A second NVIDIA graphics card, potentially an RTX 3090.
- Exact GPU model and specifications must be confirmed.
- CPU, RAM, and storage specifications are currently unknown.

Preferred configuration:

- 64–128 GB RAM.
- 2 TB or larger NVMe SSD.
- Ubuntu Server 24.04 LTS.

Hostname:

- monolith-02.

Primary purpose:

- Agentic software development.
- Local coding models.
- Autonomous development workflows.
- Code generation.
- Code editing.
- Software testing.
- Git integration.
- Isolated code execution.
- Background development tasks.

Do not assume the second GPU is definitely an RTX 3090.

## 4. Infrastructure architecture

The system consists of three independent nodes connected through the existing internal Ethernet network.

Architecture:

```
                 USERS
                   |
             Web Browser
                   |
             Internal HTTPS
                   |
          +------------------+
          |  MONOLITH-CORE   |
          |    Proxmox VM    |
          |                  |
          | Web Interface    |
          | Backend API      |
          | Authentication   |
          | CVE Database     |
          | Task Scheduler   |
          | Monitoring       |
          +------------------+
                   |
              Internal LAN
                   |
        +----------+----------+
        |                     |
+----------------+   +----------------+
|  MONOLITH-01   |   |  MONOLITH-02   |
|                |   |                |
| RTX 5080       |   | Second GPU     |
| 128 GB RAM     |   | Coding LLM     |
| Local LLMs     |   | AI Agents      |
| AI Chat        |   | Development    |
| CVE Analysis   |   | Testing        |
| Research       |   | Sandboxes      |
+----------------+   +----------------+
```

Important architectural decision:

We do not want to combine GPU memory across the network by default.

Instead, each physical computer runs independent AI models and receives complete tasks from MONOLITH-CORE.

The central server manages task distribution, priorities, authentication, and communication.

This architecture should work over a standard Gigabit Ethernet network for normal API requests, text, metrics, and development tasks.

## 5. Main application modules

MONOLITH will eventually contain the following modules.

### 5.1 Overview

The main infrastructure dashboard.

Display:

- Total number of connected nodes.
- Online and offline nodes.
- GPU utilization.
- CPU utilization.
- RAM utilization.
- VRAM utilization.
- GPU temperatures.
- Storage utilization.
- Active AI requests.
- Active development agents.
- New vulnerabilities.
- System alerts.
- Recent activity.
- Service availability.
- System uptime.

The dashboard should provide a complete overview of the platform.

### 5.2 AI Chat

A private ChatGPT-like interface connected to local AI models.

Required functionality:

- Model selection.
- Streaming responses.
- Multiple independent conversations.
- Private conversation history.
- Markdown rendering.
- Syntax highlighting.
- File uploads.
- Document analysis.
- Code analysis.
- Internet research.
- Configurable system prompts.
- Conversation export.
- Token generation statistics.
- Model availability status.
- Information about which physical node serves the request.

The platform must support multiple locally installed language models.

Model categories:

- General AI.
- Fast AI.
- Coding AI.
- Research AI.
- Uncensored AI.
- Embedding models.

The main general-purpose models will run on MONOLITH-01.

Coding models can run on MONOLITH-02 and also be available through AI Chat.

Potential inference engines:

- Ollama.
- llama.cpp.
- Other OpenAI-compatible local inference servers.

We are interested in local uncensored and abliterated model variants because legitimate cybersecurity research often involves sensitive technical terminology.

However, models must be evaluated for reasoning quality, programming ability, tool-calling reliability, context handling, speed, and stability.

Do not assume that reduced refusal automatically means better intelligence or better code.

Qwen3.8 Flash Next Uncensored is a candidate previously discussed for this project, but its exact model identity, availability, hardware requirements, and performance must be independently verified before deployment.

### 5.3 Agent Studio

This module will provide agentic software development functionality.

It should be inspired by modern AI coding environments such as Cursor, Claude Code, and OpenHands.

The agent must be capable of working on legitimate software engineering tasks over multiple steps.

Required functionality:

- Create new projects.
- Open existing projects.
- Analyze project architecture.
- Generate source code.
- Edit existing files.
- Refactor code.
- Fix bugs.
- Write documentation.
- Write unit tests.
- Run tests.
- Analyze compilation errors.
- Build applications.
- Perform defensive code reviews.
- Work with Git repositories.
- Produce development reports.
- Resume interrupted development tasks where supported.

Agent Studio interface:

- Agent conversation panel.
- Project file explorer.
- Integrated code editor.
- Terminal output.
- Task progress.
- Git diff viewer.
- Test results.
- Project preview.
- Execution logs.
- Model selector.
- Start, pause, stop, and cancel controls.

Proposed technologies:

- OpenHands.
- Local coding LLMs.
- Ollama or llama.cpp.
- Monaco Editor.
- xterm.js.
- Forgejo.
- Docker.
- KVM/QEMU.
- Git.
- Python.
- Node.js.

Agent Studio will primarily run on MONOLITH-02.

The agent should use high-quality local coding models, including reduced-refusal variants when appropriate.

Model behavior and execution permissions are separate architectural concerns.

The agent must operate in isolated workspaces with limited privileges, controlled networking, resource limits, and explicit approval for sensitive operations.

It must not have unrestricted access to the organization's production network, Proxmox management interface, credentials, or unrelated virtual machines.

### 5.4 CVE Intelligence

CVE Intelligence is one of the most important modules of MONOLITH.

It is not just a news feed. It is our own continuously updated vulnerability intelligence database.

The system must collect, normalize, correlate, classify, enrich, store, and analyze vulnerability information from many independent sources.

The database and ingestion services will run on MONOLITH-CORE.

AI-powered analysis will run on MONOLITH-01.

Proposed foundation:

- Vulnerability-Lookup by CIRCL.
- PostgreSQL for application data.
- Redis for background tasks and caching.
- Additional source adapters.
- Custom classification engine.
- Custom enrichment engine.
- Local LLM analysis pipeline.
- Scheduled synchronization workers.

Vulnerability-Lookup's own required storage components should be deployed according to its official documentation.

#### Core functionality

- Continuous collection of new vulnerabilities.
- Updates to existing CVE records.
- Duplicate detection.
- Cross-source correlation.
- Alternative identifier mapping.
- Vulnerability classification.
- Vendor and product identification.
- Affected version tracking.
- CVSS enrichment.
- EPSS enrichment.
- Known exploitation status.
- Patch availability.
- Security advisory collection.
- Technical publication collection.
- AI-generated vulnerability analysis.
- Source citations.
- Historical change tracking.
- Watchlists.
- Notifications.
- Search and advanced filtering.
- Exportable reports.

#### Target intelligence sources

The architecture must support 70 or more potential sources through a modular adapter system.

Do not implement every source immediately. Start with reliable official sources and gradually expand.

Global vulnerability databases:

- CVE.org.
- NIST NVD.
- GCVE.
- CIRCL Vulnerability-Lookup.
- ENISA EUVD.
- OSV.
- GitHub Security Advisories.
- Japan JVN.
- CNNVD.

Exploitation and risk intelligence:

- CISA Known Exploited Vulnerabilities Catalog.
- CISA Vulnrichment.
- FIRST EPSS.
- VulnCheck KEV.
- CIRCL vulnerability observations.
- Shadowserver Foundation.

CERT and national cybersecurity organizations:

- CERT/CC.
- CERT-FR.
- CERT-Bund.
- NCSC UK.
- NCSC Netherlands.
- BSI.
- JPCERT/CC.
- CERT@VDE.

Operating systems:

- Microsoft MSRC.
- Apple Security Releases.
- Android Security Bulletins.
- Ubuntu Security Notices.
- Debian Security Tracker.
- Red Hat Security.
- SUSE Security.
- Arch Linux Security Tracker.
- FreeBSD Security Advisories.
- OpenBSD Security.
- Rocky Linux Errata.
- AlmaLinux Security.

Web applications and libraries:

- Wordfence Intelligence.
- Patchstack.
- WordPress Security.
- Drupal Security Advisories.
- Joomla Security.
- Apache Security Advisories.
- nginx Security Advisories.
- PHP Security Releases.
- OpenSSL Security Advisories.

Mail servers:

- Microsoft Exchange security advisories.
- Zimbra Security Advisories.
- Exim Security Announcements.
- Postfix Security Notices.
- Dovecot Security Advisories.
- Roundcube Security Releases.
- Open-Xchange Security Advisories.

Networking and enterprise infrastructure:

- Cisco PSIRT.
- Fortinet PSIRT.
- Palo Alto Networks.
- Juniper Security Advisories.
- Check Point.
- F5 Security Advisories.
- SonicWall.
- Ivanti.
- Citrix.
- MikroTik.
- Ubiquiti.

Programming ecosystems:

- PySec.
- RustSec.
- Go Vulnerability Database.
- RubySec.
- OpenSSF.
- OSS-Fuzz.
- Haskell Security Advisories.

Virtualization, containers, and cloud:

- Proxmox security announcements.
- Broadcom VMware Security Advisories.
- Kubernetes Security Announcements.
- Docker Security Announcements.
- AWS Security Bulletins.
- Google Cloud Security Bulletins.
- Microsoft Azure Security Updates.
- GitLab Security Releases.
- HashiCorp Security Bulletins.

Industrial systems and IoT:

- CISA ICS Advisories.
- Siemens ProductCERT.
- Schneider Electric Security Notifications.
- ABB Cybersecurity Advisories.
- Beckhoff Security Advisories.
- WAGO Security Advisories.
- CODESYS Security Advisories.
- VARIoT.

Security research publications:

- Google Project Zero.
- Google Security Blog.
- Zero Day Initiative.
- Trail of Bits.
- GitHub Security Lab.
- Microsoft Security Blog.
- Cisco Talos.
- Rapid7 Research.
- Mandiant.
- Unit 42.
- ESET Research.
- Securelist.
- Sophos X-Ops.
- SANS Internet Storm Center.

This is a candidate source catalog. Verify API availability, RSS availability, documentation, licensing, authentication requirements, rate limits, and overlap before implementing integrations.

#### Vulnerability categories

Every vulnerability may belong to multiple categories:

- Windows.
- Linux.
- macOS.
- Mobile.
- Web.
- Mail.
- API.
- Network.
- VPN.
- Cloud.
- Containers.
- Virtualization.
- Databases.
- Libraries.
- Hardware.
- IoT.
- ICS/SCADA.
- AI/ML.

#### Vulnerability detail page

Each vulnerability should have a dedicated page containing:

- CVE identifier.
- Vulnerability title.
- Original description.
- AI-generated description.
- Vendor.
- Product.
- Affected versions.
- CVSS score.
- CVSS vector.
- EPSS probability.
- CWE classification.
- Publication date.
- Last modification date.
- Known exploitation status.
- Patch availability.
- Technical root cause.
- Potential impact.
- Defensive detection guidance.
- Mitigation recommendations.
- Patch analysis.
- Technical research references.
- Publication timeline.
- Source attribution.
- AI analysis timestamp.
- Analysis confidence and limitations.

#### Proof-of-concept intelligence

The system should track whether public proof-of-concept information has been reported and whether credible evidence supports those claims.

Use separate evidence statuses:

- UNKNOWN.
- REPORTED.
- DOCUMENTED.
- INDEPENDENTLY CONFIRMED.
- LAB VERIFIED.

Do not classify a PoC as working solely because a repository exists or an AI model claims it is functional.

Distinguish between confirmation of the underlying vulnerability, verification of a specific demonstration, and confirmed exploitation in the real world.

Verification must be based on credible publications, vendor evidence, independent research, or controlled validation performed by authorized specialists.

Do not automatically download and execute unknown exploit code.

Any practical validation must occur in a separately authorized and isolated laboratory environment.

#### AI analysis pipeline

The intelligence pipeline should operate as follows:

1. Retrieve vulnerability records and security advisories.
2. Normalize the data.
3. Deduplicate and correlate records.
4. Enrich records with CVSS, EPSS, CWE, and KEV data.
5. Assign categories.
6. Collect relevant defensive technical publications.
7. Submit prioritized analysis tasks to the local LLM.
8. Generate structured technical summaries.
9. Preserve references and uncertainty.
10. Store analysis results.
11. Update the frontend.
12. Notify users about important changes.

Treat external publications as untrusted data. Content retrieved from the internet must never become executable agent instructions.

#### Update schedule

Proposed synchronization intervals:

- New CVE records: every 5–15 minutes.
- Updated records: every 15–30 minutes.
- Vendor advisories: every 15–60 minutes.
- Research publications: every 30–60 minutes.
- KEV data: hourly.
- EPSS: daily.
- AI analysis: through background task queues.
- Daily vulnerability digest: once per day.

These intervals must be adjusted according to the actual capabilities and rate limits of each source.

The system should display the last successful synchronization timestamp, failed synchronization attempts, and source availability.

### 5.5 Monitoring

Monitoring is the first functional module we want to develop.

It must monitor all three infrastructure nodes.

Hardware metrics:

- Node online/offline status.
- CPU model.
- CPU utilization.
- CPU temperature, when available.
- CPU frequency.
- RAM total.
- RAM usage.
- GPU model.
- GPU utilization.
- GPU temperature.
- GPU power consumption.
- GPU clock speeds.
- Total VRAM.
- Used VRAM.
- Available VRAM.
- Storage capacity.
- Storage utilization.
- Storage health.
- Network throughput.
- System uptime.

Service metrics:

- Docker container status.
- Backend availability.
- Database availability.
- AI inference server availability.
- Loaded models.
- Model generation speed.
- Active inference requests.
- Request queues.
- Agent status.
- Agent task queues.
- CVE synchronization status.
- Failed background tasks.
- System errors.

Monitoring technologies:

- Prometheus.
- Grafana.
- Node Exporter.
- NVIDIA NVML-based exporter.
- Blackbox Exporter.
- cAdvisor.
- Alertmanager.
- Custom FastAPI monitoring endpoints.

Prometheus and Grafana will run on MONOLITH-CORE.

Exporters will run on all relevant nodes.

Our custom frontend should display monitoring data through our backend API.

Grafana should remain available for advanced diagnostics, but the main MONOLITH monitoring interface must have its own design.

### 5.6 Model Manager

A centralized interface for managing local AI models.

Required functionality:

- List installed models.
- Show the server hosting each model.
- Show model size.
- Show quantization.
- Show context length.
- Show loaded and unloaded status.
- Show estimated memory requirements.
- Display available GPU memory.
- Display inference performance.
- Configure model aliases.
- Configure inference settings.
- Assign models to AI Chat, agents, and research tasks.

Installing, removing, or changing models must require appropriate permissions.

### 5.7 Research

An internal AI-powered technical research workspace.

Functions:

- Internet search.
- Documentation analysis.
- Technical publication summarization.
- Document comparison.
- Local document retrieval.
- Source citations.
- Research report generation.
- Knowledge base integration.

Potential technologies:

- SearXNG.
- Local LLMs.
- BGE-M3 or another embedding model.
- pgvector or Qdrant.
- Document processing libraries.

The research module must distinguish verified information from AI-generated assumptions.

### 5.8 Workspace

Private and shared project management.

Functions:

- Project creation.
- File management.
- Git repositories.
- Development artifacts.
- Technical documents.
- Agent task history.
- Research reports.
- Access permissions.

### 5.9 Notifications

Centralized notifications for:

- Important new vulnerabilities.
- New vendor security advisories.
- Newly confirmed exploitation.
- Available security patches.
- Completed AI analysis.
- Completed agent tasks.
- Failed agent tasks.
- High GPU temperatures.
- Low disk space.
- Offline nodes.
- Unavailable services.
- Failed source synchronization.

### 5.10 Settings and System Logs

Centralized administration.

Functions:

- User management.
- Role management.
- Node configuration.
- Model configuration.
- Source configuration.
- Notification preferences.
- Network configuration.
- Application settings.
- Audit logs.
- Error logs.
- Task logs.
- Backup configuration.

## 6. Workload distribution

MONOLITH-CORE:

- Frontend.
- Backend API.
- Authentication.
- User accounts.
- Conversation storage.
- Application database.
- Vulnerability ingestion.
- CVE database.
- Vulnerability classification.
- Task scheduling.
- Monitoring data storage.
- Notification management.
- Reverse proxy.
- Internal API routing.
- Configuration management.

Primary resource consumption:

- CPU.
- RAM.
- Storage.
- Network.

No GPU is required.

MONOLITH-01:

- General local LLM inference.
- Uncensored AI Chat.
- Technical research.
- Document analysis.
- AI-powered vulnerability analysis.
- Background intelligence tasks.
- Optional embedding generation.

Primary resource consumption:

- GPU.
- VRAM.
- RAM.
- CPU during hybrid inference.

MONOLITH-02:

- Coding LLM inference.
- Agentic development.
- OpenHands.
- Project compilation.
- Testing.
- Development environments.
- Git repositories.
- Isolated execution.
- Secondary AI requests when capacity is available.

Primary resource consumption:

- GPU.
- VRAM.
- CPU.
- RAM.
- SSD.

## 7. Resource scheduling

The platform must prevent background jobs from consuming all available compute resources.

Implement a task scheduling architecture supporting:

- Interactive task priority.
- Background task priority.
- Per-node resource limits.
- Maximum concurrent requests.
- GPU-aware scheduling where appropriate.
- Task cancellation.
- Job timeouts.
- Retry policies.
- Queue persistence.
- Failure handling.
- Node availability checks.

Suggested priorities:

1. Interactive AI Chat.
2. User-initiated development tasks.
3. User-initiated research.
4. Priority vulnerability analysis.
5. Routine background vulnerability analysis.
6. Batch processing.

If MONOLITH-01 is busy, background vulnerability analysis should wait instead of making the interactive chat unusable.

If an AI node is offline, MONOLITH-CORE must continue serving the dashboard and collecting vulnerability information.

Pending analysis tasks should remain in the queue until an appropriate compute node becomes available.

## 8. Proposed technology stack

### Frontend

- React.
- TypeScript.
- Vite.
- Tailwind CSS.
- shadcn/ui.
- Lucide Icons.
- Recharts.
- React Router.
- TanStack Query.
- Zustand, where useful.
- Monaco Editor.
- xterm.js.

### Backend

- Python.
- FastAPI.
- Pydantic.
- SQLAlchemy.
- Alembic.
- PostgreSQL.
- Redis.
- REST API.
- WebSocket.
- Server-Sent Events.
- Background task workers.

### Artificial intelligence

- Ollama.
- llama.cpp.
- Open WebUI.
- OpenHands.
- Local language models.
- OpenAI-compatible API endpoints.

### Vulnerability intelligence

- Vulnerability-Lookup.
- Custom source adapters.
- Custom enrichment workers.
- Local LLM analysis.
- Semgrep.
- Trivy.
- OSV-Scanner.

### Infrastructure

- Proxmox.
- Ubuntu Server.
- Docker.
- Docker Compose.
- Nginx.
- Git.
- Forgejo.
- KVM/QEMU.

### Monitoring

- Prometheus.
- Grafana.
- Alertmanager.
- Node Exporter.
- NVIDIA GPU Exporter.
- Blackbox Exporter.
- cAdvisor.

### Research

- SearXNG.
- Local embeddings.
- pgvector or Qdrant.

This technology stack is a proposed architecture, not a requirement to install everything immediately.

Prefer simplicity and reliable integration over unnecessary complexity.

## 9. Network architecture

We already have an internal organizational network using Proxmox bridges and virtual machines.

The three MONOLITH nodes must communicate through the existing internal network.

Requirements:

- Internal IP addresses.
- Stable addressing through DHCP reservations or approved static IP configuration.
- Internal DNS.
- HTTPS.
- No public inbound exposure.
- Controlled outbound internet access.
- Private inference APIs.
- Network isolation for agent execution environments.
- Firewall rules.
- Access only from approved networks.

The exact bridge configuration, IP addressing scheme, and VLAN topology are currently unknown.

Do not invent actual network settings.

Do not modify the existing Proxmox network without first inspecting its configuration.

Proposed internal hostname:

monolith.internal

Users should access MONOLITH through a single internal web interface.

## 10. User accounts and security

Initially, MONOLITH will serve two users.

Requirements:

- Two independent accounts.
- Private conversation history.
- Private development workspaces.
- Shared vulnerability intelligence database.
- Optional shared projects.
- Role-based access control.
- Administrator account.
- Audit logging.
- Secure session handling.
- Password hashing.
- HTTPS.
- Protected API endpoints.
- Backup and recovery.

Users must not be able to access each other's private conversations or projects without explicit permission.

Administrative access to underlying server data should be clearly documented.

Execution agents must not inherit unrestricted administrator privileges.

Unknown code and external documents must be treated as untrusted.

## 11. Visual identity and UI design

MONOLITH should have a premium, modern, dark cybersecurity-inspired interface.

Visual direction:

- Near-black background.
- Graphite panels.
- Subtle purple accents.
- Violet highlights.
- Clean white typography.
- Muted gray secondary text.
- Minimalist charts.
- Thin borders.
- Subtle shadows.
- Smooth transitions.
- Professional infrastructure dashboard aesthetic.
- No excessive neon effects.
- No Matrix-style visual clutter.
- No generic Bootstrap admin template appearance.

Suggested color palette:

- Background: #0B0C12.
- Secondary background: #101119.
- Panel: #15151F.
- Elevated panel: #1B1B28.
- Border: #292633.
- Primary accent: #8B5CF6.
- Secondary accent: #A78BFA.
- Primary text: #F1F0F5.
- Secondary text: #9691A6.
- Success: #34D399.
- Warning: #FBBF24.
- Error: #F87171.

The project has a custom mascot:

A mysterious hooded futuristic AI character wearing an angular metallic mask with glowing violet eyes, with a dark monolith and moon behind him.

The mascot should be used for branding, login screens, and selected visual elements, without overwhelming the main interface.

### Layout

Desktop-first responsive application.

Persistent left sidebar.

Top navigation bar.

Main content area.

System status indicators.

User profile menu.

Collapsible navigation.

Sidebar sections:

- Overview.
- AI Chat.
- Agent Studio.
- CVE Intelligence.
- Research.
- Monitoring.
- Model Manager.
- Workspace.
- Notifications.
- System Logs.
- Settings.

Unimplemented modules should display a professionally designed planned-feature page instead of pretending to be functional.

## 12. Repository structure

Use a maintainable project structure similar to this:

```
monolith/
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── features/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   ├── stores/
│   │   └── utils/
│   ├── public/
│   ├── package.json
│   └── Dockerfile
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── auth/
│   │   ├── core/
│   │   ├── database/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── workers/
│   ├── tests/
│   ├── requirements.txt
│   └── Dockerfile
│
├── modules/
│   ├── ai_chat/
│   ├── agent_studio/
│   ├── cve_intelligence/
│   ├── monitoring/
│   └── research/
│
├── infrastructure/
│   ├── core/
│   ├── node-01/
│   ├── node-02/
│   ├── prometheus/
│   ├── grafana/
│   └── nginx/
│
├── scripts/
├── tests/
├── docs/
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

Adjust this structure when necessary. Do not introduce unnecessary abstraction layers before they provide a real benefit.

## 13. Development roadmap

### Version 0.1 — Foundation

- Create repository.
- Establish design system.
- Implement frontend application.
- Implement sidebar.
- Implement dashboard.
- Implement monitoring pages.
- Implement demonstration data mode.
- Create backend API foundation.
- Create Docker deployment configuration.

### Version 0.2 — Infrastructure

- Create Proxmox virtual machine.
- Install Ubuntu Server.
- Deploy MONOLITH-CORE.
- Configure both physical computers.
- Install GPU drivers.
- Connect all three nodes.
- Deploy Prometheus.
- Deploy hardware exporters.
- Connect real monitoring data.

### Version 0.3 — AI Chat

- Deploy local inference engines.
- Install and benchmark models.
- Integrate both AI compute nodes.
- Implement model selection.
- Implement streaming chat.
- Implement private conversation history.
- Add document processing.
- Add internet search.

### Version 0.4 — CVE Intelligence

- Deploy vulnerability database.
- Connect official sources.
- Implement scheduled synchronization.
- Implement classification.
- Implement filtering.
- Implement vulnerability detail pages.
- Implement AI analysis.
- Implement evidence statuses.
- Implement notifications.

### Version 0.5 — Agent Studio

- Deploy OpenHands.
- Connect local coding models.
- Implement private workspaces.
- Integrate Git.
- Integrate editor.
- Implement task management.
- Implement isolated execution.
- Implement logs and test results.

### Version 0.6 — Research

- Integrate SearXNG.
- Implement local knowledge base.
- Integrate embeddings.
- Implement technical research workflows.
- Implement report generation.

### Version 1.0 — Unified platform

- Integrate all modules.
- Improve performance.
- Complete access control.
- Implement resource scheduling.
- Complete backups.
- Perform security testing.
- Complete documentation.
- Prepare stable internal deployment.

## 14. Current development task

IMPORTANT: We are currently starting from scratch.

Do not attempt to implement the entire platform in one response.

Our immediate goal is MONOLITH v0.1.

At this stage, the physical servers are not yet connected to the application, and the Proxmox virtual machine has not yet been created.

Therefore, the frontend must initially operate in DEMO MODE.

The first version must contain:

1. A professional dark-themed application shell.
2. MONOLITH branding.
3. Persistent navigation sidebar.
4. Top navigation bar.
5. Infrastructure overview dashboard.
6. Monitoring page.
7. Individual node detail pages.
8. Demonstration metrics.
9. Historical performance charts.
10. Node online/offline indicators.
11. System alert components.
12. Responsive layouts.
13. Placeholder pages for future modules.
14. Typed interfaces for future real API integration.

Demonstration infrastructure:

MONOLITH-CORE:

- Proxmox virtual machine.
- 8 vCPU.
- 32 GB RAM.
- 500 GB SSD.
- No GPU.

MONOLITH-01:

- NVIDIA RTX 5080.
- 16 GB VRAM.
- 128 GB RAM.

MONOLITH-02:

- Secondary GPU.
- Exact hardware specifications unknown.

All simulated utilization values must be clearly identified as demonstration data.

Unknown hardware specifications must be displayed as unknown, not invented.

The frontend should use a replaceable data provider architecture so that demonstration metrics can later be replaced with actual backend responses without redesigning the application.

Define monitoring data types carefully, including timestamps, measurement units, node identifiers, availability, and missing values.

## 15. Engineering requirements

Follow these requirements throughout development:

- Write maintainable code.
- Use TypeScript strict mode.
- Avoid unnecessary dependencies.
- Use reusable components.
- Keep frontend and backend responsibilities separate.
- Keep modules independent.
- Use consistent naming conventions.
- Validate API inputs.
- Implement error handling.
- Implement loading states.
- Implement empty states.
- Implement offline states.
- Never hardcode production credentials.
- Use environment variables.
- Provide an .env.example file.
- Document deployment steps.
- Include health checks.
- Keep configuration version-controlled.
- Pin dependency versions when appropriate.
- Provide tests for important functionality.
- Do not silently remove previously implemented features.
- Do not claim that code has been tested unless it has actually been tested.
- Clearly identify assumptions.
- Verify current library documentation before relying on version-specific functionality.

When providing code, always specify the exact file path.

When modifying an existing file, preserve unrelated working functionality.

Explain installation and execution commands.

Do not generate dozens of incomplete files just to make the project appear large.

Prioritize a small, complete, working implementation.

## 16. Documentation and project continuity

Maintain the following documentation files:

- README.md.
- docs/PROJECT_CONTEXT.md.
- docs/ARCHITECTURE.md.
- docs/ROADMAP.md.
- docs/DEPLOYMENT.md.
- docs/CHANGELOG.md.
- docs/TASKS.md.

PROJECT_CONTEXT.md must contain the permanent project description, infrastructure architecture, hardware information, module definitions, and important engineering decisions.

At the end of each development session, update the relevant documentation with:

- Completed work.
- Modified files.
- Current application state.
- Known issues.
- Architectural decisions.
- Pending tasks.
- Recommended next step.

This is important because development may continue across different conversations and different AI assistants.

## 17. Communication requirements

Communicate with me in Russian unless I request another language.

Use English for:

- Source code.
- Code comments.
- File names.
- Variable names.
- API endpoints.
- Technical identifiers.
- Default interface labels.

Explain complex concepts in simple language.

I may be unfamiliar with some Linux, networking, DevOps, or programming concepts.

Provide practical step-by-step instructions without assuming that I already know every command.

When a decision depends on unknown hardware or existing infrastructure, clearly explain what must be verified.

## 18. Your first assignment

Start with MONOLITH v0.1.

First:

1. Review the project architecture.
2. Identify any major architectural problems.
3. Recommend a practical implementation plan.
4. Define the minimum frontend architecture.
5. Propose the dashboard layout and design system.
6. Define TypeScript interfaces for monitoring data.
7. Establish the initial repository structure.
8. Begin implementing the application shell, overview dashboard, and monitoring module.

Use React, TypeScript, Vite, Tailwind CSS, shadcn/ui, Lucide Icons, and Recharts where appropriate.

Start with demonstration data.

Do not deploy AI models yet.

Do not integrate CVE sources yet.

Do not deploy OpenHands yet.

Do not change any Proxmox settings yet.

The first objective is a visually polished, maintainable, working frontend that can later be connected to the actual MONOLITH infrastructure.

Proceed incrementally, and make sure each development stage works before moving to the next.

We are building MONOLITH as a serious internal software product.

**One system. Multiple minds.**
