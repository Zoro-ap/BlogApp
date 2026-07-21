import express from "express";

const app = express();
const PORT = 3000;

// Gradients palette for posts
const GRADIENTS = [
  "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
  "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)",
  "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)",
  "linear-gradient(135deg, #10b981 0%, #06b6d4 100%)",
  "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)"
];

// Helper to calculate reading time
function calculateReadTime(text) {
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / 180));
  return `${minutes} min read`;
}

// Helper to format date
function formatDate(date = new Date()) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(date);
}

// In-memory storage with initial rich portfolio sample posts
let posts = [
  {
    id: "1721580000001",
    title: "Designing Modern UI/UX: The Power of Glassmorphism",
    category: "Design",
    author: "Arihanth",
    summary: "Explore how subtle translucency, vibrant accent gradients, and micro-animations elevate modern web experiences.",
    content: "Modern web applications are shifting away from flat, static layouts towards dynamic, tactile environments. Glassmorphic design combines frosted background blurs with neon light accents, creating visual depth without clutter.\n\nKey design principles include:\n• Layered visual hierarchy with backdrop blur filters\n• High-contrast typography paired with smooth micro-animations\n• Harmonious neon gradients for interactive focal points\n\nWhen executed thoughtfully, modern CSS aesthetic design creates immediate delight and engagement for users.",
    readTime: "3 min read",
    createdAt: "Jul 21, 2026",
    likes: 42,
    coverGradient: GRADIENTS[0]
  },
  {
    id: "1721580000002",
    title: "Building High-Performance Web Apps with Node & Express",
    category: "Tech",
    author: "Arihanth",
    summary: "Best practices for architecting fast, maintainable web applications using modular JavaScript design.",
    content: "Express remains a foundational pillar in backend JavaScript development. By combining clean RESTful endpoints, async middleware processing, and decoupled front-end views, developers can deliver lightning-fast web services.\n\nIn this article, we examine:\n1. Structured routing and clean controller separation\n2. Optimizing view rendering performance\n3. Responsive client-side hydration for seamless user interaction\n\nClean software architecture is the secret behind scale and developer happiness.",
    readTime: "2 min read",
    createdAt: "Jul 20, 2026",
    likes: 29,
    coverGradient: GRADIENTS[1]
  },
  {
    id: "1721580000003",
    title: "The Future of AI-Assisted Pair Programming",
    category: "AI",
    author: "Arihanth",
    summary: "How intelligent developer tools are revolutionizing code synthesis, rapid prototyping, and developer speed.",
    content: "Artificial intelligence is expanding beyond automated code completion—it has evolved into an active pair programming partner capable of designing full software architectures, fixing complex edge cases, and accelerating development velocity tenfold.\n\nEmbracing AI tools enables developers to focus on high-level problem solving, architecture design, and crafting extraordinary user experiences.",
    readTime: "4 min read",
    createdAt: "Jul 19, 2026",
    likes: 58,
    coverGradient: GRADIENTS[2]
  }
];

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

// Home – view posts
app.get("/", (req, res) => {
  res.render("index.ejs", { posts });
});

// Single Post View
app.get("/posts/:id", (req, res) => {
  const post = posts.find(p => p.id === req.params.id);
  if (!post) {
    return res.redirect("/");
  }
  res.render("post.ejs", { post });
});

// Edit post page
app.get("/posts/:id/edit", (req, res) => {
  const post = posts.find(p => p.id === req.params.id);
  if (!post) {
    return res.redirect("/");
  }
  res.render("edit.ejs", { post });
});

// Create post
app.post("/posts", (req, res) => {
  const { title, category, content, author } = req.body;

  if (!title || !content) {
    return res.redirect("/");
  }

  const randomGradient = GRADIENTS[Math.floor(Math.random() * GRADIENTS.length)];
  const words = content.trim().split(/\s+/);
  const summary = words.length > 25 ? words.slice(0, 25).join(" ") + "..." : content;

  const newPost = {
    id: Date.now().toString(),
    title: title.trim(),
    category: category ? category.trim() : "General",
    author: author && author.trim() ? author.trim() : "Anonymous",
    summary,
    content: content.trim(),
    readTime: calculateReadTime(content),
    createdAt: formatDate(),
    likes: 0,
    coverGradient: randomGradient
  };

  posts.unshift(newPost);
  res.redirect("/");
});

// Update post
app.post("/posts/:id", (req, res) => {
  const { title, category, content, author } = req.body;
  const post = posts.find(p => p.id === req.params.id);

  if (post) {
    const words = content.trim().split(/\s+/);
    post.title = title.trim();
    post.category = category ? category.trim() : post.category;
    post.author = author && author.trim() ? author.trim() : post.author;
    post.content = content.trim();
    post.summary = words.length > 25 ? words.slice(0, 25).join(" ") + "..." : content;
    post.readTime = calculateReadTime(content);
  }

  res.redirect("/");
});

// Delete post
app.post("/posts/:id/delete", (req, res) => {
  posts = posts.filter(p => p.id !== req.params.id);
  res.redirect("/");
});

// Like post API (supports AJAX & Form submit)
app.post("/posts/:id/like", (req, res) => {
  const post = posts.find(p => p.id === req.params.id);
  if (post) {
    post.likes += 1;
    if (req.headers["accept"] && req.headers["accept"].includes("application/json")) {
      return res.json({ success: true, likes: post.likes });
    }
  }
  res.redirect("back");
});

app.listen(PORT, () => {
  console.log(`ThoughtCanvas Server running on http://localhost:${PORT}`);
});
