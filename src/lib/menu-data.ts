import croissant from "@/assets/croissant.jpg";
import sourdough from "@/assets/sourdough.jpg";
import chocolateCake from "@/assets/chocolate-cake.jpg";
import cinnamonRoll from "@/assets/cinnamon-roll.jpg";
import muffin from "@/assets/muffin.jpg";
import macarons from "@/assets/macarons.jpg";
import tiramisu from "@/assets/tiramisu.jpg";
import cookies from "@/assets/cookies.jpg";

export type MenuCategory = "Pastries" | "Breads" | "Cakes" | "Desserts" | "Cookies";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  badge?: string;
}

export const MENU: MenuItem[] = [
  { id: "croissant", name: "Butter Croissant", description: "Flaky, buttery layers baked to golden perfection.", price: 3.5, category: "Pastries", image: croissant, badge: "Signature" },
  { id: "cinnamon", name: "Cinnamon Roll", description: "Warm swirls of cinnamon topped with vanilla glaze.", price: 4.25, category: "Pastries", badge: "Bestseller", image: cinnamonRoll },
  { id: "sourdough", name: "Artisan Sourdough", description: "Crusty crust, tangy crumb, fermented 24 hours.", price: 7.0, category: "Breads", image: sourdough },
  { id: "muffin", name: "Blueberry Muffin", description: "Loaded with wild blueberries and a crumb top.", price: 3.75, category: "Pastries", image: muffin },
  { id: "cake", name: "Chocolate Truffle Cake", description: "Rich Belgian chocolate, silky ganache glaze.", price: 6.5, category: "Cakes", badge: "New", image: chocolateCake },
  { id: "macarons", name: "French Macarons (6)", description: "Assorted caramel, vanilla, hazelnut & mocha.", price: 12.0, category: "Desserts", image: macarons },
  { id: "tiramisu", name: "Classic Tiramisu", description: "Espresso-soaked ladyfingers, mascarpone cream.", price: 6.0, category: "Desserts", image: tiramisu },
  { id: "cookies", name: "Choc-Chip Cookies (4)", description: "Gooey centers, crisp edges, dark chocolate chunks.", price: 5.5, category: "Cookies", badge: "Fresh", image: cookies },
];

export const CATEGORIES: ("All" | MenuCategory)[] = ["All", "Pastries", "Breads", "Cakes", "Desserts", "Cookies"];
