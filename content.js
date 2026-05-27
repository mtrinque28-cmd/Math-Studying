// Comprehensive Algebra II Honors content
// Structure: CHAPTERS = [{ id, num, title, description, lessons: [...], practice: [...] }]
//   lessons: html strings (containing MathJax LaTeX)
//   practice: { q: 'question html', steps: [{label,content}], answer: 'final answer html' }

const CHAPTERS = [
  // ============================================================
  // CHAPTER 1: FUNCTIONS & INVERSES
  // ============================================================
  {
    id: 'functions',
    num: 1,
    title: 'Functions & Inverses',
    description: 'Function notation, domain/range, composition, and inverse functions.',
    lessons: [
      {
        title: 'What is a function?',
        html: `
          <p>A <strong>function</strong> is a relation where every input ($x$-value) maps to exactly one output ($y$-value). Functions are usually written $f(x)$, $g(x)$, etc.</p>

          <div class="formula-card">
            <div class="formula-label">Vertical Line Test</div>
            <div class="formula-content">A graph represents a function if and only if every vertical line crosses it at most once.</div>
          </div>

          <h3>Domain and Range</h3>
          <ul>
            <li><strong>Domain</strong> = set of all valid inputs ($x$-values)</li>
            <li><strong>Range</strong> = set of all possible outputs ($y$-values)</li>
          </ul>

          <p>Common restrictions on the domain:</p>
          <div class="callout-grid">
            <div class="mini-card"><strong>Denominator</strong>Can't be zero. $\\frac{1}{x-3}$ → $x\\neq 3$.</div>
            <div class="mini-card"><strong>Even root</strong>Radicand must be $\\ge 0$. $\\sqrt{x-4}$ → $x\\ge 4$.</div>
            <div class="mini-card"><strong>Log</strong>Argument must be $>0$. $\\log(x-1)$ → $x>1$.</div>
          </div>

          <h3>Even and Odd Functions</h3>
          <ul>
            <li><strong>Even</strong>: $f(-x) = f(x)$ — symmetric about the $y$-axis. (e.g., $x^2$, $\\cos x$)</li>
            <li><strong>Odd</strong>: $f(-x) = -f(x)$ — symmetric about the origin. (e.g., $x^3$, $\\sin x$)</li>
            <li><strong>Neither</strong> if it satisfies neither condition.</li>
          </ul>

          <h3>Rate of Change (Difference Quotient)</h3>
          <div class="formula-card">
            <div class="formula-label">Average rate of change</div>
            <div class="formula-content">$$\\frac{f(b)-f(a)}{b-a} \\quad\\text{or}\\quad \\frac{f(x+h)-f(x)}{h}$$</div>
          </div>
        `
      },
      {
        title: 'Composite functions',
        html: `
          <p>A <strong>composite function</strong> applies one function to the output of another:</p>
          <div class="formula-card">
            <div class="formula-label">Composition</div>
            <div class="formula-content">$(f \\circ g)(x) = f(g(x))$ — plug $g(x)$ into $f$.</div>
          </div>

          <div class="example-card">
            <div class="example-label">Example</div>
            <p>Let $f(x) = x^2 - 2$ and $g(x) = \\sqrt{x-7}$.</p>
            <p>$f(g(11)) = f(\\sqrt{11-7}) = f(2) = 2^2 - 2 = 2$.</p>
          </div>

          <div class="warning-card">
            <div class="warning-label">Domain warning</div>
            <p>For $f(g(x))$, the domain is restricted by <em>both</em>: the domain of $g$, AND values of $x$ for which $g(x)$ lies in the domain of $f$.</p>
          </div>
        `
      },
      {
        title: 'Inverse functions',
        html: `
          <p>An inverse function $f^{-1}(x)$ "undoes" $f$. They satisfy $f(f^{-1}(x)) = x$ and $f^{-1}(f(x)) = x$.</p>

          <div class="formula-card">
            <div class="formula-label">How to find an inverse algebraically</div>
            <div class="formula-content">
              <ol>
                <li>Write $y = f(x)$.</li>
                <li>Swap $x$ and $y$.</li>
                <li>Solve for $y$.</li>
                <li>Write $y = f^{-1}(x)$.</li>
              </ol>
            </div>
          </div>

          <p><strong>Key facts:</strong></p>
          <ul>
            <li>Graphs of $f$ and $f^{-1}$ are reflections across $y=x$.</li>
            <li>The <em>domain</em> of $f$ equals the <em>range</em> of $f^{-1}$ and vice versa.</li>
            <li>A function has an inverse (is invertible) iff it is <strong>one-to-one</strong> (horizontal line test).</li>
          </ul>

          <div class="example-card">
            <div class="example-label">Example: $h(x)=\\dfrac{x+1}{2-x}$</div>
            <p>Swap: $x = \\dfrac{y+1}{2-y}$. Multiply: $x(2-y) = y+1$ → $2x - xy = y+1$ → $2x - 1 = y + xy = y(1+x)$.</p>
            <p>So $h^{-1}(x) = \\dfrac{2x-1}{x+1}$.</p>
          </div>
        `
      },
      {
        title: 'Library of parent functions',
        html: `
          <p>Knowing the basic shapes lets you graph any transformed version.</p>
          <table>
            <thead><tr><th>Parent</th><th>Domain</th><th>Range</th><th>Key features</th></tr></thead>
            <tbody>
              <tr><td>$f(x)=x$</td><td>$\\mathbb{R}$</td><td>$\\mathbb{R}$</td><td>line, slope 1</td></tr>
              <tr><td>$f(x)=x^2$</td><td>$\\mathbb{R}$</td><td>$[0,\\infty)$</td><td>parabola, vertex (0,0)</td></tr>
              <tr><td>$f(x)=x^3$</td><td>$\\mathbb{R}$</td><td>$\\mathbb{R}$</td><td>cubic through origin</td></tr>
              <tr><td>$f(x)=\\sqrt{x}$</td><td>$[0,\\infty)$</td><td>$[0,\\infty)$</td><td>half parabola on side</td></tr>
              <tr><td>$f(x)=|x|$</td><td>$\\mathbb{R}$</td><td>$[0,\\infty)$</td><td>V shape</td></tr>
              <tr><td>$f(x)=1/x$</td><td>$x\\ne 0$</td><td>$y\\ne 0$</td><td>hyperbola, asymp $x=0$ and $y=0$</td></tr>
              <tr><td>$f(x)=b^x$</td><td>$\\mathbb{R}$</td><td>$(0,\\infty)$</td><td>horizontal asymp $y=0$</td></tr>
              <tr><td>$f(x)=\\log_b x$</td><td>$(0,\\infty)$</td><td>$\\mathbb{R}$</td><td>vertical asymp $x=0$</td></tr>
            </tbody>
          </table>
        `
      },
      {
        title: 'Transformations (the big picture)',
        html: `
          <p>For $y = a\\cdot f\\bigl(b(x-h)\\bigr) + k$:</p>
          <table>
            <thead><tr><th>Parameter</th><th>Effect</th></tr></thead>
            <tbody>
              <tr><td>$a$</td><td>Vertical stretch by $|a|$. If $a<0$, reflect over $x$-axis.</td></tr>
              <tr><td>$b$</td><td>Horizontal stretch by $1/|b|$. If $b<0$, reflect over $y$-axis.</td></tr>
              <tr><td>$h$</td><td>Shift right by $h$ (note the sign!).</td></tr>
              <tr><td>$k$</td><td>Shift up by $k$.</td></tr>
            </tbody>
          </table>
          <div class="tip-card">
            <div class="tip-label">Tip</div>
            <p>Horizontal transformations behave "backwards." $f(x+3)$ shifts left 3, $f(2x)$ compresses horizontally.</p>
          </div>
        `
      }
    ],
    practice: [
      {
        q: `Let $f(x) = x^2 - 2$, $g(x) = \\sqrt{x-7}$, $h(x) = \\dfrac{x+1}{2-x}$. Find $h(-3)$.`,
        steps: [
          { label: 'Substitute', content: '$h(-3) = \\dfrac{-3+1}{2-(-3)} = \\dfrac{-2}{5}$' }
        ],
        answer: '$h(-3) = -\\dfrac{2}{5}$'
      },
      {
        q: `Using the same functions, find $f(g(11))$.`,
        steps: [
          { label: 'Inner', content: '$g(11) = \\sqrt{11-7} = \\sqrt{4} = 2$' },
          { label: 'Outer', content: '$f(2) = 2^2 - 2 = 2$' }
        ],
        answer: '$f(g(11)) = 2$'
      },
      {
        q: `Find the range of $f(x) = x^2 - 2$.`,
        steps: [
          { label: 'Reason', content: '$x^2 \\ge 0$ for all real $x$, so $x^2 - 2 \\ge -2$. Minimum is $-2$ at $x=0$.' }
        ],
        answer: 'Range: $[-2, \\infty)$'
      },
      {
        q: `Find $g(f(x))$ and its domain, where $f(x)=x^2-2$ and $g(x)=\\sqrt{x-7}$.`,
        steps: [
          { label: 'Substitute', content: '$g(f(x)) = \\sqrt{x^2 - 2 - 7} = \\sqrt{x^2 - 9}$' },
          { label: 'Domain', content: 'Need $x^2 - 9 \\ge 0 \\Rightarrow x \\le -3$ or $x \\ge 3$' }
        ],
        answer: '$g(f(x)) = \\sqrt{x^2-9}$; Domain: $(-\\infty,-3] \\cup [3,\\infty)$'
      },
      {
        q: `Find the difference quotient $\\dfrac{f(x+h)-f(x)}{h}$ for $f(x) = x^2 - 2$.`,
        steps: [
          { label: 'Expand', content: '$f(x+h) = (x+h)^2 - 2 = x^2 + 2xh + h^2 - 2$' },
          { label: 'Subtract', content: '$f(x+h) - f(x) = 2xh + h^2$' },
          { label: 'Divide', content: '$\\dfrac{2xh + h^2}{h} = 2x + h$' }
        ],
        answer: '$2x + h$'
      },
      {
        q: `Find the inverse of $h(x) = \\dfrac{x+1}{2-x}$. State the domain and range of the inverse.`,
        steps: [
          { label: 'Swap', content: '$x = \\dfrac{y+1}{2-y}$' },
          { label: 'Clear fraction', content: '$x(2-y) = y+1 \\Rightarrow 2x - xy = y + 1$' },
          { label: 'Collect $y$', content: '$2x - 1 = y + xy = y(1+x)$' },
          { label: 'Solve', content: '$y = \\dfrac{2x-1}{x+1}$' }
        ],
        answer: '$h^{-1}(x) = \\dfrac{2x-1}{x+1}$; Domain: $x \\ne -1$; Range: $y \\ne 2$'
      },
      {
        q: `Find the inverse of $g(x) = 2x^3 - 5$.`,
        steps: [
          { label: 'Swap', content: '$x = 2y^3 - 5$' },
          { label: 'Isolate cube', content: '$y^3 = \\dfrac{x+5}{2}$' },
          { label: 'Cube root', content: '$y = \\sqrt[3]{\\dfrac{x+5}{2}}$' }
        ],
        answer: '$g^{-1}(x) = \\sqrt[3]{\\dfrac{x+5}{2}}$; Domain & Range: $\\mathbb{R}$'
      },
      {
        q: `Find the domain of $p(x) = \\dfrac{\\sqrt{x+4}}{x-1}$.`,
        steps: [
          { label: 'Square root', content: 'Need $x + 4 \\ge 0 \\Rightarrow x \\ge -4$' },
          { label: 'Denominator', content: 'Need $x - 1 \\ne 0 \\Rightarrow x \\ne 1$' },
          { label: 'Combine', content: 'Both conditions together.' }
        ],
        answer: 'Domain: $[-4, 1) \\cup (1, \\infty)$'
      },
      {
        q: `Determine whether $f(x) = x^4 - 3x^2 + 1$ is even, odd, or neither.`,
        steps: [
          { label: 'Test', content: '$f(-x) = (-x)^4 - 3(-x)^2 + 1 = x^4 - 3x^2 + 1 = f(x)$' }
        ],
        answer: 'Even'
      },
      {
        q: `The point $(4, -2)$ is on $y=f(x)$. Where does it go under $y = -2f(x)$?`,
        steps: [
          { label: 'Reason', content: 'Multiplying outputs by $-2$ multiplies the $y$-coordinate by $-2$. $x$ unchanged.' }
        ],
        answer: '$(4, 4)$'
      },
      {
        q: `The point $(4, -2)$ is on $y=f(x)$. Where does it go under $y = f(x-3)+5$?`,
        steps: [
          { label: 'Reason', content: 'Right 3, up 5: $(4+3, -2+5)$.' }
        ],
        answer: '$(7, 3)$'
      }
    ]
  },

  // ============================================================
  // CHAPTER 2: QUADRATICS & COMPLEX NUMBERS
  // ============================================================
  {
    id: 'quadratics',
    num: 2,
    title: 'Quadratics & Complex Numbers',
    description: 'Solving quadratics, the discriminant, complex numbers, and parabola graphs.',
    lessons: [
      {
        title: 'Four ways to solve a quadratic',
        html: `
          <p>A quadratic has the form $ax^2 + bx + c = 0$, $a \\ne 0$. Four standard methods:</p>
          <ol>
            <li><strong>Factoring</strong> – when factors are nice integers.</li>
            <li><strong>Square root</strong> – when there's no linear term, or after completing the square.</li>
            <li><strong>Completing the square</strong> – always works; great when $a=1$.</li>
            <li><strong>Quadratic formula</strong> – always works.</li>
          </ol>

          <div class="formula-card">
            <div class="formula-label">Quadratic formula</div>
            <div class="formula-content">$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$</div>
          </div>

          <div class="formula-card">
            <div class="formula-label">Completing the square (a = 1)</div>
            <div class="formula-content">Move the constant. Take half the $b$-coefficient and square it; add to both sides. Factor left as a perfect square.</div>
          </div>

          <div class="example-card">
            <div class="example-label">Example</div>
            <p>Solve $x^2 - 6x + 2 = 0$ by completing the square.</p>
            <p>$x^2 - 6x = -2$ → $x^2 - 6x + 9 = 7$ → $(x-3)^2 = 7$ → $x = 3 \\pm \\sqrt{7}$.</p>
          </div>
        `
      },
      {
        title: 'Discriminant',
        html: `
          <div class="formula-card">
            <div class="formula-label">Discriminant</div>
            <div class="formula-content">$D = b^2 - 4ac$</div>
          </div>
          <table>
            <thead><tr><th>If…</th><th>Then…</th></tr></thead>
            <tbody>
              <tr><td>$D > 0$</td><td>Two distinct real solutions</td></tr>
              <tr><td>$D = 0$</td><td>One repeated real solution</td></tr>
              <tr><td>$D < 0$</td><td>Two complex (non-real) solutions</td></tr>
            </tbody>
          </table>
          <p>If $D$ is a perfect square (and rational), the solutions are rational; otherwise irrational.</p>
        `
      },
      {
        title: 'Complex numbers',
        html: `
          <p>$i = \\sqrt{-1}$ so $i^2 = -1$.</p>
          <p>A complex number is $a + bi$ where $a, b \\in \\mathbb{R}$.</p>
          <ul>
            <li><strong>Conjugate</strong>: $\\overline{a+bi} = a - bi$. Complex roots come in conjugate pairs for real-coefficient polynomials.</li>
            <li>$(a+bi)(c+di) = (ac - bd) + (ad + bc)i$</li>
            <li>Dividing: multiply numerator and denominator by the conjugate of the denominator.</li>
            <li>$i^1 = i,\\; i^2 = -1,\\; i^3 = -i,\\; i^4 = 1$ (cycle).</li>
          </ul>
        `
      },
      {
        title: 'Parabolas',
        html: `
          <p>The graph of $y = ax^2 + bx + c$ is a parabola.</p>
          <ul>
            <li>If $a > 0$, opens up; if $a < 0$, opens down.</li>
            <li><strong>Axis of symmetry</strong>: $x = -\\dfrac{b}{2a}$</li>
            <li><strong>Vertex</strong>: $\\bigl(-\\dfrac{b}{2a},\\; f\\bigl(-\\dfrac{b}{2a}\\bigr)\\bigr)$</li>
            <li><strong>$y$-intercept</strong>: $(0, c)$</li>
            <li><strong>$x$-intercepts</strong>: where $ax^2+bx+c=0$ (use formula or factor).</li>
          </ul>
          <div class="formula-card">
            <div class="formula-label">Vertex form</div>
            <div class="formula-content">$y = a(x-h)^2 + k$ has vertex $(h, k)$.</div>
          </div>
          <div class="formula-card">
            <div class="formula-label">Factored form</div>
            <div class="formula-content">$y = a(x-r_1)(x-r_2)$ — roots at $r_1, r_2$.</div>
          </div>
        `
      },
      {
        title: 'Equations in quadratic form',
        html: `
          <p>Equations like $x^4 - 13x^2 + 36 = 0$ are <em>quadratic in form</em>. Substitute $u = x^2$:</p>
          <p>$u^2 - 13u + 36 = 0 \\Rightarrow (u-4)(u-9) = 0 \\Rightarrow u = 4, 9$.</p>
          <p>Back-substitute: $x^2 = 4$ or $x^2 = 9$, so $x = \\pm 2, \\pm 3$.</p>
          <div class="tip-card">
            <div class="tip-label">Recognize</div>
            <p>If the equation has only two terms with the higher power exactly double the lower power (e.g., $x^{4/3}$ and $x^{2/3}$), it's quadratic in form.</p>
          </div>
        `
      }
    ],
    practice: [
      {
        q: `Solve $x^2 - 3x - 18 = 0$.`,
        steps: [
          { label: 'Factor', content: '$(x-6)(x+3) = 0$' }
        ],
        answer: '$x = 6$ or $x = -3$'
      },
      {
        q: `Solve $2x^2 = 9x - 9$.`,
        steps: [
          { label: 'Standard form', content: '$2x^2 - 9x + 9 = 0$' },
          { label: 'Factor', content: '$(2x - 3)(x - 3) = 0$' }
        ],
        answer: '$x = \\dfrac{3}{2}$ or $x = 3$'
      },
      {
        q: `Solve $x^2 + 6x + 13 = 0$. Give all real and complex solutions.`,
        steps: [
          { label: 'Quadratic formula', content: '$x = \\dfrac{-6 \\pm \\sqrt{36 - 52}}{2} = \\dfrac{-6 \\pm \\sqrt{-16}}{2}$' },
          { label: 'Simplify $i$', content: '$\\sqrt{-16} = 4i$, so $x = \\dfrac{-6 \\pm 4i}{2} = -3 \\pm 2i$' }
        ],
        answer: '$x = -3 \\pm 2i$'
      },
      {
        q: `Solve $(x-2)^2 - 3(x-2) - 4 = 0$.`,
        steps: [
          { label: 'Let $u = x-2$', content: '$u^2 - 3u - 4 = 0 \\Rightarrow (u-4)(u+1) = 0$' },
          { label: 'Solve for $u$', content: '$u = 4$ or $u = -1$' },
          { label: 'Back-substitute', content: '$x - 2 = 4 \\Rightarrow x = 6$; $x - 2 = -1 \\Rightarrow x = 1$' }
        ],
        answer: '$x = 6$ or $x = 1$'
      },
      {
        q: `Solve $x^{4/3} - 6x^{2/3} + 8 = 0$.`,
        steps: [
          { label: 'Let $u=x^{2/3}$', content: '$u^2 - 6u + 8 = 0 \\Rightarrow (u-2)(u-4) = 0$' },
          { label: 'Solve $u$', content: '$u = 2$ or $u = 4$' },
          { label: 'Back-substitute', content: '$x^{2/3} = 2 \\Rightarrow x = 2^{3/2} = 2\\sqrt{2}$ or $x = -2\\sqrt{2}$; $x^{2/3} = 4 \\Rightarrow x = 4^{3/2} = 8$ or $-8$' }
        ],
        answer: '$x = \\pm 2\\sqrt{2},\\; \\pm 8$'
      },
      {
        q: `Solve $x^4 - 13x^2 + 36 = 0$.`,
        steps: [
          { label: 'Let $u=x^2$', content: '$u^2 - 13u + 36 = (u-4)(u-9) = 0$' },
          { label: 'Solutions for $u$', content: '$u = 4$ or $u = 9$' },
          { label: 'Back', content: '$x^2 = 4 \\Rightarrow x = \\pm 2$; $x^2 = 9 \\Rightarrow x = \\pm 3$' }
        ],
        answer: '$x = \\pm 2, \\pm 3$'
      },
      {
        q: `Solve $x^2 - 6x + 2 = 0$ by completing the square.`,
        steps: [
          { label: 'Move constant', content: '$x^2 - 6x = -2$' },
          { label: 'Complete', content: 'Half of $-6$ is $-3$; square is $9$. Add 9 both sides: $x^2 - 6x + 9 = 7$' },
          { label: 'Factor', content: '$(x-3)^2 = 7$' },
          { label: 'Square root', content: '$x - 3 = \\pm\\sqrt{7}$' }
        ],
        answer: '$x = 3 \\pm \\sqrt{7}$'
      },
      {
        q: `Solve $2x^2 + 8x - 3 = 0$ by completing the square.`,
        steps: [
          { label: 'Divide by 2', content: '$x^2 + 4x - \\frac{3}{2} = 0$' },
          { label: 'Complete', content: '$x^2 + 4x + 4 = \\frac{3}{2} + 4 = \\frac{11}{2}$' },
          { label: 'Factor', content: '$(x+2)^2 = \\frac{11}{2}$' }
        ],
        answer: '$x = -2 \\pm \\dfrac{\\sqrt{22}}{2}$'
      },
      {
        q: `Discriminant of $3x^2 - x + 1 = 0$: how many and what kinds of solutions?`,
        steps: [
          { label: 'Compute', content: '$D = (-1)^2 - 4(3)(1) = 1 - 12 = -11$' }
        ],
        answer: 'Two complex (non-real) solutions'
      },
      {
        q: `Discriminant of $4x^2 - 12x + 9 = 0$.`,
        steps: [
          { label: 'Compute', content: '$D = 144 - 144 = 0$' }
        ],
        answer: 'One repeated real solution'
      },
      {
        q: `For the parabola $y = x^2 - 6x + 5$, find vertex, axis, $y$- and $x$-intercepts.`,
        steps: [
          { label: 'Axis', content: '$x = -\\dfrac{-6}{2(1)} = 3$' },
          { label: 'Vertex', content: 'At $x=3$: $y = 9 - 18 + 5 = -4$. Vertex $(3,-4)$.' },
          { label: '$y$-intercept', content: '$y = 5$ at $x=0$' },
          { label: '$x$-intercepts', content: '$(x-1)(x-5) = 0$ → $x = 1, 5$' }
        ],
        answer: 'Vertex $(3,-4)$; axis $x=3$; $y$-int $(0,5)$; $x$-ints $(1,0), (5,0)$'
      },
      {
        q: `Find the equation in vertex form of the parabola with vertex $(3,-4)$ passing through $(5, 0)$.`,
        steps: [
          { label: 'Form', content: '$y = a(x-3)^2 - 4$' },
          { label: 'Plug in $(5,0)$', content: '$0 = a(2)^2 - 4 \\Rightarrow 4a = 4 \\Rightarrow a = 1$' }
        ],
        answer: '$y = (x-3)^2 - 4$'
      },
      {
        q: `A quadratic has $x$-intercepts $-2$ and $6$ and passes through $(0,-12)$. Write its equation.`,
        steps: [
          { label: 'Factored form', content: '$y = a(x+2)(x-6)$' },
          { label: 'Plug in', content: '$-12 = a(2)(-6) = -12a \\Rightarrow a = 1$' },
          { label: 'Expand', content: '$y = (x+2)(x-6) = x^2 - 4x - 12$' }
        ],
        answer: '$y = (x+2)(x-6) = x^2 - 4x - 12$'
      }
    ]
  },

  // ============================================================
  // CHAPTER 3: POLYNOMIALS & RATIONAL FUNCTIONS
  // ============================================================
  {
    id: 'polynomials',
    num: 3,
    title: 'Polynomials & Rational Functions',
    description: 'Factoring, Rational Root Theorem, Descartes\' Rule, polynomial inequalities, rational graphs.',
    lessons: [
      {
        title: 'Polynomial basics',
        html: `
          <p>A <strong>polynomial</strong>: $P(x) = a_n x^n + a_{n-1}x^{n-1} + \\cdots + a_1 x + a_0$.</p>
          <ul>
            <li><strong>Degree</strong> = highest exponent.</li>
            <li><strong>Leading coefficient</strong> = coefficient of the highest-degree term.</li>
            <li><strong>End behavior</strong> is determined by the leading term.</li>
          </ul>

          <h3>End Behavior</h3>
          <table>
            <thead><tr><th>Degree</th><th>Leading coeff</th><th>End behavior</th></tr></thead>
            <tbody>
              <tr><td>Even</td><td>+</td><td>Both ends ↑</td></tr>
              <tr><td>Even</td><td>−</td><td>Both ends ↓</td></tr>
              <tr><td>Odd</td><td>+</td><td>Left ↓, Right ↑</td></tr>
              <tr><td>Odd</td><td>−</td><td>Left ↑, Right ↓</td></tr>
            </tbody>
          </table>

          <h3>Roots, Factors, and Multiplicity</h3>
          <ul>
            <li>If $r$ is a root of $P$, then $(x-r)$ is a factor.</li>
            <li><strong>Multiplicity</strong> = exponent of the factor.
              <ul>
                <li>Odd mult: graph <em>crosses</em> the $x$-axis there.</li>
                <li>Even mult: graph <em>touches and bounces</em>.</li>
              </ul>
            </li>
          </ul>
        `
      },
      {
        title: 'Rational Root Theorem',
        html: `
          <div class="formula-card">
            <div class="formula-label">Rational Root Theorem</div>
            <div class="formula-content">Any rational root of $a_n x^n + \\cdots + a_0$ has the form $\\pm \\dfrac{p}{q}$ where $p$ divides $a_0$ and $q$ divides $a_n$.</div>
          </div>
          <div class="example-card">
            <div class="example-label">Example</div>
            <p>For $P(x) = x^3 + 4x^2 - 2x - 20$, $a_0 = -20$ and $a_n = 1$, so possible rationals are $\\pm 1, \\pm 2, \\pm 4, \\pm 5, \\pm 10, \\pm 20$.</p>
          </div>

          <h3>Synthetic division</h3>
          <p>Once you guess a root $r$, use <strong>synthetic division</strong> to divide $P(x)$ by $(x-r)$, yielding a quotient one degree lower. Repeat.</p>
        `
      },
      {
        title: 'Descartes\' Rule of Signs',
        html: `
          <p>For a polynomial $P(x)$ with real coefficients:</p>
          <ul>
            <li>Number of <strong>positive</strong> real zeros = number of sign changes in $P(x)$, or that number minus an even integer.</li>
            <li>Number of <strong>negative</strong> real zeros = sign changes in $P(-x)$, or that minus an even integer.</li>
          </ul>
          <div class="example-card">
            <div class="example-label">Example</div>
            <p>$P(x) = x^4 - 3x^3 + 2x^2 + x - 5$. Signs: $+, -, +, +, -$ → 3 changes, so 3 or 1 positive zeros.</p>
            <p>$P(-x) = x^4 + 3x^3 + 2x^2 - x - 5$. Signs: $+, +, +, -, -$ → 1 change, so exactly 1 negative zero.</p>
          </div>
        `
      },
      {
        title: 'Fundamental Theorem of Algebra',
        html: `
          <p>A polynomial of degree $n$ has exactly $n$ complex zeros (counting multiplicity).</p>
          <p><strong>Complex Conjugate Theorem</strong>: If $a + bi$ is a zero of a polynomial with real coefficients, then $a - bi$ is also a zero.</p>
        `
      },
      {
        title: 'Polynomial inequalities (sign analysis)',
        html: `
          <ol>
            <li>Move everything to one side; set equal to 0.</li>
            <li>Factor completely. Find <strong>critical numbers</strong> (zeros and places where undefined).</li>
            <li>Make a sign chart, testing each interval between critical numbers.</li>
            <li>Read off the answer; include endpoints only for $\\le$ or $\\ge$ (and never for values where the expression is undefined).</li>
          </ol>
        `
      },
      {
        title: 'Rational functions',
        html: `
          <p>A rational function is $f(x) = \\dfrac{P(x)}{Q(x)}$.</p>
          <h3>Asymptotes</h3>
          <ul>
            <li><strong>Vertical</strong>: where $Q(x) = 0$ and $P(x) \\ne 0$ at the same value. Look at the simplified form.</li>
            <li><strong>Horizontal</strong> (compare degrees of numerator $n$, denominator $m$):
              <ul>
                <li>$n < m$: $y = 0$</li>
                <li>$n = m$: $y = \\dfrac{\\text{leading coeff of num}}{\\text{leading coeff of den}}$</li>
                <li>$n > m$: no horizontal asymptote (use slant if $n=m+1$).</li>
              </ul>
            </li>
            <li><strong>Slant (oblique)</strong>: when $n = m + 1$. Do polynomial long division; quotient (linear) is the asymptote.</li>
            <li><strong>Holes</strong>: factors that cancel in numerator and denominator.</li>
          </ul>
        `
      }
    ],
    practice: [
      {
        q: `Consider $P(x) = x^3 + 4x^2 - 2x - 20$. List all possible rational roots.`,
        steps: [
          { label: 'Apply RRT', content: '$p | 20$: $\\pm 1, \\pm 2, \\pm 4, \\pm 5, \\pm 10, \\pm 20$. $q | 1$: $\\pm 1$.' }
        ],
        answer: '$\\pm 1, \\pm 2, \\pm 4, \\pm 5, \\pm 10, \\pm 20$'
      },
      {
        q: `Find all real and complex solutions of $P(x) = x^3 + 4x^2 - 2x - 20 = 0$.`,
        steps: [
          { label: 'Test rationals', content: '$P(2) = 8 + 16 - 4 - 20 = 0$. So $x=2$ is a root, $(x-2)$ a factor.' },
          { label: 'Synthetic divide', content: 'Quotient: $x^2 + 6x + 10$.' },
          { label: 'Solve quadratic', content: '$x = \\dfrac{-6 \\pm \\sqrt{36-40}}{2} = \\dfrac{-6 \\pm 2i}{2} = -3 \\pm i$' }
        ],
        answer: '$x = 2,\\; -3 + i,\\; -3 - i$'
      },
      {
        q: `Find an equation for the quartic with a double root at $x = -1$ and other solutions $x = -1 \\pm \\dfrac{2\\sqrt{2}}{3}$.`,
        steps: [
          { label: 'Write factors', content: '$P(x) = a(x+1)^2 \\bigl((x+1)^2 - \\dfrac{8}{9}\\bigr)$ since $\\bigl(x-(-1+\\tfrac{2\\sqrt{2}}{3})\\bigr)\\bigl(x-(-1-\\tfrac{2\\sqrt{2}}{3})\\bigr) = (x+1)^2 - \\dfrac{8}{9}$.' }
        ],
        answer: '$P(x) = (x+1)^2\\bigl[(x+1)^2 - \\tfrac{8}{9}\\bigr]$ (factored form; constant $a=1$)'
      },
      {
        q: `Solve $3x^3 - 72x = x^2 - 24$.`,
        steps: [
          { label: 'Move to one side', content: '$3x^3 - x^2 - 72x + 24 = 0$' },
          { label: 'Factor by grouping', content: '$x^2(3x-1) - 24(3x - 1) = (3x-1)(x^2 - 24) = 0$' },
          { label: 'Solve each', content: '$x = \\dfrac{1}{3}$, $x = \\pm 2\\sqrt{6}$' }
        ],
        answer: '$x = \\dfrac{1}{3},\\; \\pm 2\\sqrt{6}$'
      },
      {
        q: `Solve $x^3 + 2x^2 - 3x = 0$.`,
        steps: [
          { label: 'Factor', content: '$x(x^2 + 2x - 3) = x(x+3)(x-1) = 0$' }
        ],
        answer: '$x = 0,\\; -3,\\; 1$'
      },
      {
        q: `Solve $\\dfrac{3x}{x+2} - \\dfrac{x+1}{x-1} = 0$.`,
        steps: [
          { label: 'Common denom', content: '$\\dfrac{3x(x-1) - (x+1)(x+2)}{(x+2)(x-1)} = 0$' },
          { label: 'Expand numerator', content: '$3x^2 - 3x - (x^2 + 3x + 2) = 2x^2 - 6x - 2$' },
          { label: 'Solve $2x^2 - 6x - 2 = 0$', content: '$x^2 - 3x - 1 = 0$, $x = \\dfrac{3 \\pm \\sqrt{13}}{2}$' }
        ],
        answer: '$x = \\dfrac{3 \\pm \\sqrt{13}}{2}$'
      },
      {
        q: `Solve $(x-2)^2(x+1) \\le 0$.`,
        steps: [
          { label: 'Critical numbers', content: '$x = 2$ (double, sign no change), $x = -1$' },
          { label: 'Sign chart', content: 'For $x < -1$: $(+)(-) = -$. Between $-1$ and $2$: $(+)(+) = +$. For $x > 2$: $(+)(+) = +$.' },
          { label: 'Include equality', content: 'Include $x = -1$ and $x = 2$.' }
        ],
        answer: '$x \\in (-\\infty, -1] \\cup \\{2\\}$'
      },
      {
        q: `Solve $x^3 + 2x^2 - 3x < 0$.`,
        steps: [
          { label: 'Factor', content: '$x(x+3)(x-1) < 0$' },
          { label: 'Critical', content: '$x = -3, 0, 1$' },
          { label: 'Sign chart', content: '$x<-3$: $(-)(-)(-) < 0$ ✓. $-3<x<0$: $(-)(+)(-) > 0$. $0<x<1$: $(+)(+)(-) < 0$ ✓. $x>1$: all $+$.' }
        ],
        answer: '$x \\in (-\\infty, -3) \\cup (0, 1)$'
      },
      {
        q: `Solve $\\dfrac{x-2}{x+2} > 0$.`,
        steps: [
          { label: 'Critical', content: '$x = 2$ (num=0), $x = -2$ (undef)' },
          { label: 'Sign chart', content: '$x<-2$: $(-)/(-) > 0$ ✓. $-2<x<2$: $(-)/(+) < 0$. $x>2$: $(+)/(+) > 0$ ✓.' },
          { label: 'Endpoints', content: 'Strict inequality, exclude $x=2$. Also $x = -2$ undefined.' }
        ],
        answer: '$x \\in (-\\infty, -2) \\cup (2, \\infty)$'
      },
      {
        q: `For $f(x) = \\dfrac{2x-4}{x+1}$, find domain, intercepts, and asymptotes.`,
        steps: [
          { label: 'Domain', content: 'Exclude $x = -1$' },
          { label: '$x$-int', content: '$2x-4=0 \\Rightarrow x = 2$' },
          { label: '$y$-int', content: '$f(0) = -4$' },
          { label: 'VA', content: '$x = -1$' },
          { label: 'HA', content: 'Same degree: ratio of leading coeffs $= 2$. $y = 2$.' }
        ],
        answer: 'Domain $x \\ne -1$; $x$-int $(2,0)$; $y$-int $(0,-4)$; VA $x = -1$; HA $y = 2$'
      },
      {
        q: `For $g(x) = \\dfrac{x^2-4}{x-2}$, find the hole.`,
        steps: [
          { label: 'Factor', content: '$g(x) = \\dfrac{(x-2)(x+2)}{x-2} = x+2$ for $x \\ne 2$' },
          { label: 'Hole coords', content: 'At $x=2$, simplified value is $4$. So hole at $(2, 4)$.' }
        ],
        answer: 'Hole at $(2, 4)$; otherwise the line $y = x+2$.'
      },
      {
        q: `For $k(x) = \\dfrac{x^2}{x-1}$, find the slant asymptote.`,
        steps: [
          { label: 'Polynomial division', content: '$\\dfrac{x^2}{x-1} = x + 1 + \\dfrac{1}{x-1}$' }
        ],
        answer: 'Slant asymptote: $y = x + 1$'
      }
    ]
  },

  // ============================================================
  // CHAPTER 4: RADICALS, ABS VALUE, INEQUALITIES
  // ============================================================
  {
    id: 'radicals',
    num: 4,
    title: 'Radicals, Absolute Value & Inequalities',
    description: 'Solving radical equations, absolute value, and all kinds of inequalities.',
    lessons: [
      {
        title: 'Solving radical equations',
        html: `
          <ol>
            <li>Isolate the radical (move it to one side alone).</li>
            <li>Raise both sides to the power needed to eliminate the radical.</li>
            <li>Solve the resulting (often polynomial) equation.</li>
            <li><strong>Always check</strong> for <em>extraneous solutions</em> by plugging back in.</li>
          </ol>
          <div class="warning-card">
            <div class="warning-label">Why extraneous?</div>
            <p>Squaring both sides can introduce solutions that satisfy the squared equation but not the original (e.g., $\\sqrt{x}=-2$ has no solution, but squaring gives $x=4$).</p>
          </div>
        `
      },
      {
        title: 'Absolute value equations',
        html: `
          <p>To solve $|A| = B$ where $B \\ge 0$: split into $A = B$ or $A = -B$.</p>
          <p>If $B < 0$: no solution.</p>
          <p>To solve $|A| = |B|$: split into $A = B$ or $A = -B$.</p>
        `
      },
      {
        title: 'Linear absolute value inequalities',
        html: `
          <ul>
            <li>$|A| < c$ → $-c < A < c$ (a connected interval)</li>
            <li>$|A| > c$ → $A < -c$ or $A > c$ (two pieces)</li>
            <li>$|A| \\le c$ and $|A| \\ge c$ work similarly with closed endpoints.</li>
          </ul>
          <div class="warning-card">
            <div class="warning-label">Watch out</div>
            <p>Isolate the absolute value first! And if you have $|A| < $ (negative), no solution; $|A| >$ (negative), all reals.</p>
          </div>
        `
      },
      {
        title: 'Polynomial & rational inequalities',
        html: `
          <p>Same sign-chart method as in polynomials:</p>
          <ol>
            <li>Move everything to one side.</li>
            <li>Factor.</li>
            <li>Critical numbers: where each factor $=0$ or is undefined.</li>
            <li>Sign chart. Read off intervals satisfying the inequality.</li>
            <li>Endpoints: include for $\\le/\\ge$ if not undefined; exclude where undefined.</li>
          </ol>
        `
      }
    ],
    practice: [
      {
        q: `Solve $\\sqrt{10 - x} - 2 = x$.`,
        steps: [
          { label: 'Isolate', content: '$\\sqrt{10-x} = x + 2$' },
          { label: 'Square', content: '$10 - x = (x+2)^2 = x^2 + 4x + 4$' },
          { label: 'Rearrange', content: '$x^2 + 5x - 6 = 0 \\Rightarrow (x+6)(x-1) = 0$' },
          { label: 'Candidates', content: '$x = -6, 1$' },
          { label: 'Check', content: '$x=-6$: LHS $=\\sqrt{16}-2 = 2$; RHS $=-6$ ✗. $x=1$: LHS $=\\sqrt{9}-2=1$; RHS $=1$ ✓.' }
        ],
        answer: '$x = 1$'
      },
      {
        q: `Solve $\\sqrt{x+5} = x - 1$.`,
        steps: [
          { label: 'Square', content: '$x + 5 = x^2 - 2x + 1$' },
          { label: 'Rearrange', content: '$x^2 - 3x - 4 = 0 \\Rightarrow (x-4)(x+1) = 0$' },
          { label: 'Check', content: '$x=4$: $\\sqrt{9}=3,\\;4-1=3$ ✓. $x=-1$: $\\sqrt{4}=2,\\;-1-1=-2$ ✗.' }
        ],
        answer: '$x = 4$'
      },
      {
        q: `Solve $\\sqrt{2x+3} - \\sqrt{x+1} = 1$.`,
        steps: [
          { label: 'Isolate one radical', content: '$\\sqrt{2x+3} = 1 + \\sqrt{x+1}$' },
          { label: 'Square', content: '$2x + 3 = 1 + 2\\sqrt{x+1} + x + 1 \\Rightarrow 2\\sqrt{x+1} = x + 1$' },
          { label: 'Square again', content: '$4(x+1) = (x+1)^2 \\Rightarrow (x+1)(x+1-4) = 0$' },
          { label: 'Solutions', content: '$x = -1$ or $x = 3$' },
          { label: 'Check', content: 'Both check.' }
        ],
        answer: '$x = -1$ or $x = 3$'
      },
      {
        q: `Solve $3|2x + 5| - 2 = 10$.`,
        steps: [
          { label: 'Isolate', content: '$|2x+5| = 4$' },
          { label: 'Split', content: '$2x + 5 = 4$ or $2x + 5 = -4$' },
          { label: 'Solve', content: '$x = -\\dfrac{1}{2}$ or $x = -\\dfrac{9}{2}$' }
        ],
        answer: '$x = -\\dfrac{1}{2}$ or $x = -\\dfrac{9}{2}$'
      },
      {
        q: `Solve $|2x - 1| = |x + 3|$.`,
        steps: [
          { label: 'Split', content: '$2x - 1 = x + 3$ or $2x - 1 = -(x+3)$' },
          { label: 'Case 1', content: '$x = 4$' },
          { label: 'Case 2', content: '$2x - 1 = -x - 3 \\Rightarrow 3x = -2 \\Rightarrow x = -\\dfrac{2}{3}$' }
        ],
        answer: '$x = 4$ or $x = -\\dfrac{2}{3}$'
      },
      {
        q: `Solve $|2x - 3| \\le 7$.`,
        steps: [
          { label: 'Rewrite', content: '$-7 \\le 2x - 3 \\le 7$' },
          { label: 'Add 3', content: '$-4 \\le 2x \\le 10$' },
          { label: 'Divide', content: '$-2 \\le x \\le 5$' }
        ],
        answer: '$x \\in [-2, 5]$'
      },
      {
        q: `Solve $5 - 2|1 - 3x| \\le 1$.`,
        steps: [
          { label: 'Isolate', content: '$-2|1-3x| \\le -4 \\Rightarrow |1-3x| \\ge 2$ (flip when dividing by $-$)' },
          { label: 'Split', content: '$1 - 3x \\ge 2$ or $1 - 3x \\le -2$' },
          { label: 'Solve', content: '$-3x \\ge 1 \\Rightarrow x \\le -\\dfrac{1}{3}$; or $-3x \\le -3 \\Rightarrow x \\ge 1$' }
        ],
        answer: '$x \\le -\\dfrac{1}{3}$ or $x \\ge 1$; i.e. $\\left(-\\infty,-\\tfrac{1}{3}\\right]\\cup[1,\\infty)$'
      },
      {
        q: `Solve $\\dfrac{4x+5}{(x+2)^2} \\le 0$.`,
        steps: [
          { label: 'Critical', content: 'num zero $x = -\\dfrac{5}{4}$. Denom zero $x = -2$ (undefined).' },
          { label: 'Sign', content: 'Denom $(x+2)^2 \\ge 0$ always (excluded at $-2$). So sign $=$ sign of $4x+5$.' },
          { label: 'Result', content: '$4x+5 \\le 0 \\Rightarrow x \\le -\\dfrac{5}{4}$, exclude $x = -2$.' }
        ],
        answer: '$x \\in (-\\infty, -2) \\cup (-2, -\\tfrac{5}{4}]$'
      },
      {
        q: `Solve $\\dfrac{x+3}{x-4} \\ge 2$.`,
        steps: [
          { label: 'Move', content: '$\\dfrac{x+3}{x-4} - 2 \\ge 0 \\Rightarrow \\dfrac{x+3 - 2(x-4)}{x-4} = \\dfrac{-x + 11}{x-4} \\ge 0$' },
          { label: 'Critical', content: '$x = 11$ (numerator), $x = 4$ (excluded).' },
          { label: 'Sign chart', content: '$x<4$: num $+$, den $-$, $-$. $4<x<11$: num $+$, den $+$, $+$ ✓. $x>11$: num $-$, den $+$, $-$.' },
          { label: 'Include $x=11$', content: 'Yes; exclude $x=4$.' }
        ],
        answer: '$x \\in (4, 11]$'
      }
    ]
  },

  // ============================================================
  // CHAPTER 5: EXPONENTIALS & LOGS
  // ============================================================
  {
    id: 'exponentials',
    num: 5,
    title: 'Exponents, Exponentials & Logarithms',
    description: 'Exponent rules, exponential & log functions, log properties, and solving equations.',
    lessons: [
      {
        title: 'Rules of Exponents',
        html: `
          <table>
            <thead><tr><th>Rule</th><th>Formula</th></tr></thead>
            <tbody>
              <tr><td>Product</td><td>$a^m \\cdot a^n = a^{m+n}$</td></tr>
              <tr><td>Quotient</td><td>$\\dfrac{a^m}{a^n} = a^{m-n}$</td></tr>
              <tr><td>Power</td><td>$(a^m)^n = a^{mn}$</td></tr>
              <tr><td>Product power</td><td>$(ab)^n = a^n b^n$</td></tr>
              <tr><td>Negative</td><td>$a^{-n} = \\dfrac{1}{a^n}$</td></tr>
              <tr><td>Zero</td><td>$a^0 = 1$ (for $a \\ne 0$)</td></tr>
              <tr><td>Rational</td><td>$a^{m/n} = \\sqrt[n]{a^m}$</td></tr>
            </tbody>
          </table>
        `
      },
      {
        title: 'Logarithms — what they are',
        html: `
          <div class="formula-card">
            <div class="formula-label">Definition</div>
            <div class="formula-content">$\\log_b x = y$ means $b^y = x$. Logs are inverses of exponentials.</div>
          </div>
          <p>Common bases:</p>
          <ul>
            <li>$\\log x$ means $\\log_{10} x$.</li>
            <li>$\\ln x$ means $\\log_e x$, where $e \\approx 2.718$.</li>
          </ul>

          <h3>Properties of Logs</h3>
          <table>
            <thead><tr><th>Property</th><th>Formula</th></tr></thead>
            <tbody>
              <tr><td>Product</td><td>$\\log_b(xy) = \\log_b x + \\log_b y$</td></tr>
              <tr><td>Quotient</td><td>$\\log_b(x/y) = \\log_b x - \\log_b y$</td></tr>
              <tr><td>Power</td><td>$\\log_b(x^p) = p \\log_b x$</td></tr>
              <tr><td>Change of base</td><td>$\\log_b a = \\dfrac{\\log a}{\\log b} = \\dfrac{\\ln a}{\\ln b}$</td></tr>
              <tr><td>Identity</td><td>$\\log_b b = 1,\\; \\log_b 1 = 0$</td></tr>
              <tr><td>Inverse cancel</td><td>$b^{\\log_b x} = x,\\;\\; \\log_b(b^x) = x$</td></tr>
            </tbody>
          </table>
        `
      },
      {
        title: 'Solving exponential equations',
        html: `
          <p>Two main strategies:</p>
          <h3>(A) Common base</h3>
          <p>Rewrite both sides with the same base, then equate exponents.</p>
          <div class="example-card">
            <div class="example-label">Example</div>
            <p>$9^{2x} = 27^{3x-4}$. Both base 3: $(3^2)^{2x} = (3^3)^{3x-4}$ → $3^{4x} = 3^{9x-12}$ → $4x = 9x - 12$ → $x = \\dfrac{12}{5}$.</p>
          </div>
          <h3>(B) Take log of both sides</h3>
          <p>When the bases don't match: apply $\\log$ or $\\ln$, then use power property.</p>
          <div class="example-card">
            <div class="example-label">Example</div>
            <p>$3^x = 14$. Take $\\log$: $x \\log 3 = \\log 14$. So $x = \\dfrac{\\log 14}{\\log 3}$.</p>
          </div>
        `
      },
      {
        title: 'Solving log equations',
        html: `
          <p>Two main strategies:</p>
          <h3>(A) Combine into one log</h3>
          <p>Use log properties to write as $\\log_b(\\text{something}) = c$, then exponentiate: $\\text{something} = b^c$.</p>
          <h3>(B) Same base on both sides</h3>
          <p>If $\\log_b A = \\log_b B$, then $A = B$.</p>
          <div class="warning-card">
            <div class="warning-label">Check the domain!</div>
            <p>Always check that the arguments of the original logs are positive at your solutions.</p>
          </div>
        `
      },
      {
        title: 'Graphs of exponentials & logs',
        html: `
          <p><strong>Exponential</strong> $y = b^x$ (with $b > 1$):</p>
          <ul>
            <li>Horizontal asymptote: $y = 0$.</li>
            <li>Passes through $(0, 1)$.</li>
            <li>Domain: $\\mathbb{R}$; range: $(0, \\infty)$.</li>
          </ul>
          <p><strong>Logarithm</strong> $y = \\log_b x$ (with $b > 1$):</p>
          <ul>
            <li>Vertical asymptote: $x = 0$.</li>
            <li>Passes through $(1, 0)$.</li>
            <li>Domain: $(0, \\infty)$; range: $\\mathbb{R}$.</li>
          </ul>
          <p>$\\log_b x$ is the reflection of $b^x$ across $y = x$.</p>
        `
      },
      {
        title: 'Compound interest, growth, decay, half-life',
        html: `
          <div class="formula-card">
            <div class="formula-label">Compound interest (n times per year)</div>
            <div class="formula-content">$A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}$</div>
          </div>
          <div class="formula-card">
            <div class="formula-label">Continuously compounded</div>
            <div class="formula-content">$A = Pe^{rt}$</div>
          </div>
          <div class="formula-card">
            <div class="formula-label">Effective annual rate (EAR)</div>
            <div class="formula-content">$\\text{EAR} = \\left(1 + \\dfrac{r}{n}\\right)^n - 1$ (or $e^r - 1$ continuously)</div>
          </div>
          <div class="formula-card">
            <div class="formula-label">Uninhibited growth/decay</div>
            <div class="formula-content">$A(t) = A_0 e^{kt}$ ($k>0$ growth, $k<0$ decay)</div>
          </div>
          <div class="formula-card">
            <div class="formula-label">Half-life form</div>
            <div class="formula-content">$A(t) = A_0 \\left(\\tfrac{1}{2}\\right)^{t/h}$ where $h$ = half-life.</div>
          </div>
          <div class="formula-card">
            <div class="formula-label">Newton's Law of Cooling/Heating</div>
            <div class="formula-content">$T(t) = T_m + (T_0 - T_m)e^{kt}$</div>
          </div>
          <div class="formula-card">
            <div class="formula-label">Logistic growth</div>
            <div class="formula-content">$P(t) = \\dfrac{C}{1 + Ae^{-kt}}$ where $C$ is the carrying capacity.</div>
          </div>
        `
      }
    ],
    practice: [
      {
        q: `Simplify $\\ln(e^{-2})$.`,
        steps: [
          { label: 'Inverse cancel', content: '$\\ln(e^{-2}) = -2$' }
        ],
        answer: '$-2$'
      },
      {
        q: `Simplify $\\log_{12} 9 + \\log_{12} 16$.`,
        steps: [
          { label: 'Product rule', content: '$\\log_{12}(9 \\cdot 16) = \\log_{12} 144 = \\log_{12} 12^2 = 2$' }
        ],
        answer: '$2$'
      },
      {
        q: `Simplify $4^{\\log_2 7}$.`,
        steps: [
          { label: 'Rewrite base', content: '$4 = 2^2$, so $4^{\\log_2 7} = 2^{2 \\log_2 7} = 2^{\\log_2(7^2)} = 49$' }
        ],
        answer: '$49$'
      },
      {
        q: `Simplify $\\log_4 25 \\cdot \\log_5 16$.`,
        steps: [
          { label: 'Change of base', content: '$\\log_4 25 \\cdot \\log_5 16 = \\dfrac{\\ln 25}{\\ln 4} \\cdot \\dfrac{\\ln 16}{\\ln 5}$' },
          { label: 'Simplify', content: '$= \\dfrac{2\\ln 5}{2\\ln 2} \\cdot \\dfrac{4 \\ln 2}{\\ln 5} = \\dfrac{2 \\cdot 4}{2} = 4$' }
        ],
        answer: '$4$'
      },
      {
        q: `Given $\\log 7 = P$ and $\\log 9 = Q$, simplify $\\log 63$.`,
        steps: [
          { label: 'Factor', content: '$63 = 7 \\cdot 9$' },
          { label: 'Sum', content: '$\\log 63 = \\log 7 + \\log 9 = P + Q$' }
        ],
        answer: '$P + Q$'
      },
      {
        q: `Same setup: simplify $\\log 4.9$.`,
        steps: [
          { label: 'Rewrite', content: '$4.9 = \\dfrac{49}{10} = \\dfrac{7^2}{10}$' },
          { label: 'Apply', content: '$\\log\\dfrac{7^2}{10} = 2\\log 7 - 1 = 2P - 1$' }
        ],
        answer: '$2P - 1$'
      },
      {
        q: `Condense $5\\log_7 x - \\tfrac{1}{2}\\log_7 y + \\log_7 z$ into a single log.`,
        steps: [
          { label: 'Apply power rule', content: '$\\log_7 x^5 - \\log_7 \\sqrt{y} + \\log_7 z$' },
          { label: 'Combine', content: '$\\log_7 \\dfrac{x^5 z}{\\sqrt{y}}$' }
        ],
        answer: '$\\log_7 \\dfrac{x^5 z}{\\sqrt{y}}$'
      },
      {
        q: `Solve $5^{1-2x} = \\dfrac{1}{5}$.`,
        steps: [
          { label: 'Same base', content: '$\\dfrac{1}{5} = 5^{-1}$, so $1 - 2x = -1$' },
          { label: 'Solve', content: '$x = 1$' }
        ],
        answer: '$x = 1$'
      },
      {
        q: `Solve $9^{2x} = 27^{3x-4}$.`,
        steps: [
          { label: 'Same base', content: '$(3^2)^{2x} = (3^3)^{3x-4} \\Rightarrow 3^{4x} = 3^{9x-12}$' },
          { label: 'Equate', content: '$4x = 9x - 12 \\Rightarrow 5x = 12 \\Rightarrow x = \\dfrac{12}{5}$' }
        ],
        answer: '$x = \\dfrac{12}{5}$'
      },
      {
        q: `Solve $3^x = 14$. Leave in exact form.`,
        steps: [
          { label: 'Take log', content: '$x \\log 3 = \\log 14$' }
        ],
        answer: '$x = \\dfrac{\\log 14}{\\log 3}$ (≈ 2.402)'
      },
      {
        q: `Solve $\\log x + \\log(x+15) = 2$.`,
        steps: [
          { label: 'Combine', content: '$\\log\\bigl(x(x+15)\\bigr) = 2$' },
          { label: 'Exponentiate', content: '$x(x+15) = 100$' },
          { label: 'Quadratic', content: '$x^2 + 15x - 100 = 0 \\Rightarrow (x+20)(x-5) = 0$' },
          { label: 'Check domain', content: 'Need $x > 0$. Reject $x=-20$.' }
        ],
        answer: '$x = 5$'
      },
      {
        q: `Solve $\\log_2(x+4) - \\log_2 x = 3$.`,
        steps: [
          { label: 'Combine', content: '$\\log_2 \\dfrac{x+4}{x} = 3$' },
          { label: 'Exponentiate', content: '$\\dfrac{x+4}{x} = 8 \\Rightarrow x + 4 = 8x \\Rightarrow 7x = 4$' }
        ],
        answer: '$x = \\dfrac{4}{7}$'
      },
      {
        q: `Solve $6e^{0.2x} = 15$.`,
        steps: [
          { label: 'Isolate', content: '$e^{0.2x} = \\dfrac{15}{6} = \\dfrac{5}{2}$' },
          { label: 'Take ln', content: '$0.2x = \\ln(5/2)$' },
          { label: 'Solve', content: '$x = 5\\ln(5/2) \\approx 4.581$' }
        ],
        answer: '$x = 5\\ln\\dfrac{5}{2}$'
      },
      {
        q: `Solve $e^{2x} - 3e^x + 2 = 0$.`,
        steps: [
          { label: 'Sub $u = e^x$', content: '$u^2 - 3u + 2 = 0 \\Rightarrow (u-1)(u-2) = 0$' },
          { label: 'Back-sub', content: '$e^x = 1 \\Rightarrow x = 0$; $e^x = 2 \\Rightarrow x = \\ln 2$' }
        ],
        answer: '$x = 0$ or $x = \\ln 2$'
      },
      {
        q: `Find the domain of $y = \\ln\\dfrac{x-1}{x+2}$.`,
        steps: [
          { label: 'Need arg $>0$', content: '$\\dfrac{x-1}{x+2} > 0$' },
          { label: 'Critical', content: '$x = 1, -2$. Sign chart positive when both factors same sign.' }
        ],
        answer: '$x \\in (-\\infty, -2) \\cup (1, \\infty)$'
      },
      {
        q: `Find the domain of $y = \\log_3(x^2 - 3x + 2)$.`,
        steps: [
          { label: 'Need arg $>0$', content: '$(x-1)(x-2) > 0$' },
          { label: 'Sign chart', content: 'Positive outside roots.' }
        ],
        answer: '$x \\in (-\\infty, 1) \\cup (2, \\infty)$'
      },
      {
        q: `Express $y$ as a function of $x$: $\\ln y = 3\\ln x + \\ln 5$.`,
        steps: [
          { label: 'Combine', content: '$\\ln y = \\ln(x^3) + \\ln 5 = \\ln(5x^3)$' }
        ],
        answer: '$y = 5x^3$'
      },
      {
        q: `Show that $\\log_a b = \\dfrac{1}{\\log_b a}$.`,
        steps: [
          { label: 'Let $y = \\log_a b$', content: '$a^y = b$' },
          { label: 'Take $\\log_b$', content: '$y \\log_b a = 1$' },
          { label: 'Solve for $y$', content: '$y = \\dfrac{1}{\\log_b a}$' }
        ],
        answer: '$\\log_a b = \\dfrac{1}{\\log_b a}$ ✓'
      }
    ]
  },

  // ============================================================
  // CHAPTER 6: RIGHT TRIANGLE TRIG & UNIT CIRCLE
  // ============================================================
  {
    id: 'trig-basics',
    num: 6,
    title: 'Right Triangle Trig & Unit Circle',
    description: 'SOH-CAH-TOA, reference angles, special values, and inverse trig.',
    lessons: [
      {
        title: 'SOH-CAH-TOA',
        html: `
          <p>For a right triangle with angle $\\theta$, the three primary trig ratios are:</p>
          <div class="formula-card">
            <div class="formula-label">Primary ratios</div>
            <div class="formula-content">$\\sin\\theta = \\dfrac{\\text{opp}}{\\text{hyp}},\\;\\; \\cos\\theta = \\dfrac{\\text{adj}}{\\text{hyp}},\\;\\; \\tan\\theta = \\dfrac{\\text{opp}}{\\text{adj}}$</div>
          </div>
          <div class="formula-card">
            <div class="formula-label">Reciprocals</div>
            <div class="formula-content">$\\csc\\theta = \\dfrac{1}{\\sin\\theta},\\;\\; \\sec\\theta = \\dfrac{1}{\\cos\\theta},\\;\\; \\cot\\theta = \\dfrac{1}{\\tan\\theta} = \\dfrac{\\cos\\theta}{\\sin\\theta}$</div>
          </div>
        `
      },
      {
        title: 'Special angles & the unit circle',
        html: `
          <p>The unit circle is a circle of radius 1 centered at the origin. For any angle $\\theta$, the point on the circle is $(\\cos\\theta, \\sin\\theta)$.</p>
          <table>
            <thead><tr><th>$\\theta$ (rad)</th><th>$\\theta$ (deg)</th><th>$\\sin$</th><th>$\\cos$</th><th>$\\tan$</th></tr></thead>
            <tbody>
              <tr><td>$0$</td><td>$0°$</td><td>$0$</td><td>$1$</td><td>$0$</td></tr>
              <tr><td>$\\pi/6$</td><td>$30°$</td><td>$1/2$</td><td>$\\sqrt{3}/2$</td><td>$\\sqrt{3}/3$</td></tr>
              <tr><td>$\\pi/4$</td><td>$45°$</td><td>$\\sqrt{2}/2$</td><td>$\\sqrt{2}/2$</td><td>$1$</td></tr>
              <tr><td>$\\pi/3$</td><td>$60°$</td><td>$\\sqrt{3}/2$</td><td>$1/2$</td><td>$\\sqrt{3}$</td></tr>
              <tr><td>$\\pi/2$</td><td>$90°$</td><td>$1$</td><td>$0$</td><td>undef</td></tr>
            </tbody>
          </table>

          <h3>All Students Take Calculus (ASTC)</h3>
          <p>Signs of trig functions by quadrant:</p>
          <div class="quadrant-grid">
            <div><strong>QII: Sin +</strong>cos, tan, sec, cot, csc<br>only sin (& csc) positive</div>
            <div><strong>QI: All +</strong>everything positive</div>
            <div><strong>QIII: Tan +</strong>only tan (& cot) positive</div>
            <div><strong>QIV: Cos +</strong>only cos (& sec) positive</div>
          </div>

          <h3>Reference angles</h3>
          <p>The acute angle between the terminal side and the $x$-axis.</p>
          <ul>
            <li>QI: $\\theta_{\\text{ref}} = \\theta$</li>
            <li>QII: $\\theta_{\\text{ref}} = \\pi - \\theta$</li>
            <li>QIII: $\\theta_{\\text{ref}} = \\theta - \\pi$</li>
            <li>QIV: $\\theta_{\\text{ref}} = 2\\pi - \\theta$</li>
          </ul>
        `
      },
      {
        title: 'Radians & degrees',
        html: `
          <div class="formula-card">
            <div class="formula-label">Conversions</div>
            <div class="formula-content">
              Degrees → radians: multiply by $\\dfrac{\\pi}{180}$.<br>
              Radians → degrees: multiply by $\\dfrac{180}{\\pi}$.
            </div>
          </div>
          <div class="formula-card">
            <div class="formula-label">Arc length & sector area</div>
            <div class="formula-content">
              Arc length: $s = r\\theta$<br>
              Sector area: $A = \\tfrac{1}{2}r^2 \\theta$ (with $\\theta$ in radians)
            </div>
          </div>
        `
      },
      {
        title: 'Inverse trig functions',
        html: `
          <p>Inverse trig functions undo $\\sin$, $\\cos$, $\\tan$ but with restricted ranges to make them functions:</p>
          <table>
            <thead><tr><th>Function</th><th>Domain</th><th>Range</th></tr></thead>
            <tbody>
              <tr><td>$\\sin^{-1} x$</td><td>$[-1, 1]$</td><td>$\\left[-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right]$</td></tr>
              <tr><td>$\\cos^{-1} x$</td><td>$[-1, 1]$</td><td>$[0, \\pi]$</td></tr>
              <tr><td>$\\tan^{-1} x$</td><td>$\\mathbb{R}$</td><td>$\\left(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}\\right)$</td></tr>
            </tbody>
          </table>
          <div class="warning-card">
            <div class="warning-label">Important distinction</div>
            <p>$\\sin^{-1}(\\tfrac{1}{2}) = \\dfrac{\\pi}{6}$ (one specific value), but $\\sin\\theta = \\tfrac{1}{2}$ for $0 \\le \\theta < 2\\pi$ has solutions $\\theta = \\dfrac{\\pi}{6}$ and $\\dfrac{5\\pi}{6}$.</p>
          </div>
        `
      },
      {
        title: 'Given one trig value, find others',
        html: `
          <p>Strategy: Draw a right triangle in the correct quadrant.</p>
          <div class="example-card">
            <div class="example-label">Example</div>
            <p>If $\\sin\\theta = -\\dfrac{5}{13}$ and $\\dfrac{\\pi}{2} < \\theta < \\dfrac{3\\pi}{2}$, find the other 5.</p>
            <p>Negative sin and angle in QII or QIII; combined with sin neg → QIII. Opposite $=-5$, hyp $=13$, so adjacent $= -\\sqrt{169 - 25} = -12$ (neg in QIII).</p>
            <p>$\\cos\\theta = -\\dfrac{12}{13}$, $\\tan\\theta = \\dfrac{5}{12}$, $\\csc\\theta = -\\dfrac{13}{5}$, $\\sec\\theta = -\\dfrac{13}{12}$, $\\cot\\theta = \\dfrac{12}{5}$.</p>
          </div>
        `
      }
    ],
    practice: [
      {
        q: `Evaluate $\\csc\\dfrac{7\\pi}{4}$.`,
        steps: [
          { label: 'Reference', content: '$\\tfrac{7\\pi}{4}$ is in QIV; ref angle $\\tfrac{\\pi}{4}$.' },
          { label: 'Sin in QIV', content: '$\\sin\\tfrac{7\\pi}{4} = -\\dfrac{\\sqrt{2}}{2}$' },
          { label: 'Reciprocal', content: '$\\csc = -\\sqrt{2}$' }
        ],
        answer: '$-\\sqrt{2}$'
      },
      {
        q: `Evaluate $\\cos^{-1}\\bigl(\\tfrac{\\sqrt{3}}{2}\\bigr)$.`,
        steps: [
          { label: 'Range $[0,\\pi]$', content: 'Want angle with cos = $\\tfrac{\\sqrt{3}}{2}$ in $[0,\\pi]$.' }
        ],
        answer: '$\\dfrac{\\pi}{6}$'
      },
      {
        q: `Evaluate $\\cot\\bigl(\\sin^{-1}(-\\tfrac{3}{5})\\bigr)$.`,
        steps: [
          { label: 'Set up', content: 'Let $\\theta = \\sin^{-1}(-\\tfrac{3}{5})$. Then $\\sin\\theta = -\\tfrac{3}{5}$ and $\\theta \\in [-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}]$, so QIV.' },
          { label: 'Triangle', content: 'opp $= -3$, hyp $= 5$, adj $= \\sqrt{25-9} = 4$ (pos in QIV).' },
          { label: 'Cot', content: '$\\cot\\theta = \\dfrac{\\cos}{\\sin} = \\dfrac{4/5}{-3/5} = -\\dfrac{4}{3}$' }
        ],
        answer: '$-\\dfrac{4}{3}$'
      },
      {
        q: `Evaluate $\\sec^{-1}\\bigl(\\tan\\dfrac{5\\pi}{3}\\bigr)$.`,
        steps: [
          { label: 'Inner', content: '$\\tan\\tfrac{5\\pi}{3} = -\\sqrt{3}$ (QIV, ref $\\tfrac{\\pi}{3}$)' },
          { label: 'Outer', content: '$\\sec^{-1}(-\\sqrt{3})$ requires $\\sec\\theta = -\\sqrt{3}$, i.e., $\\cos\\theta = -\\dfrac{1}{\\sqrt{3}}$. Range of $\\sec^{-1}$ is $[0,\\pi] \\setminus \\{\\tfrac{\\pi}{2}\\}$.' }
        ],
        answer: '$\\sec^{-1}(-\\sqrt{3}) = \\cos^{-1}(-\\tfrac{1}{\\sqrt{3}}) \\approx 2.186$'
      },
      {
        q: `Evaluate $\\tan^{-1}(1)$.`,
        steps: [
          { label: 'Range', content: '$(-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2})$. $\\tan(\\tfrac{\\pi}{4}) = 1$.' }
        ],
        answer: '$\\dfrac{\\pi}{4}$'
      },
      {
        q: `Evaluate $\\sin\\bigl(\\cos^{-1}(-\\tfrac{1}{3})\\bigr)$.`,
        steps: [
          { label: 'Set', content: '$\\theta = \\cos^{-1}(-\\tfrac{1}{3}) \\in [0,\\pi]$, so $\\sin\\theta \\ge 0$.' },
          { label: 'Pythag', content: '$\\sin\\theta = \\sqrt{1 - \\tfrac{1}{9}} = \\sqrt{\\tfrac{8}{9}} = \\dfrac{2\\sqrt{2}}{3}$' }
        ],
        answer: '$\\dfrac{2\\sqrt{2}}{3}$'
      },
      {
        q: `If $\\sin\\theta = -\\tfrac{5}{13}$ and $\\tfrac{\\pi}{2} < \\theta < \\tfrac{3\\pi}{2}$, find the other 5 trig values.`,
        steps: [
          { label: 'Quadrant', content: 'Sin is negative; in range $(\\tfrac{\\pi}{2}, \\tfrac{3\\pi}{2})$ sin is positive in QII, negative in QIII. So $\\theta \\in$ QIII.' },
          { label: 'Sides', content: 'opp $=-5$, hyp $=13$, adj $=-\\sqrt{144}= -12$ in QIII.' },
          { label: 'Compute', content: '$\\cos = -\\tfrac{12}{13}$, $\\tan = \\tfrac{5}{12}$, $\\csc = -\\tfrac{13}{5}$, $\\sec = -\\tfrac{13}{12}$, $\\cot = \\tfrac{12}{5}$' }
        ],
        answer: '$\\cos = -\\tfrac{12}{13},\\;\\tan = \\tfrac{5}{12},\\;\\csc = -\\tfrac{13}{5},\\;\\sec = -\\tfrac{13}{12},\\;\\cot = \\tfrac{12}{5}$'
      },
      {
        q: `Given $\\cos y = \\tfrac{7}{25}$ where $\\pi < y < 2\\pi$, find the other 5 trig values.`,
        steps: [
          { label: 'Quadrant', content: '$\\cos$ is positive in this range means QIV.' },
          { label: 'Sides', content: 'adj $=7$, hyp $=25$, opp $=-\\sqrt{625-49}=-24$' },
          { label: 'Compute', content: '$\\sin = -\\tfrac{24}{25}$, $\\tan = -\\tfrac{24}{7}$, $\\csc = -\\tfrac{25}{24}$, $\\sec = \\tfrac{25}{7}$, $\\cot = -\\tfrac{7}{24}$' }
        ],
        answer: '$\\sin = -\\tfrac{24}{25},\\;\\tan = -\\tfrac{24}{7},\\;\\csc = -\\tfrac{25}{24},\\;\\sec = \\tfrac{25}{7},\\;\\cot = -\\tfrac{7}{24}$'
      },
      {
        q: `Find the exact value of $\\cot(-\\tfrac{7\\pi}{6})$.`,
        steps: [
          { label: 'Coterminal', content: '$-\\tfrac{7\\pi}{6} + 2\\pi = \\tfrac{5\\pi}{6}$ (QII)' },
          { label: 'Ref angle', content: '$\\tfrac{\\pi}{6}$' },
          { label: 'Cot in QII', content: 'cot negative; $\\cot\\tfrac{\\pi}{6} = \\sqrt{3}$. So $-\\sqrt{3}$' }
        ],
        answer: '$-\\sqrt{3}$'
      }
    ]
  },

  // ============================================================
  // CHAPTER 7: TRIG IDENTITIES & EQUATIONS
  // ============================================================
  {
    id: 'trig-identities',
    num: 7,
    title: 'Trig Identities & Equations',
    description: 'Pythagorean, double-angle identities, verifying identities, and solving trig equations on $[0, 2\\pi)$.',
    lessons: [
      {
        title: 'Fundamental identities',
        html: `
          <div class="formula-card">
            <div class="formula-label">Reciprocal & quotient</div>
            <div class="formula-content">
              $\\csc x = \\dfrac{1}{\\sin x},\\;\\sec x = \\dfrac{1}{\\cos x},\\;\\cot x = \\dfrac{1}{\\tan x} = \\dfrac{\\cos x}{\\sin x}$<br>
              $\\tan x = \\dfrac{\\sin x}{\\cos x}$
            </div>
          </div>
          <div class="formula-card">
            <div class="formula-label">Pythagorean identities</div>
            <div class="formula-content">
              $\\sin^2 x + \\cos^2 x = 1$<br>
              $1 + \\tan^2 x = \\sec^2 x$<br>
              $1 + \\cot^2 x = \\csc^2 x$
            </div>
          </div>
          <div class="formula-card">
            <div class="formula-label">Double-angle (often given)</div>
            <div class="formula-content">
              $\\sin(2x) = 2\\sin x\\cos x$<br>
              $\\cos(2x) = \\cos^2 x - \\sin^2 x = 1 - 2\\sin^2 x = 2\\cos^2 x - 1$<br>
              $\\tan(2x) = \\dfrac{2\\tan x}{1 - \\tan^2 x}$
            </div>
          </div>
          <div class="formula-card">
            <div class="formula-label">Even/Odd</div>
            <div class="formula-content">
              $\\cos(-x) = \\cos x$ (even); $\\sin(-x) = -\\sin x$ (odd); $\\tan(-x) = -\\tan x$ (odd)
            </div>
          </div>
        `
      },
      {
        title: 'Verifying identities — strategy',
        html: `
          <ol>
            <li>Pick the more complicated side; transform it into the other.</li>
            <li>Convert everything to $\\sin$ and $\\cos$ if stuck.</li>
            <li>Use Pythagorean identities to swap $1 - \\sin^2$ for $\\cos^2$, etc.</li>
            <li>Combine fractions; factor; multiply by conjugates.</li>
            <li>Never move terms across the $=$ — work on each side separately.</li>
          </ol>
        `
      },
      {
        title: 'Solving trig equations',
        html: `
          <p>Most problems ask for solutions on $0 \\le \\theta < 2\\pi$ (one full revolution). General steps:</p>
          <ol>
            <li>Isolate the trig function (or make a substitution if a multiple angle).</li>
            <li>Find <strong>all</strong> angles in $[0, 2\\pi)$ that satisfy it (use the unit circle and ASTC).</li>
            <li>If you have a multiple angle (e.g., $\\sin(2\\theta)$), first find all $2\\theta$ values within an <em>extended</em> interval (e.g., $[0, 4\\pi)$ for double angle), then divide.</li>
            <li>Factor when there are products or when a quadratic in trig.</li>
          </ol>
          <div class="warning-card">
            <div class="warning-label">Common pitfalls</div>
            <ul>
              <li>Don't divide by a trig function — you may lose solutions. Factor instead!</li>
              <li>If you square both sides (e.g., to eliminate roots), check for extraneous answers.</li>
            </ul>
          </div>
        `
      }
    ],
    practice: [
      {
        q: `Simplify $\\dfrac{1}{\\sec x - \\tan x} - \\dfrac{1}{\\sec x + \\tan x}$.`,
        steps: [
          { label: 'Common denom', content: '$\\dfrac{(\\sec x + \\tan x) - (\\sec x - \\tan x)}{\\sec^2 x - \\tan^2 x} = \\dfrac{2\\tan x}{1}$' }
        ],
        answer: '$2\\tan x$'
      },
      {
        q: `Simplify $\\dfrac{\\tan x - \\sin x\\cos x}{\\sin^2 x}$.`,
        steps: [
          { label: 'Common factor in num', content: '$\\sin x\\bigl(\\tfrac{1}{\\cos x} - \\cos x\\bigr) = \\sin x \\cdot \\dfrac{1 - \\cos^2 x}{\\cos x} = \\dfrac{\\sin^3 x}{\\cos x}$' },
          { label: 'Divide', content: '$\\dfrac{\\sin^3 x / \\cos x}{\\sin^2 x} = \\dfrac{\\sin x}{\\cos x} = \\tan x$' }
        ],
        answer: '$\\tan x$'
      },
      {
        q: `Simplify $\\dfrac{\\sin\\theta}{1 - \\cos\\theta} + \\dfrac{1 - \\cos\\theta}{\\sin\\theta}$.`,
        steps: [
          { label: 'Common denom', content: '$\\dfrac{\\sin^2\\theta + (1-\\cos\\theta)^2}{\\sin\\theta(1-\\cos\\theta)}$' },
          { label: 'Expand num', content: '$\\sin^2\\theta + 1 - 2\\cos\\theta + \\cos^2\\theta = 2 - 2\\cos\\theta = 2(1-\\cos\\theta)$' },
          { label: 'Cancel', content: '$\\dfrac{2(1-\\cos\\theta)}{\\sin\\theta(1-\\cos\\theta)} = \\dfrac{2}{\\sin\\theta} = 2\\csc\\theta$' }
        ],
        answer: '$2\\csc\\theta$'
      },
      {
        q: `Simplify $(1 + \\tan^2 x)(1 - \\sin^2 x)$.`,
        steps: [
          { label: 'Pythagorean', content: '$\\sec^2 x \\cdot \\cos^2 x = 1$' }
        ],
        answer: '$1$'
      },
      {
        q: `Prove $\\dfrac{1 - \\tan^2 x}{1 + \\tan^2 x} = \\cos^2 x - \\sin^2 x$.`,
        steps: [
          { label: 'Convert', content: '$\\dfrac{1 - \\sin^2 x/\\cos^2 x}{\\sec^2 x} = \\dfrac{(\\cos^2 x - \\sin^2 x)/\\cos^2 x}{1/\\cos^2 x} = \\cos^2 x - \\sin^2 x$ ✓' }
        ],
        answer: 'Identity verified.'
      },
      {
        q: `Solve $2\\cos x - 1 = 0$ on $[0, 2\\pi)$.`,
        steps: [
          { label: 'Isolate', content: '$\\cos x = \\tfrac{1}{2}$' },
          { label: 'Reference', content: '$\\tfrac{\\pi}{3}$; cos positive in QI, QIV' }
        ],
        answer: '$x = \\dfrac{\\pi}{3},\\; \\dfrac{5\\pi}{3}$'
      },
      {
        q: `Solve $2\\cos^2 x - 1 = 0$ on $[0, 2\\pi)$.`,
        steps: [
          { label: 'Isolate', content: '$\\cos^2 x = \\tfrac{1}{2} \\Rightarrow \\cos x = \\pm\\dfrac{\\sqrt{2}}{2}$' },
          { label: 'Solutions', content: 'Reference $\\tfrac{\\pi}{4}$ in all four quadrants.' }
        ],
        answer: '$x = \\dfrac{\\pi}{4},\\;\\dfrac{3\\pi}{4},\\;\\dfrac{5\\pi}{4},\\;\\dfrac{7\\pi}{4}$'
      },
      {
        q: `Solve $\\tan^2 x = \\tan x$ on $[0, 2\\pi)$.`,
        steps: [
          { label: 'Factor (don\'t divide!)', content: '$\\tan x(\\tan x - 1) = 0$' },
          { label: 'Solve each', content: '$\\tan x = 0 \\Rightarrow x = 0, \\pi$; $\\tan x = 1 \\Rightarrow x = \\tfrac{\\pi}{4}, \\tfrac{5\\pi}{4}$' }
        ],
        answer: '$x = 0,\\;\\dfrac{\\pi}{4},\\;\\pi,\\;\\dfrac{5\\pi}{4}$'
      },
      {
        q: `Solve $2\\cos^2 x = 1 - \\sin x$ on $[0, 2\\pi)$.`,
        steps: [
          { label: 'Pythag substitution', content: '$2(1 - \\sin^2 x) = 1 - \\sin x \\Rightarrow 2\\sin^2 x - \\sin x - 1 = 0$' },
          { label: 'Factor', content: '$(2\\sin x + 1)(\\sin x - 1) = 0$' },
          { label: 'Solve', content: '$\\sin x = -\\tfrac{1}{2} \\Rightarrow x = \\tfrac{7\\pi}{6}, \\tfrac{11\\pi}{6}$; $\\sin x = 1 \\Rightarrow x = \\tfrac{\\pi}{2}$' }
        ],
        answer: '$x = \\dfrac{\\pi}{2},\\;\\dfrac{7\\pi}{6},\\;\\dfrac{11\\pi}{6}$'
      },
      {
        q: `Solve $2\\sin\\theta = \\tan\\theta$ on $[0, 2\\pi)$.`,
        steps: [
          { label: 'Rewrite', content: '$2\\sin\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$' },
          { label: 'Move & factor', content: '$\\sin\\theta\\bigl(2 - \\dfrac{1}{\\cos\\theta}\\bigr) = 0$' },
          { label: 'Case A', content: '$\\sin\\theta = 0 \\Rightarrow \\theta = 0, \\pi$' },
          { label: 'Case B', content: '$2 - \\dfrac{1}{\\cos\\theta} = 0 \\Rightarrow \\cos\\theta = \\tfrac{1}{2} \\Rightarrow \\theta = \\tfrac{\\pi}{3}, \\tfrac{5\\pi}{3}$' }
        ],
        answer: '$\\theta = 0,\\;\\dfrac{\\pi}{3},\\;\\pi,\\;\\dfrac{5\\pi}{3}$'
      },
      {
        q: `Solve $2\\cos^2(2x) - 1 = 0$ on $[0, 2\\pi)$.`,
        steps: [
          { label: 'Isolate', content: '$\\cos^2(2x) = \\tfrac{1}{2} \\Rightarrow \\cos(2x) = \\pm\\dfrac{\\sqrt{2}}{2}$' },
          { label: 'Solve for $2x$', content: '$2x \\in [0, 4\\pi)$; solutions $2x = \\tfrac{\\pi}{4}, \\tfrac{3\\pi}{4}, \\tfrac{5\\pi}{4}, \\tfrac{7\\pi}{4}, \\tfrac{9\\pi}{4}, \\tfrac{11\\pi}{4}, \\tfrac{13\\pi}{4}, \\tfrac{15\\pi}{4}$' },
          { label: 'Divide by 2', content: '$x = \\tfrac{\\pi}{8}, \\tfrac{3\\pi}{8}, \\tfrac{5\\pi}{8}, \\tfrac{7\\pi}{8}, \\tfrac{9\\pi}{8}, \\tfrac{11\\pi}{8}, \\tfrac{13\\pi}{8}, \\tfrac{15\\pi}{8}$' }
        ],
        answer: '$x = \\dfrac{(2k+1)\\pi}{8}$ for $k=0,1,\\ldots,7$'
      },
      {
        q: `Solve $\\cos(3\\theta) = \\tfrac{1}{2}$ for $0 \\le \\theta < 2\\pi$.`,
        steps: [
          { label: 'For $3\\theta$', content: '$3\\theta \\in [0, 6\\pi)$. Cos $=\\tfrac{1}{2}$ at $\\tfrac{\\pi}{3} + 2\\pi k$ and $-\\tfrac{\\pi}{3} + 2\\pi k$ (i.e., $\\tfrac{5\\pi}{3} + 2\\pi k$).' },
          { label: 'List in $[0,6\\pi)$', content: '$3\\theta = \\tfrac{\\pi}{3},\\tfrac{5\\pi}{3},\\tfrac{7\\pi}{3},\\tfrac{11\\pi}{3},\\tfrac{13\\pi}{3},\\tfrac{17\\pi}{3}$' },
          { label: 'Divide', content: '$\\theta = \\tfrac{\\pi}{9},\\tfrac{5\\pi}{9},\\tfrac{7\\pi}{9},\\tfrac{11\\pi}{9},\\tfrac{13\\pi}{9},\\tfrac{17\\pi}{9}$' }
        ],
        answer: '$\\theta = \\tfrac{\\pi}{9},\\;\\tfrac{5\\pi}{9},\\;\\tfrac{7\\pi}{9},\\;\\tfrac{11\\pi}{9},\\;\\tfrac{13\\pi}{9},\\;\\tfrac{17\\pi}{9}$'
      },
      {
        q: `Solve $4\\sin^3\\theta + 4\\sin^2\\theta - \\sin\\theta - 1 = 0$ on $[0, 2\\pi)$.`,
        steps: [
          { label: 'Let $u = \\sin\\theta$', content: '$4u^3 + 4u^2 - u - 1 = 0$' },
          { label: 'Factor by grouping', content: '$4u^2(u+1) - (u+1) = (u+1)(4u^2 - 1) = (u+1)(2u-1)(2u+1) = 0$' },
          { label: 'Solve', content: '$\\sin\\theta = -1 \\Rightarrow \\theta = \\tfrac{3\\pi}{2}$; $\\sin\\theta = \\tfrac{1}{2} \\Rightarrow \\theta = \\tfrac{\\pi}{6}, \\tfrac{5\\pi}{6}$; $\\sin\\theta = -\\tfrac{1}{2} \\Rightarrow \\theta = \\tfrac{7\\pi}{6}, \\tfrac{11\\pi}{6}$' }
        ],
        answer: '$\\theta = \\dfrac{\\pi}{6},\\;\\dfrac{5\\pi}{6},\\;\\dfrac{7\\pi}{6},\\;\\dfrac{3\\pi}{2},\\;\\dfrac{11\\pi}{6}$'
      },
      {
        q: `Solve $\\sin x + 2\\sin x\\cos x = 0$ on $[0, 2\\pi]$.`,
        steps: [
          { label: 'Factor', content: '$\\sin x(1 + 2\\cos x) = 0$' },
          { label: 'Case A', content: '$\\sin x = 0 \\Rightarrow x = 0, \\pi, 2\\pi$' },
          { label: 'Case B', content: '$\\cos x = -\\tfrac{1}{2} \\Rightarrow x = \\tfrac{2\\pi}{3}, \\tfrac{4\\pi}{3}$' }
        ],
        answer: '$x = 0,\\;\\tfrac{2\\pi}{3},\\;\\pi,\\;\\tfrac{4\\pi}{3},\\;2\\pi$'
      },
      {
        q: `Solve $\\cos(2\\theta) = \\cos\\theta$ on $[0, 2\\pi)$.`,
        steps: [
          { label: 'Double-angle', content: '$\\cos 2\\theta = 2\\cos^2\\theta - 1$, so $2\\cos^2\\theta - 1 = \\cos\\theta$' },
          { label: 'Rearrange', content: '$2\\cos^2\\theta - \\cos\\theta - 1 = 0$' },
          { label: 'Factor', content: '$(2\\cos\\theta + 1)(\\cos\\theta - 1) = 0$' },
          { label: 'Solve', content: '$\\cos\\theta = -\\tfrac{1}{2} \\Rightarrow \\theta = \\tfrac{2\\pi}{3}, \\tfrac{4\\pi}{3}$; $\\cos\\theta = 1 \\Rightarrow \\theta = 0$' }
        ],
        answer: '$\\theta = 0,\\;\\dfrac{2\\pi}{3},\\;\\dfrac{4\\pi}{3}$'
      }
    ]
  },

  // ============================================================
  // CHAPTER 8: TRIG GRAPHS & SINUSOIDAL MODELING
  // ============================================================
  {
    id: 'trig-graphs',
    num: 8,
    title: 'Trig Graphs & Sinusoidal Modeling',
    description: 'Sine and cosine graphs, amplitude/period/phase shift, and modeling real-world data.',
    lessons: [
      {
        title: 'The sinusoid equation',
        html: `
          <div class="formula-card">
            <div class="formula-label">General form</div>
            <div class="formula-content">$y = A\\sin\\bigl[B(x - h)\\bigr] + k\\quad\\text{or}\\quad y = A\\cos\\bigl[B(x - h)\\bigr] + k$</div>
          </div>
          <table>
            <thead><tr><th>Parameter</th><th>Meaning</th></tr></thead>
            <tbody>
              <tr><td>$|A|$</td><td>Amplitude = $\\dfrac{\\text{max} - \\text{min}}{2}$</td></tr>
              <tr><td>$B$</td><td>Period $= \\dfrac{2\\pi}{|B|}$</td></tr>
              <tr><td>$h$</td><td>Horizontal (phase) shift; right for $h>0$</td></tr>
              <tr><td>$k$</td><td>Midline $y=k = \\dfrac{\\text{max} + \\text{min}}{2}$</td></tr>
              <tr><td>Sign of $A$</td><td>If $A < 0$, the graph is flipped vertically</td></tr>
            </tbody>
          </table>
        `
      },
      {
        title: 'Reading a graph to write an equation',
        html: `
          <ol>
            <li><strong>Find midline</strong>: $k = \\dfrac{\\text{max} + \\text{min}}{2}$.</li>
            <li><strong>Find amplitude</strong>: $A = \\dfrac{\\text{max} - \\text{min}}{2}$ (use positive unless asked to reflect).</li>
            <li><strong>Find period</strong>: distance between consecutive maxes (or mins). Then $B = \\dfrac{2\\pi}{\\text{period}}$.</li>
            <li><strong>Find phase shift</strong>:
              <ul>
                <li>For sine: $h$ is the $x$-value where the graph crosses the midline going UP.</li>
                <li>For cosine: $h$ is the $x$-value of the maximum.</li>
              </ul>
            </li>
          </ol>
        `
      },
      {
        title: 'Modeling word problems',
        html: `
          <p>Common scenarios: Ferris wheels, tides, temperatures, clocks, rotating waterwheels, etc.</p>
          <ol>
            <li>Identify the <strong>amplitude</strong> (half the swing).</li>
            <li>Identify the <strong>midline</strong> (the average value).</li>
            <li>Identify the <strong>period</strong> (one full cycle).</li>
            <li>Decide whether to use sine or cosine and find the <strong>phase shift</strong>.
              <ul>
                <li>If you know the time of a maximum/minimum, cosine is often easier.</li>
                <li>If you know when the value equals the midline (going up), sine is easier.</li>
              </ul>
            </li>
            <li>Write equation; check by plugging in known points.</li>
            <li>Use the equation to answer questions about the situation.</li>
          </ol>
          <div class="tip-card">
            <div class="tip-label">Ferris wheel tip</div>
            <p>Standard setup: $h(t) = -r\\cos\\bigl(\\tfrac{2\\pi}{T} t\\bigr) + (r + \\text{ground level})$, when you start at the bottom and time $t$ in same units as $T$.</p>
          </div>
        `
      }
    ],
    practice: [
      {
        q: `For $y = 3\\sin(2x)$, state amplitude, period, phase shift, and vertical shift.`,
        steps: [
          { label: 'Read', content: '$A = 3$; $B = 2$ so period $= \\tfrac{2\\pi}{2} = \\pi$; no phase shift; no vertical shift.' }
        ],
        answer: 'Amp $3$, period $\\pi$, phase shift $0$, midline $y=0$'
      },
      {
        q: `For $y = -2\\cos(x - \\tfrac{\\pi}{4})$, state amplitude, period, phase shift, and vertical shift.`,
        steps: [
          { label: 'Read', content: '$|A| = 2$ (flipped because negative); $B=1$ so period $2\\pi$; phase shift $\\tfrac{\\pi}{4}$ right; no vert shift.' }
        ],
        answer: 'Amp $2$ (flipped), period $2\\pi$, phase shift right $\\tfrac{\\pi}{4}$, midline $y=0$'
      },
      {
        q: `For $y = 2\\sin\\bigl[3(x - \\tfrac{\\pi}{4})\\bigr] + 1$, state amplitude, period, phase shift, and vertical shift.`,
        steps: [
          { label: 'Read', content: 'Amp $=2$; period $= \\tfrac{2\\pi}{3}$; phase shift right $\\tfrac{\\pi}{4}$; midline $y = 1$.' }
        ],
        answer: 'Amp $2$, period $\\tfrac{2\\pi}{3}$, phase shift right $\\tfrac{\\pi}{4}$, midline $y = 1$'
      },
      {
        q: `Graph requirement: write a sine equation for a sinusoid with max $8$, min $-4$, period $4\\pi$, and a max at $x = \\pi$.`,
        steps: [
          { label: 'Midline', content: '$k = \\tfrac{8 + (-4)}{2} = 2$' },
          { label: 'Amp', content: '$A = \\tfrac{8 - (-4)}{2} = 6$' },
          { label: 'B', content: 'Period $4\\pi$ → $B = \\tfrac{2\\pi}{4\\pi} = \\tfrac{1}{2}$' },
          { label: 'Phase shift (sine)', content: 'Sine\'s max occurs $\\tfrac{1}{4}$ period after the midline crossing. Period is $4\\pi$ so quarter-period $= \\pi$. Max at $x=\\pi$ means crossing midline going up at $x = 0$. So $h = 0$.' }
        ],
        answer: '$y = 6\\sin\\bigl[\\tfrac{1}{2}x\\bigr] + 2$'
      },
      {
        q: `Average monthly temp: January (t=1) is coldest at 18°F, July (t=7) hottest at 88°F. Write a sinusoidal model.`,
        steps: [
          { label: 'Midline', content: '$k = \\tfrac{18+88}{2} = 53$' },
          { label: 'Amp', content: '$A = \\tfrac{88-18}{2} = 35$' },
          { label: 'Period', content: '$12$ months, so $B = \\tfrac{2\\pi}{12} = \\tfrac{\\pi}{6}$' },
          { label: 'Cosine model', content: 'Min at $t=1$ → use $-\\cos$ shifted: $T(t) = -35\\cos\\bigl[\\tfrac{\\pi}{6}(t-1)\\bigr] + 53$' }
        ],
        answer: '$T(t) = -35\\cos\\bigl[\\dfrac{\\pi}{6}(t-1)\\bigr] + 53$'
      },
      {
        q: `Using the temperature model above, in what month(s) is the temperature 35.5°F?`,
        steps: [
          { label: 'Set equal', content: '$-35\\cos\\bigl[\\tfrac{\\pi}{6}(t-1)\\bigr] + 53 = 35.5 \\Rightarrow \\cos\\bigl[\\tfrac{\\pi}{6}(t-1)\\bigr] = 0.5$' },
          { label: 'Solve', content: '$\\tfrac{\\pi}{6}(t-1) = \\tfrac{\\pi}{3}$ or $\\tfrac{5\\pi}{3}$' },
          { label: 'Compute $t$', content: '$t - 1 = 2$ → $t=3$ (March); $t - 1 = 10$ → $t=11$ (November)' }
        ],
        answer: 'March (t=3) and November (t=11)'
      },
      {
        q: `Ferris wheel: radius 25 ft, period 40 sec, lowest point 5 ft above ground, you board at the bottom. Write $h(t)$.`,
        steps: [
          { label: 'Midline', content: 'Center is $5 + 25 = 30$ ft above ground, so $k = 30$' },
          { label: 'Amp', content: '$A = 25$' },
          { label: 'B', content: '$\\tfrac{2\\pi}{40} = \\tfrac{\\pi}{20}$' },
          { label: 'Phase', content: 'Lowest at $t=0$ → use $-\\cos$' }
        ],
        answer: '$h(t) = -25\\cos\\bigl(\\tfrac{\\pi}{20}t\\bigr) + 30$'
      },
      {
        q: `Same Ferris wheel: how high are you 13 seconds after boarding?`,
        steps: [
          { label: 'Plug in', content: '$h(13) = -25\\cos\\bigl(\\tfrac{13\\pi}{20}\\bigr) + 30$' },
          { label: 'Compute', content: '$\\cos\\bigl(\\tfrac{13\\pi}{20}\\bigr) \\approx -0.4540$' },
          { label: 'Result', content: '$h(13) \\approx 25(0.4540) + 30 \\approx 41.35$ ft' }
        ],
        answer: '$\\approx 41.35$ ft'
      },
      {
        q: `Same Ferris wheel: in the first revolution, for what time intervals are you at least 40 ft up?`,
        steps: [
          { label: 'Set up', content: '$-25\\cos\\bigl(\\tfrac{\\pi}{20}t\\bigr) + 30 \\ge 40 \\Rightarrow \\cos\\bigl(\\tfrac{\\pi}{20}t\\bigr) \\le -\\tfrac{2}{5}$' },
          { label: 'Solve inequality', content: '$\\cos^{-1}(-2/5) \\approx 1.9823$ rad. Cos is $\\le -2/5$ between this and $2\\pi - 1.9823 \\approx 4.3009$.' },
          { label: 'Translate', content: '$\\tfrac{\\pi}{20}t \\in [1.9823, 4.3009]$ → $t \\in [12.62, 27.38]$ approx.' }
        ],
        answer: '$t \\in [12.62, 27.38]$ seconds (approximately)'
      },
      {
        q: `Tide at harbor: low tide 2 ft at 4:00 AM, high tide 18 ft at 10:30 AM. Let $t$ = hours after midnight. Write $D(t)$.`,
        steps: [
          { label: 'Midline', content: '$k = \\tfrac{2+18}{2} = 10$' },
          { label: 'Amp', content: '$A = 8$' },
          { label: 'Half-period', content: 'Low to high $=10.5 - 4 = 6.5$ hr, so period $= 13$ hr, and $B = \\tfrac{2\\pi}{13}$' },
          { label: 'Shift', content: 'Cosine has max at $t = 10.5$. So $D(t) = 8\\cos\\bigl[\\tfrac{2\\pi}{13}(t - 10.5)\\bigr] + 10$' }
        ],
        answer: '$D(t) = 8\\cos\\bigl[\\dfrac{2\\pi}{13}(t - 10.5)\\bigr] + 10$'
      },
      {
        q: `Using the tide model, what is the depth at noon (t=12)?`,
        steps: [
          { label: 'Plug', content: '$D(12) = 8\\cos\\bigl[\\tfrac{2\\pi}{13}(1.5)\\bigr] + 10 = 8\\cos\\bigl(\\tfrac{3\\pi}{13}\\bigr) + 10$' },
          { label: 'Compute', content: '$\\cos(3\\pi/13) \\approx 0.7485$. $D(12) \\approx 16.0$ ft' }
        ],
        answer: '$\\approx 16.0$ ft'
      }
    ]
  },

  // ============================================================
  // CHAPTER 9: LAW OF SINES, COSINES, AREA
  // ============================================================
  {
    id: 'law-sines-cosines',
    num: 9,
    title: 'Law of Sines, Cosines & Area',
    description: 'Solving non-right triangles, area formulas (incl. Heron\'s), and the ambiguous case.',
    lessons: [
      {
        title: 'Naming conventions',
        html: `
          <p>In triangle $ABC$, the side opposite angle $A$ is $a$, opposite $B$ is $b$, opposite $C$ is $c$.</p>
        `
      },
      {
        title: 'Law of Sines',
        html: `
          <div class="formula-card">
            <div class="formula-label">Law of Sines</div>
            <div class="formula-content">$\\dfrac{\\sin A}{a} = \\dfrac{\\sin B}{b} = \\dfrac{\\sin C}{c}$</div>
          </div>
          <p>Use when you know:</p>
          <ul>
            <li><strong>AAS</strong> – two angles and a side opposite one of them.</li>
            <li><strong>ASA</strong> – two angles and the included side (find the third angle, then use LoS).</li>
            <li><strong>SSA</strong> – two sides and an angle opposite one (this is the ambiguous case).</li>
          </ul>

          <h3>Ambiguous Case (SSA)</h3>
          <p>Given angle $A$, sides $a$ and $b$ (with $a$ opposite the known angle):</p>
          <p>Compute $h = b\\sin A$.</p>
          <table>
            <thead><tr><th>Condition</th><th>Triangles</th></tr></thead>
            <tbody>
              <tr><td>$a < h$</td><td>0</td></tr>
              <tr><td>$a = h$</td><td>1 (right)</td></tr>
              <tr><td>$h < a < b$</td><td>2</td></tr>
              <tr><td>$a \\ge b$</td><td>1</td></tr>
            </tbody>
          </table>
          <div class="warning-card">
            <div class="warning-label">In Practice</div>
            <p>If $\\sin B$ from the formula is between 0 and 1, there's a possible obtuse case: $B' = 180° - B$. Check whether $A + B' < 180°$.</p>
          </div>
        `
      },
      {
        title: 'Law of Cosines',
        html: `
          <div class="formula-card">
            <div class="formula-label">Law of Cosines</div>
            <div class="formula-content">
              $c^2 = a^2 + b^2 - 2ab\\cos C$<br>
              $a^2 = b^2 + c^2 - 2bc\\cos A$<br>
              $b^2 = a^2 + c^2 - 2ac\\cos B$
            </div>
          </div>
          <p>Use when:</p>
          <ul>
            <li><strong>SAS</strong> – two sides and the included angle.</li>
            <li><strong>SSS</strong> – all three sides.</li>
          </ul>
        `
      },
      {
        title: 'Area formulas',
        html: `
          <div class="formula-card">
            <div class="formula-label">SAS Area</div>
            <div class="formula-content">$K = \\tfrac{1}{2}ab\\sin C = \\tfrac{1}{2}bc\\sin A = \\tfrac{1}{2}ac\\sin B$</div>
          </div>
          <div class="formula-card">
            <div class="formula-label">Heron's Formula (SSS)</div>
            <div class="formula-content">$K = \\sqrt{s(s-a)(s-b)(s-c)}$ where $s = \\dfrac{a+b+c}{2}$</div>
          </div>
        `
      }
    ],
    practice: [
      {
        q: `Solve triangle NOP: $n=6$, $o=12$, $p=11$.`,
        steps: [
          { label: 'SSS → LoC', content: 'Find largest angle first (opposite largest side $o=12$).' },
          { label: 'Angle O', content: '$\\cos O = \\dfrac{n^2 + p^2 - o^2}{2np} = \\dfrac{36 + 121 - 144}{132} = \\dfrac{13}{132} \\approx 0.0985$. $O \\approx 84.3°$' },
          { label: 'Angle N', content: '$\\sin N / 6 = \\sin O / 12 \\Rightarrow \\sin N = \\dfrac{6 \\sin 84.3°}{12} \\approx 0.4974$. $N \\approx 29.8°$' },
          { label: 'Angle P', content: '$180 - 84.3 - 29.8 = 65.9°$' }
        ],
        answer: '$N \\approx 29.8°,\\; O \\approx 84.3°,\\; P \\approx 65.9°$'
      },
      {
        q: `Triangle RST: $S = 25°$, $r = 14$, $s = 16$. How many triangles?`,
        steps: [
          { label: 'Height', content: '$h = r\\sin S = 14 \\sin 25° \\approx 5.92$' },
          { label: 'Compare', content: '$s = 16 \\ge r = 14$, so exactly 1 triangle.' }
        ],
        answer: '1 triangle'
      },
      {
        q: `Triangle RST: $S = 25°$, $r = 25$, $s = 15$. How many triangles?`,
        steps: [
          { label: 'Height', content: '$h = 25 \\sin 25° \\approx 10.57$' },
          { label: 'Compare', content: '$h < s < r$ (since $10.57 < 15 < 25$), so 2 triangles.' }
        ],
        answer: '2 triangles'
      },
      {
        q: `Triangle RST: $S = 25°$, $r = 14$, $s = 4$. How many triangles?`,
        steps: [
          { label: 'Height', content: '$h = 14 \\sin 25° \\approx 5.92$' },
          { label: 'Compare', content: '$s = 4 < h$, so 0 triangles.' }
        ],
        answer: '0 triangles'
      },
      {
        q: `In $\\triangle ABC$: $A = 42°$, $B = 70°$, $a = 15$. Solve.`,
        steps: [
          { label: 'C', content: '$180 - 42 - 70 = 68°$' },
          { label: 'LoS', content: '$\\dfrac{\\sin 42°}{15} = \\dfrac{\\sin 70°}{b}$ → $b = \\dfrac{15 \\sin 70°}{\\sin 42°} \\approx 21.07$' },
          { label: 'c', content: '$c = \\dfrac{15 \\sin 68°}{\\sin 42°} \\approx 20.79$' }
        ],
        answer: '$C = 68°,\\; b \\approx 21.07,\\; c \\approx 20.79$'
      },
      {
        q: `In $\\triangle ABC$: $a = 8$, $b = 11$, $C = 58°$. Find $c$ and remaining angles.`,
        steps: [
          { label: 'LoC for $c$', content: '$c^2 = 64 + 121 - 176\\cos 58° \\approx 185 - 93.27 \\approx 91.73$. $c \\approx 9.578$' },
          { label: 'Angle A', content: '$\\sin A = \\dfrac{8\\sin 58°}{9.578} \\approx 0.7084$, $A \\approx 45.1°$' },
          { label: 'B', content: '$180 - 58 - 45.1 = 76.9°$' }
        ],
        answer: '$c \\approx 9.578,\\; A \\approx 45.1°,\\; B \\approx 76.9°$'
      },
      {
        q: `In $\\triangle ABC$: $a = 7$, $b = 10$, $A = 35°$. Find all possible values of $B$.`,
        steps: [
          { label: 'LoS', content: '$\\dfrac{\\sin 35°}{7} = \\dfrac{\\sin B}{10}$ → $\\sin B = \\dfrac{10 \\sin 35°}{7} \\approx 0.8194$' },
          { label: 'Two solutions', content: '$B \\approx 55.1°$ or $B \\approx 180 - 55.1 = 124.9°$' },
          { label: 'Check both', content: '$35 + 124.9 = 159.9° < 180°$ ✓; $35 + 55.1 = 90.1° < 180°$ ✓' }
        ],
        answer: '$B \\approx 55.1°$ or $B \\approx 124.9°$'
      },
      {
        q: `Parallelogram ABCD: $\\angle A = 35°$, $AB = 8$, $AD = 10$. Find the area in exact form.`,
        steps: [
          { label: 'Triangle area', content: 'Two triangles, area each $= \\tfrac{1}{2}(8)(10)\\sin 35° = 40\\sin 35°$' },
          { label: 'Parallelogram', content: '$= 80\\sin 35°$' }
        ],
        answer: '$80\\sin 35°$ (exact); $\\approx 45.89$ sq units'
      },
      {
        q: `Same parallelogram: find the diagonals.`,
        steps: [
          { label: 'Diagonal AC (across $\\angle A$ to opposite vertex)', content: '$AC^2 = 8^2 + 10^2 - 2(8)(10)\\cos 35° \\approx 164 - 131.06 \\approx 32.94$. $AC \\approx 5.74$' },
          { label: 'Diagonal BD', content: 'Angle at B is $180° - 35° = 145°$. $BD^2 = 64 + 100 - 160\\cos 145° \\approx 164 + 131.06 \\approx 295.06$. $BD \\approx 17.18$' }
        ],
        answer: '$AC \\approx 5.74$, $BD \\approx 17.18$'
      },
      {
        q: `In $\\triangle ABC$: $a = 10$, $b = 12$, area $= 30\\sqrt{3}$ sq. Solve.`,
        steps: [
          { label: 'Area formula', content: '$\\tfrac{1}{2}(10)(12)\\sin C = 30\\sqrt{3} \\Rightarrow \\sin C = \\dfrac{\\sqrt{3}}{2}$' },
          { label: 'C', content: '$C = 60°$ or $120°$' },
          { label: 'Case C=60°: LoC', content: '$c^2 = 100 + 144 - 240\\cos 60° = 244 - 120 = 124$. $c = 2\\sqrt{31}$' },
          { label: 'Case C=120°: LoC', content: '$c^2 = 244 - 240(-\\tfrac{1}{2}) = 364$. $c = 2\\sqrt{91}$' },
          { label: 'Solve A, B for each', content: 'Use LoS to find A and B.' }
        ],
        answer: 'Two possible triangles; $C = 60°$ gives $c = 2\\sqrt{31}$; $C = 120°$ gives $c = 2\\sqrt{91}$.'
      },
      {
        q: `Two ships: leave port together. Ship A: 15 mph N30°E. Ship B: 20 mph S40°E. How far apart after 3 hours?`,
        steps: [
          { label: 'Distances', content: 'A: $45$ mi. B: $60$ mi.' },
          { label: 'Angle between paths', content: 'N30°E and S40°E both measured from N/S. From north $+30$ to south $40$ from east means angle between is $180° - 30° - 40° = 110°$.' },
          { label: 'LoC', content: '$d^2 = 45^2 + 60^2 - 2(45)(60)\\cos 110°$' },
          { label: 'Compute', content: '$d^2 = 2025 + 3600 - 5400(-0.342) \\approx 5625 + 1846.8 \\approx 7471.8$. $d \\approx 86.44$ mi' }
        ],
        answer: '$\\approx 86.44$ miles'
      }
    ]
  },

  // ============================================================
  // CHAPTER 10: CONICS
  // ============================================================
  {
    id: 'conics',
    num: 10,
    title: 'Conics',
    description: 'Circles, parabolas, ellipses, and hyperbolas. Equations, key features, and applications.',
    lessons: [
      {
        title: 'Circles',
        html: `
          <div class="formula-card">
            <div class="formula-label">Circle (center-radius form)</div>
            <div class="formula-content">$(x-h)^2 + (y-k)^2 = r^2$ → center $(h,k)$, radius $r$.</div>
          </div>
          <p>To convert $x^2 + y^2 + Ax + By + C = 0$ to standard form, complete the square in both $x$ and $y$.</p>
        `
      },
      {
        title: 'Parabolas',
        html: `
          <div class="formula-card">
            <div class="formula-label">Parabolas centered at origin</div>
            <div class="formula-content">
              <strong>Opens right/left</strong> (axis horizontal): $y^2 = 4ax$<br>
              &nbsp;&nbsp;Vertex $(0,0)$, focus $(a, 0)$, directrix $x = -a$<br>
              <strong>Opens up/down</strong> (axis vertical): $x^2 = 4ay$<br>
              &nbsp;&nbsp;Vertex $(0,0)$, focus $(0, a)$, directrix $y = -a$
            </div>
          </div>
          <p>If $a > 0$, opens right/up; if $a < 0$, opens left/down.</p>
          <p>Note: $|a|$ is the focal distance from the vertex.</p>
        `
      },
      {
        title: 'Ellipses',
        html: `
          <div class="formula-card">
            <div class="formula-label">Ellipse centered at $(h,k)$</div>
            <div class="formula-content">
              $\\dfrac{(x-h)^2}{a^2} + \\dfrac{(y-k)^2}{b^2} = 1$<br>
              with $a > b > 0$:
              <ul>
                <li>If denominator larger under $x$: major axis horizontal; vertices at $(h \\pm a, k)$, co-vertices $(h, k\\pm b)$.</li>
                <li>If under $y$ is larger: major axis vertical.</li>
              </ul>
              Foci on major axis at distance $c$ from center where $c^2 = a^2 - b^2$.
            </div>
          </div>
        `
      },
      {
        title: 'Hyperbolas',
        html: `
          <div class="formula-card">
            <div class="formula-label">Hyperbola (opens left/right)</div>
            <div class="formula-content">$\\dfrac{(x-h)^2}{a^2} - \\dfrac{(y-k)^2}{b^2} = 1$ — vertices $(h\\pm a, k)$, foci $(h\\pm c, k)$ with $c^2 = a^2 + b^2$.</div>
          </div>
          <div class="formula-card">
            <div class="formula-label">Hyperbola (opens up/down)</div>
            <div class="formula-content">$\\dfrac{(y-k)^2}{a^2} - \\dfrac{(x-h)^2}{b^2} = 1$ — vertices $(h, k\\pm a)$, foci $(h, k\\pm c)$.</div>
          </div>
          <div class="formula-card">
            <div class="formula-label">Asymptotes (for $(h,k)$-centered)</div>
            <div class="formula-content">
              Opens left/right: $y - k = \\pm\\dfrac{b}{a}(x-h)$<br>
              Opens up/down: $y - k = \\pm\\dfrac{a}{b}(x-h)$
            </div>
          </div>
        `
      },
      {
        title: 'Identifying conics',
        html: `
          <p>From $Ax^2 + By^2 + \\ldots = 0$ (no $xy$ term):</p>
          <ul>
            <li>$A = B$ (same sign, same coefficient) → <strong>circle</strong></li>
            <li>$A \\ne B$, same sign → <strong>ellipse</strong></li>
            <li>Opposite signs → <strong>hyperbola</strong></li>
            <li>Only one squared term → <strong>parabola</strong></li>
          </ul>
        `
      }
    ],
    practice: [
      {
        q: `Write the circle equation: center $(-2, 3)$, radius $5$.`,
        answer: '$(x+2)^2 + (y-3)^2 = 25$'
      },
      {
        q: `Find the equation of a circle whose diameter has endpoints $(1, -2)$ and $(7, 4)$.`,
        steps: [
          { label: 'Center', content: 'Midpoint $= (4, 1)$' },
          { label: 'Radius', content: 'Half the distance: $\\tfrac{1}{2}\\sqrt{(7-1)^2 + (4+2)^2} = \\tfrac{1}{2}\\sqrt{72} = 3\\sqrt{2}$' }
        ],
        answer: '$(x-4)^2 + (y-1)^2 = 18$'
      },
      {
        q: `Convert $x^2 + y^2 - 6x + 8y = 0$ to standard form. State center and radius.`,
        steps: [
          { label: 'Group', content: '$(x^2 - 6x) + (y^2 + 8y) = 0$' },
          { label: 'Complete squares', content: '$(x-3)^2 - 9 + (y+4)^2 - 16 = 0$' },
          { label: 'Rearrange', content: '$(x-3)^2 + (y+4)^2 = 25$' }
        ],
        answer: 'Center $(3, -4)$, radius $5$'
      },
      {
        q: `Find the parabola with focus $(-63/8, -7)$ and directrix $x = -65/8$.`,
        steps: [
          { label: 'Axis horizontal', content: 'Vertex is midpoint of focus and the foot of perp from focus to directrix.' },
          { label: 'Vertex', content: '$\\bigl(\\tfrac{-63/8 + (-65/8)}{2}, -7\\bigr) = (-8, -7)$' },
          { label: 'Find $a$', content: 'Distance from vertex to focus: $|{-63/8 - (-8)}| = |{-63/8 + 64/8}| = 1/8$. So $a = 1/8$.' },
          { label: 'Equation', content: '$(y+7)^2 = 4(1/8)(x+8) = \\tfrac{1}{2}(x+8)$' }
        ],
        answer: '$(y+7)^2 = \\dfrac{1}{2}(x+8)$'
      },
      {
        q: `Given $3x^2 + 4y^2 + 6x - 8y - 5 = 0$, convert to standard form and identify.`,
        steps: [
          { label: 'Group', content: '$3(x^2 + 2x) + 4(y^2 - 2y) = 5$' },
          { label: 'Complete', content: '$3(x+1)^2 - 3 + 4(y-1)^2 - 4 = 5$' },
          { label: 'Rearrange', content: '$3(x+1)^2 + 4(y-1)^2 = 12 \\Rightarrow \\dfrac{(x+1)^2}{4} + \\dfrac{(y-1)^2}{3} = 1$' },
          { label: 'Identify', content: 'Ellipse, center $(-1, 1)$, $a^2 = 4 \\Rightarrow a=2$, $b^2 = 3 \\Rightarrow b=\\sqrt{3}$, $c^2 = 1 \\Rightarrow c=1$' },
          { label: 'Foci', content: '$(-1 \\pm 1, 1)$ → $(0,1)$ and $(-2,1)$' },
          { label: '$x$-intercepts', content: 'Set $y=0$: $\\dfrac{(x+1)^2}{4} + \\dfrac{1}{3} = 1 \\Rightarrow (x+1)^2 = \\dfrac{8}{3} \\Rightarrow x = -1 \\pm \\sqrt{8/3}$' },
          { label: '$y$-intercepts', content: 'Set $x=0$: $\\dfrac{1}{4} + \\dfrac{(y-1)^2}{3} = 1 \\Rightarrow (y-1)^2 = \\dfrac{9}{4} \\Rightarrow y = -\\tfrac{1}{2}, \\tfrac{5}{2}$' }
        ],
        answer: 'Ellipse, center $(-1,1)$, foci $(0,1)$ and $(-2,1)$, vertices $(1,1), (-3,1)$'
      },
      {
        q: `Identify and give the center of $9x^2 - 16y^2 - 72x - 64y - 64 = 0$.`,
        steps: [
          { label: 'Group', content: '$9(x^2 - 8x) - 16(y^2 + 4y) = 64$' },
          { label: 'Complete', content: '$9(x-4)^2 - 144 - 16(y+2)^2 + 64 = 64$' },
          { label: 'Rearrange', content: '$9(x-4)^2 - 16(y+2)^2 = 144 \\Rightarrow \\dfrac{(x-4)^2}{16} - \\dfrac{(y+2)^2}{9} = 1$' }
        ],
        answer: 'Hyperbola, center $(4, -2)$, $a=4$, $b=3$'
      },
      {
        q: `For the hyperbola above, give vertices, foci, and asymptotes.`,
        steps: [
          { label: 'Vertices', content: '$(4 \\pm 4, -2)$ → $(8,-2), (0,-2)$' },
          { label: '$c$', content: '$c = \\sqrt{16+9} = 5$' },
          { label: 'Foci', content: '$(4 \\pm 5, -2)$ → $(9,-2), (-1,-2)$' },
          { label: 'Asymptotes', content: '$y + 2 = \\pm \\tfrac{3}{4}(x-4)$' }
        ],
        answer: 'Vertices $(8,-2),(0,-2)$; Foci $(9,-2),(-1,-2)$; Asymptotes $y+2 = \\pm\\tfrac{3}{4}(x-4)$'
      },
      {
        q: `Solve the system: $\\begin{cases} 6xy + 15y^2 + 30 = 0 \\\\ xy + 3y^2 = 10 \\end{cases}$`,
        steps: [
          { label: 'Multiply eq 2', content: '$6xy + 18y^2 = 60$' },
          { label: 'Subtract from eq 1', content: '$(6xy + 15y^2 + 30) - (6xy + 18y^2) = 0 - 60 \\Rightarrow -3y^2 + 30 = -60$' },
          { label: 'Solve', content: '$-3y^2 = -90 \\Rightarrow y^2 = 30 \\Rightarrow y = \\pm\\sqrt{30}$' },
          { label: 'Find x', content: 'From eq 2: $xy = 10 - 3(30) = -80$. So $x = -80/y = \\mp \\dfrac{80}{\\sqrt{30}} = \\mp \\dfrac{8\\sqrt{30}}{3}$' }
        ],
        answer: '$\\bigl(-\\tfrac{8\\sqrt{30}}{3}, \\sqrt{30}\\bigr)$ and $\\bigl(\\tfrac{8\\sqrt{30}}{3}, -\\sqrt{30}\\bigr)$'
      },
      {
        q: `Solve: $\\begin{cases} x^2 + 3y^2 = 12 \\\\ x - 3y = -6 \\end{cases}$`,
        steps: [
          { label: 'Solve linear for x', content: '$x = 3y - 6$' },
          { label: 'Substitute', content: '$(3y-6)^2 + 3y^2 = 12 \\Rightarrow 9y^2 - 36y + 36 + 3y^2 = 12$' },
          { label: 'Simplify', content: '$12y^2 - 36y + 24 = 0 \\Rightarrow y^2 - 3y + 2 = 0 \\Rightarrow (y-1)(y-2)=0$' },
          { label: 'Find $x$', content: '$y=1 \\Rightarrow x = -3$; $y=2 \\Rightarrow x = 0$' }
        ],
        answer: '$(-3, 1)$ and $(0, 2)$'
      },
      {
        q: `Semielliptical bridge arch: span 100 ft, height 10 ft at distance 40 ft from the center. Find the height at the center.`,
        steps: [
          { label: 'Set up', content: 'Center at origin. Half-width $a = 50$. Equation: $\\dfrac{x^2}{2500} + \\dfrac{y^2}{b^2} = 1$. At $x = 40$, $y = 10$.' },
          { label: 'Find $b^2$', content: '$\\dfrac{1600}{2500} + \\dfrac{100}{b^2} = 1 \\Rightarrow \\dfrac{100}{b^2} = \\dfrac{9}{25} \\Rightarrow b^2 = \\dfrac{2500}{9}$' },
          { label: 'Height at center', content: '$b = \\sqrt{2500/9} = \\dfrac{50}{3} \\approx 16.7$ ft' }
        ],
        answer: '$\\approx 16.7$ ft'
      },
      {
        q: `Satellite dish (parabolic): 8 ft across, 1.5 ft deep at the center. Where is the focus relative to the vertex?`,
        steps: [
          { label: 'Set up', content: 'Vertex at origin, opens up: $x^2 = 4ay$. Width 8 ft → $x = \\pm 4$ at the depth $y = 1.5$.' },
          { label: 'Solve for $a$', content: '$16 = 4a(1.5) = 6a \\Rightarrow a = \\dfrac{8}{3}$' }
        ],
        answer: 'Focus at $\\dfrac{8}{3} \\approx 2.67$ ft above the vertex.'
      },
      {
        q: `Bridge with elliptical arch: height 7 m, base width 40 m. Horizontal roadway 2 m above arch center. How far is the roadway above the arch at 8 m from center?`,
        steps: [
          { label: 'Set up', content: 'Center origin. $a = 20$, $b = 7$. $\\dfrac{x^2}{400} + \\dfrac{y^2}{49} = 1$.' },
          { label: 'At $x=8$', content: '$\\dfrac{64}{400} + \\dfrac{y^2}{49} = 1 \\Rightarrow \\dfrac{y^2}{49} = \\dfrac{84}{100}$, $y^2 = 41.16$, $y \\approx 6.416$ m' },
          { label: 'Distance from road', content: 'Road is at $y = 7 + 2 = 9$. Distance $= 9 - 6.416 \\approx 2.584$ m' }
        ],
        answer: '$\\approx 2.58$ m above the arch'
      }
    ]
  },

  // ============================================================
  // CHAPTER 11: COORDINATE GEOMETRY & LINEAR
  // ============================================================
  {
    id: 'coord-linear',
    num: 11,
    title: 'Coordinate Geometry & Linear Equations',
    description: 'Distance, midpoint, slope, equations of lines.',
    lessons: [
      {
        title: 'Distance & midpoint',
        html: `
          <div class="formula-card">
            <div class="formula-label">Distance</div>
            <div class="formula-content">$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$</div>
          </div>
          <div class="formula-card">
            <div class="formula-label">Midpoint</div>
            <div class="formula-content">$M = \\left(\\dfrac{x_1 + x_2}{2}, \\dfrac{y_1 + y_2}{2}\\right)$</div>
          </div>
        `
      },
      {
        title: 'Slope and equations of lines',
        html: `
          <div class="formula-card">
            <div class="formula-label">Slope</div>
            <div class="formula-content">$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$</div>
          </div>
          <div class="formula-card">
            <div class="formula-label">Forms of a line</div>
            <div class="formula-content">
              Slope-intercept: $y = mx + b$<br>
              Point-slope: $y - y_1 = m(x - x_1)$<br>
              Standard: $Ax + By = C$
            </div>
          </div>
          <p>Two lines:</p>
          <ul>
            <li><strong>Parallel</strong> iff slopes are equal.</li>
            <li><strong>Perpendicular</strong> iff slopes are negative reciprocals: $m_1 m_2 = -1$.</li>
          </ul>
        `
      }
    ],
    practice: [
      {
        q: `For $A = (-3, 5)$ and $B = (-6, 7)$, find the midpoint.`,
        steps: [
          { label: 'Compute', content: '$M = \\bigl(\\tfrac{-3-6}{2}, \\tfrac{5+7}{2}\\bigr) = (-\\tfrac{9}{2}, 6)$' }
        ],
        answer: '$M = \\bigl(-\\tfrac{9}{2}, 6\\bigr)$'
      },
      {
        q: `Find the slope of $AB$ and slope of any line perpendicular.`,
        steps: [
          { label: 'Slope', content: '$m = \\dfrac{7 - 5}{-6 - (-3)} = \\dfrac{2}{-3} = -\\tfrac{2}{3}$' },
          { label: 'Perp', content: 'Negative reciprocal: $\\tfrac{3}{2}$' }
        ],
        answer: '$m_{AB} = -\\dfrac{2}{3}$, perpendicular slope $\\dfrac{3}{2}$'
      },
      {
        q: `Find the equation of the perpendicular bisector of $AB$.`,
        steps: [
          { label: 'Point-slope', content: 'Passes through midpoint with slope $\\tfrac{3}{2}$: $y - 6 = \\tfrac{3}{2}(x + \\tfrac{9}{2})$' }
        ],
        answer: '$y - 6 = \\dfrac{3}{2}\\bigl(x + \\dfrac{9}{2}\\bigr)$ or $y = \\dfrac{3}{2}x + \\dfrac{51}{4}$'
      },
      {
        q: `Find the length of $AB$.`,
        steps: [
          { label: 'Distance', content: '$d = \\sqrt{(-6+3)^2 + (7-5)^2} = \\sqrt{9 + 4} = \\sqrt{13}$' }
        ],
        answer: '$\\sqrt{13}$'
      },
      {
        q: `Equation of the line through $(2, -1)$ and $(5, 8)$.`,
        steps: [
          { label: 'Slope', content: '$m = \\dfrac{8 - (-1)}{5 - 2} = 3$' },
          { label: 'Equation', content: '$y + 1 = 3(x - 2) \\Rightarrow y = 3x - 7$' }
        ],
        answer: '$y = 3x - 7$'
      },
      {
        q: `Equation with slope $-\\dfrac{2}{3}$ through $(6, -4)$.`,
        answer: '$y + 4 = -\\dfrac{2}{3}(x - 6)$ or $y = -\\dfrac{2}{3}x$'
      },
      {
        q: `Equation of the line perpendicular to $3x - y = 5$ through $(0, 2)$.`,
        steps: [
          { label: 'Slope of given line', content: '$y = 3x - 5$, slope $3$' },
          { label: 'Perp slope', content: '$-\\dfrac{1}{3}$' },
          { label: 'Through (0,2)', content: '$y = -\\dfrac{1}{3}x + 2$' }
        ],
        answer: '$y = -\\dfrac{1}{3}x + 2$'
      }
    ]
  },

  // ============================================================
  // CHAPTER 12: APPLICATIONS & WORD PROBLEMS
  // ============================================================
  {
    id: 'applications',
    num: 12,
    title: 'Applications & Word Problems',
    description: 'Growth/decay, interest, Newton\'s cooling, variation, optimization, right-triangle word problems.',
    lessons: [
      {
        title: 'Word problem strategy',
        html: `
          <ol>
            <li><strong>Read carefully.</strong> What is being asked?</li>
            <li><strong>Define variables.</strong> Pick meaningful names.</li>
            <li><strong>Draw a picture or set up a table.</strong></li>
            <li><strong>Translate</strong> the words into equations.</li>
            <li><strong>Solve.</strong> Use algebra (or a calculator if allowed).</li>
            <li><strong>Check.</strong> Does the answer make sense in context?</li>
          </ol>
        `
      },
      {
        title: 'Growth & decay templates',
        html: `
          <table>
            <thead><tr><th>Scenario</th><th>Model</th></tr></thead>
            <tbody>
              <tr><td>Annual % growth/decay</td><td>$A(t) = A_0(1 + r)^t$ ($r$ as decimal; negative for decay)</td></tr>
              <tr><td>Continuous growth/decay</td><td>$A(t) = A_0 e^{kt}$</td></tr>
              <tr><td>Half-life</td><td>$A(t) = A_0 \\left(\\tfrac{1}{2}\\right)^{t/h}$</td></tr>
              <tr><td>Tripling/doubling time $T$</td><td>$A(t) = A_0 r^{t/T}$ ($r = 2$ or $3$, etc.)</td></tr>
              <tr><td>Compound interest</td><td>$A = P(1 + r/n)^{nt}$</td></tr>
              <tr><td>Continuous interest</td><td>$A = Pe^{rt}$</td></tr>
              <tr><td>Logistic</td><td>$P(t) = \\dfrac{C}{1 + Ae^{-kt}}$</td></tr>
              <tr><td>Newton's cooling</td><td>$T(t) = T_m + (T_0 - T_m)e^{kt}$</td></tr>
            </tbody>
          </table>
        `
      },
      {
        title: 'Variation',
        html: `
          <ul>
            <li><strong>Direct</strong>: $y = kx$</li>
            <li><strong>Inverse</strong>: $y = \\dfrac{k}{x}$</li>
            <li><strong>Joint</strong>: $y = kxz$ (with multiple variables)</li>
            <li><strong>Combined</strong>: e.g., $y = \\dfrac{kxz^2}{w}$</li>
          </ul>
          <p>Steps: use the given data point to find $k$, then plug in new values.</p>
        `
      },
      {
        title: 'Quadratic / optimization problems',
        html: `
          <p>For maximum/minimum problems, set up a quadratic function and find its vertex:</p>
          <p>The maximum/minimum of $f(x) = ax^2 + bx + c$ occurs at $x = -\\dfrac{b}{2a}$.</p>
        `
      }
    ],
    practice: [
      {
        q: `A farmer has 200 ft of fencing to enclose a rectangular pasture along an existing straight river (no fencing along the river). Maximize the area.`,
        steps: [
          { label: 'Variables', content: 'Let $x$ = width perpendicular to river, $y$ = length parallel to river. Then $2x + y = 200$, so $y = 200 - 2x$.' },
          { label: 'Area', content: '$A = xy = x(200 - 2x) = 200x - 2x^2$' },
          { label: 'Maximize', content: 'Vertex at $x = -\\dfrac{200}{-4} = 50$, then $y = 100$.' },
          { label: 'Area', content: '$A = 50 \\cdot 100 = 5000$ sq ft' }
        ],
        answer: '$50$ ft × $100$ ft, area $5000$ sq ft'
      },
      {
        q: `A ball thrown upward from a 50-ft cliff: $h(t) = -16t^2 + 40t + 50$. Find the max height and when.`,
        steps: [
          { label: 'Vertex', content: '$t = -\\dfrac{40}{-32} = \\dfrac{5}{4}$ sec' },
          { label: 'Max h', content: '$h(5/4) = -16(25/16) + 40(5/4) + 50 = -25 + 50 + 50 = 75$ ft' }
        ],
        answer: 'Max height $75$ ft at $t = 1.25$ s'
      },
      {
        q: `Same ball: when does it hit the ground?`,
        steps: [
          { label: 'Set $h = 0$', content: '$-16t^2 + 40t + 50 = 0$' },
          { label: 'Quadratic formula', content: '$t = \\dfrac{-40 \\pm \\sqrt{1600 + 3200}}{-32} = \\dfrac{-40 \\pm \\sqrt{4800}}{-32}$' },
          { label: 'Compute', content: '$\\sqrt{4800} \\approx 69.28$. Positive root: $t = \\dfrac{-40 - 69.28}{-32} \\approx 3.415$ s' }
        ],
        answer: '$t \\approx 3.415$ seconds'
      },
      {
        q: `Same ball: for how long is it above the cliff (height $> 50$ ft)?`,
        steps: [
          { label: 'Set', content: '$-16t^2 + 40t + 50 > 50 \\Rightarrow -16t^2 + 40t > 0 \\Rightarrow -8t(2t - 5) > 0$' },
          { label: 'Roots', content: '$t = 0$ or $t = 2.5$' },
          { label: 'Test interval', content: 'For $0 < t < 2.5$, the expression is positive.' }
        ],
        answer: '$2.5$ seconds'
      },
      {
        q: `Harvard tuition is $52,000 increasing 4.5%/yr. Cost in 10 years?`,
        steps: [
          { label: 'Model', content: '$C(t) = 52000(1.045)^t$' },
          { label: 'Plug in', content: '$C(10) = 52000(1.045)^{10} \\approx 52000(1.5530) \\approx \\$80,755.30$' }
        ],
        answer: '$\\approx \\$80,755.30$'
      },
      {
        q: `Same scenario: when does cost first exceed $100,000?`,
        steps: [
          { label: 'Set up', content: '$52000(1.045)^t > 100000 \\Rightarrow (1.045)^t > \\dfrac{100}{52} \\approx 1.923$' },
          { label: 'Solve', content: '$t > \\dfrac{\\ln 1.923}{\\ln 1.045} \\approx \\dfrac{0.6539}{0.0440} \\approx 14.87$ years' }
        ],
        answer: 'First exceeds $100K in year 15'
      },
      {
        q: `Half-life 24 years, 80 g initial. How much remains after 60 years?`,
        steps: [
          { label: 'Model', content: '$A(t) = 80\\bigl(\\tfrac{1}{2}\\bigr)^{t/24}$' },
          { label: 'Plug $t=60$', content: '$A(60) = 80(0.5)^{2.5} \\approx 80(0.1768) \\approx 14.142$ g' }
        ],
        answer: '$\\approx 14.14$ g'
      },
      {
        q: `For that isotope, write $A(t) = A_0 e^{kt}$ form (find $k$).`,
        steps: [
          { label: 'Use half-life', content: '$\\tfrac{1}{2} = e^{24k} \\Rightarrow k = \\dfrac{\\ln(1/2)}{24} = -\\dfrac{\\ln 2}{24} \\approx -0.02888$' }
        ],
        answer: '$A(t) = 80 e^{-0.02888 t}$ (approx)'
      },
      {
        q: `How long until only 5 g remain?`,
        steps: [
          { label: 'Equation', content: '$80 e^{kt} = 5 \\Rightarrow e^{kt} = \\tfrac{1}{16}$' },
          { label: 'Solve', content: '$t = \\dfrac{\\ln(1/16)}{k} = \\dfrac{-\\ln 16}{-\\ln 2 / 24} = \\dfrac{24 \\ln 16}{\\ln 2} = 24 \\cdot 4 = 96$ years' }
        ],
        answer: '$96$ years'
      },
      {
        q: `Town population 25,000 in 2010, 34,000 in 2020. Use $P(t) = P_0 e^{kt}$. Find $k$ and predict 2030.`,
        steps: [
          { label: 'Find $k$', content: '$34000 = 25000 e^{10k} \\Rightarrow e^{10k} = 1.36 \\Rightarrow k = \\dfrac{\\ln 1.36}{10} \\approx 0.0307$' },
          { label: 'Predict 2030', content: '$P(20) = 25000 e^{20(0.0307)} = 25000(1.8496) \\approx 46,240$' }
        ],
        answer: '$k \\approx 0.0307$, $P(2030) \\approx 46{,}240$'
      },
      {
        q: `Same scenario: when does the population reach 100,000?`,
        steps: [
          { label: 'Equation', content: '$25000 e^{0.0307 t} = 100000 \\Rightarrow e^{0.0307 t} = 4$' },
          { label: 'Solve', content: '$t = \\dfrac{\\ln 4}{0.0307} \\approx 45.16$ → year 2055' }
        ],
        answer: 'About year 2055'
      },
      {
        q: `Coffee at 190°F in 70°F room. After 10 min it's 150°F. Find $k$ in $T(t) = T_m + (T_0 - T_m) e^{kt}$.`,
        steps: [
          { label: 'Model', content: '$T(t) = 70 + 120 e^{kt}$' },
          { label: 'At $t=10$', content: '$150 = 70 + 120 e^{10k} \\Rightarrow e^{10k} = \\tfrac{80}{120} = \\tfrac{2}{3}$' },
          { label: 'Solve', content: '$k = \\dfrac{\\ln(2/3)}{10} \\approx -0.0405$' }
        ],
        answer: '$k \\approx -0.0405$'
      },
      {
        q: `Same coffee: temp after 30 minutes?`,
        steps: [
          { label: 'Plug', content: '$T(30) = 70 + 120 e^{-1.216} \\approx 70 + 120(0.2963) \\approx 105.56°F$' }
        ],
        answer: '$\\approx 105.56°F$'
      },
      {
        q: `When does the coffee reach 100°F?`,
        steps: [
          { label: 'Equation', content: '$100 = 70 + 120 e^{kt} \\Rightarrow e^{kt} = \\tfrac{1}{4}$' },
          { label: 'Solve', content: '$t = \\dfrac{\\ln(1/4)}{k} = \\dfrac{-1.3863}{-0.0405} \\approx 34.21$ min' }
        ],
        answer: '$\\approx 34.2$ minutes'
      },
      {
        q: `$\\$100$ at 10% annual interest, compounded monthly, 20 years.`,
        steps: [
          { label: 'Formula', content: '$A = 100\\bigl(1 + \\tfrac{0.10}{12}\\bigr)^{240}$' },
          { label: 'Compute', content: '$\\bigl(1.00833\\bigr)^{240} \\approx 7.3281$. $A \\approx \\$732.81$' }
        ],
        answer: '$\\approx \\$732.81$'
      },
      {
        q: `Same setup: effective annual rate (EAR) for monthly compounding at 10%.`,
        steps: [
          { label: 'EAR', content: '$\\bigl(1 + \\tfrac{0.10}{12}\\bigr)^{12} - 1 \\approx 0.10471 = 10.47\\%$' }
        ],
        answer: '$\\approx 10.47\\%$'
      },
      {
        q: `Tower angle of elevation 58° from 80 ft away. Find tower height.`,
        steps: [
          { label: 'Trig', content: '$\\tan 58° = \\dfrac{h}{80} \\Rightarrow h = 80 \\tan 58° \\approx 128.0$ ft' }
        ],
        answer: '$\\approx 128.0$ ft'
      },
      {
        q: `From a 120-ft cliff, angle of depression to boat is 12°. Find distance.`,
        steps: [
          { label: 'Trig', content: '$\\tan 12° = \\dfrac{120}{d} \\Rightarrow d = \\dfrac{120}{\\tan 12°} \\approx 564.6$ ft' }
        ],
        answer: '$\\approx 564.6$ ft'
      },
      {
        q: `24-ft ladder at 72° with ground. How high up the wall? How far is foot from wall?`,
        steps: [
          { label: 'Height', content: '$24 \\sin 72° \\approx 22.82$ ft' },
          { label: 'Distance', content: '$24 \\cos 72° \\approx 7.42$ ft' }
        ],
        answer: 'Height $\\approx 22.82$ ft; foot $\\approx 7.42$ ft from wall'
      },
      {
        q: `Light intensity varies inversely with square of distance. 100 lumens at 5 ft. Find $I$ at 8 ft.`,
        steps: [
          { label: 'Find $k$', content: '$100 = \\dfrac{k}{25} \\Rightarrow k = 2500$' },
          { label: 'At 8 ft', content: '$I = \\dfrac{2500}{64} \\approx 39.06$ lumens' }
        ],
        answer: '$\\approx 39.06$ lumens'
      },
      {
        q: `Same: at what distance is $I = 25$?`,
        steps: [
          { label: 'Equation', content: '$25 = \\dfrac{2500}{d^2} \\Rightarrow d^2 = 100 \\Rightarrow d = 10$ ft' }
        ],
        answer: '$10$ ft'
      },
      {
        q: `Sum of two numbers is 40 and product is 384. Find them.`,
        steps: [
          { label: 'System', content: '$x + y = 40$ and $xy = 384$' },
          { label: 'Substitute', content: '$y = 40 - x \\Rightarrow x(40-x) = 384 \\Rightarrow x^2 - 40x + 384 = 0$' },
          { label: 'Solve', content: '$x = \\dfrac{40 \\pm \\sqrt{1600 - 1536}}{2} = \\dfrac{40 \\pm 8}{2} = 24$ or $16$' }
        ],
        answer: '$24$ and $16$'
      },
      {
        q: `Theater: adult tickets $12, student $8. Sold 250 total for $2520. How many of each?`,
        steps: [
          { label: 'System', content: '$a + s = 250$, $12a + 8s = 2520$' },
          { label: 'Substitute', content: '$s = 250 - a$. $12a + 8(250-a) = 2520 \\Rightarrow 4a = 520 \\Rightarrow a = 130$, $s = 120$' }
        ],
        answer: '$130$ adult, $120$ student'
      },
      {
        q: `Mix 20% and 50% acid solutions to get 30 L of 35% acid. How many L of each?`,
        steps: [
          { label: 'System', content: '$x + y = 30$, $0.2x + 0.5y = 0.35(30) = 10.5$' },
          { label: 'Substitute', content: '$y = 30 - x$. $0.2x + 0.5(30 - x) = 10.5 \\Rightarrow -0.3x = -4.5 \\Rightarrow x = 15$, $y = 15$' }
        ],
        answer: '$15$ L of each'
      },
      {
        q: `Rumor spreads in 1200-student school. $P(t) = \\dfrac{1200}{1 + Ae^{-kt}}$; $P(0) = 30$, $P(4) = 200$. Find $A$ and $k$.`,
        steps: [
          { label: 'Find $A$', content: '$30 = \\dfrac{1200}{1 + A} \\Rightarrow 1 + A = 40 \\Rightarrow A = 39$' },
          { label: 'Find $k$', content: '$200 = \\dfrac{1200}{1 + 39 e^{-4k}} \\Rightarrow 1 + 39 e^{-4k} = 6 \\Rightarrow e^{-4k} = \\dfrac{5}{39}$' },
          { label: 'Solve $k$', content: '$-4k = \\ln(5/39) \\Rightarrow k = \\dfrac{\\ln(39/5)}{4} \\approx 0.5139$' }
        ],
        answer: '$A = 39$, $k \\approx 0.5139$'
      },
      {
        q: `Rumor: how many know it after a week (t=7)?`,
        steps: [
          { label: 'Plug', content: '$P(7) = \\dfrac{1200}{1 + 39 e^{-7(0.5139)}} = \\dfrac{1200}{1 + 39 e^{-3.5973}}$' },
          { label: 'Compute', content: '$e^{-3.5973} \\approx 0.02740$. $39 \\cdot 0.0274 \\approx 1.069$. $P(7) \\approx \\dfrac{1200}{2.069} \\approx 580$' }
        ],
        answer: '$\\approx 580$ students'
      },
      {
        q: `When will half (600) know it?`,
        steps: [
          { label: 'Equation', content: '$600 = \\dfrac{1200}{1 + 39 e^{-kt}} \\Rightarrow 1 + 39 e^{-kt} = 2 \\Rightarrow e^{-kt} = \\dfrac{1}{39}$' },
          { label: 'Solve', content: '$t = \\dfrac{\\ln 39}{0.5139} \\approx 7.13$ days' }
        ],
        answer: '$\\approx 7.13$ days'
      }
    ]
  },

  // ============================================================
  // CHAPTER 13: PRACTICE FINAL EXAM
  // ============================================================
  {
    id: 'practice-final',
    num: 13,
    title: 'Practice Final Exam',
    description: 'A mixed-topic practice test covering every unit. Try to do these without notes!',
    lessons: [
      {
        title: 'How to use this',
        html: `
          <div class="tip-card">
            <div class="tip-label">Strategy</div>
            <ul>
              <li>Time yourself: about 2 hours total.</li>
              <li>Try each question without notes first.</li>
              <li>Only reveal the solution after you've genuinely attempted.</li>
              <li>For wrong answers, jump back to the relevant chapter and review.</li>
            </ul>
          </div>
        `
      }
    ],
    practice: [
      {
        q: `<strong>Functions.</strong> Let $f(x) = 3x - 5$ and $g(x) = x^2 + 2$. Find $g(f(-1))$.`,
        steps: [
          { label: 'Inner', content: '$f(-1) = -8$' },
          { label: 'Outer', content: '$g(-8) = 64 + 2 = 66$' }
        ],
        answer: '$66$'
      },
      {
        q: `<strong>Inverse.</strong> Find $f^{-1}$ for $f(x) = \\dfrac{3x}{x-1}$.`,
        steps: [
          { label: 'Swap', content: '$x = \\dfrac{3y}{y-1} \\Rightarrow x(y-1) = 3y$' },
          { label: 'Solve', content: '$xy - x = 3y \\Rightarrow y(x-3) = x \\Rightarrow y = \\dfrac{x}{x-3}$' }
        ],
        answer: '$f^{-1}(x) = \\dfrac{x}{x-3}$'
      },
      {
        q: `<strong>Quadratic.</strong> Solve $x^4 - 5x^2 + 4 = 0$.`,
        steps: [
          { label: 'Sub $u=x^2$', content: '$u^2 - 5u + 4 = (u-1)(u-4) = 0$' },
          { label: 'Back', content: '$x^2 = 1$ or $x^2 = 4$' }
        ],
        answer: '$x = \\pm 1, \\pm 2$'
      },
      {
        q: `<strong>Discriminant.</strong> How many real solutions does $5x^2 + 2x - 7 = 0$ have?`,
        steps: [
          { label: 'Compute', content: '$D = 4 + 140 = 144$, a perfect square.' }
        ],
        answer: 'Two distinct rational real solutions'
      },
      {
        q: `<strong>Complex.</strong> Solve $x^2 + 6x + 13 = 0$ in $\\mathbb{C}$.`,
        steps: [
          { label: 'Formula', content: '$x = \\dfrac{-6 \\pm \\sqrt{-16}}{2} = -3 \\pm 2i$' }
        ],
        answer: '$x = -3 \\pm 2i$'
      },
      {
        q: `<strong>Polynomial.</strong> Solve $P(x) = x^3 + 4x^2 - 2x - 20 = 0$ (give all roots).`,
        steps: [
          { label: 'RRT find $x=2$', content: '$P(2) = 0$' },
          { label: 'Synthetic divide', content: '$P(x) = (x-2)(x^2 + 6x + 10)$' },
          { label: 'Quadratic', content: '$x = -3 \\pm i$' }
        ],
        answer: '$x = 2,\\;-3+i,\\;-3-i$'
      },
      {
        q: `<strong>Inequality.</strong> Solve $\\dfrac{x+3}{x-1} + 2 \\ge 0$.`,
        steps: [
          { label: 'Combine', content: '$\\dfrac{x+3 + 2(x-1)}{x-1} = \\dfrac{3x+1}{x-1} \\ge 0$' },
          { label: 'Critical', content: '$x = -\\tfrac{1}{3}$ (num=0) and $x=1$ (excluded)' },
          { label: 'Sign chart', content: '$x \\le -\\tfrac{1}{3}$ or $x > 1$' }
        ],
        answer: '$x \\in (-\\infty, -\\tfrac{1}{3}] \\cup (1, \\infty)$'
      },
      {
        q: `<strong>Radical.</strong> Solve $\\sqrt{x^2 - 4} = x - 1$.`,
        steps: [
          { label: 'Square', content: '$x^2 - 4 = x^2 - 2x + 1 \\Rightarrow 2x = 5 \\Rightarrow x = \\tfrac{5}{2}$' },
          { label: 'Check', content: '$\\sqrt{25/4 - 4} = \\sqrt{9/4} = 3/2$; $5/2 - 1 = 3/2$ ✓' }
        ],
        answer: '$x = \\dfrac{5}{2}$'
      },
      {
        q: `<strong>Absolute value.</strong> Solve $|x - 4| + 3 = 7$.`,
        steps: [
          { label: 'Isolate', content: '$|x - 4| = 4$' },
          { label: 'Cases', content: '$x = 8$ or $x = 0$' }
        ],
        answer: '$x = 0, 8$'
      },
      {
        q: `<strong>Logs.</strong> Solve $\\log_2(x+4) - \\log_2 x = 3$.`,
        steps: [
          { label: 'Combine', content: '$\\log_2 \\dfrac{x+4}{x} = 3$' },
          { label: 'Exponent', content: '$\\dfrac{x+4}{x} = 8 \\Rightarrow x = \\dfrac{4}{7}$' }
        ],
        answer: '$x = \\dfrac{4}{7}$'
      },
      {
        q: `<strong>Exponential.</strong> Solve $e^{2x} - 3e^x + 2 = 0$.`,
        steps: [
          { label: 'Sub', content: '$u = e^x \\Rightarrow u^2 - 3u + 2 = 0$' },
          { label: 'Solve', content: '$u = 1, 2 \\Rightarrow x = 0, \\ln 2$' }
        ],
        answer: '$x = 0,\\;\\ln 2$'
      },
      {
        q: `<strong>Trig eval.</strong> Find $\\sin\\bigl(\\cos^{-1}(-\\tfrac{1}{3})\\bigr)$.`,
        steps: [
          { label: 'Pythagorean', content: '$\\sin\\theta = \\sqrt{1 - 1/9} = \\dfrac{2\\sqrt{2}}{3}$ (positive in $[0,\\pi]$)' }
        ],
        answer: '$\\dfrac{2\\sqrt{2}}{3}$'
      },
      {
        q: `<strong>Trig identity.</strong> Verify $\\sec^2 x - \\tan^2 x = 1$.`,
        steps: [
          { label: 'Pythag', content: 'From $\\sin^2 + \\cos^2 = 1$, divide by $\\cos^2$: $\\tan^2 + 1 = \\sec^2$ ✓' }
        ],
        answer: 'Identity verified.'
      },
      {
        q: `<strong>Trig equation.</strong> Solve $2\\sin\\theta = \\tan\\theta$ on $[0, 2\\pi)$.`,
        steps: [
          { label: 'Move all', content: '$\\sin\\theta(2 - \\sec\\theta) = 0$' },
          { label: 'Cases', content: '$\\sin\\theta = 0$ or $\\cos\\theta = 1/2$' }
        ],
        answer: '$\\theta = 0, \\dfrac{\\pi}{3}, \\pi, \\dfrac{5\\pi}{3}$'
      },
      {
        q: `<strong>Law of Cosines.</strong> Triangle with sides $a=6, b=7, c=9$. Find angle $C$.`,
        steps: [
          { label: 'Apply', content: '$\\cos C = \\dfrac{36 + 49 - 81}{2(6)(7)} = \\dfrac{4}{84} = \\dfrac{1}{21}$' },
          { label: 'C', content: '$C \\approx 87.27°$' }
        ],
        answer: '$C \\approx 87.3°$'
      },
      {
        q: `<strong>Sinusoidal model.</strong> Tide between 2 ft (low at 4am) and 18 ft (high at 10:30am). Write $D(t)$ with $t$ = hours after midnight.`,
        steps: [
          { label: 'Setup', content: 'Midline 10, amp 8, period 13. Max at $t=10.5$.' }
        ],
        answer: '$D(t) = 8\\cos\\bigl[\\dfrac{2\\pi}{13}(t-10.5)\\bigr] + 10$'
      },
      {
        q: `<strong>Conic.</strong> Identify $\\dfrac{(x-1)^2}{9} - \\dfrac{(y+2)^2}{16} = 1$.`,
        steps: [
          { label: 'Read', content: 'Hyperbola opens left/right, center $(1,-2)$, $a=3, b=4, c=5$' }
        ],
        answer: 'Hyperbola, center $(1,-2)$, vertices $(4,-2),(-2,-2)$, foci $(6,-2),(-4,-2)$'
      },
      {
        q: `<strong>Application.</strong> $\\$100$ invested at 10% annual interest compounded continuously for 20 years. Amount?`,
        steps: [
          { label: 'Formula', content: '$A = 100 e^{0.10 \\cdot 20} = 100 e^2 \\approx \\$738.91$' }
        ],
        answer: '$\\approx \\$738.91$'
      },
      {
        q: `<strong>Variation.</strong> $y$ varies jointly with $x$ and $z^2$, inversely with $w$. When $x=4, z=3, w=6$, $y=24$. Find $y$ when $x=5, z=2, w=10$.`,
        steps: [
          { label: 'Find $k$', content: '$24 = \\dfrac{k(4)(9)}{6} = 6k \\Rightarrow k = 4$' },
          { label: 'New $y$', content: '$y = \\dfrac{4(5)(4)}{10} = 8$' }
        ],
        answer: '$y = 8$'
      },
      {
        q: `<strong>System (conic).</strong> Solve $\\begin{cases} x^2 + 3y^2 = 12 \\\\ x - 3y = -6 \\end{cases}$.`,
        steps: [
          { label: 'Substitute', content: '$x = 3y - 6$. $(3y-6)^2 + 3y^2 = 12 \\Rightarrow 12y^2 - 36y + 24 = 0 \\Rightarrow y^2 - 3y + 2 = 0$' },
          { label: 'Solve', content: '$y = 1, 2$ → $x = -3, 0$' }
        ],
        answer: '$(-3,1)$ and $(0,2)$'
      },
      {
        q: `<strong>Coordinate geom.</strong> Line through $(2,-1)$ and $(5,8)$.`,
        steps: [
          { label: 'Slope', content: '$m = 3$' },
          { label: 'Equation', content: '$y = 3x - 7$' }
        ],
        answer: '$y = 3x - 7$'
      }
    ]
  }
];

// Final-exam shortcuts (formula sheet content) appears as an extra section if needed
const FORMULA_SHEET = {
  id: 'formulas',
  num: 'F',
  title: 'Formula Sheet',
  description: 'Quick lookup for all the key formulas.',
  lessons: [],
  practice: []
};
