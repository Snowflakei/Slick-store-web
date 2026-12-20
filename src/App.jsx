import './App.scss';
import Header from "./app/components/layout/Header/Header"
import Intro from './app/components/screens/Intro/Intro';
import Partners from './app/components/screens/Partners/Partners';
import Trebding from './app/components/screens/Trending/Trebding';
function App() {
    return (
        <div className="App">
            <Header/>
            <Intro/>
            <Partners/>
            <Trebding/>
        </div>
    );
}

export default App;
