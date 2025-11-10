import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IMenu extends Document {
  image: string;
  title: string;
  description: string;
  price: string;
}

const menuSchema = new Schema<IMenu>({
  image: { type: String, required: false, default: "" },
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: String, required: true },
});

const Menu = models.Menu || model<IMenu>("Menu", menuSchema);

export default Menu;
