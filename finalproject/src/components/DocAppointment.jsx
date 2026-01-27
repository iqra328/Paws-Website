import '../StylesHomePage/DocAppointment.sass'
import { Link } from 'react-router-dom';

function HealthPart() {
    return (
        <>
            <div className="healthBox">
                <div className="column">
                    <div className="headTxt">Daily Health Check Up</div>
                    <Link to="/healthCheckUp" className="GetStarted">
                        Get Started
                    </Link>
                </div>
            </div>
        </>
    )
}

export default HealthPart;
