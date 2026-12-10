import { Component } from 'react';

class View extends Component {
  constructor(props) {
    super(props);
    this.control = props.control;
    this.state = this.control.model.getReactState();
  }

  componentDidMount() {
    this.control.setView(this);
    this.control.startClock();
  }

  componentWillUnmount() {
    this.control.stopClock();
  }

  render() {
    let startDifference = this.control.getTimeDifference(
      this.state.start_time
    );

    let endDifference = this.control.getTimeDifference(
      this.state.end_time
    );

    let timerClass = "remaining-time";
    let status = "Set your exam time";

    if (endDifference !== null && endDifference <= 0) {
      timerClass += " finished";
      status = "Exam Finished";
    } else if (startDifference !== null && startDifference > 0) {
      status = "Waiting for Exam to Start";
    } else if (endDifference !== null && endDifference <= 300) {
      timerClass += " danger";
      status = "5 Minutes or Less Remaining";
    } else if (endDifference !== null && endDifference <= 600) {
      timerClass += " warning";
      status = "10 Minutes or Less Remaining";
    } else if (startDifference !== null) {
      status = "Exam in Progress";
    } else if (endDifference !== null) {
      status = "Countdown Active";
    }

    return (
      <div className={this.state.dark_mode ? "dark-mode" : "light-mode"}>

        <header className="header">
          <h1>Exam Clock</h1>

          <div className="header-buttons">

            <button onClick={
              this.control.toggleDarkMode.bind(this.control)
            }>
              {this.state.dark_mode ? "Light Mode" : "Dark Mode"}
            </button>

            <button onClick={
              this.control.toggleFullscreen.bind(this.control)
            }>
              Full Screen
            </button>

          </div>
        </header>

        <div className="time-inputs">

          <div>
            <h2>Exam Start</h2>
            <input
              type="time"
              aria-label="Exam Start"
              value={this.state.draft_start_time}
              onChange={
                this.control.setStartTime.bind(this.control)
              }
            />
          </div>

          <div>
            <h2>Exam Finish</h2>
            <input
              type="time"
              aria-label="Exam Finish"
              value={this.state.draft_end_time}
              onChange={
                this.control.setEndTime.bind(this.control)
              }
            />
          </div>

        </div>

        <div className="exam-buttons">

          <button className="apply-button" onClick={
            this.control.applyExamTime.bind(this.control)
          }>
            Apply Exam Time
          </button>

          <button onClick={
            this.control.resetExamTime.bind(this.control)
          }>
            Reset
          </button>

        </div>

        {this.state.error && (
          <p className="error-message" role="alert">
            {this.state.error}
          </p>
        )}

        {(this.state.draft_start_time !== this.state.start_time ||
          this.state.draft_end_time !== this.state.end_time) && (
          <p className="pending-message">
            Click Apply Exam Time to confirm your changes.
          </p>
        )}

        <div className={timerClass}>

          <p className="exam-status">{status}</p>

          <h2>
            {endDifference !== null && endDifference <= 0
              ? "Exam Finished"
              : "Time Remaining"}
          </h2>

          <h1>
            {endDifference === null
              ? "--:--:--"
              : this.control.formatTime(
                  Math.max(0, endDifference)
                )}
          </h1>

          <p>Hours : Minutes : Seconds</p>

          {endDifference !== null && endDifference <= 0 && (
            <p>
              Time since exam ended: {
                this.control.formatTime(endDifference)
              }
            </p>
          )}

        </div>

        <div className="time-results">

          <div className="current-time">
            <h2>Current Time</h2>
            <h1>
              {this.state.current_time.toLocaleTimeString()}
            </h1>
          </div>

          <div className="elapsed-time">
            <h2>
              {startDifference > 0
                ? "Time Until Exam Starts"
                : "Time Elapsed"}
            </h2>

            <h1>
              {startDifference === null
                ? "--:--:--"
                : this.control.formatTime(startDifference)}
            </h1>
          </div>

        </div>

        <footer>
          Stay focused. You've got this.
        </footer>

      </div>
    );
  }
}

export default View;