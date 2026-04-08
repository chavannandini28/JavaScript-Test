function groupByLength(words) {
  const result = {};

  words.forEach(word => {
    const len = word.length;
    if (!result[len]) {
      result[len] = [];
    }
    result[len].push(word);
  });

  return result;
}

console.log(groupByLength(["dog","apple","sun","table","cat","pie"]));