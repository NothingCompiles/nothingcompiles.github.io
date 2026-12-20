document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("cli-input");
  const mirror = document.getElementById("cli-mirror");
  const log = document.getElementById("terminal-log");
  if (!input || !log) return;

  // Detect current virtual path
  const path = window.location.pathname.toLowerCase();
  let currentDir = "C:\\>";
  if (path.includes("/projects")) currentDir = "C:\\PROJECTS>";
  else if (path.includes("/games")) currentDir = "C:\\GAMES>";
  else if (path.includes("/misc")) currentDir = "C:\\MISC>";

  const promptLabel = document.getElementById("prompt-label");
  if (promptLabel) promptLabel.textContent = currentDir;

  // Sync block cursor mirror as user types
  input.addEventListener("input", () => {
    if (mirror) mirror.textContent = input.value;
  });

  // Focus input when clicking empty space (without breaking links or text selection)
  document.addEventListener("click", (e) => {
    if (e.target.tagName !== "A" && window.getSelection().toString() === "") {
      input.focus();
    }
  });

  const printLine = (text, isError = false) => {
    const div = document.createElement("div");
    if (isError) div.className = "terminal-error";
    div.textContent = text;
    log.appendChild(div);
    window.scrollTo(0, document.body.scrollHeight);
  };

  // Route map across directories
  const routes = {
    "projects": "/projects/",
    "projects/": "/projects/",
    "games": "/games/",
    "games/": "/games/",
    "about": "/about/",
    "about.md": "/about/",
    "misc": "/misc/",
    "misc/": "/misc/",
    "/misc": "/misc/",
    "/misc/": "/misc/",
    "2048": "/games/2048/",
    "2048.exe": "/games/2048/",
    "minesweeper": "/games/minesweeper/",
    "minesweeper.exe": "/games/minesweeper/",
    "glyphshift": "https://github.com",
    "eskalero": "https://github.com",
    "eskalero-wuerfelpoker": "https://github.com",
    "..": "../",
    "\\": "/",
    "/": "/"
  };

  const runGayExe = () => {
    document.body.classList.toggle("gay-mode");
    const isActive = document.body.classList.contains("gay-mode");
    printLine(
      isActive
        ? "EXECUTING GAY.EXE... [FABULOUS MODE ENABLED — Run again to stop]"
        : "TERMINATING GAY.EXE... [Monochrome phosphor restored]"
    );
  };

  input.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const raw = input.value.trim();
    input.value = "";
    if (mirror) mirror.textContent = "";
    if (!raw) return;

    printLine(`${currentDir} ${raw}`);
    const parts = raw.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = (parts[1] || "").toLowerCase();

    switch (cmd) {
      case "help":
      case "?":
        printLine("AVAILABLE COMMANDS:");
        printLine("  DIR / LS          List directory contents");
        printLine("  CD <DIR>          Change directory (e.g. CD GAMES, CD ..)");
        printLine("  OPEN <FILE>       Run .EXE or open .MD (e.g. 2048.EXE)");
        printLine("  COMPILE / MAKE    Build source code");
        printLine("  CLS / CLEAR       Clear terminal output");
        break;

      case "cls":
      case "clear":
        log.innerHTML = "";
        break;

      case "dir":
      case "ls":
        window.scrollTo({ top: 0, behavior: "smooth" });
        printLine("Directory listed above.");
        break;

      case "cd":
        if (!arg || arg === ".") {
          printLine(currentDir.replace(">", ""));
        } else if (routes[arg]) {
          window.location.href = routes[arg];
        } else {
          printLine(`The system cannot find the path specified: ${parts[1]}`, true);
        }
        break;

      case "open":
      case "cat":
      case "type":
      case "run":
      case "start":
        if (arg === "gay" || arg === "gay.exe") {
          runGayExe();
        } else if (routes[arg]) {
          window.location.href = routes[arg];
        } else {
          printLine(`File not found: ${parts[1] || ""}`, true);
        }
        break;

      case "gay":
      case "gay.exe":
        runGayExe();
        break;

      case "compile":
      case "make":
      case "gcc":
        printLine("Compiling project...");
        printLine("FATAL ERROR (0x000000): NothingCompiles. Everything is broken.", true);
        break;

      case "sudo":
        printLine("Nice try. This is MS-DOS.", true);
        break;

      case "whoami":
        printLine("NOTHINGCOMPILES\\GUEST");
        break;

      case "exit":
        if (currentDir !== "C:\\>") window.location.href = "../";
        else printLine("Cannot exit root shell.");
        break;

      default:
        if (routes[cmd]) {
          window.location.href = routes[cmd];
        } else {
          printLine(`Bad command or file name: '${parts[0]}'. Type HELP for commands.`, true);
        }
    }
  });
});
