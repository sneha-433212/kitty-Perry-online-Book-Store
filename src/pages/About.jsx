
import React from "react";

const About = () => {
  return (
    <div className="bg-gray-50">
     
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        
        <div>
          <h2 className="text-2xl font-bold text-green-800 mb-4">About Us</h2>
          <p className="text-gray-600 leading-relaxed">
            Kitty Perry is an independent online bookstore built for readers who love discovery. We curate a wide
            selection of fiction, non-fiction and children’s books from both beloved publishers and small-press
            gems, so you can always find your next favourite read. Our team cares about fast, reliable delivery and
            thoughtful recommendations — like a local bookstore delivered to your door.
          </p>
        </div>
        
        <div className="flex justify-center">
          <img
            src="https://images.pexels.com/photos/1106468/pexels-photo-1106468.jpeg"
            alt="About Us"
            className="rounded-lg shadow-md w-full h-auto object-cover"
          />
        </div>
      </section>

      
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
       
        <div className="flex justify-center order-1 md:order-none">
          <img
            src="https://images.pexels.com/photos/6214474/pexels-photo-6214474.jpeg"
            alt="Our Mission"
            className="rounded-lg shadow-md w-full h-auto object-cover"
          />
        </div>
       
        <div>
          <h2 className="text-2xl font-bold text-green-800 mb-4">
            Our Mission: Bringing Books & Readers Together
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Our mission is simple: make great books easy to discover and even easier to enjoy. We connect readers
            with thoughtful selections, fair prices and fast shipping — while supporting authors and publishers we
            believe in. Every order helps us keep curating, recommending and sharing stories that matter.
          </p>
        </div>
      </section>

      
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
       
        <div>
          <h2 className="text-2xl font-bold text-green-800 mb-4">Our Story</h2>
          <p className="text-gray-600 leading-relaxed">
            What began as a small passion project by two book lovers has grown into Kitty Perry — a friendly online shop
            focused on service and discovery. We started by sharing staff picks and local author spotlights, and
            grew by listening to our community: readers who wanted better curation, kinder service and honest book
            recommendations.
          </p>
          <p className="text-gray-600 leading-relaxed mt-4">
            Today we ship nationwide, host occasional author events and keep a rotating selection of curated lists —
            from beginner guides to deep dives. We believe buying books should feel like joining a conversation, and
            every book you choose supports the stories we all share.
          </p>
        </div>
        
        <div className="flex justify-center">
          <img
            src="https://cmsv2-assets.apptegy.net/uploads/2364/file/1652460/07e2dbfb-d420-47b8-9469-277e3f0c8d7b.jpeg"
            alt="Our Story"
            className="rounded-lg shadow-md w-full h-auto object-cover"
          />
        </div>
      </section>
    </div>
  );
};

export default About;
