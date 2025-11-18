import getData from "./getData";
import renderGoods from "./renderGoods";
import { priceFilter } from "./filters";

const price = () => {
  const minPrice = document.getElementById("min");
  const maxPrice = document.getElementById("max");

  minPrice.addEventListener("input", () => {
    const minValue = Number(minPrice.value);
    const maxValue = Number(maxPrice.value);

    getData().then((data) => {
      renderGoods(priceFilter(data, minValue, maxValue));
    });
  });

  maxPrice.addEventListener("input", () => {
    const minValue = Number(minPrice.value);
    const maxValue = Number(maxPrice.value);

    getData().then((data) => {
      renderGoods(priceFilter(data, minValue, maxValue));
    });
  });
};

export default price;
