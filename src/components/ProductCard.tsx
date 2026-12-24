import type { Product } from '../utils/interfaces';
import { CardButtonBar } from './CardButtonBar';

export function ProductCard({ productInfo }: { productInfo: Product }) {
  return (
    <article className="min-h-80 max-w-lg basis-96 grow p-2 flex flex-col sm:flex-row items-center rounded-xl bg-accent motion-safe:transition-transform motion-safe:hover:scale-105 duration-300 ease-in-out">
      <div className="shrink-0">
        <img src={productInfo.img} alt="" width={180} height={180} />
      </div>
      <div className="h-full p-2 flex flex-col grow items-center justify-between text-center">
        <div>
          <h2 className="text-2xl font-semibold">{productInfo.name}</h2>
          <p className="grow mt-2">{productInfo.description}</p>
          <p className="grow mt-5">
            <span className="font-semibold">Price:</span>
            <span className=" text-sm">
              {' '}
              {productInfo.price} $ + {productInfo.textPrice}
            </span>
          </p>
        </div>

        <CardButtonBar id={productInfo.id} name={productInfo.name} />
      </div>
    </article>
  );
}
