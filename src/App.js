// src/App.js
import React, { Component } from 'react';
import './App.css'; // Importing styles to make it colorful

// We are converting the functional App component to a Class-based component as required
class App extends Component {
  // 1. Implement a state for this class
  constructor(props) {
    super(props);
    this.state = {
      // Person object with required fields
      Person: {
        fullName: "Paullette Ndungu",
        bio: "A passionate software developer creating solutions and web experiences.",
        imgSrc: "https://i.imgur.com/7ov1ZX3.jpeg",
        profession: "Full Stack Developer"
      },
      // Boolean to control profile visibility
      shows: false,
      // State to track time since mount
      mountTime: 0
    };
  }

  // Lifecycle Method: Runs once after the component is mounted to the DOM
  componentDidMount() {
    // Hint: use setInterval method
    this.timerID = setInterval(
      () => this.tick(),
      1000 // Update every 1000ms (1 second)
    );
  }

  // Lifecycle Method: Runs before the component is removed to prevent memory leaks
  componentWillUnmount() {
    clearInterval(this.timerID);
  }

  // Helper function to increment the counter
  tick() {
    this.setState((prevState) => ({
      mountTime: prevState.mountTime + 1
    }));
  }

  // Method to toggle the 'shows' boolean state
  toggleVisibility = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    return (
      <div className="App">
        <header className="App-header">
          <h1>React State Assignment</h1>
          
          {/* 4. Field showing time interval since mount */}
          <div className="timer-display">
            <p>Component mounted: <strong>{this.state.mountTime}</strong> seconds ago</p>
          </div>

          {/* 3. Button to toggle the show state */}
          <button 
            className="toggle-btn" 
            onClick={this.toggleVisibility}
          >
            {this.state.shows ? "Hide Profile" : "Show Profile"}
          </button>

          {/* Conditional Rendering: Only show Person if shows is true */}
          {this.state.shows && (
            <div className="profile-card">
              <img 
                src={this.state.Person.imgSrc} 
                alt={this.state.Person.fullName} 
                className="profile-img"
              />
              <h2 style={{ color: '#FF6347' }}>{this.state.Person.fullName}</h2>
              <h3 style={{ color: '#4682B4' }}>{this.state.Person.profession}</h3>
              <p>{this.state.Person.bio}</p>
            </div>
          )}
        </header>
      </div>
    );
  }
}

export default App;