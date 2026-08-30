import Menu from "./Menu.jsx";
import { dishes } from "./data.js";

function Header() {
  return (
    <header className="site-header">
      <h1>Addis Eats</h1>
      <p className="subtitle">Authentic Ethiopian Cuisine &bull; React Menu</p>
    </header>
  );
}

function App() {
  const currentCategory = "Main";

  return (
    <div className="container">
      <Header />
      <main>
        <div className="category-heading">
          <h2>
            Menu Category: <span className="active-cat">{currentCategory}</span>
          </h2>
        </div>
        <Menu dishes={dishes} category={currentCategory} />
      </main>
    </div>
  );
}

export default App;