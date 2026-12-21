function Contact() {
  return <section id="contact" className="section contact">
    <div className="heading">
      <h2>Contact</h2>
      <p>Get in touch with our team</p>
    </div>
    
    <div className="two-col">
      <div className="details">
        <p><b>📍 &nbsp; Location</b><br />A108 Knowledge Park 2, Greater Noida, UP, India</p>
        <p><b>✉ &nbsp; Email</b><br />Knight_Studios@gmail.com</p>
        <p><b>☎ &nbsp; Call</b><br />+91 98765 43210</p>
      </div>

      <form>
        <div className="two-col fields">
          <input aria-label="Your Name" placeholder="Your Name" />
          <input aria-label="Your Email" placeholder="Your Email" />
        </div>

        <input aria-label="Subject" placeholder="Subject" />
        <textarea aria-label="Message" placeholder="Message" rows="5" />
        <button className="button" type="button">Send Message</button>
      </form>

    </div>
  </section>
}

export default Contact
