import { MapPin, Phone, Mail } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Contact Us
          </h2>
          <div className="h-1 w-20 bg-gold mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-2xl shadow-premium p-8 text-center hover:shadow-lift transition">
            <div className="w-16 h-16 rounded-full gradient-blue flex items-center justify-center mx-auto mb-4">
              <MapPin className="text-white" size={32} />
            </div>
            <h3 className="font-bold text-xl text-primary mb-2">Location</h3>
            <p className="text-foreground">
              123 Education Street<br />
              Delhi, India 110001
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-premium p-8 text-center hover:shadow-lift transition">
            <div className="w-16 h-16 rounded-full gradient-blue flex items-center justify-center mx-auto mb-4">
              <Phone className="text-white" size={32} />
            </div>
            <h3 className="font-bold text-xl text-primary mb-2">Phone</h3>
            <p className="text-foreground">
              +91 (11) 4050-5000<br />
              +91 98765-43210
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-premium p-8 text-center hover:shadow-lift transition">
            <div className="w-16 h-16 rounded-full gradient-blue flex items-center justify-center mx-auto mb-4">
              <Mail className="text-white" size={32} />
            </div>
            <h3 className="font-bold text-xl text-primary mb-2">Email</h3>
            <p className="text-foreground">
              info@abcinstitute.com<br />
              admissions@abcinstitute.com
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <form className="bg-white rounded-2xl shadow-premium p-8 space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary"
              />
              <textarea
                placeholder="Message"
                rows={5}
                className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary"
              />
              <button className="w-full py-3 bg-primary text-white font-bold rounded-lg hover:scale-105 transition">
                Send Message
              </button>
            </form>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-premium h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.5638635284486!2d77.20738!3d28.6352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2c5c5c5c5c5%3A0x5c5c5c5c5c5c5c5c!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
