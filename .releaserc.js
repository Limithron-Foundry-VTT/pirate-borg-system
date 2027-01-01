module.exports = {
  branches: ["main"],
  tagFormat: "v${version}",
  plugins: [
    [
      "@semantic-release/commit-analyzer",
      {
        preset: "angular",
        releaseRules: [
          { breaking: true, release: "major" },
          { type: "feat", release: "minor" },
          { type: "fix", release: "patch" },
          { type: "perf", release: "patch" },
          { type: "build", scope: "deps", release: "patch" },
        ],
        parserOpts: {
          noteKeywords: ["BREAKING CHANGE", "BREAKING CHANGES", "BREAKING"],
        },
      },
    ],
    [
      "@semantic-release/release-notes-generator",
      {
        preset: "angular",
        writerOpts: {
          commitGroupsSort: (a, b) => {
            const order = ["Features", "Bug Fixes", "Performance Improvements", "Reverts"];
            const ai = order.indexOf(a.title);
            const bi = order.indexOf(b.title);
            return (ai === -1 ? order.length : ai) - (bi === -1 ? order.length : bi);
          },
          commitsSort: ["scope", "subject"],
          // The preset's default header ("# [version](compare) (date)") is redundant on the GitHub Releases page.
          headerPartial: () => "## What's Changed",
          // Replaces the preset's footer, so breaking changes have to be rendered here too.
          footerPartial: ({ noteGroups, host, owner, repository, previousTag, currentTag }) =>
            [
              ...noteGroups.map(({ title, notes }) =>
                [`### ${title}\n`, ...notes.map(({ commit, text }) => `* ${commit.scope ? `**${commit.scope}:** ` : ""}${text}`)].join("\n"),
              ),
              ...(previousTag ? [`**Full Changelog**: ${host}/${owner}/${repository}/compare/${previousTag}...${currentTag}`] : []),
            ].join("\n\n"),
        },
      },
    ],
    [
      "@semantic-release/npm",
      {
        npmPublish: false,
      },
    ],
    [
      "./tasks/semantic-release/foundry-system-plugin.js",
      {
        githubUrl: process.env.GITHUB_SERVER_URL || "https://github.com",
        repositoryPath: process.env.GITHUB_REPOSITORY || "Limithron-Foundry-VTT/pirate-borg-system",
      },
    ],
    [
      "@semantic-release/github",
      {
        assets: [
          {
            path: "system.zip",
            label: "FoundryVTT System (v${nextRelease.version})",
          },
          {
            path: "system.json",
            label: "System Manifest (v${nextRelease.version})",
          },
        ],
      },
    ],
    [
      "@semantic-release/git",
      {
        assets: ["package.json", "package-lock.json", "README.md", "system.json"],
        message: "chore(release): ${nextRelease.version} [skip ci]\n\n${nextRelease.notes}",
      },
    ],
  ],
};
