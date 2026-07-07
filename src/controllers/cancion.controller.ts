import { type Request, type Response } from "express";
import prisma from "../database/prisma.js";

export const crearCancion = async (req: Request, res: Response) => {
    const { titulo, duracion, albumId } = req.body;
    try {
        const nuevaCancion = await prisma.cancion.create({
            data: {
                titulo, duracion, albumId
            }
        });

        res.status(201).json(nuevaCancion)

    } catch (error) {
        res.status(500).json({ error: "Error al crear canción" })
    }
};

export const obtenerCanciones = async (req: Request, res: Response) => {
    try {
        const cancion = await prisma.cancion.findMany();
        res.json(cancion);
    } catch (error) {
        res.status(500).json({ error: "Error al objetener canciones" })
    }
};

export const actualizarCancion = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { titulo, duracion, albumId } = req.body;

    try {
        const cancionActualizada = await prisma.cancion.update({
            where: { id: Number(id) },
            data: { titulo, duracion, albumId }
        });

        res.status(201).json(cancionActualizada)

    } catch (error) {
        res.status(404).json({ error: "Canción no encontrada" })
    }
};

export const eliminarCancion = async (req: Request, res: Response) => {
    const { id } = req.params;

    try {
        await prisma.cancion.delete({
            where: { id: Number(id) }
        });

        res.json({ Exito: "Canción eliminada" })

    } catch (error) {
        res.status(404).json({ error: "Canción no encontrada" })
    }
};