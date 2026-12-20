import './Intro.scss';
import image from '../../../assets/image/Intro/Sneakers.png'
export default function Intro() {
    return (
        <div className="intro">
            <div className="container">
                <div className="intro__content">
                    <div className="intro__info">
                        <h1 className='intro__title'>Find Your Sole Mate With Us</h1>
                        <p className='intro__text'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.</p>
                        <button className='intro__btn'>Shop Now</button>
                    </div>
                    <div className="intro__product">
                        <div className='intro__product__image'>
                            <img src={image} alt="sneakers" />
                        </div>
                        <div className='intro__product__descr'>
                            <h2>Trendy Slick Pro</h2>
                            <p>₹ 3999.00</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}