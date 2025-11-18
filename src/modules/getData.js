const getData = (str) => {
  return fetch(
    `https://lesson2-94b00-default-rtdb.europe-west1.firebasedatabase.app/goods.json`
  ).then((response) => {
    return response.json();
  });
};

export default getData;
