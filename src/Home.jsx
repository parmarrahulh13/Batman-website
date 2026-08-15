import "./Home.css";
import hero from "./assets/hero-img.jpeg";


function Home(){
    
    return (
        <>
            <div className="heroimage">
                <img src={hero} alt="" />
            </div>        
        </>
    );
};

export default Home;