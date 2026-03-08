import { Response, Request } from "express";
import { prisma } from "../prisma/client";

export const addStock = async (req:Request, res:Response, next:any) => {
    const { update } = req.body
    try {
        await prisma.$transaction(async (tx) => {
            for(const item of update) {
                if(item.amount <= 0){
                    return res.status(500).json({message: "Jumlah tidak boleh negatif"})
                }

                const product = await tx.stock.findFirst({
                    where: {
                        productId: Number(item.productId),
                        supplierId: Number(item.supplierId)
                    }
                });

                if (!product) {
                    return res.status(500).json({message: `Produk ID ${item.productId} tidak terdaftar untuk Supplier ID ${item.suplierId}`});
                }

                await tx.stock.update({
                    where: { id: product.id },
                    data: { quantity: { increment: Number(item.amount) } }
                });
            }
        })
        
        res.status(201).json("Update berhasil")
    } catch (error) {
        res.status(500).json("Internal server error")
    }
}