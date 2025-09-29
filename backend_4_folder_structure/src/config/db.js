import mongoose from 'mongoose';

function db() {
  mongoose
    .connect(
      "mongodb+srv://pritamcodeservir_db_user:HC3RwbsFH9zCaNro@plantseelingproject.cgru8ib.mongodb.net/plantdatabase"
    )
    .then(() => {
      console.log("data base connect ho gaya hai");
    })
    .catch((e) => {
      console.log("kuchh error hai database ke connection me " + e);
    });
}


export default db;
