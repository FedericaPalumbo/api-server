import { Request, Response, NextFunction } from 'express';
import { cart } from '../../cart-data';

export const list = (req: Request, res: Response) => {
  console.log(req.query);
  let limit = Number.MAX_VALUE;
  if (req.query.limit) {
    limit = parseInt(req.query.limit as string);
  }

  let results = cart.slice(0, limit);
  res.json(results);
}

export const detail = (req: Request, res: Response, next: NextFunction) => {
  console.log(req.params);
  const id = parseInt(req.params.id as string);
  const item = cart[id];
  if (!item) {
    res.status(404);
    res.send();
    return;
  }

  res.json(item);
}

export const add = (req: Request, res: Response, next: NextFunction) => {
  console.log(req.body);
  const newItem = req.body;

  cart.push(newItem);

  res.json(newItem);
}

//PUT (aggiornare la quantità di un articolo dentro il carello)
export const updateQuantity = (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const { quantity } = req.body;

  // controllo se l'articolo esiste
  const item = cart[id];
  if (!item) {
    res.status(404).json({ message: 'Item not found' });
    return;
  }

  // controllo quantità valida
  if (typeof quantity !== 'number' || quantity < 1) {
    res.status(400).json({ message: 'Invalid quantity' });
    return;
  }

  // aggiorno la quantità
  item.quantity = quantity;

  res.json(item);
};


//DELETE (eliminare un articolo da un carello)
export const remove = (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);

  const item = cart[id];
  if (!item) {
    res.status(404).json({ message: "Item not found" });
    return;
  }

  cart.splice(id, 1);

  res.status(204).send();
};

//GET (prendere i dettagli di un prodotto)
export const dettagli = (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);

  const product = cart[id];
  if (!product) {
    res.status(404).json({ message: "Product not found" });
    return;
  }

  res.json(product);
};