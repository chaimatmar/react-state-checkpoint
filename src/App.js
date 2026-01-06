import React, { Component } from 'react';
import './App.css';

class App extends Component {

  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "أمين العامري",
        bio: "مطور واجهات أمامية (Front-end) أطمح لبناء تجارب مستخدم فريدة باستخدام أحدث تقنيات الويب.",
        imgSrc: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ami",
        profession: "Full Stack JS Developer"
      },
      shows: false,
      timer: 0
    };
    this.interval = null;
  }

  componentDidMount() {
    console.log("Component mounted successfully!");
    this.interval = setInterval(() => {
      this.setState(prevState => ({
        timer: prevState.timer + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }


  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  }

  render() {
    return (
      <div className="App">
       
        <button className="toggle-btn" onClick={this.toggleShow}>
          {this.state.shows ? "Hide My Profile" : "Show My Profile"}
        </button>

     
        {this.state.shows && (
          <div className="profile-card">
            <img 
              src={this.state.person.imgSrc} 
              alt="Profile avatar" 
              className="profile-img" 
            />
            <h1 className="name">{this.state.person.fullName}</h1>
            <h3 className="job">{this.state.person.profession}</h3>
            <p className="bio">{this.state.person.bio}</p>
          </div>
        )}

        <div className="timer-container">
          ⏱️ لقد مضى <span className="timer-num">{this.state.timer}</span> ثانية منذ فتح الصفحة
        </div>
      </div>
    );
  }
}

export default App;