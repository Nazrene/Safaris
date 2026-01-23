import "../index.css";

const trips = [
  { id: 1, title: "Trip 1", img: "/src/assets/card1.jpg" },
  { id: 2, title: "Trip 2", img: "/src/assets/card2.jpg" },
  { id: 3, title: "Trip 3", img: "/src/assets/card3.jpg" },
  { id: 4, title: "Trip 4", img: "/src/assets/card4.jpg" },
];

function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay">
          <h1>Explore Africa</h1>
          <p>Discover amazing safari experiences</p>
          <div className="hero-buttons">
            <button>Book Now</button>
            <button>Learn More</button>
          </div>
        </div>
      </section>

      {/* Trips / Cards Section */}
      <section className="feature-cards">
        {trips.map((trip) => (
          <div key={trip.id} className="card">
            <img src={trip.img} alt={trip.title} />
            <div className="card-content">
              <h3>{trip.title}</h3>
              <p>Exciting safari adventure awaits you!</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default HomePage;
