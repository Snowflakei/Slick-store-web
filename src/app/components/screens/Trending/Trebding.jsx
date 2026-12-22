import '../Trending/Trending.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import Sneakers1 from '../../../assets/image/Trending/BlackSneakers.png';
import Sneakers2 from '../../../assets/image/Trending/SportSneakers.png';
import Sneakers3 from '../../../assets/image/Trending/RunningSneakers.png';

const products = [
  { id: 1, title: 'Running sport shoe', price: '₹ 3999.00', image: Sneakers1 },
  { id: 2, title: 'Running sport shoe', price: '₹ 3999.00', image: Sneakers2 },
  { id: 3, title: 'Running sport shoe', price: '₹ 3999.00', image: Sneakers3 },
  { id: 4, title: 'Running sport shoe', price: '₹ 3999.00', image: Sneakers1 },
  { id: 5, title: 'Running sport shoe', price: '₹ 3999.00', image: Sneakers2 },
];

export default function Trending() {
  return (
    <div className="trending">
      <div className="container">
        <div className="trending__content">
          <div className="trending__content__info">
            <h4>Our Trending Shoe</h4>
            <h3>Most Popular Products</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
            <button>Explore</button>
          </div>

          <div className="trending__content__products">
            <button
              type="button"
              className="trending__prev"
              aria-label="Previous slide"
            >
              ‹
            </button>

            <Swiper
              className="trending__content__swiper"
              modules={[Autoplay, Navigation, Pagination]}
              spaceBetween={24}
              slidesPerView={1}
              loop={true}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              navigation={{
                prevEl: '.trending__prev',
                nextEl: '.trending__next',
              }}
              pagination={{
                el: '.trending__pagination',
                clickable: true,
              }}
              breakpoints={{
                576: { slidesPerView: 1, spaceBetween: 24 },
                768: { slidesPerView: 2, spaceBetween: 30 },
                1200: { slidesPerView: 2, spaceBetween: 35 },
                1400: { slidesPerView: 3, spaceBetween: 67 },
              }}
            >
              {products.map((item) => (
                <SwiperSlide key={item.id}>
                  <div className="trending__content__product-image">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className="trending__content__product">
                    <h3>{item.title}</h3>
                    <div className="trending__content__product__bottom">
                      <p>{item.price}</p>
                      <a href="#product"><span>→</span></a>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <button
              type="button"
              className="trending__next"
              aria-label="Next slide"
            >
              ›
            </button>

            <div className="trending__pagination" />
          </div>
        </div>
      </div>
    </div>
  );
}