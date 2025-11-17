import { Router } from "express";
import { VeicoliController } from "../controllers/VeicoliController";

const router = Router();

/**
 * @openapi
 * /veicoli:
 *   get:
 *     summary: Ottiene tutti i veicoli
 *     tags:
 *       - Veicoli
 *     responses:
 *       '200':
 *         description: Lista di tutti i veicoli
 */
router.get("/", VeicoliController.getAll);

/**
 * @openapi
 * /veicoli/{id}:
 *   get:
 *     summary: Ottiene un veicolo tramite ID
 *     tags:
 *       - Veicoli
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Veicolo trovato
 *       '404':
 *         description: Veicolo non trovato
 */
router.get("/:id", VeicoliController.getById);

/**
 * @openapi
 * /veicoli/{id}/acquista:
 *   post:
 *     summary: Acquista un veicolo
 *     tags:
 *       - Veicoli
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               buyerName:
 *                 type: string
 *                 example: "Giuseppe"
 *     responses:
 *       '200':
 *         description: Acquisto completato
 *       '400':
 *         description: Nessuna copia disponibile
 *       '404':
 *         description: Veicolo non trovato
 */
router.post("/:id/acquista", VeicoliController.acquista);

/**
 * @openapi
 * /veicoli/{id}/noleggia:
 *   post:
 *     summary: Noleggia un veicolo
 *     tags:
 *       - Veicoli
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               cf:
 *                 type: string
 *                 example: "RSSGPP96A01H501X"
 *               nome:
 *                 type: string
 *                 example: "Giuseppe"
 *     responses:
 *       '200':
 *         description: Noleggio effettuato
 *       '400':
 *         description: Nessuna copia disponibile o CF mancante
 *       '404':
 *         description: Veicolo non trovato
 */
router.post("/:id/noleggia", VeicoliController.noleggia);

/**
 * @openapi
 * /veicoli/{id}/restituisci:
 *   post:
 *     summary: Restituisce un veicolo noleggiato
 *     tags:
 *       - Veicoli
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               cf:
 *                 type: string
 *                 example: "RSSGPP96A01H501X"
 *     responses:
 *       '200':
 *         description: Restituzione completata
 *       '400':
 *         description: CF mancante o noleggio non trovato
 *       '404':
 *         description: Veicolo non trovato
 */
router.post("/:id/restituisci", VeicoliController.restituisci);

export default router;
