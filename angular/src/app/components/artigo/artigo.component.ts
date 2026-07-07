import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-artigo',
  standalone: true,
  template: `
     <article class="card">

            <img src=../../../assets/imagens/gpu.jpg" alt="Hardware poderoso">

            <h2>RTX TOP</h2>

            <p>Máximo desempenho para jogos e renderização.</p>

            <a href="LINK_DA_LOJA">
                Comprar
            </a>

        </article>
  `,
  styles: [
   
  ],
})
export class ArtigoComponent {
  
}
