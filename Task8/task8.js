function deepCopy(obj) {
  return JSON.parse(JSON.stringify(obj));
}

const obj = {
  name: "Riya",
  address: {
    city: "New York",
    coordinates: { lat: 40.7128, lng: -74.006 }
  }
};

const copy = deepCopy(obj);

console.log(copy);