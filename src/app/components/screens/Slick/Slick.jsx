import React from 'react';
import './Slick.scss';
import Bgimg from '../../../assets/image/Slick/Image.png';
import Shoe1 from '../../../assets/image/Slick/Shoe1.png';
import Shoe2 from '../../../assets/image/Slick/Shoe2.png';
import Shoe3 from '../../../assets/image/Slick/Shoe3.png';

export default function Slick() {
    return (
        <div className="slick">
            <div className="container">
                <div className="slick__content">
                    <div className="slick__content__image">
                        <img src={Bgimg} alt="Slick shoe" />
                    </div>
                    <div className="slick__content__info">
                        <h2>Are you ready to lead the way</h2>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do.</p>
                        <button type="button">Explore</button>
                        <div className="slick__content__info__images pagination">
                            <div className="pagination__image">
                                <img src={Shoe1} alt="Slick sneaker view 1" />
                            </div>
                            <div className="pagination__image">
                                <img src={Shoe2} alt="Slick sneaker view 2" />
                            </div>
                            <div className="pagination__image">
                                <img src={Shoe3} alt="Slick sneaker view 3" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}