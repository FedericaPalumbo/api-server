import { Router } from "express";
import { add, detail, list, updateQuantity, remove, dettagli } from "./cart-item.controller";

const router = Router();

router.get('/', list);
router.get('/:id', detail);
router.post('/', add);

// nuova rotta per cambiare la quantità
router.put('/:id/quantity', updateQuantity);

// DELETE (eliminare un articolo dal carrello)
router.delete("/:id/remove", remove);

// GET (prendere i dettagli di un prodotto)
router.get("/:id/dettagli", dettagli);

export default router;
