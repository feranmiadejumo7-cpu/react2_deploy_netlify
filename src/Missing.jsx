
import {Link} from "react-router-dom"


const Missing = () => {


return(
<main className="Missing"> 
  <>
        <h2>
            POST NOT FOUND
        </h2>
        <p>
            Well, that is disappointing
        </p>
        <p>
            <Link to="/">  Visit our HomePage</Link>
        </p>
        
        </>

</main>

)

}

export default Missing;