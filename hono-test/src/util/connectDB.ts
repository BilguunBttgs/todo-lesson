import mongoose from "mongoose";

const URI = process.env.MONGODB_URI;

export const connectDb = async () => {
  try {
    if (!URI) {
      console.log("URI BAIHGUI BN");
      return;
    }

    await mongoose.connect(URI);
    console.log("DB TEI AMJILTTAI HOLBOGDLOO");
  } catch (error) {
    console.log("DB TEI HOLBOGDOHOD ALDAA GARLAA", error);
  }
};
