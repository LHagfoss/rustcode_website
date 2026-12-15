export const guides = [
  {
    slug: "claude-code-gui",
    title: "Use RustCode as a Claude Code GUI",
    description:
      "Open a Claude Code session on your desktop, check which account is active and review a small change before committing.",
    sections: [
      [
        "Check Claude Code on this machine",
        "Install RustCode and the Claude Code CLI. In a terminal, run claude --version and then claude auth status. If you use a Claude subscription, sign in with Claude Code before starting a thread. Your provider handles usage charges.",
      ],
      [
        "Start with a read-only task",
        "Open your project in RustCode, start a new thread and select Claude Code. Try “Find the command that runs the smallest test suite for this project. Show me where it’s defined and leave files unchanged.” Check the file and command in the reply.",
      ],
      [
        "Review a change",
        "In the same thread, ask Claude to add that command to the README. Open the diff and check the command against the original file. If the project has multiple packages, check that the instructions say which folder to run it from.",
      ],
      [
        "If the CLI works but the thread fails",
        "RustCode connects to Claude Code through an ACP adapter launched with npx. Check npx --version on the machine running the thread. The first launch may need network access to fetch the adapter.",
      ],
    ],
  },
  {
    slug: "codex-gui",
    title: "Run Codex in the RustCode desktop GUI",
    description:
      "Connect the Codex CLI to RustCode and turn a bug report into a focused regression test you can review in the desktop app.",
    sections: [
      [
        "Check the Codex connection",
        "Install RustCode and the Codex CLI on the machine where you plan to work. Run codex --version and codex login status. If needed, run codex login. RustCode starts the app server bundled with Codex, so there’s no separate bridge to install.",
      ],
      [
        "Reproduce a bug",
        "Open the repository, start a new thread and choose Codex. Paste the failing input and expected output. Ask “Find the nearest existing test and add one case for this input. Leave the implementation alone. Run just that case and show me the failure.”",
      ],
      [
        "Compare the test and the fix",
        "Check that the failure matches the reported bug. Ask Codex to fix the implementation and rerun the same case. Review both changes in the diff, paying particular attention to whether the expected result changed.",
      ],
      [
        "If Codex cannot start",
        "Check the CLI version and login on the thread’s machine. A local login won’t configure a remote machine. If the app server command is missing, update the Codex CLI and check codex app-server --help.",
      ],
    ],
  },
  {
    slug: "parallel-agents",
    title: "Run Claude Code and Codex in parallel with Git worktrees",
    description:
      "Give two coding agents separate working directories in the same repository, then review and combine their changes.",
    sections: [
      [
        "Choose the same starting commit",
        "Start from a committed version of your project. A new Git worktree has its own files and branch. Uncommitted edits in your current folder won’t automatically appear in the other checkout.",
      ],
      [
        "Split the work by file",
        "For a new CSV export, agree on the column names and order first. Start a Claude Code thread in a new worktree to implement the exporter. Start a Codex thread in another worktree to write a fixture and tests against the agreed format. Give both threads the same example row.",
      ],
      [
        "Check the separation",
        "Run git worktree list from the repository. Confirm the two paths and branches differ. If both agents need a development server, assign different ports. Worktrees still share machine resources and external databases.",
      ],
      [
        "Bring the changes together",
        "Review each diff and commit the changes on its branch. Merge both branches into an integration branch and run the export tests there. Check the header order and how commas and quotes are escaped. Remove the worktrees once the changes are safely merged.",
      ],
    ],
  },
];
