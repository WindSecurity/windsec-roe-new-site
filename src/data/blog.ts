export const blogCategories = ["Roe Updates", "Prompt Injection", "Agent Threats"] as const;

export type BlogCategory = (typeof blogCategories)[number];

/** Newest first. Each post has its own route file: src/routes/blogs.<slug>.tsx */
export const blogPosts = [
  {
    to: "/blogs/introducing-roe",
    category: "Roe Updates" as BlogCategory,
    title: "Introducing Roe: see what your AI agent reads",
    excerpt:
      "Roe is an open-source Chrome extension that finds, shows and removes hidden prompt injections before your AI agent reads them.",
  },
] as const;
