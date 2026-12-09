import { Component, Fragment } from 'react'

class View extends Component {
  constructor(props) {
    super(props)
    this.control = props.control
    this.state = this.control.model.getReactState()
  }

  componentDidMount() {
    this.control.setView(this)
    this.control.startClock()
  }

  componentWillUnmount() {
    this.control.stopClock()
  }

  render() {
    let startDifference = this.control.getTimeDifference(
      this.state.start_time
    );

    let endDifference = this.control.getTimeDifference(
      this.state.end_time
    );

    return (
      <Fragment>
        <h1 className="exam-title">Exam Clock</h1>

        <div className="time-inputs">
          <div>
            <h2>Exam Start</h2>
            <input
              type="time"
              aria-label="Exam Start"
              value={this.state.start_time}
              onChange={this.control.setStartTime.bind(this.control)}
            />
          </div>

          <div>
            <h2>Exam Finish</h2>
            <input
              type="time"
              aria-label="Exam Finish"
              value={this.state.end_time}
              onChange={this.control.setEndTime.bind(this.control)}
            />
          </div>
        </div>

        <div className="current-time">
          <h2>Current Time</h2>
          <h1>
            {this.state.current_time.toLocaleTimeString()}
          </h1>
        </div>

        <div className="time-results">
          {startDifference !== null && (
            <div>
              <h2>
                {startDifference > 0
                  ? "Time Until Exam Starts"
                  : "Time Elapsed"}
              </h2>

              <h1>
                {this.control.formatTime(startDifference)}
              </h1>
            </div>
          )}

          {endDifference !== null && (
            <div>
              <h2>
                {endDifference > 0
                  ? "Time Remaining"
                  : "Time Since Exam Ended"}
              </h2>

              <h1>
                {this.control.formatTime(endDifference)}
              </h1>
            </div>
          )}
        </div>
      </Fragment>
    )
  }
}

export default View