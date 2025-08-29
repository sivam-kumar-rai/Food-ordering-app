import Header from "./Header.jsx";
import "./page1.css";

export default function Page1() {
  return (
    <div className="page1">
      <Header />
      <div className="category">
        <div className="food-category">
          <div className="food category1">
            <img src="/img/dosa.png" alt="Indian" />
            <p>INDIAN</p>
          </div>
          <div className="food category2">
            <img src="/img/noodles.png" alt="Noodles" />
            <p>NOODLES</p>
          </div>
          <div className="food category3">
            <img src="/img/pizza.png" alt="Pizza" />
            <p>PIZZA</p>
          </div>
          <div className="food category4">
            <img src="/img/burger.png" alt="Burger" />
            <p>BURGER</p>
          </div>
          <div className="food category5">
            <img src="/img/cake.png" alt="Cake" />
            <p>CAKE</p>
          </div>
        </div>
        <div className="item row1">
          <div className="detials">
            <img src="/img/taccos.png" alt="tacco" />
            <p id="name">taccos</p>
            <p id="price">199</p>
            <button>Add</button>
          </div>
          <div className="detials">
            <img src="/img/rolls.png" alt="roll img" />
            <p id="name">Egg roll</p>
            <p id="price">89</p>
            <button>Add</button>
          </div>
          <div className="detials">
            <img src="/img/dosa.png" alt="dosa img" />
            <p id="name">Dosa</p>
            <p id="price">240</p>
            <button>Add</button>
          </div>
          <div className="detials">
            <img src="/img/fries.png" alt="fries img" />
            <p id="name">Fires</p>
            <p id="price">99</p>
            <button>Add</button>
          </div>
          <div className="detials">
            <img src="/img/noodles.png" alt="noodles img" />
            <p id="name">Noodles</p>
            <p id="price">159</p>
            <button>Add</button>
          </div>
        </div>
        <div className="item row2">
          <div className="detials">
            <img src="/img/biryani.png" alt="biryani img" />
            <p id="name">biryani</p>
            <p id="price">259</p>
            <button>Add</button>
          </div>
          <div className="detials">
            <img src="/img/cake.png" alt="cake img" />
            <p id="name">cake</p>
            <p id="price">399</p>
            <button>Add</button>
          </div>
          <div className="detials">
            <img src="/img/samosa.png" alt="samosa img" />
            <p id="name">samosa</p>
            <p id="price">59</p>
            <button>Add</button>
          </div>
          <div className="detials">
            <img src="/img/sandwich.png" alt="sandwich img" />
            <p id="name">sandwich</p>
            <p id="price">99</p>
            <button>Add</button>
          </div>
          <div className="detials">
            <img src="/img/idli.png" alt="idli img" />
            <p id="name">idli</p>
            <p id="price">79</p>
            <button>Add</button>
          </div>
        </div>
      </div>
      <div className="about">
        <div className="about-content">
          <div className="about-top">
            <div className="about-right">
              <p>spicy bites</p>
            </div>
            <div className="about-left">
              <select name="country" id="country">
                <option value="india">India</option>
              </select>
              <select name="language" id="language">
                <option value="Hindi">Hindi</option>
                <option value="English">English</option>
              </select>
            </div>
          </div>
          <div className="about-middle">
            <div className="middle contetn1">
              <p id="p1">About Spicy Bites</p>
              <p>Who Are we</p>
              <p>Blog</p>
              <p>Work with us</p>
              <p>Contact us</p>
            </div>
            <div className="middle contetn2">
              <p id="p2">For Reasturents</p>
              <p>Partner with us</p>
            </div>
            <div className="middle contetn3">
              <p id="p3">Learn More</p>
              <p>privacy</p>
              <p>security</p>
              <p>Terms</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
