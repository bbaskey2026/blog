import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import { env } from "../config/env.js";
import { BLOG_STATUS } from "../constants/app.constants.js";
import { Blog, User } from "../models/index.js";
import { generateUniqueSlug, ensureTextIndex, logger } from "../utils/index.js";

/**
 * Seeds a sample "Future of AI" blog post containing all supported content block types
 * (paragraph, quote, image, video, and code) into MongoDB.
 */
async function seedFutureOfAiBlog() {
  await connectDB(env.mongoUri);
  await ensureTextIndex();

  let author = await User.findOne();
  if (!author) {
    author = await User.create({
      name: "AI Editorial",
      email: "editorial@futureai.dev",
      password: "ChangeMe123!",
      bio: "Exploring artificial intelligence, distributed systems, and modern software.",
      interestedTopics: ["AI", "Machine Learning", "Software Engineering"],
    });
    logger.info("Created default author for seeded blog", { authorId: author._id.toString() });
  }

  const title = "The Future of AI: Autonomous Agents, Multimodal Models, and Edge Intelligence";
  const slug = await generateUniqueSlug(Blog, title);

  const blogData = {
    title,
    slug,
    author: author._id,
    status: BLOG_STATUS.PUBLISHED,
    featuredImage:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    categories: ["Artificial Intelligence", "Technology", "Software Engineering"],
    tags: ["AI", "Future of AI", "Autonomous Agents", "Multimodal", "Machine Learning"],
    content: [
      {
        type: "paragraph",
        value:
          "Artificial intelligence is transitioning from passive chat interfaces to autonomous, tool-using systems capable of planning, executing, and verifying multi-step workflows across software, science, and daily life.",
      },
      {
        type: "quote",
        value:
          "The next wave of AI is not just about larger models—it is about reliable reasoning, real-time grounding, and seamless collaboration between humans and intelligent agents.",
      },
      {
        type: "image",
        value:
          "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
      },
      {
        type: "paragraph",
        value:
          "Modern multimodal architectures unify text, vision, audio, and video in a single context window. Combined with on-device inference, latency-sensitive applications—from robotics to real-time code assistants—can run privately at the edge.",
      },
      {
        type: "video",
        value: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      },
      {
        type: "paragraph",
        value:
          "Developers can already orchestrate structured tool-calling pipelines in JavaScript using clean async workflows:",
      },
      {
        type: "code",
        language: "javascript",
        value: `/**
 * Minimal autonomous agent loop with tool execution and verification.
 */
async function runAgentTask(goal, tools, model) {
  const history = [{ role: "user", content: goal }];

  for (let step = 0; step < 5; step++) {
    const response = await model.generate({ messages: history, tools });

    if (response.type === "final_answer") {
      return response.text;
    }

    const toolFn = tools[response.toolName];
    const result = await toolFn(response.arguments);
    history.push({ role: "tool", name: response.toolName, content: JSON.stringify(result) });
  }

  throw new Error("Agent exceeded maximum reasoning steps");
}`,
      },
      {
        type: "paragraph",
        value:
          "As evaluation harnesses, sandboxing, and interpretability mature, AI systems will become dependable building blocks in production engineering—augmenting human creativity rather than replacing human judgment.",
      },
    ],
    seo: {
      metaTitle: "The Future of AI: Agents, Multimodal Models & Edge Intelligence",
      metaDescription:
        "Explore how autonomous AI agents, multimodal reasoning, and edge inference are shaping the future of software and technology.",
      metaKeywords: ["Future of AI", "AI Agents", "Multimodal AI", "Edge AI"],
      canonicalUrl: `https://example.com/blogs/${slug}`,
    },
  };

  const blog = await Blog.create(blogData);

  logger.info("Seeded Future of AI blog successfully", {
    id: blog._id.toString(),
    slug: blog.slug,
    status: blog.status,
    contentBlocks: blog.content.length,
  });

  await mongoose.disconnect();
}

seedFutureOfAiBlog().catch(async (err) => {
  logger.error("Failed to seed blog", err);
  await mongoose.disconnect();
  process.exit(1);
});
