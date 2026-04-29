import {Component} from 'react'

import {v4 as uuidv4} from 'uuid'

import Listitems from '../Listitems'

import './index.css'

class PaswordPage extends Component {
  state = {
    websiteName: '',
    userName: '',
    pasword: '',
    paassDataOb: [],
    serchInput: '',
    isChekdis: false,
  }

  settingWebname = event => {
    this.setState({websiteName: event.target.value})
  }

  setUserName = event => {
    this.setState({userName: event.target.value})
  }

  setpasworde = event => {
    this.setState({pasword: event.target.value})
  }

  setPaasObject = event => {
    event.preventDefault()
    const {websiteName, userName, pasword} = this.state
    const newObject = {
      id: uuidv4(),
      webName: websiteName,
      user: userName,
      paass: pasword,
    }
    this.setState(prev => ({
      paassDataOb: [...prev.paassDataOb, newObject],
      websiteName: '',
      userName: '',
      pasword: '',
    }))
  }

  serchInputfunc = event => {
    this.setState({serchInput: event.target.value})
  }

  gettingIdOfDl = id => {
    const {paassDataOb} = this.state
    const filteredList = paassDataOb.filter(echItem => echItem.id !== id)
    this.setState({
      paassDataOb: filteredList,
    })
  }

  togolChekBox = event => {
    this.setState({isChekdis: event.target.checked})
  }

  render() {
    const {websiteName, userName, pasword, paassDataOb, serchInput, isChekdis} =
      this.state

    const filterList = paassDataOb.filter(echItem =>
      echItem.webName.toLowerCase().includes(serchInput.toLowerCase()),
    )

    const passShowingfunc =
      filterList.length <= 0 ? (
        <div className='no-pasword'>
          <img
            className='no-pasword-img'
            src='https://assets.ccbp.in/frontend/react-js/no-passwords-img.png'
            alt='no passwords'
          />
          <p>No Passwords</p>
        </div>
      ) : (
        <ul className='ul-list'>
          {filterList.map(echItem => (
            <Listitems
              key={echItem.id}
              itemDetails={echItem}
              getId={this.gettingIdOfDl}
              ischek={isChekdis}
            />
          ))}
        </ul>
      )

    return (
      <div className='main-bg'>
        <div className='sub-bg'>
          <img
            className='logo'
            src='https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png'
            alt='app logo'
          />
          <div className='add-pasword-container'>
            <form
              className='add-new-pasword-container'
              onSubmit={this.setPaasObject}
            >
              <h1 className='hedding'>Add New Password</h1>
              <div className='input-container'>
                <img
                  className='image'
                  src='https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png'
                  alt='website'
                />
                <input
                  className='websight-input'
                  type='text'
                  placeholder='Enter Website'
                  onChange={this.settingWebname}
                  value={websiteName}
                />
              </div>
              <div className='input-container'>
                <img
                  className='image'
                  src='https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png'
                  alt='username'
                />
                <input
                  className='websight-input'
                  type='text'
                  placeholder='Enter Username'
                  onChange={this.setUserName}
                  value={userName}
                />
              </div>
              <div className='input-container'>
                <img
                  className='image'
                  src='https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png'
                  alt='password'
                />
                <input
                  className='websight-input'
                  placeholder='Enter Password'
                  type='password'
                  onChange={this.setpasworde}
                  value={pasword}
                />
              </div>
              <button type='submit' className='button'>
                Add
              </button>
            </form>
            <img
              className='pasword-image'
              src='https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png'
              alt='password manager'
            />
          </div>
          <div className='second-bg'>
            <div className='menu'>
              <div className='set-rows'>
                <h1 className='pv-hedding'>Your Passwords</h1>
                <div className='count-show-item'>
                  <p className='count'>{paassDataOb.length}</p>
                </div>
              </div>
              <div className='set-rowst'>
                <img
                  className='serch-image'
                  src='https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png'
                  alt='search'
                />
                <input
                  className='serch-input'
                  type='search'
                  placeholder='Search'
                  onChange={this.serchInputfunc}
                />
              </div>
            </div>
            <hr className='line' />
            <div className='checkbox'>
              <input
                className='check'
                type='checkbox'
                id='checkboxId'
                onChange={this.togolChekBox}
              />
              <label className='lable' htmlFor='checkboxId'>
                Show Passwords
              </label>
            </div>
            {passShowingfunc}
          </div>
        </div>
      </div>
    )
  }
}

export default PaswordPage
