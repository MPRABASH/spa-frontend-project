import AboutImage from "../assets/about-profile.jpg";
const About = () => {
  return (
    <div className='page-container about-page'>
      <img className='about-img' src={AboutImage} alt='About Me' />
      <div className='about-text'>
        <h2>About Me</h2>
        <p>
          I am Prabash M, a passionate frontend developer and intern at Codveda
          Technologies. With a background in BCA and strong skills in HTML, CSS,
          JavaScript, and React, I am excited to build interactive and
          user-friendly web applications.
        </p>
        <p>
          Currently interning at Codveda to gain real-world experience and
          enhance my frontend development skills.
        </p>
      </div>
    </div>
  );
};
export default About;
