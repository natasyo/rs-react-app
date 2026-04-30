import {Component} from 'react';
import './top-control.style.css'
class TopControls extends Component {
    render() {
        return (
            <div>
                <h2>Top controls</h2>
                <div className='search-control'>
                <input type="text" className="search-control_input"/>
                <button className="search-control_button">Search</button>
            </div>
            </div>

        );
    }
}

export default TopControls;