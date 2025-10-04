export interface DropSpinnerOptions {
	/**
	 * Lista de elementos a elegir (pueden ser strings o URLs de imágenes)
	 */
	items: string[];
	/**
	 * Velocidad de la animación en milisegundos (por defecto 1000)
	 */
	animationSpeed?: number;
	/**
	 * Tamaño del círculo en píxeles (por defecto 200)
	 */
	circleSize?: number;
	/**
	 * Callback opcional que se llama cuando se selecciona un elemento
	 */
	onPick?: (item: string) => void;
}