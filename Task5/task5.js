function createSlug(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

console.log(createSlug("Learn JavaScript in 30 Days!"));