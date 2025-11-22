const Header = ({name}) => {
  return (
    <>
    <div className="bg-blushPink shadow flex justify-center gap-20 items-center p-2">
        <div>
            <ul className="flex py-2 px-20 gap-25 text-lg">
                <li className='nav-links'>Services</li>
                <li className='nav-links'>About</li>
                <li className='nav-links'>Portfolio</li>
            </ul>
        </div>

        <div>
            <h1 className=' bg-lightWhite rounded-full px-5 py-1 hover:bg-deepBlack hover:text-lightWhite'>{name}</h1>
        </div>

    </div>
    </>
  );
}

export default Header