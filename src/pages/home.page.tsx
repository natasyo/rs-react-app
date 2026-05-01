import { Component } from 'react';
import TopControls from '../components/top_controls/TopControls.tsx';
import Results from '../components/top_controls/results/results.tsx';

class HomePage extends Component {
  render() {
    return (
      <>
        <TopControls />
        <Results />
      </>
    );
  }
}

export default HomePage;
