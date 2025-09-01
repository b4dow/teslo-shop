"use client";

import { Product } from "@/interfaces";
import { formatPrice } from "@/utils";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface Props {
  product: Product;
}

export const ProductGridItem = ({ product }: Props) => {
  const [displayImage, setDisplayImage] = useState(product.images[0]);
  return (
    <div className="rounded-md overflow-hidden fade-in">
      <Image
        src={`/products/${displayImage}`}
        onMouseEnter={() => setDisplayImage(product.images[1])}
        onMouseLeave={() => setDisplayImage(product.images[0])}
        alt={product.title}
        className="w-full object-cover rounded"
        width={500}
        height={500}
        unoptimized
      />
      <div className="p-4 flex flex-col">
        <Link href={`/product/${product.slug}`}>{product.title}</Link>
        <span className="text-md font-bold">{formatPrice(product.price)}</span>
      </div>
    </div>
  );
};
