import Image from "next/image";
import Link from "next/link";
import { NewsletterForm } from "@/components/newsletter/NewsletterForm";
import { getTestimonials, initialsOf } from "@/lib/data/testimonials";

// Testimonials come from Supabase now, so the page re-renders at most once a
// minute (same ISR window as /blog and /gallery).
export const revalidate = 60;

const trustBadges = [
  { src: "/assets/images/organic-certified.svg", label: "Certified Organic" },
  { src: "/assets/images/animal-welfare.svg", label: "Animal Welfare Approved" },
  { src: "/assets/images/sustainable.svg", label: "Sustainable Farming" },
  { src: "/assets/images/local-farm.svg", label: "Proudly Local" },
];

const featuredProducts = [
  {
    image: "/assets/images/organic-chicken.jpg",
    title: "Fresh Organic Eggs",
    description: "Farm-fresh eggs from free-range, organically-fed hens",
    price: "From KSH 350/dozen",
    href: "/shop#eggs",
    cta: "Shop Eggs",
  },
  {
    image: "/assets/images/organic-chicken.jpg",
    title: "Organic Chicken",
    description: "Premium quality organic chicken, raised naturally",
    price: "From KSH 680/kg",
    href: "/shop#chicken",
    cta: "Shop Chicken",
  },
  {
    image: "/assets/images/hero-farm.jpg",
    title: "Live Chickens",
    description: "Healthy broilers and layers for your backyard farm",
    price: "From KSH 1,500 each",
    href: "/shop#live",
    cta: "Shop Live Birds",
  },
];

export default async function HomePage() {
  const testimonials = await getTestimonials();
  return (
    <>
      <section id="home" className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Farm-Fresh Organic Poultry</h1>
            <p>
              Experience the finest organic eggs and poultry products, raised with
              care and commitment to sustainable farming practices.
            </p>
            <div className="hero-buttons">
              <Link href="/shop" className="btn btn-primary">
                Order Fresh Eggs Today
              </Link>
              <Link href="/about" className="btn btn-secondary">
                Learn About Our Farm
              </Link>
            </div>
            <div className="hero-features">
              <div className="feature">
                <i className="fas fa-leaf" />
                <span>100% Organic</span>
              </div>
              <div className="feature">
                <i className="fas fa-truck" />
                <span>Local Delivery</span>
              </div>
              <div className="feature">
                <i className="fas fa-heart" />
                <span>Happy Hens</span>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <Image
              src="/assets/images/hero-farm.jpg"
              alt="Organic Poultry Farm"
              width={720}
              height={540}
              priority
            />
          </div>
        </div>
      </section>

      <section id="products" className="featured-products">
        <div className="container">
          <h2 className="section-title">Our Premium Products</h2>
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <div className="product-card" key={product.title}>
                <Image src={product.image} alt={product.title} width={400} height={300} />
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <span className="price">{product.price}</span>
                <Link href={product.href} className="btn btn-outline">
                  {product.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="testimonials">
          <div className="container">
            <h2 className="section-title">What Our Customers Say</h2>
            <div className="testimonials-grid">
              {testimonials.map((testimonial) => (
                <div className="testimonial" key={testimonial.id}>
                  <div className="stars">★★★★★</div>
                  <p>&ldquo;{testimonial.quote}&rdquo;</p>
                  <div className="customer">
                    {testimonial.photoUrl ? (
                      <Image
                        src={testimonial.photoUrl}
                        alt={testimonial.name}
                        width={56}
                        height={56}
                      />
                    ) : (
                      <span className="customer-initials" aria-hidden="true">
                        {initialsOf(testimonial.name)}
                      </span>
                    )}
                    <div>
                      <h4>{testimonial.name}</h4>
                      {testimonial.role && <span>{testimonial.role}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="trust-badges">
        <div className="container">
          <div className="badges-grid">
            {trustBadges.map((badge) => (
              <div className="badge" key={badge.label}>
                <Image src={badge.src} alt={badge.label} width={64} height={64} />
                <span>{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="newsletter">
        <div className="container">
          <div className="newsletter-content">
            <h2>Stay Connected with Fresh Updates</h2>
            <p>Get the latest farm news, special offers, and seasonal product availability</p>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
