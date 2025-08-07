import Card from "./component/Card";
import Des from "./component/Des";
import Header from "./component/Header";
import Slider from "./component/Slider";

function App() {
  const cardData = [
    {
      id: 1,
      title: "Life lessons with Katie Zaferes Life lessons with Katie Zaferes ",
      image: "src/img/image 12.png",
      rating: 5,
      price: 136,
      count: 6,
      status: "Sold Out",
      country: "USA",
      isOnline: false,
    },
    {
      id: 2,
      title: "Learn wedding photography",
      image: "src/img/wedding-photography 1.png",
      rating: 5,
      price: 125,
      count: 30,
      status: "Online",
      country: "USA",
      isOnline: true,
    },
    {
      id: 3,
      title: "Group Mountain Biking",
      image: "src/img/mountain-bike 1.png",
      rating: 4.8,
      price: 50,
      count: 2,
      country: "USA",
      isOnline: false,
    },
  ];
  return (
    <>
      <Header />
      <Slider />
      <Des />
      <div className="flex item-cente gap-4 mt-10 justify-center">
        {cardData.map((card) => {
          const { id, title, image, rating, price, count, status, country, isOnline } = card
          return (
            <Card key={id} title={title} img={image} rate={rating} price={price} count={count} status={status} location={country} isOnline={isOnline} />
          )
        })}
      </div>
    </>

  );
}

export default App;
