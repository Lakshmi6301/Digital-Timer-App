// Write your code here
// Write your code here
import {Component} from 'react'
import './index.css'

class DigitalTimer extends Component {
  state = {
    timerLimit: 25,
    timeElapsedInSeconds: 0,
    isRunning: false,
  }

  componentWillUnmount() {
    clearInterval(this.timerId)
  }

  onClickStartPause = () => {
    const {isRunning, timeElapsedInSeconds, timerLimit} = this.state

    if (timeElapsedInSeconds === timerLimit * 60) {
      this.setState({timeElapsedInSeconds: 0})
    }

    if (isRunning) {
      clearInterval(this.timerId)
    } else {
      this.timerId = setInterval(this.incrementTime, 1000)
    }

    this.setState(prevState => ({
      isRunning: !prevState.isRunning,
    }))
  }

  incrementTime = () => {
    const {timeElapsedInSeconds, timerLimit} = this.state
    if (timeElapsedInSeconds === timerLimit * 60) {
      clearInterval(this.timerId)
      this.setState({isRunning: false})
    } else {
      this.setState(prevState => ({
        timeElapsedInSeconds: prevState.timeElapsedInSeconds + 1,
      }))
    }
  }

  onClickReset = () => {
    clearInterval(this.timerId)
    this.setState({
      timerLimit: 25,
      timeElapsedInSeconds: 0,
      isRunning: false,
    })
  }

  onIncrease = () => {
    this.setState(prevState => ({
      timerLimit: prevState.timerLimit + 1,
    }))
  }

  onDecrease = () => {
    this.setState(prevState => {
      if (prevState.timerLimit > 1) {
        return {timerLimit: prevState.timerLimit - 1}
      }
      return null
    })
  }

  getFormattedTime = () => {
    const {timeElapsedInSeconds, timerLimit} = this.state
    const totalRemainingSeconds = timerLimit * 60 - timeElapsedInSeconds
    const minutes = Math.floor(totalRemainingSeconds / 60)
    const seconds = totalRemainingSeconds % 60

    const stringifiedMinutes = minutes < 10 ? `0${minutes}` : minutes
    const stringifiedSeconds = seconds < 10 ? `0${seconds}` : seconds

    return `${stringifiedMinutes}:${stringifiedSeconds}`
  }

  render() {
    const {timerLimit, timeElapsedInSeconds, isRunning} = this.state
    const isButtonsDisabled = timeElapsedInSeconds > 0

    const startPauseImgUrl = isRunning
      ? 'https://assets.ccbp.in/frontend/react-js/pause-icon-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/play-icon-img.png'

    const startPauseAltText = isRunning ? 'pause icon' : 'play icon'
    const startPauseText = isRunning ? 'Pause' : 'Start'

    const timerStatus = isRunning ? 'Running' : 'Paused'

    return (
      <div className="app-container">
        <h1 className="heading">Digital Timer</h1>
        <div className="timer-container">
          <div className="timer-display-container">
            <div className="timer-circle">
              <h1 className="time">{this.getFormattedTime()}</h1>
              <p className="status">{timerStatus}</p>
            </div>
          </div>
          <div className="controls-container">
            <div className="buttons">
              <button
                type="button"
                className="control-button"
                onClick={this.onClickStartPause}
              >
                <img
                  src={startPauseImgUrl}
                  alt={startPauseAltText}
                  className="icon"
                />
                <p className="button-label">{startPauseText}</p>
              </button>
              <button
                type="button"
                className="control-button"
                onClick={this.onClickReset}
              >
                <img
                  src="https://assets.ccbp.in/frontend/react-js/reset-icon-img.png"
                  alt="reset icon"
                  className="icon"
                />
                <p className="button-label">Reset</p>
              </button>
            </div>
            <p className="set-timer-label">Set Timer Limit</p>
            <div className="timer-limit-container">
              <button
                type="button"
                className="limit-button"
                onClick={this.onDecrease}
                disabled={isButtonsDisabled}
              >
                -
              </button>
              <p className="limit-value">{timerLimit}</p>
              <button
                type="button"
                className="limit-button"
                onClick={this.onIncrease}
                disabled={isButtonsDisabled}
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default DigitalTimer
