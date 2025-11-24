import Carrusel from "./Carrusel"
import CardsSection from "./CardsSection"
import { gorrasPopulares, gorrasStock, ofertas } from "./data/dataGorras.js"
export default function Home () {
    return (
        <>
            <main>
                <Carrusel />
                <CardsSection titulo="Nuestras Gorras Más Populares" items={gorrasPopulares} />
                <CardsSection titulo="Gorras en Stock" items={gorrasStock} />
                <CardsSection titulo="Ofertas" items={ofertas} />
            </main>
        </>
    )
}