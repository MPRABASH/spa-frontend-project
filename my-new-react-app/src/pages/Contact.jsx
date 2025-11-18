import ContactImage from "../assets/contact-envelope.jpg";
const Contact = () => {
  return (
    <div className='page-container contact-page'>
      <img className='contact-img' src={ContactImage} alt='Contact' />
      <div className='contact-text'>
        <h2>Contact Me</h2>
        <p>
          Get in touch with me! Whether you want to connect, share feedback, or
          discuss potential collaborations, please fill out the form below.
        </p>
        <form className='contact-form'>
          <input type='text' placeholder='Name' required />
          <input type='email' placeholder='Email' required />
          <textarea placeholder='Message' rows='4' required></textarea>
          <button type='submit'>Send</button>
        </form>
      </div>
    </div>
  );
};
export default Contact;
