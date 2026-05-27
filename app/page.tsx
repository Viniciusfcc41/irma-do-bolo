import Navbar from "./components/Navbar";
import Slider from "./components/Slider";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { Playfair_Display } from "next/font/google";

const playFairFont = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"]
});

export default function Home(){
     return (
    <div className="flex flex-col overflow-x-hidden w-full text-center box-border">
      <Navbar/>
      
      {/* sseção principal que segura titulo, botão e slider de bolos */}
      <section className=" h-[86vh] box-border flex items-center w-full mt-[10vh] shadow-[0_5px_60px_rgba(251,230,234,0.8)]">
        {/* div que segura titulo e botões */}
        <div className="bg-gradient-to-br from-[#f8c0ca]  to-[#fdfbfc]  text-left h-full w-2/5 flex flex-col items-start justify-center p-6 pl-12 gap-10">
          <h1 className={`text-9xl ${playFairFont.className} font-black text-[#512F22]`}>A irmã <br/> <span className="text-[#f8698d]">do bolo</span></h1>
          <h2 className="text-2xl text-shadow-xs text-gray-400 font-normal">Os melhores sabores & lanches caseiros, feitos com ingredientes selecionados e muito carinho &lt;3</h2>
          {/* div que segura botões */}
          <div className="flex gap-4">
            <button className="bg-[#f8698d] text-white rounded-full px-8 py-3 cursor-pointer text-xl duration-500 hover:bg-[#ff3769]">Reserve seu pedido!</button>
            <button className="bg-transparent text-[#f8698d] rounded-full px-13 py-3 cursor-pointer text-xl duration-500 border-2 border-[#f8698d] hover:bg-[#ff3769] hover:border-[#ff3769] hover:text-white box-border flex gap-2 items-center justify-center">Ver produtos <FaArrowRightLong className="top-0.5 relative" size={20}/></button>
          </div>
        </div>

        {/* div que segura o slider */}
        <div className="h-full w-3/5">
          <Slider/>
        </div>
      </section>


      {/* seção de contato */}
      <section className="w-full box-border flex flex-col p-6 gap-3 border-gray-300">
        <h3 className="text-3xl font-bold text-gray-800">CONTATO</h3>
        
         {/* div que segura o o numero e redes sociais */}
        <div className="text-gray-700 flex items-center py-5 justify-around border-b-[1px] border-b-gray-200 border-transparent">

           {/* numero */}
          <a href="tel:+558398729-6435" className="hover:text-[#ff3769] duration-200 cursor-pointer">
            <p className="flex gap-2 items-center justify-center text-3xl font-semibold "><FaPhoneAlt className="self-end "/>(83) 98729-6435</p>
          </a>

           {/* redes sociais */}
          <div className="flex px-8 gap-5 items-center justify-around">

             {/* instagram*/}
            <div className="flex items-center justify-center py-4 px-5 bg-[#FEE2EB] hover:bg-[#FFCCD3] rounded-xl hover:scale-110 duration-200 cursor-pointer">
             <img src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" className="w-auto h-[70px]"/>
            </div>

            {/* whatsapp*/}
            <div className="flex items-center justify-center py-3 px-4 bg-[#FEE2EB] hover:bg-[#FFCCD3] rounded-xl hover:scale-110 duration-200 cursor-pointer">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/WhatsApp_icon.png" className="w-auto h-[80px]"/>
            </div>
          </div>
        </div>

        {/* div que segura o telefone e botão pra registrar número */}
        <div className="flex flex-col items-center justify-around w-full gap-3 box-border">
          <h3 className="text-3xl font-bold text-gray-800">SEJA O PRIMEIRO A SABER!</h3>
          <p className="text-xl font-semibold text-gray-700">Insira seus dados de contato para ser notificado via<span className="text-[#25D366]"> Whatsapp </span>quando meus lanches estiverem disponíveis a venda.</p>

          <div className="flex w-full items-center justify-around px-6">
            <img src="./produtos_sombra.png" className="w-auto h-[400px] " />
            <form className="flex flex-col w-2/5 border-1 rounded-lg box-border px-6 py-12 gap-6">
              <input type="text" id="nome" placeholder="Nome" className="box-border focus:outline-none  not-placeholder-shown:border-[#FFCCD3] focus:not-placeholder-shown:border-[#fcb5bf] pl-2 py-2 border-0 border-b-2   border-gray-400" required/>
              <input type="tel" id="telefone" placeholder="Telefone" className="box-border focus:outline-none  not-placeholder-shown:border-[#FFCCD3] focus:not-placeholder-shown:border-[#fcb5bf] pl-2 py-2 border-0 border-b-2   border-gray-400" required />
              <input type="text" id="local" placeholder="Local de entrega. Ex.: Shopping Tambiá" className="box-border focus:outline-none  not-placeholder-shown:border-[#FFCCD3] focus:not-placeholder-shown:border-[#fcb5bf] pl-2 py-2 border-0 border-b-2   border-gray-400" required/>
              <button className="bg-[#25D366] flex items-center justify-center gap-2 text-white rounded-full px-8 py-3 cursor-pointer text-2xl duration-500 hover:bg-[#16be54]">Cadastrar número <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/WhatsApp_icon.png" className="w-auto h-[30px]"/></button>

            </form>
          </div>

          
        </div>
       </section>

<div className="bg-[#ffccd3] py-6
  [mask-image:radial-gradient(circle_clamp(12px,3vw,30px)_at_clamp(12px,3vw,30px)_0,transparent_calc(clamp(12px,3vw,30px)-1px),black_clamp(12px,3vw,30px))]
  [mask-size:clamp(24px,6vw,60px)_100%]"
></div>

      {/* seção produtos*/}
      <section className="w-full p-1 sm:p-6 flex flex-col gap-2 justify-around items-center bg-[#FFCCD3]">
        <h3 className="text-3xl font-bold text-[#ff3769]">OS MEUS PRODUTOS</h3>
        <p className="text-xl font-bold text-[#ff3769]">Uma variedade de opções para todos os gostos!</p>

        {/*Container que segura os produtos em si*/}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-1 sm:p-6 text-center border-t-[1px] border-t-white border-transparent">

          {/*Produto*/}
          <div className="bg-white rounded-xl overflow-hidden shadow-md hover:scale-102 duration-200 cursor-pointer hover:shadow-xl group">
            <img src="/baunilha.jpg" loading="lazy" className="w-full sm:aspect-[1/1] object-cover" />
            <div className="p-4">
              <h4 className="text-xl font-bold text-gray-800 duration-200 group-hover:text-[#ff3769]">Bolos</h4>
              <p className="text-gray-400 duration-200 group-hover:text-gray-600">Caseiros e deliciosos</p>
            </div>
          </div>

          {/*Produto*/}
          <div className="bg-white rounded-xl overflow-hidden shadow-md hover:scale-102 duration-200 cursor-pointer hover:shadow-xl group">
            <img src="/sanduiche.jpg" loading="lazy" className="w-full aspect-[3/3] object-cover" />
            <div className="p-4">
              <h4 className="text-xl font-bold text-gray-800 duration-200 group-hover:text-[#ff3769]">Salgados</h4>
              <p className="text-gray-400 duration-200 group-hover:text-gray-600">Frescos e saborosos</p>
            </div>
          </div>

          {/*Produto*/}
          <div className="bg-white rounded-xl overflow-hidden shadow-md hover:scale-102 duration-200 cursor-pointer hover:shadow-xl group">
            <img src="/pudim.png" loading="lazy" className="w-full aspect-[3/3] object-cover" />
            <div className="p-4">
              <h4 className="text-xl font-bold text-gray-800 duration-200 group-hover:text-[#ff3769]">Sobremesas</h4>
              <p className="text-gray-400 duration-200 group-hover:text-gray-600">Doces especiais</p>
            </div>
          </div>

          {/*Produto*/}
          <div className="bg-white rounded-xl overflow-hidden shadow-md hover:scale-102 duration-200 cursor-pointer hover:shadow-xl group">
            <img src="/docinhoLeite.png" loading="lazy" className="w-full aspect-[3/3] object-cover" />
            <div className="p-4">
              <h4 className="text-xl font-bold text-gray-800 duration-200 group-hover:text-[#ff3769]">Docinhos</h4>
              <p className="text-gray-400 duration-200 group-hover:text-gray-600">Macios que derretem na boca</p>
            </div>
          </div>
        </div>

        <button className="bg-[#f8698d] text-white rounded-full px-18 py-3 cursor-pointer text-xl duration-500   hover:bg-[#ff3769]  box-border flex gap-2 items-center justify-center">Ver todos os produtos <FaArrowRightLong className="top-0.5 relative" size={20}/></button>
      </section>

      {/*seção comprar ao vivo  */}
      <section>

      </section>
   


    </div>
     );
}