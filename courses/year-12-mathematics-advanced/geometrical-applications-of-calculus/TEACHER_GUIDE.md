# Geometrical Applications of Calculus

## Lesson 1: Continuity and differentiability

Year 12 Mathematics Advanced. The supplied program identifies this as Lesson 1. Coverage: booklet Section 1.1, Examples 1.1–1.4, printed pp. 1–7 (PDF pages 10–16). Allow about 50 minutes. Use the booklet alongside the slides and complete worked examples in OneNote.

Opening: cover, then the three rows What?, Why? and Prior learning. Success criterion is in presenter notes and revisited before homework. Prerequisites are limits, piecewise functions and the derivative as tangent gradient. A brief one-sided-limit recap follows the historical hook; do not describe these prerequisites as necessarily the immediately previous lesson.

- What? We are learning to identify where a function is continuous, where it is differentiable, and how differentiability differs from continuity.
- Why? Mathematicians needed to establish when derivatives exist, because even a graph with no breaks can have no gradient anywhere.
- Prior learning: Limits, piecewise functions and the derivative as the gradient of a tangent.
- Success criterion: I can identify and justify where a function is continuous and where it is differentiable, and explain why continuity does not guarantee differentiability.

The supplied syllabus content focuses on the difference-quotient definition, a non-vertical tangent, differentiability implying continuity, and identifying continuous but nondifferentiable points. It is reproduced conceptually from the supplied booklet/program; no new syllabus wording has been invented.

## Pacing

| Slides | Focus | Approximate time |
| --- | --- | --- |
| 1–6 | Opening, Weierstrass history/definition/amplitudes, prerequisite recall | 10 minutes |
| 7–10 | Continuity and Examples 1.1–1.2 | 12 minutes |
| 11–13 | Differentiability, Example 1.3 and failure cases | 11 minutes |
| 14 | Graphical hinge and response | 4 minutes |
| 15–16 | Example 1.4 | 10 minutes |
| 17–18 | Key ideas, success criterion and homework | 3 minutes |

## Historical background for the teacher

Many nineteenth-century mathematicians expected continuous functions to be differentiable apart from exceptional points. An isolated corner fits this intuition. Weierstrass's example demonstrated that continuity could coexist with failure of differentiability at every point.

These three ideas now appear as student-facing bullet points on a dedicated history slide, before the definition or graph. Allow about one minute, then advance to “Building the Weierstrass function” and the derivative-amplitude comparison.

Weierstrass presented his famous construction to the Berlin Academy on 18 July 1872. The proof was published by Paul du Bois-Reymond in 1875. Earlier examples existed, including Bolzano's unpublished construction. Say “Weierstrass presented his famous example in 1872”, not “he was the first to discover the possibility”. The definitions of continuity and differentiability preceded the example; it reinforced the need for rigorous foundations.

Suggested one-minute introduction:

> Most curves we have differentiated are smooth. A corner can stop a derivative existing at one particular point. But mathematicians faced a more surprising question: could a graph have no breaks and yet have no derivative anywhere? In 1872, Weierstrass presented an example that did exactly that. He added infinitely many waves, each smaller but more tightly packed than the last. This showed why we need to distinguish two questions: do the function values join up, and do the gradients settle towards one value? Today we start with simpler graphs where we can investigate that distinction ourselves.

The student slide now defines the infinite function explicitly:

\[
W(x)=\sum_{n=0}^{\infty}2^{-n}\cos(3^n x)
=\cos x+\tfrac12\cos(3x)+\tfrac14\cos(9x)+\cdots.
\]

Each successive wave has half the amplitude and oscillates three times as quickly: over the same interval it completes three times as many cycles, so its period is one third as long.

The next slide differentiates one term and compares the geometric amplitude sequences 1, 1/2, 1/4, 1/8, ... and 1, 3/2, 9/4, 27/8, ... . The chain-rule factor 3^n outweighs 2^(-n). The wave terms tend to zero because their absolute values are bounded by 2^(-n); their signed values need not decrease monotonically. Derivative amplitudes grow, rather than derivative values necessarily growing at every fixed x. Keep this explanation to about 4 minutes across the two slides.

The displayed approximation is

\[
W_N(x)=\sum_{n=0}^{N-1}2^{-n}\cos(3^n x),\qquad 1\leq N\leq6.
\]

This is a standard member of the Weierstrass family, rather than a claim to reproduce his original parameter choice. Each amplitude halves and each frequency triples. The infinite series is continuous: the tail after n=N is bounded uniformly by the tail of a convergent geometric series. Each individual term's derivative is

\[
-\left(\frac32\right)^n\sin(3^n x).
\]

These growing amplitudes give intuition, not a proof of nowhere differentiability. Differentiating an infinite series requires additional convergence conditions. A standard sufficient theorem: on a closed bounded interval, differentiable terms, convergence of the original series at one point and uniform convergence of the derivative series allow term-by-term differentiation (with the usual one-sided interpretation at endpoints). Power series can be differentiated inside their radius of convergence. A divergent formal derivative series alone does not prove the original function lacks a derivative.

At x=0, each term's derivative is zero, yet the infinite Weierstrass function is not differentiable there. This is a useful illustration of why convergence of the derivative series at a single point is insufficient. No proof of the Weierstrass result is required in this lesson.

Every computer graph here is a finite sum and is smooth. Enough magnification would reveal that smoothness. The display illustrates increasingly fine detail; it does not prove nowhere differentiability or show an exact infinite function. Avoid saying the curve simply has an ordinary corner at every point. At an ordinary corner, two finite one-sided gradients exist and disagree; that description is inadequate for the Weierstrass function.

Sources:
- Allan Pinkus, *Weierstrass and Approximation Theory*, especially pp. 3–5: https://www.math.auckland.ac.nz/hat/fpapers/wap.pdf
- John K. Hunter, *An Introduction to Real Analysis*, Example 9.24, pp. 180–181: https://www.math.ucdavis.edu/~hunter/intro_analysis_pdf/intro_analysis.pdf
- MacTutor, *The function concept*: https://mathshistory.st-andrews.ac.uk/HistTopics/Functions/
- Cauchy's 1821 explanation of the need to establish valid conditions: https://mathshistory.st-andrews.ac.uk/Extras/Cauchy_Calculus/

## Worked checks

| Example | Continuity | Differentiability / teaching point |
| --- | --- | --- |
| 1.1 | Both limits and f(0) are 2. | Question only asks continuity. Later, left/right gradients -3 and 0 explain the corner. |
| 1.2(a) | Continuous. | A join is not automatically a discontinuity. |
| 1.2(b) | Removable discontinuity: hole. | Limit exists but the point is missing. |
| 1.2(c) | Vertical-asymptote discontinuity at 0. | No finite limit. |
| 1.2(d) | Removable discontinuity. | Limit exists, but the filled point differs from it. |
| 1.2(e) | Continuous. | Smooth original graph. |
| 1.2(f) | Jump at 0. | Finite one-sided limits disagree. |
| 1.3 | Both limits and f(0) are 0. | Piecewise -x for x<0, x for x>=0. One-sided gradients -1 and 1 disagree. |
| 1.4(a) | Both limits and f(1) are 1. | Branch derivatives -1 and 2x give -1 and 2. Not differentiable. |
| 1.4(b) | Both limits and g(1) are 0. | Branch derivatives -2x and 2x-4 both give -2. Differentiable. |

Example 1.2 uses crops of all six original PDF diagrams, retaining labels and geometry. The original PowerPoint mistakenly groups (d) under “Jump/Step”. The new lesson uses the correct removable classification. The formal continuity equation uses lim f(x), correcting the PowerPoint typo lim f(a).

For piecewise joins: check the left limit, right limit and function value first. If continuous, compare the finite one-sided derivatives. For the smooth branches in these examples, their derivative formulas can be evaluated at the join. Do not imply that matching derivative formulas compensates for a jump in function values.

## Secant comparison

Example 1.3 opens with y=|x|. The positive distance h ranges from 1 to 0.01 and never reaches zero. Blue marks (-h,f(-h)); orange marks (h,f(h)). Both secants pass through (0,0). For |x| the gradients are -1 and +1. For the additional y=x^2 comparison they are -h and +h. Students predict before the teacher reveals values. Changing function hides gradients. Reset restores Example 1.3, h=1 and hidden values.

Follow-up: “Both graphs are continuous at the origin. What additional condition allows a derivative to exist?” Expect the same finite limiting secant gradient from both sides. Highlight that a zero gradient is valid.

## Diagnostic hinge

The diagram represents f(x)=3-|x-2| with a filled sharp peak at (2,3). Neither the equation nor numerical one-sided gradients appear to students. The axes use equal units. The question asks which statement is correct at x=2.

1. Continuous and f'(2)=0: treats every peak as stationary, or averages gradients.
2. Continuous and f'(2)<0: uses only the descending right-hand branch.
3. Continuous but f'(2) does not exist: **correct**. No gap, but unequal one-sided gradients.
4. Neither continuous nor differentiable: confuses a corner with a break.

“Fist on chest. Think quietly. On ‘show’, hold up 1–4 fingers.” Use the teacher's cue, not timer expiry, for simultaneous responses. The adjustable timer defaults to 60 seconds. Start/Pause/Resume and Reset are shared controls; answer reveal remains separate. Reset hides the answer again. Opening the slide map or leaving the slide pauses the timer.

- Ready: ask why continuity is insufficient, then Example 1.4.
- Divided: paired reasons, then revote before revealing.
- Needs explanation: return to the |x| comparison, distinguish function values from gradients, then recheck.

Craig Barton, *Diagnostic questions*: https://tipsforteachers.co.uk/diagnostic-questions/

## Thinking routine

Project Zero, Harvard Graduate School of Education, *What Makes You Say That?* (adapted): https://www.pz.harvard.edu/resources/what-makes-you-say

Prompt within Example 1.2: “Is this function continuous at the marked point? What do you see that makes you say that?” Allow 1–2 minutes of evidence-based discussion within the example. In (d), ask which continuity check fails. In (f), ask whether moving the filled point can repair the jump. Expected distinction: unequal point/limit versus unequal one-sided limits.

## Homework

Retain Homework 1 exactly: **Cambridge Year 12 Extension 1 — Exercise 3H**.

- Mild: Q1, Q2, Q3(a), Q4(a,c).
- Medium: Q1, Q2, Q4(a,b,d), Q7(a,c,d).
- Spicy: Q4(b,d), Q5(c,d), Q6(a), Q7(a,c), Q8.

The website course is Year 12 Mathematics Advanced. The supplied booklet nevertheless specifies this Extension 1 homework; no Advanced question mapping has been guessed. Student homework slide contains only the source and questions.

## Remaining topic pacing

The supplied program allocates 11 lessons but its detailed sequence is numbered 1–9, combining concavity and the second-derivative test. The booklet has 11 homework sets. This does not affect Lesson 1; reconcile later lesson boundaries during their planning stages.

## Lesson 2: Second and higher derivatives

Year 12 Mathematics Advanced. Follow Section 1.2, Examples 1.5–1.8, printed pp. 8–13 (PDF pages 17–22) of the supplied 12MAX - Geometrical App of Differentiation.pdf. The supplied program places second derivatives in Lesson 2, before stationary-point classification and concavity. The old The Second Derivative.pptx supplies the repeated-differentiation and notation explanations; its examples 1.16–1.19 correspond to the current booklet's 1.5–1.8. Retain the current booklet's wording and numbering.

The supplied syllabus bullet is: “Use repeated differentiation to find second derivatives of a function y = f(x), denoting them by f''(x) or d²y/dx² or y''.” Higher derivatives support the booklet's first example and notation work.

- What? We are learning to use repeated differentiation to find second and higher derivatives and write them using correct notation.
- Why? Differentiating position gives velocity; differentiating again gives acceleration, which describes how velocity changes.
- Prior learning: The derivative as a gradient function; the power, product and chain rules; evaluating functions.
- Success criterion: I can calculate second and higher derivatives, evaluate them at a given value and use the correct notation.

The previous lesson distinguished continuity and differentiability. Retrieve that briefly, then note that the first derivative is itself a function. Do not use the old PowerPoint's “previously” list of stationary-point tests and inflection: these are later in the current program.

### Pacing

| Slides | Focus | Time |
| --- | --- | --- |
| 1–4 | Opening, motion context, repeated differentiation and notation | 8 minutes |
| 5 | Example 1.5 | 6 minutes |
| 6 | Do derivatives always reach zero? | 2 minutes |
| 7 | Hinge and response | 4 minutes |
| 8 | Example 1.6 | 7 minutes |
| 9 | Example 1.7 | 10 minutes |
| 10 | Example 1.8 | 8 minutes |
| 11–12 | Key ideas, success criterion and homework | 5 minutes |

Allow 50 minutes. The four original examples occupy 31 minutes, with worked solutions in presenter notes for OneNote. No booklet solution is automatically revealed.

### Motion context and notation

For one-dimensional motion, s(t) denotes position relative to a fixed origin, v(t)=s'(t) is velocity and a(t)=v'(t)=s''(t) is acceleration. This is a direct use of repeated differentiation in mechanics. The three-column visual includes each quantity, its meaning and units, with both arrows labelled d/dt. No numerical motion question is added. Acceleration means change in velocity, which can include slowing down; position is not total distance travelled.

Source: NASA Glenn Research Center, Aircraft Translations, https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/aircraft-translations/ .

The notation table connects f'(x), f''(x), f'''(x) and f^{(n)}(x) with prime and Leibniz notation. The general-order superscript denotes repeated differentiation, not a power. Keep notation consistent with the question. Successive derivatives are considered where they exist.

### Worked checks

| Example | Result | Teaching point |
| --- | --- | --- |
| 1.5 | y'=21x²+8x−2; y''=42x+8; y'''=42; y^{(4)}=0. | Differentiate the previous result; zero is a valid derivative. |
| 1.6 | f'(x)=2+2(x−2)^{-3}; f''(x)=−6(x−2)^{-4}; f'(1)=0 and f''(1)=−6. | Differentiate before substituting; a zero value at one input does not make the derivative function identically zero. |
| 1.7 | y'=(3x+4)/(2√(x+2)); y''=(3x+8)/(4(x+2)^{3/2}), for x>−2. | Solving y''=0 gives candidate x=−8/3 outside the real domain x≥−2. There is no real solution. |
| 1.8 | dy/dx=6x+7 and d²y/dx²=6. Each side equals 12x+7. | Recognise the product rule with factors x and dy/dx. |

Example 1.7's no-real-solution result was flagged during planning and the original question is retained. The radical covers x+2. At x=−2 the first derivative is not finite, so there is no second derivative there. Do not infer an inflection point from the rejected algebraic candidate.

After verifying Example 1.8 for the supplied quadratic, the product rule gives the general identity (x y')'=y'+x y'' wherever y is twice differentiable.

### Short discussion

Exact prompt: “Our cubic eventually differentiated to zero. Will this happen to every function? What makes you say that?”

Give individual thought time, then a short paired discussion. A teacher-controlled Show/Hide button reveals f(x)=e^x and its identical successive derivatives. The neutral initial label does not give away the answer. This challenges overgeneralisation from polynomials; it does not suggest that a derivative vanishing at one point makes later derivatives zero. Keep the discussion to 2 minutes.

Project Zero, Harvard Graduate School of Education, What Makes You Say That? (adapted): https://www.pz.harvard.edu/resources/what-makes-you-say .

### Diagnostic hinge

Given f'(x)=3x²+2x, what is f''(1)?

1. 5 — evaluates the first derivative without differentiating again.
2. **8 — correct:** f''(x)=6x+2, then f''(1)=8.
3. 6 — differentiates the supplied first derivative twice, finding the third derivative instead of the second.
4. 0 — substitutes first, then differentiates the resulting constant.

The shared hinge has a default 60-second adjustable timer, Start/Pause/Resume and Reset, and a separate answer reveal. Timer expiry does not show the answer. Reset hides the explanation and clears selections. Opening the slide map or leaving the slide pauses the timer.

Use “Fist on chest. Think quietly. On ‘show’, hold up 1–4 fingers.”

- Ready: ask for the order of operations, then Example 1.6.
- Divided: compare paired reasons for 30 seconds and revote before revealing.
- Needs explanation: distinguish f'(x), a function, from f'(1), a number; revisit the notation and recheck.

Craig Barton, Diagnostic questions: https://tipsforteachers.co.uk/diagnostic-questions/ .

### Homework 2

Retain **Cambridge Year 12 Extension 1 — Exercise 3D**, exactly as supplied on booklet p. 13 and front-summary p. iii:

- Mild: Q1(a,e,h,j), Q2(a,e), Q5(a,b), Q8, Q12(a).
- Medium: Q3(b,e), Q5(b,d), Q6(c), Q7(a,e), Q8, Q10(a), Q12.
- Spicy: Q6(b,d), Q7(b,f), Q10(a), Q11, Q13, Q14(a).

The website course remains Mathematics Advanced; the supplied textbook allocation remains Extension 1. The homework slide contains only the source and assigned questions.

## Lesson 3: The first derivative and stationary points

**One 50-minute lesson**, retaining the program's combined first-derivative lesson. Cover Section 1.3, Examples 1.9–1.20, printed pp. 14–26 of the current Year 12 booklet. The teacher supplied the Year 11 Introduction to Differentiation booklet and confirmed that increasing, decreasing and stationary behaviour is prior learning. Its Section 3.3, printed pp. 30–36, supports a brief retrieval phase: Year 11 Example 3.9 matches current 1.10; 3.11 includes current 1.11; 3.10 is the expanded form of current 1.12; 3.12 matches current 1.14. Preserve the current booklet's wording, numerical values, notation and subparts. The old Interpreting the Derivative and Types of stationary points PowerPoints inform the graphical explanations and sign tables, but their example numbering is not used.

Syllabus alignment, from the supplied program: analyse stationary points by testing values of the first derivative and classify them as local minima, local maxima or horizontal points of inflection. The second-derivative test and formal concavity remain for the next lesson.

- **What?** We are learning to use the first derivative to identify increasing, decreasing and stationary behaviour and classify stationary points.
- **Why?** AI training uses the sign of a derivative to decide whether increasing or decreasing a model parameter will reduce prediction error.
- **Prior learning:** From Year 11: interpreting derivative signs, finding stationary points and determining increasing and decreasing intervals.
- **Success criterion:** I can use a first-derivative table with calculated values to justify where a function increases or decreases and classify its stationary points.

### Sequence and pacing

| Slides | Focus | Time |
| --- | --- | --- |
| 1–3 | Opening and one-parameter AI illustration | 5 minutes |
| 4–7 | Retrieve Examples 1.9–1.14 | 8 minutes |
| 8–11 | Stationary-point types, Example 1.16, hinge and sign-table summary | 11 minutes |
| 12 | Example 1.17 | 6 minutes |
| 13 | Example 1.18 | 7 minutes |
| 14 | Example 1.19 | 7 minutes |
| 15 | Example 1.20 | 4 minutes |
| 16–17 | Return to AI, success criterion and full Homework 3 | 2 minutes |

The retrieval examples remain visible in full but receive short answer checks rather than six full demonstrations. The teacher can respond to misconceptions using the worked notes. Worked examples 1.17–1.20 are completed in OneNote; their solutions are not automatically revealed.

### AI context and visual

The plotted illustration is f(x)=(x−2)^2+1, where x represents one adjustable model parameter and f(x) represents prediction error in arbitrary units. It is an illustrative slice, not measured data, and the horizontal axis is not time or training iterations. Real models generally have many parameters. The sign reasoning is the one-variable foundation of gradient descent.

Use the slider or Left/Middle/Right point buttons to select x=1, 2 or 3. Predict whether the error function is increasing, decreasing or stationary, then use the neutral Show/Hide button. Each change hides the previous interpretation; Reset restores x=1 and hides it. At x=1, f'=-2; at x=2, f'=0; at x=3, f'=2. A sufficiently small move opposite the derivative's sign reduces error when the derivative is nonzero. A zero derivative alone does not establish a minimum. The bowl's neighbourhood does establish a minimum, but more complicated error functions can have other stationary points or local minima that are not global.

Source: Google, Machine Learning Crash Course, Linear regression: Gradient descent, https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent .

All new dynamic mathematical labels use the existing VectorDiagramMath native SVG renderer, with local MathJax assets; prose and controls use KaTeX. No SVG foreignObject or hover-dependent interaction is introduced. Original diagrams for Examples 1.9, 1.15 and 1.16 are vector crops from the supplied PDF with outlined glyphs.

### Worked checks and cautions

| Example | Checked result |
| --- | --- |
| 1.9 | A decreasing; B stationary; C increasing; D stationary; E decreasing; F stationary; G stationary; H increasing. |
| 1.10 | y'=3(x−1)(x−3); at x=0 increasing, at x=1 stationary. |
| 1.11 | y'=3x²−4; y'<0 for −2/√3<x<2/√3. |
| 1.12 | f=(x−1)²−16; vertex (1,−16), roots −3 and 5; f'=2x−2. Decreasing for x<1, increasing for x>1, stationary at x=1. |
| 1.13 | y'=−1/x²<0 on each separate domain interval, never zero. No stationary points. |
| 1.14 | f'=3x²+1>0 gives at most one root. Continuity with f(0)=−1 and f(1)=1 gives existence, hence exactly one root. |
| 1.15 | A,F local minima; C local maximum; E horizontal inflection; B,D non-horizontal inflections as drawn. |
| 1.16 | In source order: +,0,−; −,0,+; +,0,+; −,0,−. |
| 1.17 | y'=3(x+4)(x−2). Local maximum (−4,85); local minimum (2,−23); maximum/minimum values 85 and −23. |
| 1.18 | y'=15x²(x−2)(x+2). Local maximum (−2,64), horizontal inflection (0,0), local minimum (2,−64). Roots 0 and ±√(20/3); odd symmetry. |
| 1.19 | y'=(x−1)(x+2)²(5x+1). Horizontal inflection (−2,0), local maximum (−1/5,26244/3125), local minimum (1,0). y-intercept 8. |
| 1.20 | y=x³−(9/2)x²+6x; use y(0)=0, y(2)=2 and y'(2)=0. |

Do not call 1/x decreasing across its disconnected domain; justify each interval separately. Distinguish a stationary point from an interval on which the function is constant. For 1.18, the function is strictly decreasing on (−2,2), even though y'=0 at one interior point; the regions where y'<0 exclude that point. Values of local extrema are y-values. All test values in a first-derivative table must lie within the neighbouring intervals separated by all zeros/discontinuities of the derivative. Students must state the chosen x-values and the calculated derivative values; + or − alone is not sufficient. Slide 11 models the required three-row layout: x-values; numerical f′(x)-values; shape, using short falling, horizontal or rising tangent segments. Its values are x=1,2,3 and f′(x)=−0.5,0,0.5, from f′(x)=(x−2)/2. Reveal the derivative row, shape row and local-minimum conclusion on successive clicks. Use the same layout in OneNote.

For each worked example, use the following table (draw the shape entries as short line segments).

**Example 1.17**

| $x$ | $-5$ | $-4$ | $0$ | $2$ | $3$ |
| --- | --- | --- | --- | --- | --- |
| $f'(x)$ | $21$ | $0$ | $-24$ | $0$ | $21$ |
| Shape | $/$ | $\text{—}$ | $\backslash$ | $\text{—}$ | $/$ |

**Example 1.18**

| $x$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $f'(x)$ | $675$ | $0$ | $-45$ | $0$ | $-45$ | $0$ | $675$ |
| Shape | $/$ | $\text{—}$ | $\backslash$ | $\text{—}$ | $\backslash$ | $\text{—}$ | $/$ |

**Example 1.19**

| $x$ | $-3$ | $-2$ | $-1$ | $-\tfrac15$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $f'(x)$ | $56$ | $0$ | $8$ | $0$ | $-4$ | $0$ | $176$ |
| Shape | $/$ | $\text{—}$ | $/$ | $\text{—}$ | $\backslash$ | $\text{—}$ | $/$ |

For Example 1.15, briefly name the change in bending at a non-horizontal inflection without introducing the second-derivative test. The first-derivative classification patterns apply to the smooth curves under study; change of concavity remains the definition of inflection. Corners, endpoints and global extrema are considered later.

### Thinking routine and hinge

Example 1.16 includes individual thought and paired explanation followed by **What Makes You Say That?**, adapted from Project Zero, Harvard Graduate School of Education: https://www.pz.harvard.edu/resources/what-makes-you-say . Ask students for evidence in tangent gradients before showing the signs.

The hinge shows the graph of f'(x)=−(x−1)² without its equation. It touches the x-axis at x=1 and is negative on both sides. Question: “The graph is y=f'(x). What occurs on y=f(x) at x=1?”

1. A local maximum — confuses the shape of the derivative graph with the original graph.
2. A local minimum — assumes zero derivative establishes minimum.
3. **A horizontal point of inflection — correct:** decreasing, horizontal, decreasing.
4. No stationary point, because the function continues decreasing — assumes stationary requires turning.

The answer does not assert f(1)=0. An antiderivative is −(x−1)³/3+C. Use the shared 60-second adjustable timer, independent thinking and simultaneous 1–4 fingers on the teacher's show cue. Expiry does not reveal; Reset hides and clears. Ready: explain signs and proceed. Divided: compare reasons and revote. Needs explanation: negative/horizontal/negative tangent sketches, then recheck.

Craig Barton, diagnostic questions: https://tipsforteachers.co.uk/diagnostic-questions/ .

### Homework 3

Keep the full original allocation together: **Cambridge Year 12 Extension 1**.

- Mild: Exercise 3A Q3, Q11; Exercise 3B Q3(a,b), Q4(c,d), Q6.
- Medium: Exercise 3A Q13, Q16; Exercise 3B Q4(d), Q7, Q8(c), Q13(a).
- Spicy: Exercise 3A Q21; Exercise 3B Q8(d), Q9, Q16; Exercise 3C Q2(c).

No split, removal or additional textbook questions. The student homework slide contains only this source and allocation.

## Lesson 4: Concavity and the second derivative

One combined 50-minute lesson, as approved. Follow the supplied program's Lesson 4: concavity, points of inflection and the second-derivative test. Cover booklet Sections 1.4–1.5, Examples 1.21–1.27, printed pp. 27–35. Retain every original question, value, subpart and homework allocation. Examples 1.22–1.24 use the same cubic so its derivatives can be reused. Worked solutions remain in presenter notes for OneNote. The old Concavity and the second deriv and Points of inflexion PowerPoints inform the explanations; current booklet numbering is authoritative.

- **What?** We are learning to use the second derivative to determine concavity, identify points of inflection and classify stationary points.
- **Why?** AI training needs to distinguish a minimum in prediction error from other places where the gradient is zero.
- **Prior learning:** Calculating second derivatives, interpreting gradient, and classifying stationary points using numerical first-derivative tables.
- **Success criterion:** I can use second-derivative values to justify concavity, verify points of inflection and classify stationary points, recognising when further testing is needed.

Syllabus alignment is grounded in the supplied program p. 21 and booklet pp. 27, 29 and 31: interpret the second derivative as the gradient function of the first derivative; relate its sign to concavity; define inflection by changing concavity and test either side of roots of f″; use the second derivative to help classify stationary points. A zero second derivative alone does not classify a stationary point or establish inflection.

### Pacing

| Slides | Focus | Minutes |
| --- | --- | --- |
| 1–2 | Cover, opening and AI connection | 3 |
| 3–7 | Changing gradients, concavity diagram and inflection process; Examples 1.21–1.23 | 16 |
| 8–10 | Second-derivative test; Examples 1.24–1.25 | 10 |
| 11 | Hinge and response | 3 |
| 12–13 | Examples 1.26–1.27 | 14 |
| 14–15 | Success criterion and homework | 4 |

There are 15 slides: the concavity illustration is slide 5, the inflection process is slide 6, Example 1.23 is slide 7 and the derivative summary is slide 14. Keep the concavity illustration and process to about three minutes combined within the existing block. This is a full lesson: reuse the cubic's calculations and keep the opening brief. Example 1.26 is guided; students attempt Example 1.27 before a short check. All parts remain included.

### Numerical tables

Use rows **x**, **f″(x)**, **Concavity** for the second-derivative tables. Concavity entries are **Up**, **Down**, or **–** where f″=0. As requested, do not add a definition of the dash; focus on whether concavity changes either side. First-derivative tables retain x, numerical f′(x), and Shape (short tangent segments). Always record actual derivative values before interpreting them.

Example 1.23:

| $x$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- |
| $f''(x)$ | $-6$ | $0$ | $6$ |
| Concavity | Down | – | Up |

Example 1.25:

| $x$ | $-1$ | $0$ | $1$ |
| --- | --- | --- | --- |
| $f''(x)$ | $12$ | $0$ | $12$ |
| Concavity | Up | – | Up |

Example 1.26:

| $x$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- | --- |
| $f''(x)$ | $36$ | $0$ | $-12$ | $0$ | $36$ |
| Concavity | Up | – | Down | – | Up |

Example 1.27:

| $x$ | $-1$ | $0$ | $1$ | $3$ | $4$ |
| --- | --- | --- | --- | --- | --- |
| $f''(x)$ | $-80$ | $0$ | $-40$ | $0$ | $320$ |
| Concavity | Down | – | Down | – | Up |

Choose test values within neighbouring intervals separated by all zeros or discontinuities of the derivative under study. The factorised polynomial establishes constancy of sign in each interval; isolated numerical samples alone are not a proof for arbitrary functions. For the polynomial examples, f″=0 gives candidate inflections; investigate concavity separately when f″ is undefined in other functions. Do not confuse f″=0 with a horizontal tangent.

### Visualisation and discussion

Example 1.21 shows y=x² or y=−x² with a movable orange tangent and grey comparison tangents at x=−2,−1,0,1,2. Equal units on the axes. Slider steps of 0.25 and Left/Right steps of 0.5 allow touch operation; end buttons disable at the endpoints. Show reveals the selected numerical gradient, the second derivative and a five-position numerical gradient table. The reveal remains visible while moving to support comparisons. Switching function hides it; Reset restores x² at x=−2 with values hidden. All mathematical diagram labels use the existing native SVG renderer, not foreignObject.

Ask: “Can a curve be decreasing and concave up at the same time? What makes you say that?” Give about one minute within Example 1.21 for independent thought and paired reasoning. On x² for x<0, gradients are negative but increasing. This uses Project Zero's What Makes You Say That? (adapted), https://pz.harvard.edu/resources/what-makes-you-say .

Before Example 1.23, a dedicated slide defines an inflection as a change in concavity and uses the additional curve y=x³+x: blue for concave down (x<0), teal for concave up (x>0), with the origin marked as a non-horizontal inflection and an orange tangent of gradient 1. It also states f″<0 means concave down and f″>0 means concave up. A separate process slide then sets f″=0 to identify candidates, uses a table of numerical f″ values to check concavity on either side, and confirms inflection only when concavity changes. The table for y=x³+x has x=−1,0,1; f″=−6,0,6; Concavity Down/–/Up. After confirmation, use the original function for the y-coordinate. Example 1.23 uses the same colour convention. Successive Next clicks reveal numerical values, concavity, the conclusion and inflection marker/tangent, then the two curve colours and matching interval key. The curve remains neutral until the final reveal; Previous reverses the colour and marker stages independently. Example 1.25 uses a neutral Show/Hide button for its graph and table, allowing prediction first.

The AI context continues Lesson 3. Curvature gives information about an error function near a stationary point. Our one-variable illustration does not establish a minimum of a multivariable model in every direction, or a global minimum. Do not imply that all optimisers compute second derivatives. Verified source: Goodfellow, Bengio and Courville, Deep Learning, Chapter 4, https://www.deeplearningbook.org/contents/numerical.html .

### Worked checks

| Example | Result |
| --- | --- |
| 1.21 | x²: f′=2x increases, f″=2; −x²: f′=−2x decreases, f″=−2. Concavity concerns changing gradient, not the sign of the gradient. |
| 1.22 | f′=3(x−1)(x−3), f″=6(x−2). Increasing x<1 or x>3; decreasing 1<x<3. Concave down x<2, up x>2. |
| 1.23 | Inflection (2,−2); f′(2)=−3 so non-horizontal. |
| 1.24 | At x=1, f″=−6: local maximum (1,0). At x=3, f″=6: local minimum (3,−4). |
| 1.25 | f′=4x³, f″=12x². No concavity change at zero; no inflection. First-derivative values −4,0,4 show local minimum (0,0). |
| 1.26 | f′=4x²(x−3), f″=12x(x−2). Horizontal inflection (0,0), non-horizontal inflection (2,−16), local minimum (3,−27). Roots 0 and 4; both ends upward. |
| 1.27 | f′=5x³(x−4), f″=20x²(x−3). Local maximum (0,0), local minimum (4,−256). Only inflection (3,−162), gradient −135. Roots 0 and 5; left end downward, right end upward. |

The original PowerPoint incorrectly says concave up for a maximum; use concave down as in the current booklet. The source booklet already handles f″=0 carefully; preserve that mathematics without adding a definition to the concavity-table dash.

### Hinge

“For a smooth curve y=f(x), f′(0)=3 and f″(x)=2x. What occurs at x=0?” Display x=−1,0,1 and numerical f″ values −2,0,2.

1. A local minimum: applies the first-derivative sign-change rule to f″.
2. A local maximum: confuses the derivative being tested and/or the direction of the change.
3. A horizontal point of inflection: recognises changing concavity but treats f″=0 as a horizontal tangent.
4. **A non-horizontal point of inflection:** correct. Concavity changes; f′(0)=3≠0.

The graph's y-coordinate is unknown. A consistent function is x³/3+3x+C. Use the 60-second adjustable timer, independent thinking and simultaneous 1–4 fingers on the teacher's cue. Expiry does not reveal; answer reveal is separate; Reset hides and clears. Ready: ask which fact establishes inflection and which establishes non-horizontal, then proceed. Divided: paired reasons and revote. Needs explanation: revisit Example 1.23's distinction between tangent gradient and concavity before rechecking. Diagnostic approach: Craig Barton, https://tipsforteachers.co.uk/diagnostic-questions/ .

### Homework 4 and 5

Both original sets are included in this combined lesson, as approved. Cambridge Year 12 Extension 1, Exercise 3E. Student slide contains only the source, set headings and questions.

| Level | Homework 4 (p. 30) | Homework 5 (p. 35) |
| --- | --- | --- |
| Mild | Q1, Q2(a,c), Q4(a), Q5, Q13(a,b) | Q3(a,c), Q8, Q14 |
| Medium | Q1, Q5, Q7, Q12, Q13 | Q3(b,d), Q9, Q11, Q14 |
| Spicy | Q7, Q12, Q13, Q15(a,c,d), Q18(b,c) | Q10(a,b), Q11, Q14, Q19, Q22 |

### Derivative summary

The summary names f′ as the gradient of the curve and f″ as its concavity. First-derivative uses: find stationary points, find the gradient at a point, identify increasing/decreasing behaviour. Second-derivative uses: find potential points of inflection, tell concavity, determine the nature of stationary points. Confirm potential inflections by checking for a change in concavity; retain numerical values in tables.
