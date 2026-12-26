import { products, type Product } from "@/data/products";

/** Picks one item from each required layer; preferred products can never cross layer boundaries. */
export function getLayeredLook(sceneId: string, temperature: number): [Product, Product, Product] {
  const choose = (layer: Product["layer"], preferredId: string): Product =>
    products.find((product) => product.layer === layer && product.id === preferredId) ??
    products.find((product) => product.layer === layer)!;

  const isWetOrWindy = sceneId === "rain" || sceneId === "wind";
  return [
    choose("outer", isWetOrWindy ? "wind-shell" : "cotton-trench"),
    choose("inner", temperature < 12 ? "merino-knit" : "heavy-tee"),
    choose("bottom", sceneId === "rain" ? "nylon-pants" : "wool-slacks"),
  ];
}
