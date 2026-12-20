import './Partners.scss';

import Ebay from '../../../assets/image/Partners/Ebay.png';
import Amazon from '../../../assets/image/Partners/Amazon.png';
import Aijo from '../../../assets/image/Partners/Aijo.png';

export default function Partners() {
  return (
    <div className="partners">
      <div className="container">
        <div className="partners__content">
          <div className="partners__item"><img src={Ebay} alt="Ebay" /></div>
          <div className="partners__item"><img src={Amazon} alt="Amazon" /></div>
          <div className="partners__item"><img src={Aijo} alt="Aijo" /></div>
          <div className="partners__item"><img src={Ebay} alt="Ebay" /></div>
          <div className="partners__item"><img src={Amazon} alt="Amazon" /></div>
          <div className="partners__item"><img src={Aijo} alt="Aijo" /></div>
        </div>
      </div>
    </div>
  );
}
