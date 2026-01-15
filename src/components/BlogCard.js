import { Link } from 'react-router-dom';
import { useState } from 'react';
import { toggleLike } from '../utils/storage';

export default function BlogCard({blog}){
  const [likes, setLikes] = useState(blog.likes || 0);
  const [liked, setLiked] = useState(!!blog.liked);
  const defaultImg = 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1200&q=80';
  const imageSrc = blog.image || defaultImg;

  async function handleLike(){
    const updated = toggleLike(blog.id);
    if(updated){
      setLikes(updated.likes || 0);
      setLiked(!!updated.liked);
    }
  }

  return (
    <article className="card">
      <img src={imageSrc} alt={blog.title} className="card-img" />
      <div className="card-body">
        <h3>{blog.title}</h3>
        <p className="excerpt">{blog.excerpt || blog.content.substring(0,120) + '...'}</p>
        <div className="meta">{blog.author} • {new Date(blog.date).toLocaleDateString()}</div>
        <div style={{display:'flex',gap:8,alignItems:'center',marginTop:10}}>
          <button onClick={handleLike} className={`btn small`} style={{padding:'6px 10px'}}>{liked ? '♥' : '♡'} {likes}</button>
          <Link to={`/blogs/${blog.id}`} className="btn">Read More</Link>
        </div>
      </div>
    </article>
  )
}
