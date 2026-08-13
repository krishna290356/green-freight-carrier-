import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHelmet } from '../components/SEOHelmet';
import { blogPosts } from '../data/mock';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Calendar, User, ArrowRight } from 'lucide-react';

const BlogPage = () => {
  return (
    <>
      <SEOHelmet
        title="Blog - Moving Tips & Logistics Insights | Green Freight Carrier"
        description="Expert moving tips, packing guides, and logistics insights from Green Freight Carrier. Learn about house shifting, office relocation, and transportation best practices."
        keywords="moving tips, packing guide, house shifting tips, office relocation checklist, logistics blog, packers movers advice"
        canonical={window.location.href}
      />

      <div className="page-header">
        <div className="container-custom">
          <h1 className="page-title">Blog & Moving Tips</h1>
          <p className="page-subtitle">Expert advice for hassle-free relocation</p>
        </div>
      </div>

      <section className="section-padding">
        <div className="container-custom">
          <div className="blog-grid">
            {blogPosts.map((post) => (
              <Card key={post.id} className="blog-card">
                <div className="blog-card-image">
                  <img src={post.image} alt={post.title} />
                  <span className="blog-category">{post.category}</span>
                </div>
                <CardContent className="blog-card-content">
                  <div className="blog-meta">
                    <div className="blog-meta-item">
                      <Calendar size={16} />
                      <span>{new Date(post.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>
                    <div className="blog-meta-item">
                      <User size={16} />
                      <span>{post.author}</span>
                    </div>
                  </div>
                  <h3 className="blog-card-title">{post.title}</h3>
                  <p className="blog-card-excerpt">{post.excerpt}</p>
                  <Button variant="link" className="blog-read-more" asChild>
                    <Link to={`/blog/${post.slug}`}>
                      Read More <ArrowRight size={16} />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-light">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Popular Topics</h2>
          </div>
          <div className="topics-grid">
            <div className="topic-tag">House Shifting Tips</div>
            <div className="topic-tag">Office Relocation</div>
            <div className="topic-tag">Packing Guide</div>
            <div className="topic-tag">Vehicle Transport</div>
            <div className="topic-tag">Moving Checklist</div>
            <div className="topic-tag">Cost Saving Tips</div>
            <div className="topic-tag">Interstate Moving</div>
            <div className="topic-tag">Local Shifting</div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogPage;
