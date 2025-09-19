import './Blog.css';

const Blog = () => {
  return (
    <section className='blog'>
      <div className="blog-wrapper container">
        <h2>Blog</h2>

        <div className="blog-cards">
            <div className="blog-card">
                <div className="blog-card-top">
                    <img src="/assets/images/home/blog/blog1.jpg" alt="blog-image-1" />
                </div>

                <div className="blog-card-bottom">
                    <p className="blog-date"><img src="/assets/images/home/date-icon.svg" alt="date-icon" />22-08-2025</p>
                    <h3>How to Automate Invoice Allocation with 95% Accuracy</h3>
                    <p> Learn how to reduce manual errors and speed up invoice processing. Achieve near-perfect allocation with smart automation tools.</p>
                    <div className="read-more"></div>
                </div>
            </div>
        </div>
      </div>
    </section>
  )
}

export default Blog
