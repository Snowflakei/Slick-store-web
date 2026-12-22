import React, { useState } from 'react';
import './Best.scss';

import Sneakers1 from '../../../assets/image/BestSelling/Sneakers1.png';
import Sneakers2 from '../../../assets/image/BestSelling/Sneakers2.png';
import Sneakers3 from '../../../assets/image/BestSelling/Sneakers3.png';
import Sneakers4 from '../../../assets/image/BestSelling/Sneakers4.png';
import Sneakers5 from '../../../assets/image/BestSelling/Sneakers5.png';

const categories = ['Man', 'Woman', 'Boy', 'Child'];

const products = [
    { id: 1, category: 'Man', title: 'Slick formal sneaker shoe', price: '₹ 2999.00', oldPrice: '₹ 4999.00', isNew: true, image: Sneakers1 },
    { id: 2, category: 'Man', title: 'Slick casual sneaker shoe', price: '₹ 3999.00', oldPrice: '₹ 4999.00', isNew: true, image: Sneakers2 },
    { id: 3, category: 'Man', title: 'Slick sneaker shoe', price: '₹ 2499.00', oldPrice: '₹ 4999.00', isNew: true, image: Sneakers3 },
    { id: 4, category: 'Man', title: 'Slick sneaker shoe', price: '₹ 2999.00', oldPrice: '₹ 4999.00', isNew: true, image: Sneakers4 },
    { id: 5, category: 'Man', title: 'Slick trendy sneaker shoe', price: '₹ 2799.00', oldPrice: '₹ 4999.00', isNew: true, image: Sneakers5 },
    { id: 6, category: 'Man', title: 'Slick canvas shoe', price: '₹ 1999.00', oldPrice: '₹ 4999.00', isNew: true, image: Sneakers3 },
    { id: 7, category: 'Woman', title: 'Slick casual sneaker shoe', price: '₹ 3499.00', oldPrice: '₹ 4999.00', isNew: true, image: Sneakers2 },
    { id: 8, category: 'Woman', title: 'Slick trendy sneaker shoe', price: '₹ 2999.00', oldPrice: '₹ 4499.00', isNew: false, image: Sneakers5 },
    { id: 9, category: 'Boy', title: 'Slick junior sneaker shoe', price: '₹ 1999.00', oldPrice: '₹ 2999.00', isNew: true, image: Sneakers3 },
    { id: 10, category: 'Child', title: 'Slick mini sneaker shoe', price: '₹ 1499.00', oldPrice: '₹ 2299.00', isNew: true, image: Sneakers1 },
];

export default function Best() {
    const [activeCategory, setActiveCategory] = useState('Man');
    const [likedId, setLikedId] = useState(null);
    const visibleProducts = products.filter((item) => item.category === activeCategory);
    return (
        <section className="best">
            <div className="container">
                <div className="best__content">
                    <div className="best__header">
                        <h2>Best Selling</h2>
                    </div>

                    <div className="best__tabs">
                        {categories.map((category) => (
                            <button
                                key={category}
                                type="button"
                                className={activeCategory === category ? 'best__tab is-active' : 'best__tab'}
                                onClick={() => setActiveCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className="best__grid">
                        {visibleProducts.map((item) => (
                            <div key={item.id} className="best__card">
                                <div className="best__card__top">
                                    {item.isNew && <span className="best__card__badge">New</span>}
                                    <button
                                        type="button"
                                        className="best__card__fav"
                                        onClick={() => setLikedId(likedId === item.id ? null : item.id)}
                                    >
                                        {likedId === item.id ? '♥' : '♡'}
                                    </button>
                                </div>

                                <div className="best__card__image">
                                    {item.image && <img src={item.image} alt={item.title} />}
                                </div>

                                <div className="best__card__body">
                                    <h3>{item.title}</h3>
                                    <div className="best__card__bottom">
                                        <div className="best__card__prices">
                                            <span className="best__card__price">{item.price}</span>
                                            <span className="best__card__old-price">{item.oldPrice}</span>
                                        </div>
                                        <a href="#product" className="best__card__link">
                                            <span>↗</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}