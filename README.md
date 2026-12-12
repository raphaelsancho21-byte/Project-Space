# Project Space

Simulador espacial 2D para navegador. Esta versão inclui uma primeira fatia jogável de carreira: painel da agência, montagem modular por peças, centro de lançamento com controles e telemetria, contratos, pesquisa e salvamento local.

## Executar

Requer Node.js 20+.

```bash
npm install
npm run dev
```

## Build

```bash
npm run typecheck
npm run build
```

## Sistemas implementados nesta versão

- Carreira local persistida no navegador (localStorage).
- Agência, fundos, reputação e lançamentos.
- Construtor de foguetes com catálogo, clique/arrastar e soltar, custos e análise de massa/empuxo.
- Centro de lançamento Canvas 2D, throttle, atitude, pausa, aceleração temporal e telemetria.
- Modelo inicial de voo vertical com gravidade terrestre variável, massa consumida e arrasto atmosférico aproximado.
- Contratos e árvore de pesquisa com custos e desbloqueios.
- Layout responsivo para desktop e mobile.

## Limites conhecidos

Esta é uma primeira versão jogável, não uma simulação aeroespacial validada. A dinâmica de voo atual é deliberadamente simplificada: ainda não há integração orbital completa, aerodinâmica por componente, estágios funcionais, colisão com terreno detalhado, transferência interplanetária ou piloto automático orbital. Esses sistemas exigem validação e serão evoluídos sem apresentar aproximações como física real certificada.
