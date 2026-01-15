import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getBlogById, getBlogs, toggleLike, addComment, getComments } from '../utils/storage';

export default function BlogDetails(){
  const { id } = useParams();
  const [blog, setBlog] = useState(() => getBlogById(id));
  const [comments, setComments] = useState(() => getComments(id));
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');

  useEffect(()=>{
    setBlog(getBlogById(id));
    setComments(getComments(id));
  }, [id]);

  if(!blog) return <div className="container"><p>Post not found.</p><Link to="/blogs">Back to blogs</Link></div>

  const related = getBlogs().filter(b=>b.category===blog.category && b.id!==blog.id).slice(0,3);

  function handleLike(){
    const updated = toggleLike(blog.id);
    if(updated) setBlog(updated);
  }

  function submitComment(e){
    e.preventDefault();
    if(!text.trim()) return;
    addComment(blog.id, {author, text});
    setComments(getComments(blog.id));
    setAuthor(''); setText('');
    // refresh blog for comment count
    setBlog(getBlogById(blog.id));
  }

  return (
    <div className="container">
      <article className="detail">
        <h1>{blog.title}</h1>
        <div className="meta">{blog.author} • {new Date(blog.date).toLocaleDateString()} • {blog.category}</div>
        {(() => {
          const defaultImg = 'https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1400&q=60';
          const src = blog.image || defaultImg;
          return <img src={src} alt={blog.title} className="detail-img" onError={(e)=>{e.target.style.display='none'}} />
        })()}
        <div className="content">{blog.content}</div>
        <div style={{display:'flex',gap:10,alignItems:'center',marginTop:12}}>
          <button onClick={handleLike} className="btn small">{blog.liked ? '♥' : '♡'} {blog.likes || 0}</button>
          <Link to="/blogs" className="btn">Back to blogs</Link>
          <Link to={`/edit/${blog.id}`} className="btn alt">Edit</Link>
        </div>
      </article>

      <section style={{marginTop:28}}>
        <h3>Comments ({(comments && comments.length) || 0})</h3>
        <div className="mini-card">
          {comments && comments.length>0 ? (
            <div className="comment-list">
              {comments.map(c=> (
                <div key={c.id} className="comment">
                  <div style={{fontSize:13,fontWeight:600}}>{c.author}</div>
                  <div style={{fontSize:12,color:'var(--muted)'}}>{new Date(c.date).toLocaleString()}</div>
                  <div style={{marginTop:6}}>{c.text}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="note">No comments yet — be the first to comment.</div>
          )}

          <form onSubmit={submitComment} style={{marginTop:12}} className="form">
            <label>
              Name
              <input value={author} onChange={e=>setAuthor(e.target.value)} placeholder="Your name" />
            </label>
            <label>
              Comment
              <textarea value={text} onChange={e=>setText(e.target.value)} rows={4} placeholder="Write a thoughtful comment..." />
            </label>
            <div className="form-actions">
              <button className="btn" type="submit">Add Comment</button>
              <button type="button" className="btn alt" onClick={()=>{setAuthor('');setText('');}}>Clear</button>
            </div>
          </form>
        </div>
      </section>

      {related.length>0 && (
        <section style={{marginTop:22}}>
          <h3>Related posts</h3>
          <div className="grid">
            {related.map(r=> (
              <div key={r.id} className="mini-card">
                <Link to={`/blogs/${r.id}`}>{r.title}</Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
