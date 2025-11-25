// bookstore/inventory.js
async function checkStock(books) {
  return new Promise((resolve, reject) => {
    if (books.includes("Clean Code")) {
      reject(new Error('"Clean Code" is out of stock'));
    } else {
      resolve(true);
    }
  });
}

module.exports = { checkStock };