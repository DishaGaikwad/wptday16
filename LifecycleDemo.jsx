import React from 'react';

class LifecycleDemo extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    console.log('🔵 constructor: Component is initializing');
  }

  componentDidMount() {
    console.log('🟢 componentDidMount: Component has mounted');
  }

  shouldComponentUpdate(nextProps, nextState) {
    console.log('🟡 shouldComponentUpdate: Should component update?', nextState);
    return true;
  }

  componentDidUpdate(prevProps, prevState) {
    console.log('🟣 componentDidUpdate: Component updated from', prevState, 'to', this.state);
  }

  componentWillUnmount() {
    console.log('🔴 componentWillUnmount: Component is being removed');
  }

  render() {
    console.log('⚪ render: Component is rendering');
    return (
      <div style={{ border: '1px solid #ccc', padding: '1rem', marginTop: '2rem' }}>
        <h2>Lifecycle Demo</h2>
        <p>Count: {this.state.count}</p>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Increment
        </button>
      </div>
    );
  }
}

export default LifecycleDemo;
