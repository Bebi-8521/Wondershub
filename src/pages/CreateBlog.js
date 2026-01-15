import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveBlog } from '../utils/storage';

export default function CreateBlog(){
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Tech');
  const [image, setImage] = useState('');
  const [author, setAuthor] = useState('Author');
  const navigate = useNavigate();

  function handleSubmit(e){
    e.preventDefault();
    if(!title.trim() || !content.trim()){
      alert('Title and content are required');
      return;
    }
    const blog = {title, content, category, image, author, date: new Date().toISOString()};
    saveBlog(blog);
    navigate('/blogs');
  }

  return (
    <div className="container">
      <h2>Create Blog</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>Title<input value={title} onChange={e=>setTitle(e.target.value)} /></label>
        <label>Author<input value={author} onChange={e=>setAuthor(e.target.value)} /></label>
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
          <button className="btn" type="submit">Save</button>
        </div>
      </form>
    </div>
  )
}
