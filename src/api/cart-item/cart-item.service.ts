import { cart } from '../../cart-data';

export function getById(id:string) {
const item= cart.find(element => element.id === id);

return item ?? null;

}