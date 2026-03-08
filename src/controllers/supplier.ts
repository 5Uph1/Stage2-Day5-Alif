import { Request, Response } from "express";
import { prisma } from "../prisma/client";
import bcrypt from "bcrypt";
import { signToken } from "../utils/jwt";

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ message: "Email dan password wajib diisi" });
      return;
    }

    const existingSupplier = await prisma.supplier.findUnique({
      where: { email }
    });

    if (existingSupplier) {
      res.status(400).json({ message: "Email sudah terdaftar" });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const supplier = await prisma.supplier.create({
      data: {
        name,
        email,
        password: hashedPassword
      }
    });

    const token = signToken({
      id: supplier.id,
      name: supplier.name
    });

    res.status(201).json({
      message: "Register berhasil"
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ message: "Email dan password wajib diisi" });
      return;
    }

    const supplier = await prisma.supplier.findUnique({
      where: { email }
    });

    if (!supplier) {
      res.status(401).json({ message: "Email atau Password anda salah" });
      return;
    }

    const isValid = await bcrypt.compare(password, supplier.password);

    if (!isValid) {
      res.status(401).json({ message: "Email atau Password anda salah" });
      return;
    }

    const token = signToken({
      id: supplier.id,
      name: supplier.name
    });

    res.json({
      message: "Login berhasil",
      token
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }

};

export const products = async (req:Request, res:Response) => {
    // Ambil id supplier yang login
    const supplierId = (req as any).supplier.id;

    try {
        // Ambil product yang di suply oleh supplier yang login
        // Ambil dari data stock
        const supplierStock = await prisma.stock.findMany({
            where: { supplierId: supplierId}
        })

        if(!supplierStock) {
            return res.status(400).json({ message: "Produk tidak tersedia"})
        }

        const productsId = supplierStock.map(item => item.productId)

        const produk = await prisma.product.findMany({
            where: { id: { in: productsId} },
            orderBy: {
                id: "asc"
            }
        })

        res.status(200).json({
            data: produk
        })
    } catch (error) {
        res.status(500).json({ error : "server intenal error"})
    }
}

export const addProduct = async (req:Request, res:Response) => {
  const supplierId = (req as any).supplier.id;

  const { quantity, productName, price } = req.body;

  try {
    const result = prisma.$transaction(async (tx) => {
      const product = await tx.product.create({
        data: {
          name: productName,
          price: price
        }
      })

      const stock = await tx.stock.create({
        data: {
          productId: product.id,
          supplierId: supplierId,
          quantity: quantity
        }
      })

      return { product, stock }
    })

    res.status(201).json({ 
      message: "Product berhasil ditambahkan",
      data: result
    })
  } catch (error) {
    res.status(500).json("internal server error")
  }
}