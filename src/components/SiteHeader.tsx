"use client";

import Link from "next/link";
import { products } from "@/data/products";
import { useCart } from "@/lib/cartStore";

export function SiteHeader() {
  const cart = useCart((state) => state.cart);
  const drawerOpen = useCart((state) => state.drawerOpen);
  const openDrawer = useCart((state) => state.openDrawer);
  const closeDrawer = useCart((state) => state.closeDrawer);
  const remove = useCart((state) => state.remove);
  const change = useCart((state) => state.quantity);
  const quantity = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + (products.find((product) => product.id === item.productId)?.price ?? 0) * item.quantity, 0);
  const hasSet = (["outer", "inner", "bottom"] as const).every((layer) =>
    cart.some((item) => products.find((product) => product.id === item.productId)?.layer === layer));
  const total = subtotal - (hasSet ? Math.round(subtotal * 0.1) : 0);

  return (
    <>
      <header className="header">
        <div className="wrap headerin">
          <Link className="logo wordmark" href="/" aria-label="GYEOP. 홈">GYEOP.</Link>
          <nav className="nav">
            <Link href="/shop">SHOP</Link>
            <Link href="/#lookbook">LOOKBOOK</Link>
            <Link href="/admin">ADMIN</Link>
            <button className="cart-trigger" onClick={openDrawer}>BAG ({quantity.toString().padStart(2, "0")})</button>
          </nav>
        </div>
      </header>

      {drawerOpen && (
        <div className="drawer-back" onClick={closeDrawer}>
          <aside className="drawer" onClick={(event) => event.stopPropagation()}>
            <div className="drawer-head">
              <span className="eyebrow">YOUR LAYERS · {quantity} ITEMS</span>
              <button className="icon-button" onClick={closeDrawer} aria-label="장바구니 닫기">×</button>
            </div>
            {cart.length === 0 ? (
              <p className="muted" style={{ padding: "35px 0" }}>아직 담긴 아이템이 없습니다.</p>
            ) : cart.map((line, index) => {
              const product = products.find((item) => item.id === line.productId)!;
              return (
                <div className="drawer-line" key={`${line.productId}-${line.color}-${line.size}-${index}`}>
                  <div className="drawer-art" style={{ background: product.tone }} />
                  <div style={{ flex: 1 }}>
                    <div>{product.name}</div>
                    <small className="muted">{line.color} · {line.size}</small>
                    <div className="qty">
                      <button onClick={() => change(product.id, line.color, line.size, -1)} aria-label="수량 줄이기">−</button>
                      {line.quantity}
                      <button onClick={() => change(product.id, line.color, line.size, 1)} aria-label="수량 늘리기">+</button>
                      <button className="icon-button" style={{ marginLeft: "auto" }} onClick={() => remove(product.id, line.color, line.size)} aria-label="상품 삭제">×</button>
                    </div>
                  </div>
                  <span>{(product.price * line.quantity).toLocaleString()}원</span>
                </div>
              );
            })}
            <div className="drawer-total">
              <div className="summary-row"><span>상품 금액</span><span>{subtotal.toLocaleString()}원</span></div>
              {hasSet && <div className="summary-row" style={{ color: "var(--accent)" }}><span>레이어 세트 할인 10%</span><span>−{Math.round(subtotal * 0.1).toLocaleString()}원</span></div>}
              <div className="summary-row"><strong>합계</strong><strong>{total.toLocaleString()}원</strong></div>
              <Link className="button" style={{ width: "100%", marginTop: 14 }} href="/cart" onClick={closeDrawer}>장바구니 보기 →</Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
