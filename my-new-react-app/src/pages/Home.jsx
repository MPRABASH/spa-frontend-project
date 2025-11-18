import HomeImage from "../assets/home cover.jpg";

const Home = () => {
  return (
    <div className='page-container colorful-page'>
      <div className='content-container'>
        <h1 className='page-title'>Welcome to My SPA Project</h1>
      </div>
      <div className='image-container'>
        <img className='page-image' src={HomeImage} alt='Home Page Graphic' />
      </div>
      <p className='page-content'>
        This Single Page Application demonstrates smooth navigation, responsive
        design, and modern frontend skills learned during my internship at
        Codveda Technologies.
      </p>
    </div>
  );
};

export default Home;
