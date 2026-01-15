import { Link } from 'react-router-dom';
import { getBlogs } from '../utils/storage';
import BlogCard from '../components/BlogCard';

export default function Home(){
  const blogs = getBlogs();
  const latest = blogs.slice(0,3);
  return (
    <div className="home">
      <section className="hero container">
        <div>
          <h1>Hi, I’m the Blogger behind WondersHub</h1>
          <p>I write about tech, lifestyle and education — with a dash of creativity.</p>
          <Link to="/create" className="btn">Create Your First Post</Link>
        </div>
        <div className="hero-image">🎨</div>
      </section>

      <section className="container latest">
        <h2>Latest Posts</h2>
        <div className="grid">
          {latest.map(b=> <BlogCard key={b.id} blog={b} />)}
        </div>
        <div className="more">
          <Link to="/blogs" className="link">See all posts</Link>
        </div>
      </section>
    </div>
  )
}
