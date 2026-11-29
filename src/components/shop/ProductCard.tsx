import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { getAssetUrl } from '@/lib/directus';
import type { Product, ProductBrand } from '@/lib/directus';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const thumbnailSrc = product.thumbnail
    ? getAssetUrl(product.thumbnail, { width: '400', height: '300', fit: 'cover', quality: '80' })
    : null;

  const brandName =
    typeof product.brand === 'object' && product.brand !== null
      ? (product.brand as ProductBrand).name
      : null;

  return (
    <div className="group bg-white rounded-xl sm:rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg hover:border-orange-200 transition-all duration-200 flex flex-col">

      {/* Image */}
      <Link href={`/shop/${product.slug}`} className="relative block aspect-[4/3] bg-gray-50 overflow-hidden">
        {thumbnailSrc ? (
          <Image
            src={thumbnailSrc}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-400"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-1 text-gray-200">
            <ShoppingCart className="w-8 h-8" />
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1 p-2.5 sm:p-4 gap-1.5 sm:gap-2">
        {brandName && (
          <span className="text-[9px] sm:text-[10px] font-bold text-[#FF4500] uppercase tracking-widest leading-none">{brandName}</span>
        )}

        <Link href={`/shop/${product.slug}`} className="flex-1">
          <h3 className="text-xs sm:text-sm font-semibold text-gray-800 leading-snug line-clamp-2 group-hover:text-[#FF4500] transition-colors">
            {product.name}
          </h3>
        </Link>

        <p className="text-[10px] sm:text-xs text-gray-400 mt-auto">Price on request</p>

        {/* Button */}
        <div className="mt-1">
          <Link
            href={`/shop/${product.slug}`}
            className="block w-full py-2.5 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold text-center bg-gradient-to-r from-[#FF4500] to-orange-500 hover:from-orange-600 hover:to-orange-400 text-white shadow-sm shadow-orange-200/60 transition-all active:scale-95"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
