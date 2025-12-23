// Write your code here
import {Component} from 'react'
import './index.css'

class RandomNumberGenerator extends Component {
  state = {randNum: 0}

  generateRandNum = () => {
    this.setState({
      randNum: Math.ceil(Math.random() * 100),
    })
  }

  render() {
    const {randNum} = this.state
    return (
      <div className="app-container">
        <div className="content-container">
          <h1 className="heading">Random Number</h1>
          <p className="descripton">
            Generate a random number in the range of 0 to 100
          </p>
          <button
            type="button"
            className="button"
            onClick={this.generateRandNum}
          >
            Generate
          </button>
          <p className="number">{randNum}</p>
        </div>
      </div>
    )
  }
}

export default RandomNumberGenerator
