"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Gamepad2, Play, RotateCcw, Terminal as TerminalIcon } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

type ActiveTab = "terminal" | "game";

interface TerminalEntry {
  id: number;
  kind: "command" | "output" | "error";
  text: string;
  href?: string;
  linkLabel?: string;
}

const QUICK_COMMANDS = [
  "help",
  "ls",
  "whoami",
  "projects",
  "pokenexus",
  "contact",
  "cd /",
  "clear",
] as const;

const INITIAL_ENTRIES: TerminalEntry[] = [
  {
    id: 1,
    kind: "output",
    text: "[404] Route không tồn tại trong hệ thống.",
  },
  {
    id: 2,
    kind: "output",
    text: 'Gõ "help" hoặc chọn một lệnh nhanh bên dưới để khám phá.',
  },
];

// Bug Dodge Canvas Constants (Logical 640x200 space)
const CANVAS_WIDTH = 640;
const CANVAS_HEIGHT = 200;
const GROUND_Y = 164;
const PLAYER_X = 64;
const PLAYER_SIZE = 24;
const GRAVITY = 0.65;
const JUMP_VELOCITY = -11.5;

interface BugObstacle {
  x: number;
  width: number;
  height: number;
  passed: boolean;
}

export function NotFoundInteractive() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<ActiveTab>("terminal");

  const terminalTabRef = useRef<HTMLButtonElement | null>(null);
  const gameTabRef = useRef<HTMLButtonElement | null>(null);

  // Terminal state
  const [entries, setEntries] = useState<TerminalEntry[]>(INITIAL_ENTRIES);
  const [commandInput, setCommandInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const nextEntryId = useRef<number>(3);
  const terminalOutputRef = useRef<HTMLDivElement | null>(null);
  const terminalInputRef = useRef<HTMLInputElement | null>(null);

  // Game state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [gameState, setGameState] = useState<"idle" | "playing" | "gameover">("idle");
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const gameDataRef = useRef({
    playerY: GROUND_Y - PLAYER_SIZE,
    playerVy: 0,
    obstacles: [] as BugObstacle[],
    frameCount: 0,
    nextSpawnFrame: 50,
    speed: 4.5,
    score: 0,
  });

  useEffect(() => {
    if (typeof window === "undefined" || !("matchMedia" in window)) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    const onChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (terminalOutputRef.current) {
      terminalOutputRef.current.scrollTop = terminalOutputRef.current.scrollHeight;
    }
  }, [entries]);

  const appendEntries = useCallback(
    (items: Array<Omit<TerminalEntry, "id">>) => {
      setEntries((prev) => [
        ...prev,
        ...items.map((item) => ({
          ...item,
          id: nextEntryId.current++,
        })),
      ]);
    },
    [],
  );

  const runCommand = useCallback(
    (rawCommand: string) => {
      const trimmed = rawCommand.trim();
      if (!trimmed) return;

      const normalized = trimmed.toLowerCase();
      setHistory((prev) => [trimmed, ...prev].slice(0, 30));
      setHistoryIndex(-1);

      if (normalized === "clear") {
        setEntries([]);
        return;
      }

      const cmdHeader: Omit<TerminalEntry, "id"> = {
        kind: "command",
        text: `guest@${siteConfig.shortName.toLowerCase()}:~$ ${trimmed}`,
      };

      switch (normalized) {
        case "help":
          appendEntries([
            cmdHeader,
            {
              kind: "output",
              text: "Các lệnh được hỗ trợ: help, ls, whoami, projects, pokenexus, contact, cd /, clear",
            },
            {
              kind: "output",
              text: "Mẹo: Dùng phím mũi tên Lên/Xuống để gọi lại lịch sử lệnh.",
            },
          ]);
          break;

        case "ls":
          appendEntries([
            cmdHeader,
            { kind: "output", text: "/                   Trang chủ", href: "/", linkLabel: "Mở /" },
            { kind: "output", text: "/projects           Danh sách dự án", href: "/projects", linkLabel: "Mở /projects" },
            { kind: "output", text: "/projects/pokenexus Case study PokeNexus", href: "/projects/pokenexus", linkLabel: "Xem PokeNexus" },
            { kind: "output", text: "/projects/portfolio Case study Portfolio", href: "/projects/portfolio", linkLabel: "Xem Portfolio" },
            { kind: "output", text: "/contact            Gửi tin nhắn liên hệ", href: "/contact", linkLabel: "Mở /contact" },
            { kind: "output", text: "/resume.pdf         Tải CV PDF", href: siteConfig.resumePath, linkLabel: "Mở CV" },
          ]);
          break;

        case "whoami":
          appendEntries([
            cmdHeader,
            {
              kind: "output",
              text: `${siteConfig.name} (${siteConfig.shortName}) — ${siteConfig.role}`,
            },
            {
              kind: "output",
              text: `Sinh viên năm 3 ngành CNTT tại PTIT | ${siteConfig.location} | ${siteConfig.workModes.join(" / ")}`,
            },
          ]);
          break;

        case "projects":
          appendEntries([
            cmdHeader,
            {
              kind: "output",
              text: "1. PokeNexus (10/2026) — React, TypeScript, Vite, Java Spring Boot, MySQL, Docker",
              href: "/projects/pokenexus",
              linkLabel: "Chi tiết PokeNexus",
            },
            {
              kind: "output",
              text: "2. Portfolio Web Application (2026) — Next.js App Router, TypeScript, Tailwind CSS",
              href: "/projects/portfolio",
              linkLabel: "Chi tiết Portfolio",
            },
          ]);
          break;

        case "pokenexus":
          appendEntries([
            cmdHeader,
            {
              kind: "output",
              text: "PokeNexus: Tra cứu Pokémon qua PokeAPI, lộ trình tiến hóa, so sánh 2 Pokémon và gợi ý đội hình.",
              href: "/projects/pokenexus",
              linkLabel: "Xem Case Study PokeNexus",
            },
          ]);
          break;

        case "contact":
          appendEntries([
            cmdHeader,
            {
              kind: "output",
              text: `Email: ${siteConfig.email}`,
              href: "/contact",
              linkLabel: "Đi tới trang Liên hệ",
            },
            {
              kind: "output",
              text: `GitHub: ${siteConfig.social.github}`,
            },
          ]);
          break;

        case "cd /":
        case "cd ~":
          appendEntries([
            cmdHeader,
            { kind: "output", text: "[OK] Đang chuyển hướng về trang chủ /..." },
          ]);
          router.push("/");
          break;

        case "cd /projects":
        case "cd projects":
          appendEntries([
            cmdHeader,
            { kind: "output", text: "[OK] Đang chuyển hướng tới /projects..." },
          ]);
          router.push("/projects");
          break;

        case "cd /contact":
        case "cd contact":
          appendEntries([
            cmdHeader,
            { kind: "output", text: "[OK] Đang chuyển hướng tới /contact..." },
          ]);
          router.push("/contact");
          break;

        default:
          appendEntries([
            cmdHeader,
            {
              kind: "error",
              text: `[ERR] Không nhận diện được lệnh "${trimmed}". Gõ "help" để xem danh sách lệnh.`,
            },
          ]);
          break;
      }
    },
    [appendEntries, router],
  );

  function handleTerminalSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runCommand(commandInput);
    setCommandInput("");
  }

  function handleTerminalKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, history.length - 1);
      const item = history[nextIdx];
      if (item !== undefined) {
        setHistoryIndex(nextIdx);
        setCommandInput(item);
      }
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setCommandInput("");
      } else {
        const nextIdx = historyIndex - 1;
        const item = history[nextIdx];
        setHistoryIndex(nextIdx);
        setCommandInput(item ?? "");
      }
    }
  }

  // Tab keyboard navigation (WAI-ARIA Tabs pattern)
  function handleTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft" || event.key === "Home" || event.key === "End") {
      event.preventDefault();
      const nextTab: ActiveTab =
        event.key === "Home"
          ? "terminal"
          : event.key === "End"
            ? "game"
            : activeTab === "terminal"
              ? "game"
              : "terminal";

      setActiveTab(nextTab);
      if (nextTab === "terminal") {
        terminalTabRef.current?.focus();
      } else {
        gameTabRef.current?.focus();
      }
    }
  }

  // Pause game if user switches back to terminal tab
  useEffect(() => {
    if (activeTab !== "game" && gameState === "playing") {
      setGameState("idle");
    }
  }, [activeTab, gameState]);

  const drawCanvasFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isDark =
      typeof document !== "undefined" &&
      document.documentElement.classList.contains("dark");

    const colors = isDark
      ? {
          bg: "#16181C",
          grid: "#252932",
          ground: "#343946",
          player: "#2DD4A3",
          playerBorder: "#5EE3BB",
          bug: "#F87171",
          text: "#9CA3AF",
        }
      : {
          bg: "#FAFAF9",
          grid: "#E4E4E7",
          ground: "#D4D4D8",
          player: "#0B7A5E",
          playerBorder: "#047857",
          bug: "#B91C1C",
          text: "#52525B",
        };

    const state = gameDataRef.current;

    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Subtle static engineering horizon line
    ctx.strokeStyle = colors.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y - 60);
    ctx.lineTo(CANVAS_WIDTH, GROUND_Y - 60);
    ctx.stroke();

    // Ground line
    ctx.strokeStyle = colors.ground;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    ctx.lineTo(CANVAS_WIDTH, GROUND_Y);
    ctx.stroke();

    // Player block (Clean square node)
    ctx.fillStyle = colors.player;
    ctx.fillRect(PLAYER_X, state.playerY, PLAYER_SIZE, PLAYER_SIZE);
    ctx.strokeStyle = colors.playerBorder;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(PLAYER_X, state.playerY, PLAYER_SIZE, PLAYER_SIZE);

    // Bug obstacles (Geometric schematic bug sprite, no emojis)
    for (const obs of state.obstacles) {
      const obsTop = GROUND_Y - obs.height;
      ctx.fillStyle = colors.bug;
      ctx.fillRect(obs.x, obsTop, obs.width, obs.height);

      // Schematic bug legs
      ctx.strokeStyle = colors.bug;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(obs.x - 3, obsTop + 6);
      ctx.lineTo(obs.x + obs.width + 3, obsTop + 6);
      ctx.moveTo(obs.x - 3, obsTop + obs.height - 6);
      ctx.lineTo(obs.x + obs.width + 3, obsTop + obs.height - 6);
      ctx.stroke();
    }

    // Score watermark inside canvas
    ctx.fillStyle = colors.text;
    ctx.font = "12px monospace";
    ctx.textAlign = "right";
    ctx.fillText(`SCORE ${String(state.score).padStart(4, "0")}`, CANVAS_WIDTH - 16, 24);
  }, []);

  const resetAndStartGame = useCallback(() => {
    gameDataRef.current = {
      playerY: GROUND_Y - PLAYER_SIZE,
      playerVy: 0,
      obstacles: [],
      frameCount: 0,
      nextSpawnFrame: reducedMotion ? 75 : 48,
      speed: reducedMotion ? 3.2 : 4.6,
      score: 0,
    };
    setScore(0);
    setGameState("playing");
  }, [reducedMotion]);

  const triggerJump = useCallback(() => {
    if (gameState !== "playing") {
      resetAndStartGame();
      return;
    }
    const state = gameDataRef.current;
    if (state.playerY >= GROUND_Y - PLAYER_SIZE - 1) {
      state.playerVy = JUMP_VELOCITY;
    }
  }, [gameState, resetAndStartGame]);

  // Draw initial idle frame
  useEffect(() => {
    drawCanvasFrame();
  }, [drawCanvasFrame, activeTab]);

  // Main game loop when playing
  useEffect(() => {
    if (activeTab !== "game" || gameState !== "playing") {
      return;
    }

    let animationFrameId = 0;
    let lastTimestamp = 0;
    const minStepMs = reducedMotion ? 28 : 16;

    const tick = (timestamp: number) => {
      if (lastTimestamp === 0) {
        lastTimestamp = timestamp;
      }
      const deltaMs = timestamp - lastTimestamp;

      if (deltaMs >= minStepMs) {
        lastTimestamp = timestamp;
        const state = gameDataRef.current;
        state.frameCount += 1;

        // Player jump & gravity
        state.playerVy += GRAVITY;
        state.playerY += state.playerVy;
        if (state.playerY >= GROUND_Y - PLAYER_SIZE) {
          state.playerY = GROUND_Y - PLAYER_SIZE;
          state.playerVy = 0;
        }

        // Spawn obstacles
        if (state.frameCount >= state.nextSpawnFrame) {
          const width = 18 + (state.frameCount % 3) * 4;
          const height = 22 + (state.frameCount % 2) * 8;
          state.obstacles.push({
            x: CANVAS_WIDTH + 10,
            width,
            height,
            passed: false,
          });
          const minGap = reducedMotion ? 70 : 48;
          const variableGap = (state.frameCount * 13) % 34;
          state.nextSpawnFrame = state.frameCount + minGap + variableGap;
        }

        // Move obstacles & check score / collision
        const currentSpeed = reducedMotion
          ? 3.2
          : Math.min(7.5, 4.6 + state.score * 0.08);

        let collided = false;
        const nextObstacles: BugObstacle[] = [];

        for (const obs of state.obstacles) {
          obs.x -= currentSpeed;

          if (!obs.passed && obs.x + obs.width < PLAYER_X) {
            obs.passed = true;
            state.score += 1;
            setScore(state.score);
          }

          // AABB collision with 2px forgiveness margin
          const playerRight = PLAYER_X + PLAYER_SIZE - 2;
          const playerLeft = PLAYER_X + 2;
          const playerBottom = state.playerY + PLAYER_SIZE - 2;
          const obsTop = GROUND_Y - obs.height + 2;
          const obsLeft = obs.x + 2;
          const obsRight = obs.x + obs.width - 2;

          if (
            playerRight > obsLeft &&
            playerLeft < obsRight &&
            playerBottom > obsTop
          ) {
            collided = true;
          }

          if (obs.x + obs.width > -20) {
            nextObstacles.push(obs);
          }
        }

        state.obstacles = nextObstacles;
        drawCanvasFrame();

        if (collided) {
          setBestScore((prev) => Math.max(prev, state.score));
          setGameState("gameover");
          return;
        }
      }

      animationFrameId = window.requestAnimationFrame(tick);
    };

    animationFrameId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [activeTab, gameState, reducedMotion, drawCanvasFrame]);

  // Scoped keyboard jump control when Game tab is active
  useEffect(() => {
    if (activeTab !== "game") return;

    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      ) {
        return;
      }

      if (event.code === "Space" || event.code === "ArrowUp") {
        if (gameState === "playing") {
          event.preventDefault();
          triggerJump();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeTab, gameState, triggerJump]);

  return (
    <div className="mt-10 w-full rounded-2xl border border-border bg-surface p-4 sm:p-6 text-left shadow-sm">
      {/* Header & WAI-ARIA Tablist */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-border">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
            INTERACTIVE_SANDBOX
          </p>
          <p className="text-xs sm:text-sm text-muted">
            Khám phá đường dẫn bằng dòng lệnh hoặc thử trò chơi né bug trong lúc tìm trang.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Chế độ tương tác trang 404"
          className="inline-flex rounded-lg border border-border bg-surface-2 p-1 gap-1 self-start sm:self-auto"
        >
          <button
            ref={terminalTabRef}
            id="tab-terminal"
            type="button"
            role="tab"
            aria-selected={activeTab === "terminal"}
            aria-controls="panel-terminal"
            tabIndex={activeTab === "terminal" ? 0 : -1}
            onClick={() => setActiveTab("terminal")}
            onKeyDown={handleTabKeyDown}
            className={cn(
              "inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-mono font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              activeTab === "terminal"
                ? "bg-surface text-accent border border-border shadow-xs"
                : "text-muted hover:text-text border border-transparent",
            )}
          >
            <TerminalIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Mini Terminal</span>
          </button>

          <button
            ref={gameTabRef}
            id="tab-game"
            type="button"
            role="tab"
            aria-selected={activeTab === "game"}
            aria-controls="panel-game"
            tabIndex={activeTab === "game" ? 0 : -1}
            onClick={() => setActiveTab("game")}
            onKeyDown={handleTabKeyDown}
            className={cn(
              "inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-mono font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              activeTab === "game"
                ? "bg-surface text-accent border border-border shadow-xs"
                : "text-muted hover:text-text border border-transparent",
            )}
          >
            <Gamepad2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Bug Dodge</span>
          </button>
        </div>
      </div>

      {/* TabPanel 1: Mini Terminal */}
      <div
        id="panel-terminal"
        role="tabpanel"
        aria-labelledby="tab-terminal"
        hidden={activeTab !== "terminal"}
        className="mt-4 space-y-3"
      >
        <div
          ref={terminalOutputRef}
          onClick={() => terminalInputRef.current?.focus()}
          className="h-56 overflow-y-auto rounded-xl border border-border bg-bg p-3.5 font-mono text-xs leading-relaxed space-y-1.5"
        >
          {entries.length === 0 ? (
            <p className="text-muted">Màn hình đã được làm sạch. Gõ &quot;help&quot; để tiếp tục.</p>
          ) : (
            entries.map((entry) => (
              <div
                key={entry.id}
                className={cn(
                  "flex flex-wrap items-baseline justify-between gap-2",
                  entry.kind === "command" && "text-accent font-semibold pt-1",
                  entry.kind === "output" && "text-text",
                  entry.kind === "error" && "text-status-danger",
                )}
              >
                <span className="break-words">{entry.text}</span>
                {entry.href && entry.linkLabel && (
                  <Link
                    href={entry.href}
                    className="shrink-0 text-[11px] font-semibold text-accent underline underline-offset-4 hover:text-accent-hover"
                  >
                    {entry.linkLabel}
                  </Link>
                )}
              </div>
            ))
          )}
        </div>

        {/* Command Input Prompt */}
        <form onSubmit={handleTerminalSubmit} className="flex items-center gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-lg border border-border bg-surface-2/60 px-3 min-h-[44px] focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/30">
            <span className="font-mono text-xs font-semibold text-accent shrink-0">
              $
            </span>
            <label htmlFor="terminal-command-input" className="sr-only">
              Nhập lệnh terminal
            </label>
            <input
              ref={terminalInputRef}
              id="terminal-command-input"
              type="text"
              value={commandInput}
              onChange={(e) => setCommandInput(e.target.value)}
              onKeyDown={handleTerminalKeyDown}
              placeholder="Gõ lệnh (ví dụ: help, ls, projects, pokenexus)..."
              autoComplete="off"
              spellCheck={false}
              className="w-full bg-transparent font-mono text-xs sm:text-sm text-text placeholder:text-subtle focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-accent px-4 py-2 font-mono text-xs font-semibold text-accent-fg transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            Chạy
          </button>
        </form>

        {/* Clickable Quick-Command Chips */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="font-mono text-[11px] text-muted mr-1">Lệnh nhanh:</span>
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="inline-flex min-h-[36px] items-center rounded-md border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs text-text transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      {/* TabPanel 2: Bug Dodge Mini-Game */}
      <div
        id="panel-game"
        role="tabpanel"
        aria-labelledby="tab-game"
        hidden={activeTab !== "game"}
        className="mt-4 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <div className="flex items-center gap-3">
            <span className="rounded-md border border-border bg-surface-2 px-2.5 py-1 text-text">
              Score: <strong className="text-accent">{score}</strong>
            </span>
            <span className="rounded-md border border-border bg-surface-2 px-2.5 py-1 text-muted">
              Best: <strong className="text-text">{bestScore}</strong>
            </span>
          </div>
          {reducedMotion && (
            <span className="text-[11px] text-muted">
              Chế độ giảm chuyển động đang bật (tốc độ dịu nhẹ)
            </span>
          )}
        </div>

        <div className="relative overflow-hidden rounded-xl border border-border bg-bg">
          <canvas
            ref={canvasRef}
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            onClick={triggerJump}
            aria-label="Khung trò chơi Bug Dodge: chạm hoặc bấm Space để nhảy qua chướng ngại vật"
            className="block w-full h-auto aspect-[16/5] cursor-pointer touch-manipulation"
          />

          {gameState !== "playing" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-bg/75 backdrop-blur-[1px] p-4 text-center">
              <p className="font-mono text-xs sm:text-sm font-semibold text-text">
                {gameState === "gameover"
                  ? `BUG_COLLISION // Điểm của bạn: ${score}`
                  : "Bug Dodge Mini-Game"}
              </p>
              <p className="mt-1 text-xs text-muted">
                Nhấn Bắt đầu, Space, Mũi tên lên hoặc chạm vào khung để nhảy qua bug.
              </p>
              <button
                type="button"
                onClick={resetAndStartGame}
                className="mt-3 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2 font-mono text-xs font-semibold text-accent-fg transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                {gameState === "gameover" ? (
                  <>
                    <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Chơi lại</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Bắt đầu</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-muted font-mono">
            Điều khiển: Space / ArrowUp / Chạm màn hình
          </p>
          <button
            type="button"
            onClick={triggerJump}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border bg-surface-2 px-4 py-2 font-mono text-xs font-medium text-text transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            {gameState === "playing" ? "Nhảy (Space)" : "Bắt đầu / Nhảy"}
          </button>
        </div>
      </div>
    </div>
  );
}
