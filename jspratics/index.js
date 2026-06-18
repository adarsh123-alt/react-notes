let pizzaOrder = new Promise((resolve, reject) => {
  let restaurantOpen = true;

  setTimeout(() => {
    if (restaurantOpen) {
      resolve("🍕 Pizza delivered");
    } else {
      reject("❌ Restaurant closed");
    }
  }, 2000);
});

pizzaOrder
  .then((me) => {
    console.log(me);
  })
  .catch((error) => {
    console.log(error);
  });
  