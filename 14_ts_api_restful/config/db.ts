import mongoose from "mongoose";

export default async function connect() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Configure MONGODB_URI");
  await mongoose.connect(uri);
}
