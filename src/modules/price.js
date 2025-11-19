import getData from "./getData";
import renderGoods from "./renderGoods";
import { priceFilter, hoteSaleFilter } from "./filters";

const price = () => {
  const minPrice = document.getElementById("min");
  const maxPrice = document.getElementById("max");
  const checkboxInput = document.getElementById("discount-checkbox");
  const checkboxSpan = document.querySelector(".filter-check_checkmark");

  minPrice.addEventListener("input", () => {
    getData().then((data) => {
      renderGoods(
        priceFilter(
          hoteSaleFilter(data, checkboxInput.checked),
          minPrice.value,
          maxPrice.value
        )
      );
    });
  });

  maxPrice.addEventListener("input", () => {
    getData().then((data) => {
      renderGoods(
        priceFilter(
          hoteSaleFilter(data, checkboxInput.checked),
          minPrice.value,
          maxPrice.value
        )
      );
    });
  });

  checkboxInput.addEventListener("change", () => {
    if (checkboxInput.checked) {
      checkboxSpan.classList.add("checked");
    } else {
      checkboxSpan.classList.remove("checked");
    }

    getData().then((data) => {
      renderGoods(
        priceFilter(
          hoteSaleFilter(data, checkboxInput.checked),
          minPrice.value,
          maxPrice.value
        )
      );
    });
  });
};

export default price;
