import {Link} from 'react-router-dom'
const NavBar=()=>{
    return(
       
        <dir>
    
            <nav>
                
            
            <ul>
                {/* gukora routing*/}
                
                <li><Link to="/">Home</Link></li>
                <li><Link to="/About">About</Link></li>
                <li><Link to="/contact">Contact</Link></li>
               
            </ul>

            </nav>
        </dir>
    )
}
export default NavBar;