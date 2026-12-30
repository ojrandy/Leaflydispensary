// Sample data for development only. Replace with the client's products.
import "dotenv/config";
import { db } from "../src/lib/db";

const categories = ["Sample Category A", "Sample Category B", "Sample Category C"];

async function main() {
  for (const [position, name] of categories.entries()) {
    const slug = name.toLowerCase().replaceAll(" ", "-");
    const category = await db.category.upsert({
      where: { slug },
      update: {},
      create: { name, slug, position },
    });

    for (let i = 1; i <= 4; i++) {
      await db.product.upsert({
        where: { slug: `${slug}-product-${i}` },
        update: {},
        create: {
          categoryId: category.id,
          name: `Sample Product ${position + 1}.${i}`,
          slug: `${slug}-product-${i}`,
          description: "Placeholder description.",
          price: 1000 * i,
          stock: 10,
          featured: i === 1,
        },
      });
    }
  }
}

main().finally(() => db.$disconnect());
