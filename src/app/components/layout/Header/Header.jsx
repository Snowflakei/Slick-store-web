import './Header.scss';
import searchLogo from '../../../assets/image/Header/search.svg';
import cartLogo from '../../../assets/image/Header/cart.svg';

export default function Header() {
    return (
        <header className="header">
            <div className="container">
                <div className="header__content">
                    <nav className="header__nav">
                        <a className="header__site-logo" href="#">Slick</a>
                        <ul className="header__list">
                            <li className="header__item"><a href="#">Home</a></li>
                            <li className="header__item"><a href="#">Shop</a></li>
                            <li className="header__item"><a href="#">Collection</a></li>
                            <li className="header__item"><a href="#">Customize</a></li>
                        </ul>
                        <div className="header__action">
                            <button className="header__search" type="button">
                                <img src={searchLogo} alt="search-image" />
                            </button>
                            <button className="header__cart" type="button">
                                <img src={cartLogo} alt="cart-image" />
                            </button>
                            <button className="header__menu" type="button" />
                        </div>
                    </nav>
                </div>
            </div>
        </header>
    );
}
