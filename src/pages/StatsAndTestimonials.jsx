import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./StatsAndTestimonials.css";

const defaultStats = [
  { value: "450", label: "Customers in 2019" },
  { value: "27,000", label: "Books Delivered" },
  { value: "100+", label: "Bestsellers" },
  { value: "20", label: "Events Held" },
];

const defaultTestimonials = [
  {
    id: 1,
    name: "Joy Sawatz",
    role: "UI Designer",
    text:
      "Kitty Perry bookstore is my go-to for finding hidden gems. The checkout is smooth and delivery is fast!",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    id: 2,
    name: "Emily Carter",
    role: "Author",
    text:
      "I love how curated the collection feels. Every time I order, I discover something new and exciting.",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    id: 3,
    name: "Michael Chen",
    role: "Book Blogger",
    text: "Superb range of books and the support team is always friendly. Highly recommend.",
    avatar: "https://randomuser.me/api/portraits/men/12.jpg",
  },
  {
    id: 4,
    name: "Sophia Lee",
    role: "Student",
    text:
      "Affordable prices and fast delivery. I'm always impressed with the service!",
    avatar: "https://randomuser.me/api/portraits/women/21.jpg",
  },
  {
    id: 5,
    name: "David Smith",
    role: "Teacher",
    text:
      "This store helped me build a small library for my students. Easy ordering and reliable service.",
    avatar: "https://randomuser.me/api/portraits/men/22.jpg",
  },
];

const StatsAndTestimonials = ({ stats = defaultStats, testimonials = defaultTestimonials }) => {
  return (
    <div className="stats-test-wrapper">
     
      <section className="stats-band">
        <div className="max-w-screen-xl mx-auto px-4 md:px-8 lg:px-20 py-8 stats-inner">
          {stats.map((s) => (
            <div className="stat-item" key={s.label}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      
      <section className="testimonials-section max-w-screen-xl mx-auto px-4 md:px-8 lg:px-20 py-12">
        <h2 className="testimonials-title">What Our Readers Say</h2>

        <Swiper
          modules={[Pagination, Navigation, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          pagination={{ clickable: true }}
          navigation
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <article className="testimonial-card">
                <div className="avatar">
                  <img src={t.avatar} alt={t.name} />
                </div>

                <blockquote className="testimonial-text">“{t.text}”</blockquote>

                <div className="testimonial-meta">
                  <div className="name">{t.name}</div>
                  <div className="role">{t.role}</div>
                </div>

                
                <div className="testimonial-stars" aria-hidden>
                  <span>★ ★ ★ ★ ★</span>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </div>
  );
};

export default StatsAndTestimonials;
