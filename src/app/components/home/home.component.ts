import { Component, Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { CommonModule, NgClass, NgFor } from '@angular/common';

// Pipe de segurança obrigatório para usar iframes do YouTube
@Pipe({
  name: 'safeUrl',
  standalone: true
})
export class SafeUrlPipe implements PipeTransform {
  constructor(private sanitizer: DomSanitizer) {}

  transform(url: string): SafeResourceUrl {
    // É necessário confiar na URL para incorporação segura (iframe)
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}

@Component({
  selector: 'app-home', // <--- ALTERADO AQUI
  standalone: true,
  imports: [CommonModule, NgFor, NgClass, SafeUrlPipe],
  templateUrl: './home.component.html', // <--- ALTERADO AQUI
  styleUrls: ['./home.component.scss'] // <--- ALTERADO AQUI
})
export class HomeComponent { // <--- ALTERADO AQUI
  // 1. Cabeçalho
  tituloPrincipal = 'LoRaWAN: A Conexão IoT que Vence a Distância';
  slogan = 'Anos de Bateria. Quilômetros de Alcance. Baixo Consumo.';
  bannerUrl = 'assets/img/lorawan-banner.jpg'; // **[SUBSTITUIR]** URL da imagem de fundo (ex: paisagem com torre de rádio)

  // 3. Ficha Técnica
  caracteristicas = [
    { nome: 'Alcance', valor: 'Até 5 km (Urbano) / 15+ km (Rural)', icon: 'fa-location-dot' },
    { nome: 'Consumo de Energia', valor: 'Ultrabaixo (Bateria dura anos)', icon: 'fa-battery-full' },
    { nome: 'Largura de Banda (Volume de Dados)', valor: 'Muito Baixa (0.3 a 50 kbps)', icon: 'fa-signal' }
  ];

  // 4. Casos de Sucesso
  casosDeSucesso = [
    {
      titulo: 'Monitoramento no Agronegócio',
      descricao: 'Sensores de umidade do solo, temperatura e nível de reservatórios são espalhados por vastas fazendas. O LoRaWAN envia pequenos pacotes de dados a longas distâncias, otimizando a irrigação e o uso de fertilizantes sem a necessidade de recarga constante.',
      midiaUrl: '/assets/LoRa-Fazendas-SLP.jpg', // **[SUBSTITUIR]** URL da imagem/GIF (ex: sensor em campo)
      alt: 'Monitoramento de lavoura por sensores LoRaWAN'
    },
    {
      titulo: 'Rastreamento de Ativos em Logística',
      descricao: 'Containers, paletes ou veículos em movimento são rastreados por longas rotas terrestres ou marítimas. O baixo consumo de energia garante que o rastreador funcione por meses sem intervenção, e o longo alcance permite a comunicação em áreas de baixa cobertura celular.',
      midiaUrl: 'assets/img/case-logistica.jpg', // **[SUBSTITUIR]** URL da imagem (ex: rastreador em container)
      alt: 'Rastreamento de ativos com tecnologia LoRaWAN'
    }
  ];

  // 6. Vídeo
  // Vídeo de exemplo sobre LoRaWAN e aplicações IoT (em português)
  videoId = '8bjt4tLG19I'; // **[SUBSTITUIR]** ID do vídeo do YouTube (ex: após "v=")
  videoUrl = `https://youtu.be/00vOJhq6SMs?si=Bq7T2BG0DgszfIRs${this.videoId}`;
}