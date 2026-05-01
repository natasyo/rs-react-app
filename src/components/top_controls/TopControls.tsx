import { Component } from 'react';
import './top-control.style.css';
class TopControls extends Component {
  render() {
    return (
      <div className="search-control">
        <div className="container">
          <h2 className="search-control__header">Top controls</h2>
          <div className="search-control__conainer">
            <input type="text" className="search-control_input" />
            <button className="search-control_button">Search</button>
          </div>
        </div>
      </div>
    );
  }
}

export default TopControls;
