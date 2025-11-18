export const searchFilter = (goods, value) => {
  return goods.filter((goodsItem) => {
    return goodsItem.title.toLowerCase().includes(value.toLowerCase());
  });
};

export const categoryFilter = (goods, value) => {
  return goods.filter((goodsItem) => {
    return goodsItem.category === value;
  });
};

export const priceFilter = (goods, minValue, maxValue) => {
  return goods.filter((goodsItem) => {
    const price = Number(goodsItem.price);

    const isAboveMin = !minValue || price >= minValue;
    const isBelowMax = !maxValue || price <= maxValue;

    return isAboveMin && isBelowMax;
  });
};
