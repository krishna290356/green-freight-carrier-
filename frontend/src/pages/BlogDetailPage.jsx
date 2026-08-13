import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { SEOHelmet } from '../components/SEOHelmet';
import { blogPosts } from '../data/mock';
import { Button } from '../components/ui/button';
import { Calendar, User, ArrowLeft } from 'lucide-react';

const BlogDetailPage = () => {
  const { slug } = useParams();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="container-custom section-padding">
        <h1>Blog post not found</h1>
        <Link to="/blog">Back to Blog</Link>
      </div>
    );
  }

  return (
    <>
      <SEOHelmet
        title={`${post.title} | Green Freight Carrier Blog`}
        description={post.excerpt}
        keywords={post.keywords}
        ogImage={post.image}
        canonical={window.location.href}
      />

      <div className="page-header" style={{ backgroundImage: `url(${post.image})` }}>
        <div className="page-header-overlay"></div>
        <div className="container-custom">
          <Button variant="ghost" className="back-button mb-4" asChild>
            <Link to="/blog">
              <ArrowLeft size={20} /> Back to Blog
            </Link>
          </Button>
          <span className="blog-category-badge">{post.category}</span>
          <h1 className="page-title">{post.title}</h1>
          <div className="blog-detail-meta">
            <div className="blog-meta-item">
              <Calendar size={18} />
              <span>{new Date(post.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
            <div className="blog-meta-item">
              <User size={18} />
              <span>{post.author}</span>
            </div>
          </div>
        </div>
      </div>

      <section className="section-padding">
        <div className="container-custom">
          <div className="blog-detail-content">
            <div className="blog-content-main">
              <p className="blog-lead">{post.excerpt}</p>
              
              <div className="blog-body">
                <h2>Introduction</h2>
                <p>
                  When it comes to {post.category.toLowerCase()} in Bangalore, proper planning and execution are crucial 
                  for a smooth and stress-free experience. At Green Freight Carrier, we've helped thousands of customers 
                  with their relocation needs since 1996, and we're sharing our expert insights to make your move easier.
                </p>

                <h2>Key Considerations</h2>
                <p>
                  Whether you're planning a local move in Yeshwantpur or an interstate relocation, there are several 
                  important factors to keep in mind. Our experienced team of packers and movers has identified the most 
                  common challenges and developed effective solutions to address them.
                </p>

                <h3>Planning Your Move</h3>
                <ul>
                  <li>Start planning at least 2-3 weeks in advance</li>
                  <li>Create a detailed inventory of items to be moved</li>
                  <li>Get quotes from multiple packers and movers in Bangalore</li>
                  <li>Choose the right truck size based on your load</li>
                  <li>Schedule your move during off-peak times for better rates</li>
                </ul>

                <h3>Packing Tips</h3>
                <ul>
                  <li>Use high-quality packing materials for fragile items</li>
                  <li>Label all boxes clearly with contents and room destination</li>
                  <li>Pack heavy items in smaller boxes for easier handling</li>
                  <li>Create an essentials box for items needed immediately</li>
                  <li>Take photos of electronic setups for easy reassembly</li>
                </ul>

                <h2>Why Choose Professional Services</h2>
                <p>
                  While DIY moving might seem cost-effective, professional packers and movers offer significant advantages:
                </p>
                <ul>
                  <li><strong>Expert Handling:</strong> Trained professionals know how to pack and move items safely</li>
                  <li><strong>Time Saving:</strong> Focus on other important tasks while we handle the move</li>
                  <li><strong>Insurance Coverage:</strong> Your belongings are protected against damage</li>
                  <li><strong>Proper Equipment:</strong> Right tools and vehicles for safe transportation</li>
                  <li><strong>Stress Reduction:</strong> Let experts handle the heavy lifting and logistics</li>
                </ul>

                <h2>Cost Factors</h2>
                <p>
                  The cost of {post.category.toLowerCase()} depends on several factors including distance, volume of goods, 
                  packing requirements, and additional services. At Green Freight Carrier, we offer transparent pricing 
                  with no hidden charges. Contact us for a free, customized quote based on your specific needs.
                </p>

                <h2>Conclusion</h2>
                <p>
                  A successful move requires careful planning, quality packing materials, and reliable transportation. 
                  With over 25 years of experience, Green Freight Carrier is your trusted partner for all types of 
                  relocation services in Bangalore and across India. Whether you need house shifting, office relocation, 
                  or vehicle transport, our professional team ensures a smooth and hassle-free moving experience.
                </p>

                <div className="blog-cta">
                  <h3>Ready to Make Your Move?</h3>
                  <p>Get a free quote from the best packers and movers in Yeshwantpur</p>
                  <Button size="lg" className="btn-primary" asChild>
                    <Link to="/contact">Contact Us Now</Link>
                  </Button>
                </div>
              </div>
            </div>

            <aside className="blog-sidebar">
              <div className="sidebar-widget">
                <h3 className="sidebar-title">Related Posts</h3>
                <div className="related-posts">
                  {blogPosts.filter(p => p.id !== post.id).slice(0, 2).map((relatedPost) => (
                    <Link key={relatedPost.id} to={`/blog/${relatedPost.slug}`} className="related-post-item">
                      <img src={relatedPost.image} alt={relatedPost.title} />
                      <div>
                        <h4>{relatedPost.title}</h4>
                        <span>{relatedPost.category}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="sidebar-widget">
                <h3 className="sidebar-title">Categories</h3>
                <div className="category-list">
                  <div className="category-item">House Shifting</div>
                  <div className="category-item">Office Shifting</div>
                  <div className="category-item">Moving Tips</div>
                  <div className="category-item">Packing Guide</div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogDetailPage;
