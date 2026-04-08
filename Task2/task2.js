function wordFrequency(text) {
  const words = text
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .split(" ");

  const result = {};

  words.forEach(word => {
    result[word] = (result[word] || 0) + 1;
  });

  return result;
}

console.log(wordFrequency("Learning JavaScript is fun! Fun and easy to learn JavaScript."));