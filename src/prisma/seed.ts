import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {

    // create Users
    // const user = await prisma.user.createMany({
    //     data:[
    //         {name: "Nadi", email:"nadi@gmail.com"},
    //         {name: "David", email:"david@gmail.com"},
    //         {name: "Fanny", email:"fanny@gmail.com"},
    //     ]
    // });

    // create Supliers
    // const suplier = await prisma.suplier.createMany({
    //     data:[
    //         {name: "Suplier 1"},
    //         {name: "Suplier 2"},
    //         {name: "Suplier 3"},
    //     ]
    // });

    // create Products
    const products = await prisma.product.createMany({
        data:[
            {name: "Keyboard", price: 350_000},
            {name: "Mouse", price: 30_000},
            {name: "Monitor", price: 700_000},
            {name: "Laptop", price: 8_050_000},
        ]
    });

    // create Stock
    const stock = await prisma.stock.createMany({
        data:[
            {quantity: 14, productId: 1, supplierId:1},
            {quantity: 7, productId: 2, supplierId:2},
            {quantity: 9, productId: 3, supplierId:1},
            {quantity: 4, productId: 4, supplierId:2},
        ]
    });

    // create Orders
    // await prisma.order.createMany({
    //     data:[
    //         {userId:1, productId:1, quantity:2},
    //         {userId:1, productId:2, quantity:1},
    //         {userId:2, productId:3, quantity:1},
    //         {userId:3, productId:4, quantity:4},
    //     ]
    // });
}

main()
    .then(()=>{
        console.log("seeding completed");
    })
    .catch((e)=>{
        console.error(e);
    })
    .finally(async()=>{
        await prisma.$disconnect()
    })