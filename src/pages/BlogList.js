import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getBlogs } from '../utils/storage';
import BlogCard from '../components/BlogCard';

const categories = ['All','Tech','Lifestyle','Education'];

export default function BlogList(){
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const blogs = getBlogs();

  const filtered = blogs.filter(b=>{
    if(cat !== 'All' && b.category !== cat) return false;
    if(q && !b.title.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="container">
      <header className="list-header">
        <h2>All Blogs</h2>
        <div className="controls">
          <input placeholder="Search by title" value={q} onChange={e=>setQ(e.target.value)} />
          <select value={cat} onChange={e=>setCat(e.target.value)}>
            {categories.map(c=> <option key={c} value={c}>{c}</option>)}
          </select>
          <Link to="/create" className="btn small">New Post</Link>
        </div>
      </header>

      <div className="grid">
        {filtered.length ? filtered.map(b=> <BlogCard key={b.id} blog={b} />) : <p>No posts match.</p>}
      </div>
    </div>
  )
}
