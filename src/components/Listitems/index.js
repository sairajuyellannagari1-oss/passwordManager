import './index.css'

const Listitems = props => {
  const {itemDetails, getId, ischek} = props
  const {id, webName, user, paass} = itemDetails
  const profileLeter = user.slice(0, 1)

  const passIdfunc = () => {
    getId(id)
  }

  const paswordItem = ischek ? (
    paass
  ) : (
    <img
      className='stars'
      src='https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png'
      alt='stars'
    />
  )
  return (
    <li className='list-item'>
      <div className='profill-logo'>
        <p>{profileLeter}</p>
      </div>
      <div className='details'>
        <p className='para1'>{webName}</p>
        <p className='para2'>{user}</p>
        <p className='para3'>{paswordItem}</p>
      </div>
      <button
        data-testid='delete'
        className='delete-button'
        type='button'
        onClick={passIdfunc}
      >
        <img
          className='delete-image'
          src='https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png'
          alt='delete'
        />
      </button>
    </li>
  )
}

export default Listitems
