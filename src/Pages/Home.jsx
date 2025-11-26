import { useNavigate } from 'react-router-dom'
import './Home.css'
const Home = () => {

    const navigate = useNavigate();
    const handleChange = () => {
        navigate('/shop')
    }
    return (
        <>
            <div className="home-container">
                <div className="home-container-information">
                    <p>EST. 2025</p>
                    <h1>
                        Simplicity in <br />
                        <span className='sub'>Every cup.</span>
                    </h1>

                    <p>Taste the different flavors from around the world.</p>

                </div>
                <button className='home-btn' onClick={handleChange}>
                    shopnow
                </button>
            </div>




        </>

    )
}

export default Home
