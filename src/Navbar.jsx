import "./Navbar.css";

function Navbar(){
    
    return (
        <div className='navbar'>
            <div className="logo">
                <h2>THE DARK <span>KNIGHT</span> </h2> 
                
                
            </div>
            <div className="links">

              <ul className="nav-link">
                <li><a href="#">HOME</a></li>
                <li><a href="#">STORY</a></li>
                <li><a href="#">GOTHAM</a></li>
                <li><a href="#">ALLIES</a></li>
                <li><a href="#">VILLAINS</a></li>
              </ul>
             

            </div>
            
        </div>
    );
};

export default Navbar;