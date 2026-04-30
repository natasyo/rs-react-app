import {Component} from 'react';
import './top-control.style.css'
class TopControls extends Component {
    render() {
        return (
            <div className='search-control'>

                    <input type="text"/>

                <button>Search</button>
            </div>
        );
    }
}

export default TopControls;