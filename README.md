# Project Space

Simulador espacial 2D para navegador, com modo carreira, construção modular de foguetes e simulação baseada em física newtoniana.

> Nome e identidade visual ainda provisórios.

## Requisitos

- Node.js 20 ou superior
- npm

## Executar localmente

```bash
npm install
npm run dev
```

## Verificações

```bash
npm run typecheck
npm run build
```

## Direção do projeto

- Renderização 2D lateral com Canvas.
- Carreira com economia, reputação, contratos e pesquisa.
- Construção de foguetes por componentes.
- Controle manual e assistência de voo opcional.
- Simulação física em unidades SI.
- Tempo pausável e acelerável.
- Salvamento local com IndexedDB.

## Arquitetura

- `core/`: ciclo principal, estado, eventos e controle do tempo.
- `physics/`: gravidade, integração numérica e forças.
- `rocket/`: veículos, peças, propulsão e estágios.
- `universe/`: corpos celestes e sistema solar.
- `career/`: economia, contratos, pesquisa e reputação.
- `simulation/`: voo, piloto automático e telemetria.
- `rendering/`: Canvas, câmera e desenho do mundo.
- `storage/`: persistência da carreira.
- `interface/`: telas, componentes e estilos.

## Princípios técnicos

A simulação mantém unidades físicas separadas das coordenadas de tela. A renderização nunca altera o estado físico. O motor deverá evoluir para integração numérica com passo controlado, massa variável, gravitação e forças atmosféricas.
