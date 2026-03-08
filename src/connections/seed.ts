import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.comment.deleteMany();
  await prisma.post.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  // const user = await prisma.user.createMany({
  //   data: [
  //     { name: "David" },
  //     { name: "Yanto" },
  //     { name: "Faris" },
  //   ],
  // });

  const category = await prisma.category.createMany({
    data: [
      { name: "Technology" },
      { name: "Lifestyle" },
    ],
  });

  const post = await prisma.post.createMany({
    data: [
      { title: "Post 1", content: "This is post 1", userId: 1, categoryId: 1 },
      { title: "Post 2", content: "This is post 2", userId: 1, categoryId: 1 },
      { title: "Post 3", content: "This is post 3", userId: 2, categoryId: 2 },
      { title: "Post 4", content: "This is post 4", userId: 3, categoryId: 1 },
      { title: "Post 5", content: "This is post 5", userId: 2, categoryId: 2 },
    ],
  });

  const comment = await prisma.comment.createMany({
    data: [
      { message: "Cool post", postId: 1},
      { message: "Good post", postId: 2},
      { message: "Ugly post", postId: 2},
      { message: "Lazy post", postId: 3},
      { message: "Random post", postId: 3},
    ]
  })
}

main()
  .then(() => {
    console.log("Seeding completed");
  })
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
