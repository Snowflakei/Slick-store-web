import '../Trending/Trending.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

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
            <Swiper
              className="trending__content__swiper"
              modules={[Autoplay]}
              spaceBetween={24}
              slidesPerView={1}
              loop={true}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              breakpoints={{
                576: { slidesPerView: 2, spaceBetween: 30 },
                992: { slidesPerView: 3, spaceBetween: 40 },
                1200: { slidesPerView: 3, spaceBetween: 67 },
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
          </div>
        </div>
      </div>
    </div>
  );
}
