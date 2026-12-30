import { AnimalPrint } from "./AnimalPrint";

/**
 * Дорожка кошачьих следов при первом открытии сайта за визит.
 * Исчезает сама через CSS (styles.css, .preloader), поэтому не может «зависнуть».
 */
export function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      {[0, 1, 2, 3].map((step) => (
        <AnimalPrint key={step} animal="cat" />
      ))}
    </div>
  );
}

/** Запоминает визит до отрисовки страницы: при смене языка прелоадера уже нет. */
export const preloaderScript = `try{if(sessionStorage.getItem("visited"))document.documentElement.dataset.visited="";sessionStorage.setItem("visited","1")}catch(e){}`;
