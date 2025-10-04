// Завдання 1

function delayedPromise(value, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
}

const promises = [
  delayedPromise("Проміс 1", 2000),
  delayedPromise("Проміс 2", 1000),
  delayedPromise("Проміс 3", 3000),
  delayedPromise("Проміс 4", 1500),
  delayedPromise("Проміс 5", 2500),
];

Promise.all(promises)
  .then((results) => {
    console.log("Результати всіх промісів:", results);
  })
  .catch((error) => {
    console.error("Помилка:", error);
  });
// Завдання 2

function randomDelay(value) {
  const delay = Math.floor(Math.random() * 4000) + 1000;
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
}

const racePromises = [
  randomDelay("Проміс A"),
  randomDelay("Проміс B"),
  randomDelay("Проміс C"),
  randomDelay("Проміс D"),
  randomDelay("Проміс E"),
];

Promise.race(racePromises)
  .then((fastest) => {
    console.log("Найшвидший проміс:", fastest);
  })
  .catch((error) => {
    console.error("Помилка:", error);
  });
