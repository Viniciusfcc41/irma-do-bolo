import Navbar from "../components/Navbar"
import ProdutoCardPequeno from "../components/ProdutoCardPequeno"

export default function Produtos() {
    return(
        <div className="flex flex-col overflow-x-hidden w-full text-center box-border">
            <Navbar/>
            <section className="mt-[10vh]">
                <h1>Produtos</h1>

                <ProdutoCardPequeno/>
            </section>
            
        </div>
    )
}