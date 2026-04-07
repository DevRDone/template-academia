import { Cabecalho } from './componentes/secoes/Cabecalho';
import { Hero } from './componentes/secoes/Hero';
import { Sobre } from './componentes/secoes/Sobre';
import { Diferenciais } from './componentes/secoes/Diferenciais';
import { Modalidades } from './componentes/secoes/Modalidades';
import { Unidades } from './componentes/secoes/Unidades';
import { Depoimentos } from './componentes/secoes/Depoimentos';
import { FAQ } from './componentes/secoes/FAQ';
import { Rodape } from './componentes/secoes/Rodape';

function App() {
  return (
    <div className="min-h-screen bg-dark-bg text-white font-sans selection:bg-accent selection:text-black">
      <Cabecalho />
      
      <main>
        <Hero />
        <Sobre />
        <Diferenciais />
        <Modalidades />
        <Unidades />
        <Depoimentos />
        <FAQ />
      </main>

      <Rodape />
    </div>
  );
}

export default App;
