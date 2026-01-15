const KEY = 'wondershub_blogs_v1';

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2,8);
}

const sample = [
  {
    id: uid(),
    title: 'Building a Small React Blog',
    excerpt: 'A short guide to building a creative blog with React and localStorage.',
    content: 'This post explains how to build a small React-based blog that stores posts in localStorage, supports create, edit, delete, and simple routing.',
    category: 'Tech',
    date: new Date().toISOString(),
    author: 'Alex'
    ,image: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1200&q=80',
    likes: 0,
    comments: []
  },
  {
    id: uid(),
    title: 'Morning Routines for Productivity',
    excerpt: 'Simple rituals that prepare your day for focus and flow.',
    content: 'Start with light movement, hydrate, plan the top tasks, and protect deep work time.',
    category: 'Lifestyle',
    date: new Date(Date.now()-86400000).toISOString(),
    author: 'Jamie'
    ,image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    likes: 0,
    comments: []
  },
  {
    id: uid(),
    title: 'Learning to Learn: Tips for Students',
    excerpt: 'Study techniques and tools that help knowledge stick.',
    content: 'Active recall, spaced repetition and deliberate practice are key techniques for efficient learning.',
    category: 'Education',
    date: new Date(Date.now()-172800000).toISOString(),
    author: 'Casey'
    ,image: 'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=1200&q=80',
    likes: 0,
    comments: []
  }
];

export function getBlogs(){
  const raw = localStorage.getItem(KEY);
  if(!raw){
    // Ensure sample blogs have necessary fields
    const seeded = sample.map(b => ({likes:0, comments:[], ...b}));
    localStorage.setItem(KEY, JSON.stringify(seeded));
    return seeded.slice();
  }
  try{
    const parsed = JSON.parse(raw);
    // migrate older entries to include likes/comments
    const migrated = parsed.map(b => ({likes: b.likes||0, comments: b.comments||[], ...b}));
    // if migration added fields, persist
    if(JSON.stringify(parsed) !== JSON.stringify(migrated)){
      localStorage.setItem(KEY, JSON.stringify(migrated));
    }
    return migrated;
  }catch(e){
    const seeded = sample.map(b => ({likes:0, comments:[], ...b}));
    localStorage.setItem(KEY, JSON.stringify(seeded));
    return seeded.slice();
  }
}

export function saveBlog(blog){
  const blogs = getBlogs();
  if(!blog.id) blog.id = uid();
  // ensure likes/comments exist
  const toSave = {likes:0, comments:[], ...blog};
  blogs.unshift(toSave);
  localStorage.setItem(KEY, JSON.stringify(blogs));
  return blog;
}

export function updateBlog(id, patch){
  const blogs = getBlogs();
  const idx = blogs.findIndex(b=>b.id===id);
  if(idx === -1) return null;
  blogs[idx] = {...blogs[idx], ...patch};
  localStorage.setItem(KEY, JSON.stringify(blogs));
  return blogs[idx];
}

export function deleteBlog(id){
  let blogs = getBlogs();
  blogs = blogs.filter(b=>b.id!==id);
  localStorage.setItem(KEY, JSON.stringify(blogs));
  return true;
}

export function getBlogById(id){
  const blogs = getBlogs();
  return blogs.find(b=>b.id===id) || null;
}

export function toggleLike(id){
  const blogs = getBlogs();
  const idx = blogs.findIndex(b=>b.id===id);
  if(idx === -1) return null;
  const blog = blogs[idx];
  // use a simple `liked` flag on the blog for this local demo
  if(blog.liked){
    blog.likes = Math.max(0, (blog.likes || 0) - 1);
    blog.liked = false;
  }else{
    blog.likes = (blog.likes || 0) + 1;
    blog.liked = true;
  }
  blogs[idx] = blog;
  localStorage.setItem(KEY, JSON.stringify(blogs));
  return blog;
}

export function addComment(id, comment){
  const blogs = getBlogs();
  const idx = blogs.findIndex(b=>b.id===id);
  if(idx === -1) return null;
  const blog = blogs[idx];
  const c = {
    id: uid(),
    author: comment.author || 'Anonymous',
    text: comment.text || '',
    date: new Date().toISOString()
  };
  blog.comments = blog.comments || [];
  blog.comments.push(c);
  blogs[idx] = blog;
  localStorage.setItem(KEY, JSON.stringify(blogs));
  return c;
}

export function getComments(id){
  const b = getBlogById(id);
  return (b && b.comments) ? b.comments : [];
}
