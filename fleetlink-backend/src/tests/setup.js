const mongoose = require("mongoose");

const connect = async () => {
  const uri = process.env.MONGO_URI_TEST || process.env.MONGO_URI;
  if (!mongoose.connection.readyState) {
    await mongoose.connect(uri);
    console.log("Connected to Test DB:", uri);
  }
};

const clearDatabase = async () => {
  const collections = Object.keys(mongoose.connection.collections);
  for (const key of collections) {
    await mongoose.connection.collections[key].deleteMany({});
  }
};

const closeDatabase = async () => {
  await mongoose.connection.dropDatabase(); // cleans up test DB
  await mongoose.connection.close();
};

module.exports = { connect, clearDatabase, closeDatabase };
