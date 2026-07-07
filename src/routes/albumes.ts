import { Router } from "express";
import { obetenerAlbumes,crearAlbum,actualizarAlbum,eliminarAlbum } from "../controllers/album.controller.js";

const router = Router();

router.get("/",obetenerAlbumes);
router.post("/",crearAlbum);
router.put("/:id",actualizarAlbum);
router.delete("/:id",eliminarAlbum);

export default router;