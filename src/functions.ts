export type { DropSpinnerOptions } from './types';
import { DropSpinnerOptions } from './types';

/**
 * Selecciona aleatoriamente un elemento y ejecuta el callback si existe.
 * @param options Opciones para el drop spinner
 * @returns El elemento seleccionado
 */
export function dropSpinner(options: DropSpinnerOptions): string {
    const { items, onPick } = options;
    if (!items || items.length === 0) {
        throw new Error('No items provided to dropSpinner');
    }
    const idx = Math.floor(Math.random() * items.length);
    const selected = items[idx];
    if (typeof onPick === 'function') {
        onPick(selected);
    }
    return selected;
}