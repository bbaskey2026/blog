import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import { env } from "../config/env.js";
import { BLOG_STATUS } from "../constants/app.constants.js";
import { Blog, User } from "../models/index.js";
import { ensureTextIndex, generateUniqueSlug, logger } from "../utils/index.js";

const DEMO_USER = {
  name: "Alex Rivera",
  email: "alex.demo@futureai.dev",
  password: "DemoPass@123",
  bio: "AI engineer writing about autonomous agents, backend systems, and edge inference.",
  interestedTopics: ["AI", "Web Development", "Cloud"],
};

/**
 * Registers a demo user (or reuses it if already present) and seeds 2 published blogs under that user.
 */
async function seedDemoUserAndBlogs() {
  await connectDB(env.mongoUri);
  await ensureTextIndex();

  let user = await User.findOne({ email: DEMO_USER.email });
  if (!user) {
    user = await User.create(DEMO_USER);
    logger.info("Registered demo user", { userId: user._id.toString(), email: user.email });
  } else {
    logger.info("Using existing demo user", { userId: user._id.toString(), email: user.email });
  }

  const blogDefinitions = [
    {
      title: "Building Production AI Agents with Node.js and Tool Calling",
      featuredImage:
        "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1200&q=80",
      categories: ["Artificial Intelligence", "Backend", "Node.js"],
      tags: ["AI Agents", "Node.js", "Tool Calling", "LLM"],
      content: [
        {
          type: "paragraph",
          value:
            "Production AI agents rely on deterministic schemas, strict tool boundaries, and structured observability rather than open-ended prompt chaining.",
        },
        {
          type: "quote",
          value:
            "Reliable agent systems treat model outputs as untrusted input—validating every tool call before execution.",
        },
        {
          type: "image",
          value:
            "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
        },
        {
          type: "video",
          value: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        },
        {
          type: "code",
          language: "javascript",
          value: `import { z } from "zod";

const SearchToolInput = z.object({
  query: z.string().min(2),
  limit: z.number().int().min(1).max(20).default(5),
});

export function validateToolArgs(rawArgs) {
  return SearchToolInput.parse(rawArgs);
}`,
        },
      ],
    },
    {
      title: "Edge AI & Multimodal Systems: What Developers Need to Know in 2027",
      featuredImage:
        "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
      categories: ["Artificial Intelligence", "Edge Computing"],
      tags: ["Edge AI", "Multimodal", "WebGPU", "Inference"],
      content: [
        {
          type: "paragraph",
          value:
            "Quantized models running on local NPUs and WebGPU allow sub-50ms multimodal inference without shipping user audio or video to remote servers.",
        },
        {
          type: "quote",
          value:
            "The fastest, most private API call is the one that never leaves the user's device.",
        },
        {
          type: "image",
          value:
            "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1200&q=80",
        },
        {
          type: "video",
          value: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4",
        },
        {
          type: "code",
          language: "javascript",
          value: `export async function classifyFrame(session, tensor) {
  const start = performance.now();
  const output = await session.run({ input: tensor });
  return {
    label: output.topClass,
    latencyMs: Math.round(performance.now() - start),
  };
}`,
        },
      ],
    },
  ];

  const createdBlogs = [];
  for (const item of blogDefinitions) {
    const slug = await generateUniqueSlug(Blog, item.title);
    const blog = await Blog.create({
      ...item,
      slug,
      author: user._id,
      status: BLOG_STATUS.PUBLISHED,
      seo: {
        metaTitle: item.title,
        metaDescription: item.content[0].value,
        metaKeywords: item.tags,
      },
    });
    createdBlogs.push({ id: blog._id.toString(), title: blog.title, slug: blog.slug });
  }

  console.log("DEMO_USER_CREDENTIALS:", JSON.stringify({
    id: user._id.toString(),
    name: DEMO_USER.name,
    email: DEMO_USER.email,
    password: DEMO_USER.password,
  }));
  console.log("SEEDED_BLOGS:", JSON.stringify(createdBlogs));

  await mongoose.disconnect();
}

seedDemoUserAndBlogs().catch(async (err) => {
  logger.error("Failed to seed demo user and blogs", err);
  await mongoose.disconnect();
  process.exit(1);
});
