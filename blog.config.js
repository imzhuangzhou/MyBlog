// @ts-check
/**
 * @type {import('~/types').BlogConfig}
 */
const BLOG = {
  title: "jingzhang's blog",
  author: "jingzhang",
  email: "imjingzhang@qq.com",
  link: "https://jing.is-a.dev",
  externalLink: "",
  repository: "https://github.com/imzhuangzhou/MyBlog",
  description: "莫鉴于流水，而鉴于止水",
  lang: "zh-CN",
  appearance: "light",
  font: "sans-serif",
  lightBackground: "#ffffff",
  darkBackground: "#040808",
  profileSlug: "profile",
  sortByDate: true,
  showAbout: true,
  showPostAuthor: false,
  showPostFooter: false,
  autoCollapsedNavBar: false,
  ogImageGenerateURL: "https://simple-og-image.vercel.app",
  ogImageLogo: "",
  socialLink: "https://twitter.com/imzhangzhou",
  twitterUsername: "imzhangzhou",
  tags: {
    all: { name: "全部", emoji: "🌴" },
    AI: { name: "AI", emoji: "🤖" },
    Website: { name: "Website", emoji: "🌐" },
    agent: { name: "Agent", emoji: "🎯" },
    llm: { name: "LLM", emoji: "🧠" },
    pm: { name: "PM", emoji: "📊" },
    "vibe-coding": { name: "Vibe Coding", emoji: "✨" },
    tech: { name: "Tech", emoji: "💻" },
    music: { name: "Music", emoji: "🎵" },
    book: { name: "Book", emoji: "📚" },
    diary: { name: "Diary", emoji: "📝" },
  },
  seo: {
    keywords: ["jingzhang", "ZhuangZhou"],
    googleSiteVerification: "",
  },
  notionPageId: process.env.NOTION_PAGE_ID,
  gaMeasurementId: "G-DVHDLRZY2F",
  isProd: process.env.VERCEL_ENV === "production",
};

module.exports = BLOG;
