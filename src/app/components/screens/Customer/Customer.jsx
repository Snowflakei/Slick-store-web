import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import './Customer.scss';

import Customer1 from "../../../assets/image/Customer/Customer1.jpg"
import Customer2 from "../../../assets/image/Customer/Customer2.jpg"
const reviews = [
    {
        id: 1,
        name: 'Ava Joshi',
        rating: 5,
        text: 'Sample review text for customer feedback on comfort, fit, and everyday wear.',
        avatar: Customer1,
    },
    {
        id: 2,
        name: 'Otis Bisnoy',
        rating: 5,
        text: 'Sample review text for customer feedback on comfort, fit, and everyday wear.',
        avatar: Customer2,
    },
    {
        id: 3,
        name: 'Ava Joshi',
        rating: 5,
        text: 'Sample review text for customer feedback on comfort, fit, and everyday wear.',
        avatar: Customer1,
    },
    {
        id: 4,
        name: 'Otis Bisnoy',
        rating: 5,
        text: 'Sample review text for customer feedback on comfort, fit, and everyday wear.',
        avatar: Customer2,
    },
];

export default function Customer() {
    return (
        <section className="customer">
            <div className="container">
                <div className="customer__content">
                    <div className="customer__header">
                        <h2>Customer Review</h2>
                    </div>

                    <Swiper
                        className="customer__swiper"
                        modules={[Pagination]}
                        slidesPerView={1}
                        spaceBetween={36}
                        pagination={{
                            el: '.customer__pagination',
                            clickable: true,
                        }}
                        breakpoints={{
                            992: {
                                slidesPerView: 2,
                                spaceBetween: 48,
                            },
                        }}
                    >
                        {reviews.map((item) => (
                            <SwiperSlide key={item.id}>
                                <div className="customer__card">
                                    <div className="customer__card__avatar">
                                        {item.avatar && <img src={item.avatar} alt={item.name} />}
                                    </div>

                                    <div className="customer__card__info">
                                        <h3>{item.name}</h3>
                                        <div
                                            className="customer__card__stars"
                                            aria-label={`${item.rating} out of 5`}
                                        >
                                            {'★'.repeat(item.rating)}
                                        </div>
                                        <p>{item.text}</p>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    <div className="customer__pagination" />
                </div>
            </div>
        </section>
    );
}