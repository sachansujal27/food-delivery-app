import "./Menu.css";
import { FaLeaf } from "react-icons/fa";
import img1 from "./img1.jpg";
import img2 from "./img2.jpg";
import img3 from "./img3.jpg";
import img4 from "./img4.jpg";
import img5 from "./img5.jpg";
import img6 from "./img6.jpg";
import img7 from "./img7.jpg";
import img8 from "./img8.jpg";
import img9 from "./img9.jpg";
import img10 from "./img10.jpg";
import im11 from "./im11.jpg";
import im12 from "./im12.jpg";
import im13 from "./im13.jpg";
import im14 from "./im14.jpg";
import im15 from "./im15.jpg";
import im16 from "./im16.jpg";
import { useEffect } from "react";

const Menu = ({ category, searchTerm }) => {
  const menuItems = [
    {
      id: 1,
      name: "Pancake(Veg)",
      price: 299,
      category: "Breakfast",
    },
    { id: 2, name: "Tacos (non-Veg)", price: 299, category: "Menu", img: img2 },
    {
      id: 3,
      name: "Kebabs (non-Veg)",
      price: 299,
      category: "Menu",
    },
    { id: 4, name: "Biryani (Veg)", category: "Menu" },
    { id: 5, name: "Lamb (non-Veg)", category: "Menu" },
    { id: 6, name: "chana masla", category: "Menu" },
    { id: 7, name: "chicken curry", category: "Menu" },
    { id: 8, name: "submarine sandwich", category: "b'fast" },
    { id: 9, name: "Poke bowl", category: "Soup" },
    { id: 10, name: "Rice curry", category: "Menu" },
    { id: 11, name: "Burger", category: "Burger" },
    { id: 12, name: "Grilled fish", category: "Menu" },
    { id: 13, name: "Seafood noodle soup", category: "Soup" },
    { id: 14, name: "Caesar salad", category: "Menu" },
    { id: 15, name: "Samosas", category: "b'fast" },
    { id: 16, name: "Grilled kebab", category: "Menu" },
  ];

  const normalized = (text = "") => text.toString().toLowerCase();

  const filteredItems = menuItems
    .filter((item) => category === "All" || item.category === category)
    .filter((item) => normalized(item.name).includes(normalized(searchTerm)));
  let message = "";
  if (searchTerm) {
    if (filteredItems.length > 0) {
      message = "Item is present";
    } else {
      message = "No item is present Sorry ";
    }
  }
  console.log(
    "Menu filtered length:",
    filteredItems.length,
    "searchTerm:",
    searchTerm
  );

  useEffect(() => {
    if (message) {
      const utterance = new SpeechSynthesisUtterance(message);
      speechSynthesis.speak(utterance);
    }
  }, [message]);

  return (
    <>
      {message && (
        <p
          className={
            'status-message ${message.include("✅") ? "success" : "error"}'
          }
        >
          {message}
        </p>
      )}

      {filteredItems.length === 0 ? (
        <p>🙏Sorry!</p>
      ) : (
        filteredItems.map((item) => (
          <div className="ALLcard">
            <div className="Card">
              <div class="card1">
                <img src={img1} class="card-img-top" alt="img1" />
                <h5 class="card-title">Pancake (Veg)</h5>
                <div class="card-body">
                  <p>Rs.₹299/- </p>
                  <FaLeaf className="Menu1" />
                </div>
                <a href="#" class="btn btn-primary">
                  Add to Dish
                </a>
              </div>

              <div class="card2">
                <img src={img2} class="card-img-top" alt="img1" />
                <h5 class="card-title"> Tacos (non-Veg)</h5>
                <div class="card-body">
                  <p>Rs.₹499/- </p>
                  <FaLeaf className="Menu1" />
                </div>
                <a href="#" class="btn btn-primary">
                  Add to Dish
                </a>
              </div>

              <div class="card3">
                <img
                  src={img3}
                  class="card-img-top"
                  alt="img1"
                  width="100px"
                  height="120px"
                />
                <h5 class="card-title">Kebabs (non-Veg)</h5>
                <div class="card-body">
                  <p>Rs.₹599/- </p>
                  <FaLeaf className="Menu1" />
                </div>
                <a href="#" class="btn btn-primary">
                  Add to Dish
                </a>
              </div>

              <div class="card4">
                <img
                  src={img4}
                  class="card-img-top"
                  alt="img1"
                  width="100px"
                  height="120px"
                />
                <h5 class="card-title">Biryani (Veg)</h5>
                <div class="card-body">
                  <p>Rs.₹399/- </p>
                  <FaLeaf className="Menu1" />
                </div>
                <a href="#" class="btn btn-primary">
                  Add to Dish
                </a>
              </div>
            </div>

            <div className="Card">
              <div class="card1">
                <img
                  src={img5}
                  class="card-img-top"
                  alt="img1"
                  width="100px"
                  height="120px"
                />
                <h5 class="card-title">Lamb (non-Veg)</h5>
                <div class="card-body">
                  <p>Rs.₹699/- </p>
                  <FaLeaf className="Menu1" />
                </div>
                <a href="#" class="btn btn-primary">
                  Add to Dish
                </a>
              </div>

              <div class="card2">
                <img
                  src={img6}
                  class="card-img-top"
                  alt="img1"
                  width="100px"
                  height="120px"
                />
                <h5 class="card-title">chana masla</h5>
                <div class="card-body">
                  <p>Rs.₹299/- </p>
                  <FaLeaf className="Menu1" />
                </div>
                <a href="#" class="btn btn-primary">
                  Add to Dish
                </a>
              </div>

              <div class="card3">
                <img
                  src={img7}
                  class="card-img-top"
                  alt="img1"
                  width="100px"
                  height="120px"
                />
                <h5 class="card-title">chicken curry</h5>
                <div class="card-body">
                  <p>Rs.₹499/- </p>
                  <FaLeaf className="Menu1" />
                </div>
                <a href="#" class="btn btn-primary">
                  Add to Dish
                </a>
              </div>

              <div class="card4">
                <img
                  src={img8}
                  class="card-img-top"
                  alt="img1"
                  width="100px"
                  height="120px"
                />
                <h5 class="card-title">submarine sandwich</h5>
                <div class="card-body">
                  <p>Rs.₹599/- </p>
                  <FaLeaf className="Menu1" />
                </div>
                <a href="#" class="btn btn-primary">
                  Add to Dish
                </a>
              </div>
            </div>

            <div className="Card">
              <div class="card1">
                <img
                  src={img9}
                  class="card-img-top"
                  alt="img1"
                  width="100px"
                  height="120px"
                />
                <h5 class="card-title">Poke bowl(Veg)</h5>
                <div class="card-body">
                  <p>Rs.₹199/- </p>
                  <FaLeaf className="Menu1" />
                </div>
                <a href="#" class="btn btn-primary">
                  Add to Dish
                </a>
              </div>

              <div class="card2">
                <img
                  src={img10}
                  class="card-img-top"
                  alt="img1"
                  width="100px"
                  height="120px"
                />
                <h5 class="card-title">Rice curry</h5>
                <div class="card-body">
                  <p>Rs.₹299/- </p>
                  <FaLeaf className="Menu1" />
                </div>
                <a href="#" class="btn btn-primary">
                  Add to Dish
                </a>
              </div>

              <div class="card3">
                <img
                  src={im11}
                  class="card-img-top"
                  alt="img1"
                  width="100px"
                  height="120px"
                />
                <h5 class="card-title">Burger</h5>
                <div class="card-body">
                  <p>Rs.₹159/- </p>
                  <FaLeaf className="Menu1" />
                </div>
                <a href="#" class="btn btn-primary">
                  Add to Dish
                </a>
              </div>

              <div class="card4">
                <img
                  src={im12}
                  class="card-img-top"
                  alt="img1"
                  width="100px"
                  height="120px"
                />
                <h5 class="card-title">Grilled fish</h5>
                <div class="card-body">
                  <p>Rs.₹599/- </p>
                  <FaLeaf className="Menu1" />
                </div>
                <a href="#" class="btn btn-primary">
                  Add to Dish
                </a>
              </div>
            </div>
            <div className="Card">
              <div class="card1">
                <img
                  src={im13}
                  class="card-img-top"
                  alt="img1"
                  width="100px"
                  height="120px"
                />
                <h5 class="card-title">Seafood noodle soup</h5>
                <div class="card-body">
                  <p>Rs.₹899/- </p>
                  <FaLeaf className="Menu1" />
                </div>
                <a href="#" class="btn btn-primary">
                  Add to Dish
                </a>
              </div>

              <div class="card2">
                <img
                  src={im14}
                  class="card-img-top"
                  alt="img1"
                  width="100px"
                  height="120px"
                />
                <h5 class="card-title">Caesar salad</h5>
                <div class="card-body">
                  <p>Rs.₹299/- </p>
                  <FaLeaf className="Menu1" />
                </div>
                <a href="#" class="btn btn-primary">
                  Add to Dish
                </a>
              </div>

              <div class="card3">
                <img
                  src={im15}
                  class="card-img-top"
                  alt="img1"
                  width="100px"
                  height="120px"
                />
                <h5 class="card-title"> Samosa</h5>
                <div class="card-body">
                  <p>Rs.₹70/- </p>
                  <FaLeaf className="Menu1" />
                </div>
                <a href="#" class="btn btn-primary">
                  Add to Dish
                </a>
              </div>

              <div class="card4">
                <img
                  src={im16}
                  class="card-img-top"
                  alt="img1"
                  width="100px"
                  height="120px"
                />
                <h5 class="card-title">Grilled kebab</h5>
                <div class="card-body">
                  <p>Rs.₹499/- </p>
                  <FaLeaf className="Menu1" />
                </div>
                <a href="#" class="btn btn-primary">
                  Add to Dish
                </a>
              </div>
            </div>
          </div>
        ))
      )}
    </>
  );
};

export default Menu;
