const WordRoots = [
  {
    id: 1,
    root: "Hermes Agent 概述",
    origin: "入门",
    meaning: "了解 Hermes Agent 的核心功能、架构设计与适用场景",
    description: '<p>Hermes Agent 是由 Nous Research 开发的开源 AI Agent 框架，旨在让大语言模型（LLM）能够在服务器上自主运行并完成复杂任务。它的核心设计理念是"自主循环"——Agent 能够自主规划、执行、反思和迭代，无需人工持续干预。</p><p><strong>核心特性：</strong></p><p><strong>1. 自主学习循环</strong> — Hermes Agent 采用 Plan → Act → Observe → Reflect 的循环架构。Agent 接收到任务后，会自动分解为子任务，逐步执行，并根据执行结果调整策略。这种循环机制使其能够处理多步骤复杂任务，如代码编写、数据分析、系统管理等。</p><p><strong>2. 多平台消息接入</strong> — 支持 Telegram、Discord、Slack、WhatsApp 等主流消息平台。通过统一的网关接口，用户可以在任意平台上与 Agent 交互，Agent 也能主动推送任务执行结果和状态更新。</p><p><strong>3. 灵活的 LLM 后端</strong> — 不绑定特定模型提供商，支持 Nous Hermes、OpenRouter、OpenAI、Anthropic Claude、Google Gemini 等多种 LLM 后端。用户可以根据成本、性能和隐私需求自由切换。</p><p><strong>4. 工具与技能系统</strong> — 内置浏览器自动化、文件操作、代码执行、定时任务等工具。同时支持自定义技能（Skills）扩展，用户可以编写自己的工具模块来增强 Agent 的能力。</p><p><strong>5. 子代理架构</strong> — 支持创建子代理（Sub-agents）来并行处理不同任务，提高复杂工作流的执行效率。主代理负责协调，子代理专注于各自的任务域。</p><p><strong>适用场景：</strong>个人 AI 助手、自动化运维、代码审查与生成、数据分析与报告、社交媒体管理、定时任务自动化等。无论是开发者还是非技术用户，都可以通过简单的配置让 Hermes Agent 为自己工作。</p>',
    examples: [
      "通过 Telegram 向 Hermes Agent 发送「帮我分析服务器日志中的异常请求」，Agent 会自动读取日志、分析模式并返回报告",
      "配置定时任务让 Hermes Agent 每天早上 8 点检查网站可用性，发现异常时通过 Discord 通知你",
      "使用子代理架构，让一个 Agent 负责代码编写，另一个负责测试，主代理协调两者完成完整开发流程"
    ],
    quiz: {
      question: "Hermes Agent 的核心循环架构是什么？",
      options: ["Input → Process → Output", "Plan → Act → Observe → Reflect", "Train → Infer → Deploy", "Connect → Query → Response"],
      answer: 1
    }
  },
  {
    id: 2,
    root: "环境准备",
    origin: "入门",
    meaning: "准备 Linux 云服务器环境，满足 Hermes Agent 的运行要求",
    description: '<p>在安装 Hermes Agent 之前，需要确保服务器环境满足最低要求。本章节将详细介绍服务器选型、系统配置、依赖安装和安全加固等准备工作。</p><p><strong>服务器最低要求：</strong></p><p><strong>1. 硬件配置</strong> — CPU：至少 2 核（推荐 4 核以上）；内存：至少 8GB（推荐 16GB）；存储：至少 20GB 可用空间（推荐 SSD）。由于 Hermes Agent 本身不运行 LLM 推理（推理由云端 API 完成），因此不需要 GPU。但如果计划使用本地模型，则需要根据模型大小配置相应的 GPU 资源。</p><p><strong>2. 操作系统</strong> — 推荐 Ubuntu 22.04 LTS 或 24.04 LTS，这是测试最充分的发行版。也支持 Debian 12+、CentOS Stream 9+、Fedora 39+、Arch Linux。内核版本建议 5.15 以上。</p><p><strong>3. 网络配置</strong> — 服务器需要能够访问 LLM API 端点（api.openai.com、api.anthropic.com 等）以及消息平台 API（api.telegram.org 等）。如果使用代理，需要正确配置 HTTP_PROXY 和 HTTPS_PROXY 环境变量。</p><p><strong>基础环境安装：</strong></p><p>首先更新系统并安装基础工具：</p><p><pre><code>sudo apt update && sudo apt upgrade -y\nsudo apt install -y git curl wget build-essential \\\n  python3 python3-pip python3-venv \\\n  docker.io docker-compose-plugin</code></pre></p><p>安装 Git（如果未预装）：</p><p><pre><code>sudo apt install -y git\ngit --version  # 确认版本 >= 2.30</code></pre></p><p><strong>防火墙与安全配置：</strong></p><p><pre><code># 配置 UFW 防火墙\nsudo ufw default deny incoming\nsudo ufw default allow outgoing\nsudo ufw allow ssh\nsudo ufw allow 8080/tcp  # Hermes Agent Web UI（如需要）\nsudo ufw enable</code></pre></p><p><strong>安全建议：</strong>创建专用用户运行 Hermes Agent（避免使用 root）；配置 SSH 密钥登录并禁用密码认证；启用自动安全更新；设置合理的文件权限。</p>',
    examples: [
      "使用阿里云 ECS 或腾讯云 CVM 时，选择 Ubuntu 22.04 LTS 镜像，2核4GB 轻量应用服务器即可满足基础需求",
      "通过 <code>curl -sSL https://api.github.com/repos/nousresearch/hermes-agent/releases/latest</code> 检查最新版本号，确认兼容性",
      "如果服务器在国内，需要配置代理才能访问 OpenAI API：export HTTPS_PROXY=http://your-proxy:port"
    ],
    quiz: {
      question: "Hermes Agent 的最低内存要求是多少？",
      options: ["2GB", "4GB", "8GB", "16GB"],
      answer: 2
    }
  },
  {
    id: 3,
    root: "一键脚本安装",
    origin: "安装",
    meaning: "使用官方一键脚本快速安装 Hermes Agent",
    description: '<p>一键脚本是最快的安装方式，适合快速体验和生产部署。官方提供的安装脚本会自动检测系统环境、安装依赖、下载代码并完成初始化配置。</p><p><strong>安装步骤：</strong></p><p><strong>1. 下载并执行安装脚本</strong></p><p><pre><code>curl -fsSL https://raw.githubusercontent.com/nousresearch/hermes-agent/main/install.sh | bash</code></pre></p><p>如果需要指定安装版本：</p><p><pre><code>curl -fsSL https://raw.githubusercontent.com/nousresearch/hermes-agent/main/install.sh | bash -s -- --version v0.5.2</code></pre></p><p>指定安装目录（默认安装在 ~/hermes-agent）：</p><p><pre><code>curl -fsSL https://raw.githubusercontent.com/nousresearch/hermes-agent/main/install.sh | bash -s -- --prefix /opt/hermes</code></pre></p><p><strong>2. 安装过程详解</strong></p><p>安装脚本会依次执行以下操作：</p><ul><li>检测操作系统和 CPU 架构（x86_64/aarch64）</li><li>检查并安装 Python 3.10+（如未安装）</li><li>安装 uv 包管理器（Rust 编写的快速 Python 包管理器）</li><li>克隆代码仓库（含子模块）</li><li>创建 Python 虚拟环境并安装依赖</li><li>生成默认配置文件</li><li>添加 hermes 命令到 PATH</li></ul><p><strong>3. 验证安装</strong></p><p><pre><code>hermes --version\n# 输出：hermes-agent v0.5.2\n\nhermes doctor\n# 检查所有依赖和配置是否正常</code></pre></p><p><strong>4. 首次运行</strong></p><p><pre><code>hermes init    # 交互式初始化配置\nhermes start   # 启动 Agent</code></pre></p><p><strong>注意事项：</strong>一键脚本需要 root 或 sudo 权限来安装系统级依赖。如果使用非 root 用户，脚本会提示需要 sudo 的步骤。安装完成后建议切换到普通用户运行 Agent。</p><p><strong>卸载：</strong></p><p><pre><code>hermes uninstall  # 或手动删除安装目录\nrm -rf ~/hermes-agent</code></pre></p>',
    examples: [
      "在全新 Ubuntu 服务器上，一条命令即可完成安装：<code>curl -fsSL https://raw.githubusercontent.com/nousresearch/hermes-agent/main/install.sh | bash</code>",
      "安装完成后运行 <code>hermes doctor</code> 检查环境状态，绿色勾号表示一切正常，红色叉号表示需要修复的问题",
      "如果安装脚本因网络问题失败，可以手动下载脚本后执行：<code>wget install.sh && chmod +x install.sh && ./install.sh</code>"
    ],
    quiz: {
      question: "一键脚本默认将 Hermes Agent 安装在哪个目录？",
      options: ["/opt/hermes", "/usr/local/hermes", "~/hermes-agent", "/home/hermes"],
      answer: 2
    }
  },
  {
    id: 4,
    root: "手动源码安装",
    origin: "安装",
    meaning: "从源码手动安装，适合需要定制或调试的场景",
    description: '<p>手动源码安装提供最大的灵活性，适合需要修改源码、调试问题或在不支持一键脚本的环境中安装的用户。</p><p><strong>安装步骤：</strong></p><p><strong>1. 克隆代码仓库</strong></p><p><pre><code>git clone --recurse-submodules https://github.com/nousresearch/hermes-agent.git\ncd hermes-agent</code></pre></p><p><code>--recurse-submodules</code> 参数非常重要，它会自动拉取所有子模块。如果忘记加此参数，可以后续执行：</p><p><pre><code>git submodule update --init --recursive</code></pre></p><p><strong>2. 安装 uv 包管理器</strong></p><p>uv 是由 Astral 开发的极速 Python 包管理器，Hermes Agent 使用它来管理依赖：</p><p><pre><code>curl -LsSf https://astral.sh/uv/install.sh | sh\nsource $HOME/.local/bin/env  # 或重新打开终端\nuv --version</code></pre></p><p><strong>3. 创建虚拟环境并安装依赖</strong></p><p><pre><code>cd hermes-agent\nuv venv\nsource .venv/bin/activate\nuv pip install -e .</code></pre></p><p><code>-e</code> 参数以开发模式安装，修改源码后无需重新安装即可生效。</p><p><strong>4. 初始化配置</strong></p><p><pre><code>cp config/example.env .env\n# 编辑 .env 文件，填入 API Key 等配置\nnano .env</code></pre></p><p><strong>5. 验证安装</strong></p><p><pre><code>python -m hermes --version\npython -m hermes doctor</code></pre></p><p><strong>6. 创建命令别名（可选）</strong></p><p><pre><code>echo \'alias hermes="python -m hermes"\' >> ~/.bashrc\nsource ~/.bashrc</code></pre></p><p><strong>开发模式技巧：</strong>使用 <code>uv pip install -e ".[dev]"</code> 安装开发依赖（测试框架、代码检查工具等）；运行 <code>pytest</code> 执行测试套件；使用 <code>pre-commit install</code> 设置代码提交钩子。</p><p><strong>常见问题：</strong>如果遇到子模块拉取失败，检查 Git 版本是否 >= 2.30，并确保网络能访问 GitHub。如果 Python 版本不满足要求，使用 <code>uv python install 3.12</code> 安装指定版本。</p>',
    examples: [
      "切换到开发分支获取最新功能：<code>git checkout develop && git pull && uv pip install -e .</code>",
      '使用 <code>uv pip install -e ".[dev]"</code> 安装开发依赖后，可以运行 <code>pytest tests/</code> 执行完整测试',
      "配置完成后使用 <code>python -m hermes config validate</code> 验证配置文件语法是否正确"
    ],
    quiz: {
      question: "手动安装时，克隆仓库需要使用哪个 Git 参数来拉取子模块？",
      options: ["--with-submodules", "--recurse-submodules", "--include-submodules", "--fetch-submodules"],
      answer: 1
    }
  },
  {
    id: 5,
    root: "Docker 部署",
    origin: "安装",
    meaning: "使用 Docker 容器化部署，简化环境管理和版本控制",
    description: '<p>Docker 部署是生产环境的首选方式，它提供了环境隔离、快速部署、版本管理和易于扩展等优势。Hermes Agent 提供了官方 Docker 镜像和 Docker Compose 配置。</p><p><strong>前置条件：</strong></p><p>确保已安装 Docker 和 Docker Compose：</p><p><pre><code># 安装 Docker\nsudo apt install -y docker.io docker-compose-plugin\nsudo usermod -aG docker $USER\n# 重新登录使 docker 组生效\n\ndocker --version    # 确认 >= 24.0\ndocker compose version  # 确认 >= 2.20</code></pre></p><p><strong>方式一：单容器运行</strong></p><p><pre><code>docker run -d \\\n  --name hermes-agent \\\n  --restart unless-stopped \\\n  -v ~/.hermes:/data \\\n  -e OPENAI_API_KEY=sk-your-key \\\n  -e TELEGRAM_BOT_TOKEN=your-token \\\n  -p 8080:8080 \\\n  ghcr.io/nousresearch/hermes-agent:latest</code></pre></p><p>参数说明：<code>-v ~/.hermes:/data</code> 持久化数据目录；<code>--restart unless-stopped</code> 自动重启策略；<code>-p 8080:8080</code> 映射 Web UI 端口。</p><p><strong>方式二：Docker Compose 部署（推荐）</strong></p><p>创建 docker-compose.yml：</p><p><pre><code>version: "3.8"\nservices:\n  hermes:\n    image: ghcr.io/nousresearch/hermes-agent:latest\n    container_name: hermes-agent\n    restart: unless-stopped\n    volumes:\n      - ./data:/data\n      - ./config:/config:ro\n    env_file:\n      - .env\n    ports:\n      - "8080:8080"\n    environment:\n      - HERMES_CONFIG=/config/hermes.yaml\n      - HERMES_DATA_DIR=/data</code></pre></p><p>创建 .env 文件：</p><p><pre><code>OPENAI_API_KEY=sk-your-key-here\nTELEGRAM_BOT_TOKEN=your-telegram-token\nHERMES_LOG_LEVEL=info</code></pre></p><p>启动服务：</p><p><pre><code>docker compose up -d\ndocker compose logs -f  # 查看日志</code></pre></p><p><strong>数据卷管理：</strong></p><p><pre><code># 查看数据卷\ndocker volume ls | grep hermes\n\n# 备份数据\ndocker cp hermes-agent:/data ./backup-$(date +%Y%m%d)\n\n# 更新镜像\ndocker compose pull\ndocker compose up -d</code></pre></p><p><strong>多架构支持：</strong>官方镜像支持 linux/amd64 和 linux/arm64，可以在 x86 服务器和 ARM 服务器（如 AWS Graviton）上运行。</p>',
    examples: [
      "使用 Docker Compose 一键启动：<code>docker compose up -d</code>，然后通过 <code>docker compose logs -f hermes</code> 实时查看运行日志",
      "更新到最新版本：<code>docker compose pull && docker compose up -d</code>，旧容器会被平滑替换",
      "在 .env 文件中使用 <code>HERMES_LOG_LEVEL=debug</code> 开启调试日志，排查问题时非常有用"
    ],
    quiz: {
      question: "Docker Compose 部署中，推荐使用什么方式管理环境变量？",
      options: ["直接写在 docker-compose.yml 中", "使用 env_file 指令引用 .env 文件", "使用 Docker secrets", "通过 docker run -e 逐个传入"],
      answer: 1
    }
  },
  {
    id: 6,
    root: "Nix 安装",
    origin: "安装",
    meaning: "使用 Nix 包管理器安装，实现可复现的构建环境",
    description: '<p>Nix 是一个强大的函数式包管理器，能够创建完全可复现的构建环境。对于追求环境一致性、需要精确版本控制或使用 NixOS 系统的用户，Nix 安装是理想的选择。</p><p><strong>前置条件：</strong></p><p>安装 Nix 包管理器（如未安装）：</p><p><pre><code>sh <(curl -L https://nixos.org/nix/install) --daemon\n# 重新打开终端或执行：\nsource /etc/profile.d/nix.sh</code></pre></p><p><strong>方式一：nix run（临时运行）</strong></p><p>无需安装，直接从 Nixpkgs 运行：</p><p><pre><code>nix run github:nousresearch/hermes-agent</code></pre></p><p>指定版本运行：</p><p><pre><code>nix run github:nousresearch/hermes-agent/v0.5.2</code></pre></p><p>这种方式会在一个临时环境中运行 Hermes Agent，不会在系统中留下持久化文件。适合快速测试和一次性任务。</p><p><strong>方式二：nix develop（开发环境）</strong></p><p>进入完整的开发 Shell 环境，包含所有依赖和工具：</p><p><pre><code>git clone https://github.com/nousresearch/hermes-agent.git\ncd hermes-agent\nnix develop</code></pre></p><p>进入开发环境后，所有工具链都已配置好，可以直接运行：</p><p><pre><code>hermes --version\nhermes doctor\npytest tests/</code></pre></p><p><strong>方式三：nix profile install（持久安装）</strong></p><p><pre><code>nix profile install github:nousresearch/hermes-agent</code></pre></p><p>安装后 hermes 命令会添加到 PATH 中，可以在任意位置使用。</p><p><strong>方式四：NixOS 配置</strong></p><p>如果你使用 NixOS 操作系统，可以将 Hermes Agent 添加到系统配置中：</p><p><pre><code># 在 configuration.nix 中添加\nenvironment.systemPackages = [\n  pkgs.hermes-agent\n];\n\n# 或使用 Flakes\ninputs.hermes-agent.url = "github:nousresearch/hermes-agent";</code></pre></p><p><strong>Nix 的优势：</strong>完全可复现——相同的 Nix 配置在任何机器上产生完全相同的环境；原子性操作——安装、升级、回滚都是原子性的，不会出现半完成状态；多版本共存——可以同时安装多个版本的 Hermes Agent；垃圾回收——使用 <code>nix store gc</code> 清理不再使用的包。</p><p><strong>常见问题：</strong>首次使用 Nix 可能需要较长时间下载依赖；如果遇到权限问题，确保当前用户在 trusted-users 列表中。</p>',
    examples: [
      "快速体验：<code>nix run github:nousresearch/hermes-agent -- init</code>，一条命令完成下载、构建和初始化",
      "开发时使用 <code>nix develop</code> 进入隔离环境，确保依赖版本与 CI/CD 环境完全一致",
      "回滚到之前版本：<code>nix profile list</code> 查看已安装版本，<code>nix profile rollback</code> 回退"
    ],
    quiz: {
      question: "Nix 的哪个特性确保了环境的完全可复现？",
      options: ["容器化隔离", "内容寻址存储", "函数式包定义", "沙箱执行"],
      answer: 1
    }
  },
  {
    id: 7,
    root: "LLM 提供商配置",
    origin: "配置",
    meaning: "配置大语言模型后端，连接 Hermes Agent 的智能核心",
    description: '<p>LLM 提供商配置是 Hermes Agent 的核心配置，决定了 Agent 使用哪个模型进行推理。Hermes Agent 支持多种主流 LLM 提供商，可以灵活切换。</p><p><strong>支持的提供商：</strong></p><p><strong>1. Nous Research（默认）</strong> — 使用 Nous Hermes 系列模型，性价比高，适合一般任务。</p><p><pre><code>LLM_PROVIDER=nous\nNOUS_API_KEY=your-nous-api-key\nNOUS_MODEL=hermes-3-llama-3.1-405b</code></pre></p><p><strong>2. OpenRouter</strong> — 聚合平台，可以访问数百个模型，按量计费。</p><p><pre><code>LLM_PROVIDER=openrouter\nOPENROUTER_API_KEY=sk-or-your-key\nOPENROUTER_MODEL=nousresearch/hermes-3-llama-3.1-405b:free</code></pre></p><p><strong>3. OpenAI</strong> — GPT-4o、GPT-4-turbo 等模型，性能强大但成本较高。</p><p><pre><code>LLM_PROVIDER=openai\nOPENAI_API_KEY=sk-your-key\nOPENAI_MODEL=gpt-4o\n# 可选：配置自定义 API 端点\nOPENAI_BASE_URL=https://api.openai.com/v1</code></pre></p><p><strong>4. Anthropic</strong> — Claude 系列模型，擅长长文本和代码任务。</p><p><pre><code>LLM_PROVIDER=anthropic\nANTHROPIC_API_KEY=sk-ant-your-key\nANTHROPIC_MODEL=claude-sonnet-4-20250514</code></pre></p><p><strong>5. Google Gemini</strong> — Gemini Pro/Ultra 模型，支持超长上下文。</p><p><pre><code>LLM_PROVIDER=gemini\nGOOGLE_API_KEY=your-key\nGEMINI_MODEL=gemini-2.5-pro</code></pre></p><p><strong>模型切换：</strong></p><p>可以在运行时通过命令切换模型：</p><p><pre><code>hermes config set llm.provider openai\nhermes config set llm.model gpt-4o</code></pre></p><p>也可以在配置文件（hermes.yaml）中设置默认模型和备选模型：</p><p><pre><code>llm:\n  provider: openrouter\n  model: nousresearch/hermes-3-llama-3.1-405b\n  fallback:\n    - provider: openai\n      model: gpt-4o-mini\n  temperature: 0.7\n  max_tokens: 4096</code></pre></p><p><strong>成本优化建议：</strong>日常任务使用免费或低成本模型（如 Hermes 3 免费版）；复杂任务使用高性能模型；配置 fallback 模型确保服务可用性；设置 max_tokens 限制避免意外高额费用。</p>',
    examples: [
      "使用 OpenRouter 的免费模型进行日常任务：<code>LLM_PROVIDER=openrouter OPENROUTER_MODEL=nousresearch/hermes-3-llama-3.1-405b:free</code>",
      "配置 fallback 模型：当主模型不可用时自动切换到备用模型，确保 Agent 始终可用",
      "使用 <code>hermes config set llm.temperature 0.3</code> 降低随机性，适合需要精确输出的任务（如代码生成）"
    ],
    quiz: {
      question: "如何配置 LLM fallback 模型？",
      options: ["设置多个 LLM_PROVIDER 环境变量", "在 hermes.yaml 的 llm.fallback 中配置", "使用 hermes fallback 命令", "在 .env 中用逗号分隔多个模型"],
      answer: 1
    }
  },
  {
    id: 8,
    root: "消息平台接入",
    origin: "配置",
    meaning: "配置 Telegram、Discord 等消息平台，与 Agent 交互",
    description: '<p>Hermes Agent 通过消息平台与用户交互，支持多种主流即时通讯工具。配置消息平台后，你可以随时随地通过聊天界面向 Agent 发送指令和接收反馈。</p><p><strong>统一网关架构：</strong></p><p>Hermes Agent 采用统一消息网关设计，所有消息平台通过相同的接口接入。这意味着你只需要编写一次任务逻辑，Agent 就能在所有已配置的平台上响应。</p><p><strong>1. Telegram 接入</strong></p><p>Telegram 是最推荐的交互平台，API 稳定、功能丰富。</p><p><pre><code># 在 .env 中配置\nTELEGRAM_BOT_TOKEN=123456:ABC-DEF...  # 从 @BotFather 获取\nTELEGRAM_ALLOWED_USERS=your_telegram_id  # 限制访问用户</code></pre></p><p>获取 Bot Token：在 Telegram 中搜索 @BotFather，发送 /newbot，按提示创建机器人并获取 Token。获取用户 ID：搜索 @userinfobot，它会回复你的数字 ID。</p><p><strong>2. Discord 接入</strong></p><p><pre><code>DISCORD_BOT_TOKEN=your-discord-bot-token\nDISCORD_ALLOWED_SERVERS=your-server-id\nDISCORD_ALLOWED_CHANNELS=general,ai-assistant</code></pre></p><p>创建 Discord Bot：前往 Discord Developer Portal，创建 Application → Bot，启用 MESSAGE CONTENT INTENT 权限，获取 Token。使用 OAuth2 URL Generator 生成邀请链接将 Bot 添加到服务器。</p><p><strong>3. Slack 接入</strong></p><p><pre><code>SLACK_BOT_TOKEN=xoxb-your-token\nSLACK_APP_TOKEN=xapp-your-token\nSLACK_SIGNING_SECRET=your-signing-secret</code></pre></p><p>在 Slack API 网站创建 App，启用 Socket Mode，配置 Event Subscriptions（message.channels、app_mention），安装到工作区。</p><p><strong>4. WhatsApp 接入</strong></p><p><pre><code>WHATSAPP_PHONE_NUMBER_ID=your-number-id\nWHATSAPP_ACCESS_TOKEN=your-access-token\nWHATSAPP_VERIFY_TOKEN=your-verify-token\nWHATSAPP_WEBHOOK_URL=https://your-domain/webhook/whatsapp</code></pre></p><p>WhatsApp 接入需要 Meta Business 账号和已验证的域名。通过 Meta Developer Platform 配置 WhatsApp Business API。</p><p><strong>多平台同时使用：</strong></p><p>可以同时配置多个消息平台，Agent 会在所有平台上同时在线。通过 <code>hermes gateway status</code> 查看各平台连接状态。</p><p><strong>安全配置：</strong>务必设置 ALLOWED_USERS 或 ALLOWED_SERVERS 限制访问权限；不要将 Bot Token 提交到版本控制系统；定期轮换 Token。</p>',
    examples: [
      "Telegram 快速配置：找 @BotFather 创建 Bot，将 Token 填入 .env，重启 Agent 即可通过 Telegram 与 Agent 对话",
      "Discord Bot 邀请链接生成：在 Developer Portal 的 OAuth2 页面，勾选 bot 和 messages.read 权限，复制生成的 URL",
      "使用 <code>hermes gateway status</code> 检查所有消息平台的连接状态，绿色表示已连接，红色表示断开"
    ],
    quiz: {
      question: "如何获取 Telegram Bot Token？",
      options: ["通过 Telegram API 文档申请", "在 @BotFather 中创建机器人获取", "在 Hermes Agent 配置中自动生成", "通过 GitHub OAuth 授权"],
      answer: 1
    }
  },
  {
    id: 9,
    root: "进阶配置",
    origin: "进阶",
    meaning: "定时任务、子代理、浏览器自动化等高级功能配置",
    description: '<p>掌握进阶配置可以充分发挥 Hermes Agent 的自动化能力，实现复杂的无人值守工作流。</p><p><strong>1. 定时任务（Cron）</strong></p><p>Hermes Agent 内置 Cron 调度器，可以定期执行任务。</p><p><pre><code># 在 hermes.yaml 中配置\ncron:\n  jobs:\n    - name: "每日系统报告"\n      schedule: "0 8 * * *"  # 每天 8:00\n      task: "检查服务器状态，生成系统资源使用报告并发送到 Telegram"\n      enabled: true\n\n    - name: "每周安全扫描"\n      schedule: "0 2 * * 1"  # 每周一 2:00\n      task: "运行安全扫描，检查异常登录和可疑进程"\n      enabled: true\n\n    - name: "网站可用性监控"\n      schedule: "*/30 * * * *"  # 每 30 分钟\n      task: "检查 example.com 和 api.example.com 的可用性"\n      enabled: true</code></pre></p><p>管理定时任务：</p><p><pre><code>hermes cron list          # 列出所有任务\nhermes cron enable &lt;name&gt;   # 启用任务\nhermes cron disable &lt;name&gt;  # 禁用任务\nhermes cron run &lt;name&gt;      # 立即执行一次</code></pre></p><p><strong>2. 子代理（Sub-agents）</strong></p><p>子代理可以并行处理不同任务域：</p><p><pre><code># 在 hermes.yaml 中配置\nagents:\n  - name: "coder"\n    role: "代码编写专家，负责编写和修改代码"\n    model: claude-sonnet-4-20250514\n    tools: [read_file, write_file, execute_code]\n\n  - name: "reviewer"\n    role: "代码审查专家，负责审查代码质量"\n    model: gpt-4o\n    tools: [read_file, search_code]</code></pre></p><p>使用子代理：</p><p><pre><code>hermes agent spawn coder "实现用户登录功能"\nhermes agent spawn reviewer "审查 src/auth.py 的代码质量"</code></pre></p><p><strong>3. 浏览器自动化</strong></p><p>Agent 可以控制浏览器执行网页操作：</p><p><pre><code># 启用浏览器工具\ntools:\n  - name: browser\n    enabled: true\n    headless: true  # 无头模式\n    timeout: 30000  # 30秒超时</code></pre></p><p>使用场景：自动填写表单、抓取网页数据、截图、自动化测试等。</p><p><strong>4. 技能系统（Skills）</strong></p><p>自定义技能扩展 Agent 能力：</p><p><pre><code># 创建自定义技能\nhermes skills create my-skill\n# 编辑技能文件\nnano skills/my-skill/skill.yaml\nnano skills/my-skill/handler.py</code></pre></p><p>技能文件结构：</p><p><pre><code>name: my-skill\ndescription: "自定义技能描述"\nversion: "1.0.0"\ntriggers:\n  - "关键词1"\n  - "关键词2"\nhandler: handler.py</code></pre></p><p><strong>5. 记忆系统</strong></p><p>Agent 可以记住之前的对话和任务结果：</p><p><pre><code>memory:\n  enabled: true\n  max_entries: 1000\n  persistence: true  # 持久化存储\n  ttl: 604800  # 记忆有效期 7 天</code></pre></p>',
    examples: [
      '配置每日报告：<code>hermes cron add "0 8 * * *" "生成昨日服务器报告" --channel telegram</code>',
      '创建代码审查子代理：<code>hermes agent create reviewer --model gpt-4o --role "代码审查专家"</code>',
      "安装社区技能：<code>hermes skills install github:user/hermes-skill-web-search</code>"
    ],
    quiz: {
      question: 'Cron 表达式 "0 8 * * *" 表示什么含义？',
      options: ["每小时第 8 分钟", "每天 8:00", "每周日 8:00", "每月 8 日 0:00"],
      answer: 1
    }
  },
  {
    id: 10,
    root: "运维与排错",
    origin: "运维",
    meaning: "日常运维管理、日志分析、故障排查与性能优化",
    description: '<p>良好的运维实践是保证 Hermes Agent 稳定运行的关键。本章节涵盖健康检查、日志管理、版本更新和常见问题排查。</p><p><strong>1. 健康检查</strong></p><p><pre><code># 综合诊断\nhermes doctor\n\n# 查看运行状态\nhermes status\n\n# 检查各组件状态\nhermes status --verbose\n# 输出示例：\n# Agent:     Running (PID: 12345, uptime: 3d 5h)\n# LLM:       Connected (openrouter/hermes-3)\n# Telegram:  Connected (3 active chats)\n# Discord:   Connected (2 servers)\n# Cron:      5 active jobs\n# Memory:    234/1000 entries</code></pre></p><p><strong>2. 日志管理</strong></p><p><pre><code># 查看实时日志\nhermes logs -f\n\n# 查看最近 100 行\nhermes logs --tail 100\n\n# 按级别过滤\nhermes logs --level error\nhermes logs --level warn\n\n# 导出日志\nhermes logs --since "2025-01-01" > hermes-2025.log</code></pre></p><p>日志文件位置：<code>~/.hermes/logs/</code>，按日期轮转。配置日志级别：</p><p><pre><code># .env\nHERMES_LOG_LEVEL=info  # debug/info/warn/error\nHERMES_LOG_FORMAT=json  # text/json</code></pre></p><p><strong>3. 版本更新</strong></p><p><pre><code># 检查更新\nhermes update check\n\n# 执行更新\nhermes update\n\n# 更新到指定版本\nhermes update --version v0.5.3\n\n# 回滚到之前版本\nhermes update --rollback</code></pre></p><p>Docker 更新：<code>docker compose pull && docker compose up -d</code></p><p><strong>4. 常见问题排查（FAQ）</strong></p><p><strong>Q: Agent 启动后无响应？</strong><br>A: 检查 LLM API 连接：<code>hermes doctor</code>；确认 API Key 有效且余额充足；查看日志中是否有连接超时错误。</p><p><strong>Q: Telegram Bot 无法接收消息？</strong><br>A: 确认 Bot Token 正确；检查 ALLOWED_USERS 配置；确认 Bot 的 getUpdates 能正常工作。</p><p><strong>Q: 内存占用持续增长？</strong><br>A: 检查记忆系统配置，限制 max_entries；重启 Agent：<code>hermes restart</code>；检查是否有子代理泄漏。</p><p><strong>Q: Cron 任务未执行？</strong><br>A: 检查时区配置：<code>hermes config get system.timezone</code>；确认任务已启用；手动执行测试：<code>hermes cron run &lt;name&gt;</code>。</p><p><strong>5. 性能优化</strong></p><p><pre><code># 启用响应缓存\ncache:\n  enabled: true\n  ttl: 3600  # 1小时缓存\n\n# 限制并发请求\nconcurrency:\n  max_workers: 5\n  queue_size: 100\n\n# 优化内存使用\nmemory:\n  max_entries: 500\n  auto_cleanup: true\n  cleanup_interval: 3600</code></pre></p><p><strong>监控建议：</strong>使用 <code>hermes metrics</code> 导出 Prometheus 格式指标；配合 Grafana 创建监控面板；设置告警规则（API 错误率 > 5%、内存 > 80% 等）。</p>',
    examples: [
      "每天运行 <code>hermes doctor</code> 进行健康检查，配合 Cron 设置自动检查并通知异常",
      '排查问题时使用 <code>hermes logs --level error --since "1 hour ago"</code> 快速定位最近的错误',
      "使用 <code>hermes metrics | curl -X POST --data-binary @- http://pushgateway:9091/metrics/job/hermes</code> 推送指标到 Prometheus"
    ],
    quiz: {
      question: "如何查看 Hermes Agent 的实时运行日志？",
      options: ["hermes log --live", "hermes logs -f", "hermes tail", "hermes monitor logs"],
      answer: 1
    }
  }
];
