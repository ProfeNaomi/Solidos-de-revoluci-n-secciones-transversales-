export interface Example {
  id: string;
  name: string;
  description: string;
  formula: string;
  integral: string;
  f: (x: number) => number;
  domain: [number, number];
}

export const examples: Example[] = [
  {
    id: 'cylinder',
    name: 'Cilindro',
    description: 'Revolución de una línea horizontal plana.',
    formula: 'f(x) = 2',
    integral: '\\int_{0}^{5} \\pi (2)^2 dx',
    f: (x) => 2,
    domain: [0, 5],
  },
  {
    id: 'cone',
    name: 'Cono',
    description: 'Revolución de una línea recta que pasa por el origen.',
    formula: 'f(x) = x',
    integral: '\\int_{0}^{4} \\pi (x)^2 dx',
    f: (x) => x,
    domain: [0, 4],
  },
  {
    id: 'sphere',
    name: 'Esfera',
    description: 'Revolución de una semicircunferencia.',
    formula: 'f(x) = \\sqrt{9 - x^2}',
    integral: '\\int_{-3}^{3} \\pi (9 - x^2) dx',
    f: (x) => Math.sqrt(Math.max(0, 9 - x * x)),
    domain: [-3, 3],
  },
  {
    id: 'paraboloid',
    name: 'Paraboloide',
    description: 'Revolución de una función raíz cuadrada.',
    formula: 'f(x) = \\sqrt{x}',
    integral: '\\int_{0}^{4} \\pi (\\sqrt{x})^2 dx',
    f: (x) => Math.sqrt(Math.max(0, x)),
    domain: [0, 4],
  },
  {
    id: 'gabriel',
    name: 'Trompeta de Gabriel',
    description: 'Revolución de la función inversa. Área infinita, volumen finito.',
    formula: 'f(x) = 1/x',
    integral: '\\int_{1}^{5} \\pi \\left(\\frac{1}{x}\\right)^2 dx',
    f: (x) => 1 / x,
    domain: [1, 5],
  },
  {
    id: 'sine',
    name: 'Onda (Seno)',
    description: 'Revolución de un arco de la función seno.',
    formula: 'f(x) = \\sin(x)',
    integral: '\\int_{0}^{\\pi} \\pi (\\sin(x))^2 dx',
    f: (x) => Math.sin(x),
    domain: [0, Math.PI],
  },
  {
    id: 'exponential',
    name: 'Campana Exponencial',
    description: 'Revolución de una función exponencial.',
    formula: 'f(x) = e^{x/2}',
    integral: '\\int_{0}^{3} \\pi (e^{x/2})^2 dx',
    f: (x) => Math.exp(x / 2),
    domain: [0, 3],
  }
];
