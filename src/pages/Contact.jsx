import { Mail, MapPin, Phone, Clock } from "lucide-react";

function Contact() {
  return (
    <section>
      <div className="page-title">
        <h1>Contact Us</h1>
        <p>Reach out for support and business queries.</p>
      </div>

      <div className="contact-grid">

        {/* Email */}
        <a
          href="mailto:quickinventory71@gmail.com"
          className="contact-card"
        >
          <Mail />
          <div>
            <h3>Email</h3>
            <p>quickinventory71@gmail.com</p>
          </div>
        </a>

        {/* Phone */}
        <a
          href="tel:+919787683044"
          className="contact-card"
        >
          <Phone />
          <div>
            <h3>Phone</h3>
            <p>+91 9787683044</p>
          </div>
        </a>

        {/* Address */}
        <a
          href="https://maps.app.goo.gl/xP8w37w1By9yjqFv5"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card"
        >
          <MapPin />
          <div>
            <h3>Address</h3>
            <p>
              4th Floor, #376, Jwalamala Square,
              14th B Cross, 5th Main Rd,
              Sector 6, HSR Layout,
              Bengaluru, Karnataka 560102
            </p>
          </div>
        </a>

        {/* Working Hours Card */}
        <div className="contact-card working-hours-card">
          <Clock />
          <div>
            <h3>Working Hours</h3>
            <p>Monday - Friday</p>
            <p>9:00 AM - 6:00 PM</p>
            <p>Saturday: 10:00 AM - 4:00 PM</p>
            <p>Sunday: Closed</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Contact;