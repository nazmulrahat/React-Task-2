import Footer from "./components/Footer";
import Header from "./components/Header";
import MenuSection from "./components/MenuSection";
import { categories, menuItems, restaurant } from "./data/menu";

export default function App() {
  return (
    <>
      <Header restaurant={restaurant} />

      {categories.map((category) => {
        const categoryItem = menuItems.filter(
          (item) => item.category == category,
        );

        return (
          <MenuSection
            key={category}
            category={category}
            items={categoryItem}
          ></MenuSection>
        );
      })}

      <Footer restaurant={restaurant}></Footer>
    </>
  );
}
