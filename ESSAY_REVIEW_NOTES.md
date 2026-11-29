# Essay review notes

These notes are for Strider. They are not part of the essay.

The page is a conversion of `docs/essays/stokes-duality.tex` (Summer 2026, graduate Differential Geometry). A first review listed the places to check below. A second, independent pass then checked each one against the mathematics and fixed the ones that were real. The `.tex`, the page, Figures 6 and 7, and the PDF were all changed together, so they still agree. The PDF is now built with `pdflatex` (two runs). The vault copy of the `.tex` (`archive/category-theory-diffgeo-essay/essay/stokes-duality.tex`) has **not** been updated. Copy `docs/essays/stokes-duality.tex` back into the vault if you want them to match.

## Do not publish until you approve it

Merging the essay pull request puts the page on the blog index and at its public URL. The main navigation does not gain a new item. Please read the page against the PDF before merging.

## Mechanical conversions (not mathematical edits)

- Theorem, definition, lemma, proposition, remark, and proof environments are blockquotes. Labels use the numbers from the compiled PDF (`Definition 2.1` through `Remark 4.3`).
- Every `tikz` and `tikz-cd` picture is an SVG rendered from that picture's code in the `.tex`, with the same preamble packages. Figures 6 and 7 were re-rendered after the edits below. The others are unchanged.
- `\ref` and `\cite` are the resolved forms from the PDF. Citations use the numeric labels from `\begin{thebibliography}` (`[1]` O'Neill through `[6]` Whitney) and link to the reference list.
- The blog title cannot run KaTeX. The visible title uses Unicode `d = ∂ᵀ` for the source's `$d = \partial^{\mathsf{T}}$`. Theorem 2.6 states the formula in KaTeX.
- The collection requires a full date. The file uses `2026-07-01` only as that timestamp. The date on the page is `July 2026`, which is all the title page says.
- The description under the title is the title-page authorship and course line: "Strider Settgast. Differential Geometry (Prof. Soumya Sinha Babu), Florida Institute of Technology." The blog schema requires a description.
- Inside `\text{...}`, a nested `$...$` was split into adjacent text and math (`\text{closed }k\text{-forms}`) so Markdown would not end the formula early. The words are unchanged.
- Figure captions are italic, matching `\figcap`. In Figure 4, `\emph{covariant}` sits outside the italics, which is what `\emph` does inside `\textit`. In Figure 6, `\emph{chain complex}` and `\emph{cochain complex}` remain inside the italic caption, so they are not switched back to upright.
- Image `alt` text was added so the pictures are not silent to a screen reader. The captions are still the original `\figcap` sentences.

## Second pass: what each concern turned out to be

### 1. Homotopy boundary sign (Definition 4.2, Figure 7): the sign was right, but the essay didn't show why. Fixed.

$\partial H = c_1 - c_0$ is correct. It is Hatcher's prism sign. Label the square's corners $v_0, v_1$ (bottom) and $w_0, w_1$ (top), and take $\sigma_1 = [v_0,v_1,w_1]$, $\sigma_2 = [v_0,w_0,w_1]$, $H = \sigma_2 - \sigma_1$. Then $\partial\sigma_1 = [v_1,w_1] - [v_0,w_1] + c_0$ and $\partial\sigma_2 = c_1 - [v_0,w_1] + [v_0,w_0]$. The diagonal cancels, the glued vertical edges are the same singular simplex and cancel, and $\partial H = c_1 - c_0$. The first review assumed the square carries its counterclockwise orientation. That would make $H = \sigma_1 - \sigma_2$ and give the opposite sign. The essay's "signed sum" fixes the signs the other way. The drawn arrows are the loops $c_0, c_1$, not $\partial H$.

What was wrong: none of this was written down. Changes: Definition 4.2 now defines $\sigma_1$, $\sigma_2$, and $H = \sigma_2 - \sigma_1$ and computes $\partial H$. Figure 7 labels the corners. The caption says what the arrows mean. "Pairs against its reversal" became "the two copies of the glued edge cancel" (they are the same simplex with opposite signs, not a reversed path).

### 2. Figure 6 alignment: a real error. Fixed.

The lower row put $\Omega^{k-1}$ under $C_{k+1}$, so the columns didn't pair, and the $d$ under each $\partial$ wasn't its transpose. The lower row now runs right to left: $\Omega^{k+1} \leftarrow \Omega^k \leftarrow \Omega^{k-1}$, with each $\Omega^j$ under $C_j$. So $d\colon \Omega^k\to\Omega^{k+1}$ sits under $\partial\colon C_{k+1}\to C_k$ and points the other way, as in Definition 2.5 ("$A$ and $B$ point in opposite directions") and Theorem 2.6. The caption says the columns pair.

### 3. Figure 3 caption: the original was defensible. Clarified.

The two routes $A\to D$ are *paths* in the picture: $g\circ f$ then $h$, or $f$ then $h\circ g$. The picture doesn't need to draw the triple composite. The caption now names both paths.

### 4. Lee citation: half right. Fixed.

Lee's Chapter 16 has Stokes's theorem for manifolds. But Theorem 2.6 is Stokes's theorem *for smooth chains*, and that version is in Lee's Chapter 18 (smooth singular homology). Citing Chapter 18 was therefore appropriate. The citation now reads "Ch. 16; for smooth chains, Ch. 18". **Check against your copy:** the theorem number for the chain version was not confirmed from a printed copy, so the citation gives chapters only.

### 5. Lemma 3.2 normalization: the first review's explanation was wrong, but the gap was real. Fixed.

No chart has to send $(v_1,\dots,v_k)$ to the standard basis. With $\sigma_\varepsilon(t) = p + \varepsilon\sum t_i v_i$ in coordinates, $d\sigma_\varepsilon(e_i) = \varepsilon v_i$, so $\sigma_\varepsilon^*\omega = \varepsilon^k\,\omega_{\sigma_\varepsilon(t)}(v_1,\dots,v_k)\,dt_1\wedge\dots\wedge dt_k$. The $1/k!$ is the volume of $\Delta^k$. The sketch now gives that pullback.

### 6. Unit-circle integral: correct value, missing step. Fixed.

The circle is now parametrized on $\Delta^1 = [0,1]$, as the definition of a singular simplex requires: $\gamma(t) = (\cos 2\pi t, \sin 2\pi t)$. The pullback $\gamma^*\omega_0 = 2\pi\,dt$ is shown, then integrated to $2\pi$.

### 7. Integrality of $w$: a real error (overstated). Fixed.

Chains here have real coefficients, so for a general 1-cycle the claim $w \in \mathbb{Z}$ is false: $w(\tfrac12\gamma) = \tfrac12$. It holds for loops. The text now proves it for a loop $c$ with a continuous angle $\theta(t)$, so $\langle \omega_0, c\rangle = \theta(1) - \theta(0) \in 2\pi\mathbb{Z}$, and it gives the $\tfrac12\gamma$ counterexample.

### 8. De Rham's theorem and the dual of homology: a real gap. Fixed.

The text now separates the steps. De Rham's theorem (Lee, Ch. 18) gives $H^k_{\mathrm{dR}} \cong$ real singular cohomology. The universal coefficient theorem over $\mathbb{R}$ (Hatcher §3.1, a new citation to the existing Hatcher reference) gives singular cohomology $\cong H_k^*$. Together they make the pairing perfect.

### 9. "As above": fixed.

It now reads "(the same relabeling, one dimension up)".

### 10. New in the second pass: the $\partial^2 = 0$ sketch named the wrong simplex. Fixed.

"Each $(k-1)$-face of a simplex $\sigma$ is a face of exactly two $k$-faces" holds only when $\sigma$ is a $(k+1)$-simplex. A vertex of a tetrahedron lies on three edges. The sketch now says $(k+1)$-simplex.

### 11. The duality claim ran backwards and overstated. Fixed.

A third review raised this. Two sentences made claims the essay doesn't prove:

- Section 1 said the duality "is a consequence of the categorical structure of the de Rham complex." The essay argues the other way: Stokes' theorem comes first, and $d^2 = 0$ (Theorem 3.3) and the contravariance follow from it. The sentence now says so.
- Section 2 said the pairing "exhibits $(\Omega^\bullet, d)$ as dual to $(C_\bullet, \partial)$." Lemma 3.2 shows only that forms *embed* into $C_k(M)^*$, not that they fill it. The text now says $d$ is the transpose of $\partial$ with respect to the pairing, and that the duality is exact only on cohomology, by de Rham's theorem.

### Checked and left alone

Figure 1 (the face signs), Figure 2, Figure 5 and $f^* = (f_*)^{\mathsf T}$, Definition 2.5 against the matrix transpose, the $d^2 = 0$ proof, the descent argument, Remark 4.3, and the $\mathbb{R}^3$ dictionary are all correct as written.

## Citations checked against the books

Checked against the PDFs in Strider's Google Drive library (`Reading/mathematics`). All match:

- O'Neill, revised 2nd ed.: Thm. 6.5 is Stokes' theorem, in §4.6 "Integration of Forms". §1.6 Ex. 8 is the forms-to-vector-fields dictionary (grad, curl, div). §2.1 Ex. 11 is the gradient.
- Leinster: Def. 1.1.1 (category), Constr. 1.1.9 (opposite category), Def. 1.2.1 (functor), Def. 1.2.10 (contravariant functor). The Drive copy is the arXiv edition. Its preface says it is identical to the printed version apart from a few minor corrections.
- Hatcher: Lem. 2.1 is $\partial\partial = 0$, and Thm. 2.10 is homotopy invariance (the prism operator), both in §2.1. The universal coefficient theorem is in §3.1.
- Hopf: §2 is "Der Umlaufsatz". Whitney: Thm. 1 is the regular-homotopy classification by rotation number.

**Not checked:** Lee. There is no copy of *Introduction to Smooth Manifolds* in the Drive library. The essay cites Lee by chapter only ("Ch. 16; for smooth chains, Ch. 18"). That is safe whatever the theorem number. The third review gives the chain version as Thm. 18.12, which matches my recollection, but neither was checked against the book.

## What was not treated as an error

The value $2\pi$ for the unit circle, the logical shape of the $d^2 = 0$ argument, $\partial^2 = 0$ as a cancellation in pairs, and the dictionary from $k = 0,1,2$ to the fundamental theorem, Kelvin–Stokes/Green, and the divergence theorem all match the usual statements. They were not rewritten.
