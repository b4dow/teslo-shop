import { ProductImage } from "@/components";

export interface Product {
  id: string;
  description: string;
  inStock: number;
  price: number;
  sizes: Size[];
  slug: string;
  tags: string[];
  title: string;
  //todo: type: Type;
  gender: Gender;
}

export type ProductCardImage = Omit<
  Product,
  "tags" | "images" | "description"
> & {
  productImage: Array<Pick<ProductImage, "url">>;
};

export interface ProductImage {
  id: number;
  url: string;
}

export interface CartProduct {
  id: string;
  slug: string;
  title: string;
  price: number;
  quantity: number;
  size: Size;
  images: string;
}

export type Size = "XS" | "S" | "M" | "L" | "XL" | "XXL";
export type Type = "shirts" | "pants" | "hoodies" | "hats";
export type Gender = "men" | "women" | "kid" | "unisex";
