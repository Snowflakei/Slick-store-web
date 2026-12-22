import './App.scss';
import Header from "./app/components/layout/Header/Header"
import Intro from './app/components/screens/Intro/Intro';
import Partners from './app/components/screens/Partners/Partners';
import Slick from './app/components/screens/Slick/Slick';
import Trebding from './app/components/screens/Trending/Trebding';
import Best from './app/components/screens/BestSelling/Best';
import Customer from './app/components/screens/Customer/Customer';
import Footer from './app/components/layout/Footer/Footer';
function App() {
    return (
        <div className="App">
            <Header/>
            <Intro/>
            <Partners/>
            <Trebding />
            <Slick/>
            <Best/>
            <Customer/>
            <Footer/>
        </div>
    );
}

export default App;
