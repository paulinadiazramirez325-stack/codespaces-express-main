import prisma from "../prisma.js";

export const createUser = (userData) => {
    return prisma.Usuario.create({data: userData})

}
 export const readUser= ()=>{
    return Prisma.usuarios.findMany();

  }
  export const updateUser = (userId, userData)=>{
    return Prisma.usuarios.update({
        where: {id:userId}
    })
  }


   