const TOTAL_DIAS_RETO = 30;

const BANCO_QUIZZES = [
  {
    dia: 1,
    bloque: "Bloque 1: Límites y Continuidad",
    titulo: "Límites básicos e indeterminaciones",
    tipDelDia: "Recuerda: ante indeterminaciones 0/0 con raíces o polinomios, factoriza o multiplica por el conjugado. ¡Cuidado con √(x²) = |x| cuando x tiende a -∞!",
    preguntas: [
      {
        nivel: "Base (100 pts)",
        puntos: 100,
        enunciado: String.raw`Calcula el siguiente límite: $\lim_{x \to 2} \frac{x^2 - 4}{x^2 - 5x + 6}$`,
        opciones: [String.raw`$-4$`, String.raw`$4$`, String.raw`$0$`, "No existe"],
        correcta: 0,
        explicacion: String.raw`Factorizando: $\frac{(x-2)(x+2)}{(x-2)(x-3)} = \frac{x+2}{x-3}$. En $x=2$ resulta $\frac{4}{-1} = -4$.`
      },
      {
        nivel: "Base (100 pts)",
        puntos: 100,
        enunciado: String.raw`Determina el valor de: $\lim_{x \to 0} \frac{\sin(3x)}{\tan(2x)}$`,
        opciones: [String.raw`$1$`, String.raw`$\frac{2}{3}$`, String.raw`$\frac{3}{2}$`, String.raw`$0$`],
        correcta: 2,
        explicacion: String.raw`Por infinitésimos equivalentes en $0$: $\sin(3x) \sim 3x$ y $\tan(2x) \sim 2x$, dando $\frac{3}{2}$.`
      },
      {
        nivel: "Nivel Examen (120 pts)",
        puntos: 120,
        enunciado: String.raw`Calcula con cuidado el signo: $\lim_{x \to -\infty} \frac{\sqrt{4x^2 + x}}{x - 1}$`,
        opciones: [String.raw`$2$`, String.raw`$-2$`, String.raw`$+\infty$`, String.raw`$-1$`],
        correcta: 1,
        explicacion: String.raw`Como $x \to -\infty$, $\sqrt{x^2} = |x| = -x$. Entonces $\frac{-x\sqrt{4 + 1/x}}{x(1 - 1/x)} \to -2$.`
      },
      {
        nivel: "Desafío (150 pts)",
        puntos: 150,
        enunciado: String.raw`Halla el límite: $\lim_{x \to 0} \frac{1 - \cos(x)}{x \sin(2x)}$`,
        opciones: [String.raw`$\frac{1}{2}$`, String.raw`$\frac{1}{4}$`, String.raw`$1$`, String.raw`$0$`],
        correcta: 1,
        explicacion: String.raw`Usando $1 - \cos(x) \sim \frac{x^2}{2}$ y $\sin(2x) \sim 2x$, queda $\frac{x^2/2}{2x^2} = \frac{1}{4}$.`
      }
    ]
  }
];
