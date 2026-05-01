import { Component, type ReactNode } from 'react';
import './results.style.css';
import { ItemsApi } from '../../../api/items_api';
import { ApiClient } from '../../../api/client';

class Results extends Component {
  render(): ReactNode {
    const itemsClient = new ItemsApi(new ApiClient());
    itemsClient.getItems();
    return (
      <div className="results">
        <div className="container">
          <h2 className="results__header">Results</h2>
          <div className="reuslts__items">
            <div className="results__cell">
              <h3>Item Name</h3>
            </div>
            <div className="results__cell">
              <h3>Item Description</h3>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Results;
