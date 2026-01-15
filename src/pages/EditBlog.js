import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getBlogById, updateBlog, deleteBlog } from '../utils/storage';

export default function EditBlog(){
  const { id } = useParams();
  const blog = getBlogById(id);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Tech');
  const [image, setImage] = useState('');
  const navigate = useNavigate();

  useEffect(()=>{
    if(blog){
      setTitle(blog.title);
      setContent(blog.content);
      setCategory(blog.category);
      setImage(blog.image||'');
    }
  },[blog]);

  if(!blog) return <div className="container"><p>Post not found.</p></div>

  function handleSubmit(e){
    e.preventDefault();
    if(!title.trim()||!content.trim()){ alert('Title and content required'); return; }
    updateBlog(id, {title, content, category, image});
    navigate(`/blogs/${id}`);
  }

  function handleDelete(){
    if(window.confirm('Delete this post?')){
      deleteBlog(id);
      navigate('/blogs');
    }
  }

  return (
    <div className="container">
      <h2>Edit Blog</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>Title<input value={title} onChange={e=>setTitle(e.target.value)} /></label>
        <label>Category
          <select value={category} onChange={e=>setCategory(e.target.value)}>
            <option>Tech</option>
            <option>Lifestyle</option>
            <option>Education</option>
          </select>
        </label>
        <label>Image URL<input value={image} onChange={e=>setImage(e.target.value)} placeholder="https://..." /></label>
        {image && (
          <img src={image} alt="preview" className="img-preview" onError={(e)=>{e.target.style.display='none'}} />
        )}
        <label>Content<textarea value={content} onChange={e=>setContent(e.target.value)} rows={8} /></label>
        <div className="form-actions">
          <button className="btn" type="submit">Update</button>
          <button type="button" className="btn danger" onClick={handleDelete}>Delete</button>
        </div>
      </form>
    </div>
  )
}
