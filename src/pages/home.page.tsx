import {Component} from 'react';
import TopControls from "../components/top_controls/TopControls.tsx";

class HomePage extends Component {
    render() {
        return (
            <div className='container'>
                <TopControls/>
            </div>
        );
    }
}

export default HomePage;