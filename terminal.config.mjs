// @ts-check

/**
 * terminal-bio user configuration.
 * Edit this file to customize the homepage without touching component code.
 *
 * @satisfies {import("./src/config/types").TerminalBioConfig}
 */
export const terminalConfig = {
  site: {
    ownerName: "SchwarzaKatze",
    projectName: "terminal-bio",
    githubUsername: "SchwarzeKatze502",
    githubProfileUrl: "https://github.com/SchwarzeKatze502",
    repositoryUrl: "https://github.com/SchwarzeKatze502/terminal-bio",
    homeDirectory: "/home/schwarzatze",
  },

  // "simple" returns "a visitor"; "location" adds geolocation.
  whoami: {
    mode: "location",
  },

  // true selects a random theme on every page load.
  theme: {
    randomOnRefresh: false,
  },

  // The Node server records the submitted command, IP and User-Agent as-is.
  logging: {
    enabled: true,
  },

  // Injected synchronously before </head> when enabled.
  analytics: {
    enabled: true,
    script: {
      charset: "UTF-8",
      id: "LA_COLLECT",
      src: "//sdk.51.la/js-sdk-pro.min.js",
    },
    init: {
      id: "KPLdq1br4Fo42JcH",
      ck: "KPLdq1br4Fo42JcH",
      autoTrack: true,
      hashMode: true,
    },
  },

  email: {
    address: "276431691@qq.com",
    // true asks the browser to open the system's default mail client.
    openClientOnCommand: true,
  },

  education: {
    intro: "Here is my education background!",
    entries: [
      {
        degree: "B.S. in Computer Science",
        institution: "University of Science and Technology of China",
        period: "2023 - 2027",
      },
    ],
  },

  help: {
    // Keep command names unchanged; edit their descriptions as needed.
    commandDescriptions: {
      about: "about SchwarzaKatze",
      clear: "clear the terminal",
      echo: "print out anything",
      education: "my education background",
      email: "send me an email",
      gui: "open the project on GitHub",
      help: "check available commands",
      history: "view command history",
      projects: "view projects that I've coded",
      pwd: "print current working directory",
      socials: "check out my social accounts",
      themes: "check available themes",
      welcome: "display hero section",
      whoami: "about current user",
    },
    shortcuts: [
      {
        key: "Tab or Ctrl + i",
        description: "autocompletes the command",
      },
      {
        key: "Up Arrow",
        description: "go back to previous command",
      },
      {
        key: "Ctrl + l",
        description: "clear the terminal",
      },
    ],
  },

  projects: {
    intro: [
      "“Talk is cheap. Show me the code”? I got you.",
      "Here are some projects you can explore",
    ],
    // Project numbers are generated from the array order.
    links: [
      {
        title: "Hikvision-iSecureFucker",
        description:
          "A PySide6 desktop API testing tool for iSecure Center with AK/SK signing, request debugging, and integrated API docs.",
        url: "https://github.com/ThanatosXingYu/Hikvision-iSecureFucker",
      },
    ],
  },

  socials: {
    intro: "Here are my social links",
    // Social numbers are generated from the array order.
    links: [
      {
        title: "GitHub",
        url: "https://github.com/SchwarzeKatze502",
      },
    ],
  },
};

export default terminalConfig;
