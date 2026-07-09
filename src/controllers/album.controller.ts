import { type Request, type Response } from "express";
import prisma from "../database/prisma.js";

export const crearAlbum = async (req: Request, res: Response) => {
    const { titulo, artista, anio,genero } = req.body;
    try {
        const nuevoAlbum = await prisma.album.create({
            data: {
                titulo, artista, anio, genero
            }
        });

        res.status(201).json(nuevoAlbum)

    } catch (error) {
        res.status(500).json({ error: "Error al crear album" })
    }
};

export const obetenerAlbumes = async (req: Request, res: Response) => {
    try {
        const albumes = await prisma.album.findMany();
        res.json(albumes);
    } catch (error) {
        res.status(500).json({ error: "Error al objetener albumes" })
    }
};

export const obetenerAlbumId = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const albumes = await prisma.album.findMany({
            where: {id: Number(id)}
        });

        if(albumes.length > 0){
            res.json(albumes);
        }else{
            res.status(404).json({ error: "No existe el Álbum" })
        }

        
    } catch (error) {
        res.status(500).json({ error: "Error al objetener albumes" })
    }
};

export const actualizarAlbum = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { titulo, artista, anio } = req.body;

    try {
        const albumActualizado = await prisma.album.update({
            where: { id: Number(id) },
            data: { titulo, artista, anio }
        });

        res.status(201).json(albumActualizado)

    } catch (error) {
        res.status(404).json({ error: "Álbum no encontrado" })
    }
};

export const eliminarAlbum = async (req: Request, res: Response)=>{
    const { id } = req.params;

    try {
        await prisma.album.delete({
            where: { id: Number(id) }
        });

        res.json({Exito: "Álbum eliminado"})

    } catch (error) {
        res.status(404).json({ error: "Álbum no encontrado" })
    }
};