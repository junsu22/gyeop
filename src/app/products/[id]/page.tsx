"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { products, layerNames } from "@/data/products";
import { ProductArt, ProductCard, TempRange } from "@/components/StoreBits";
import { useCart } from "@/lib/cartStore";

export default function Detail() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const product = products.find((item) => item.id === id);
  const [color, setColor] = useState(product?.colors[0] ?? "");
  const [size, setSize] = useState(product?.sizes[0] ?? "");
  const add = useCart((state) => state.add);
  const soldOut = useCart((state) => state.soldOut);

  if (!product) {
    return <main className="wrap page-top"><h1>상품을 찾을 수 없습니다.</h1><Link href="/shop">SHOP으로 돌아가기</Link></main>;
  }

  const unavailable = (selectedColor: string, selectedSize: string) =>
    product.soldOut?.includes(`${selectedColor}-${selectedSize}`) || soldOut.includes(product.id);
  const goBack = () => {
    if (window.history.length > 1) router.back();
    else router.push("/shop");
  };

  return (
    <main className="wrap">
      <button type="button" className="detail-back" onClick={goBack}>← 뒤로가기</button>
      <div className="detail">
        <div className="detail-art"><ProductArt product={product} large /></div>
        <section className="detail-info">
          <span className="eyebrow">{layerNames[product.layer]} / GYEOP OBJECTS</span>
          <h1>{product.name}</h1>
          <p className="muted" style={{ lineHeight: 1.9 }}>{product.note}. 매일의 온도 변화에 자연스럽게 어울리는 한 겹입니다.</p>
          <div className="detail-price">{product.price.toLocaleString()}원</div>
          <div className="eyebrow">TEMPERATURE GUIDE</div>
          <TempRange min={product.min} max={product.max} />

          <div className="option-title">COLOR　<span className="muted">{color}</span></div>
          <div className="options">
            {product.colors.map((item) => <button key={item} className={`option ${color === item ? "active" : ""}`} onClick={() => setColor(item)}>{item}</button>)}
          </div>
          <div className="option-title">SIZE　<span className="muted">{size}</span></div>
          <div className="options">
            {product.sizes.map((item) => <button key={item} disabled={unavailable(color, item)} className={`option ${size === item ? "active" : ""}`} onClick={() => setSize(item)}>{item}</button>)}
          </div>
          <button className="button group" disabled={unavailable(color, size)} style={{ width: "100%", marginTop: 27, opacity: unavailable(color, size) ? 0.45 : 1 }} onClick={() => add(product.id, color, size)}>
            {unavailable(color, size) ? "SOLD OUT" : "장바구니에 담기"}　<span className="arrow-nudge inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
          </button>
          <p className="muted" style={{ fontSize: 11, marginTop: 13 }}>50,000원 이상 무료 배송 · 7일 이내 교환/반품</p>

          <div style={{ borderTop: "1px solid var(--line)", paddingTop: 23, marginTop: 34 }}>
            <span className="eyebrow">COMPLETE THE LAYER</span>
            <p style={{ fontSize: 13 }}>함께 입기 좋은 다른 겹</p>
            <div className="product-grid" style={{ gridTemplateColumns: "repeat(2,1fr)" }}>
              {products.filter((item) => item.layer !== product.layer && item.layer !== "acc").slice(0, 2).map((item) => <ProductCard key={item.id} product={item} />)}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
