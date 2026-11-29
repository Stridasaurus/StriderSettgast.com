# Essay review notes

These notes are for Strider. They are not part of the essay. Nothing in this file was applied to the essay text, the figures, or the PDF.

The page is a mechanical conversion of `stokes-duality.tex` (Summer 2026, graduate Differential Geometry). The PDF linked from the page is that file compiled with Tectonic, with no edits to the source. Line breaks can differ from a pdfLaTeX run. The words, formulas, and pictures are the source's. Theorem numbers below are the numbers that compile assigned. Quotations are from the source.

## Do not publish until you approve it

Merging the essay pull request puts the page on the blog index and at its public URL. The main navigation does not gain a new item. Please read the page against the PDF before merging.

## Mechanical conversions (not mathematical edits)

- Theorem, definition, lemma, proposition, remark, and proof environments are blockquotes. Labels use the numbers from the compiled PDF (`Definition 2.1` through `Remark 4.3`).
- Every `tikz` and `tikz-cd` picture is an SVG rendered from that picture's original code, with the same preamble packages. The pictures were not redrawn.
- `\ref` and `\cite` are the resolved forms from the PDF. Citations use the numeric labels from `\begin{thebibliography}` (`[1]` O'Neill through `[6]` Whitney) and link to the reference list.
- The blog title cannot run KaTeX. The visible title uses Unicode `d = ∂ᵀ` for the source's `$d = \partial^{\mathsf{T}}$`. Theorem 2.6 states the formula in KaTeX.
- The collection requires a full date. The file uses `2026-07-01` only as that timestamp. The date on the page is `July 2026`, which is all the title page says.
- The description under the title is the title-page authorship and course line: "Strider Settgast. Differential Geometry (Prof. Soumya Sinha Babu), Florida Institute of Technology." The blog schema requires a description.
- Inside `\text{...}`, a nested `$...$` was split into adjacent text and math (`\text{closed }k\text{-forms}`) so Markdown would not end the formula early. The words are unchanged.
- Figure captions are italic, matching `\figcap`. In Figure 4, `\emph{covariant}` sits outside the italics, which is what `\emph` does inside `\textit`. In Figure 6, `\emph{chain complex}` and `\emph{cochain complex}` remain inside the italic caption, so they are not switched back to upright.
- Image `alt` text was added so the pictures are not silent to a screen reader. The captions are still the original `\figcap` sentences.

## Places to check

### 1. Homotopy boundary sign, against the drawn arrows

Definition 4.2 says:

> Cutting the cylinder $S^1\times[0,1]$ along a diagonal (Figure~\ref{fig:homotopy}) realizes $H$ as a signed sum of two singular $2$-simplices, a smooth $2$-chain with $\pair{\omega}{\partial H} = \pair{\omega}{c_1} - \pair{\omega}{c_0}$ for every $\omega\in\Omega^1(M)$

The caption says:

> In $\partial H$ the diagonal cancels and each glued edge pairs against its reversal; top minus bottom survives

The picture draws $c_0$ along the bottom pointing right, $c_1$ along the top pointing right, and both vertical edges labeled "glue" pointing up. A counterclockwise boundary of that square runs left-to-right on the bottom and right-to-left on the top, so the top contributes the reverse of the drawn $c_1$. After the vertical edges cancel, that orientation is $c_0 - c_1$, not $c_1 - c_0$. The diagonal cut could reverse the sign, and the picture does not mark orientations on $\sigma_1$ and $\sigma_2$. The later line

> $\pair{\omega_0}{c_1} - \pair{\omega_0}{c_0} = \pair{\omega_0}{\partial H} = \pair{d\omega_0}{H} = 0$

uses the same sign. The equality of the two winding numbers survives either sign. The identity $\partial H = c_1 - c_0$ is the part to check. It was left as written.

### 2. Figure 6 calls the bottom row the transpose, one step off from the Stokes convention in the paper

The caption says:

> The \emph{chain complex} $(C_\bullet(M),\partial)$ and its transpose, the \emph{cochain complex} $(\Omega^\bullet(M),d)$: $\partial^2=0$ and $d^2=0$.

The picture places $\partial \colon C_{k+1}(M) \to C_k(M)$ directly above $d \colon \Omega^{k-1}(M) \to \Omega^k(M)$. Theorem 2.6 says $\left\langle d\omega, c \right\rangle = \left\langle \omega, \partial c \right\rangle$ for $\omega$ a $k$-form and $c$ a $(k+1)$-chain, so the transpose of that boundary arrow is $d \colon \Omega^k \to \Omega^{k+1}$. That arrow is the next one on the bottom row, not the one underneath $\partial$. Both rows do show a composition labeled $0$. The picture was not moved.

### 3. Figure 3's caption mentions routes $A \to D$ that the picture does not draw

The caption says:

> Associativity: both routes $A\to D$ agree, $h\circ(g\circ f) = (h\circ g)\circ f$.

The picture draws $f$, $g$, $h$, the composite $g\circ f \colon A \to C$, and the composite $h\circ g \colon B \to D$. It does not draw either triple composite $A \to D$.

### 4. Stokes is cited to Lee, Chapters 16 and 18

The sentence is:

> Stokes' theorem \cite[Chs.~16, 18]{lee} (surface case: \cite[\S4.6, Thm.~6.5]{oneill})

In Lee, *Introduction to Smooth Manifolds*, 2nd ed., Stokes's theorem is in Chapter 16, "Integration on Manifolds." Chapter 18 is "The de Rham Theorem" (singular homology, singular cohomology, smooth singular homology, the de Rham theorem). Chapter 18 is a reasonable place for the chain-level story later in the essay. It is not where Lee states Stokes's theorem. The citation was left as written. The same chapter is cited again for the de Rham theorem, which does match Chapter 18:

> De~Rham's theorem \cite[Ch.~18]{lee}: the descended pairing is perfect

### 5. The separation argument states a normalization it does not derive

Lemma 3.2's proof sketch says:

> If $\omega_p(v_1,\dots,v_k) \ne 0$ at some $p$, work in a chart at $p$ and let $\sigma_\varepsilon$ be the affine $k$-simplex with vertices $p,\, p+\varepsilon v_1,\, \dots,\, p+\varepsilon v_k$. By continuity of $\omega$, $\pair{\omega}{\sigma_\varepsilon} = \tfrac{\varepsilon^k}{k!}\,\omega_p(v_1,\dots,v_k) + o(\varepsilon^k) \ne 0$ for small $\varepsilon$.

The factor $\varepsilon^k/k!$ is the volume of the coordinate simplex when the chart identifies $(v_1,\dots,v_k)$ with the standard basis of the parallelepiped. The sketch does not say that. The conclusion $\omega = 0$ is the standard one. The factor was left as written. Remark 3.4 calls this "the only analytic step in the paper."

### 6. The circle integral skips the pullback

The text says:

> For the unit circle $\gamma(t) = (\cos t, \sin t)$: $\pair{\omega_0}{\gamma} = \int_0^{2\pi} \bigl(\cos^2 t + \sin^2 t\bigr)\,dt = 2\pi \ne 0$.

Pulling $\omega_0 = (x\,dy - y\,dx)/(x^2+y^2)$ back by $\gamma$ does give $(\cos^2 t + \sin^2 t)\,dt$, so the value $2\pi$ matches the formula. The pullback is not written out.

### 7. Integrality of the winding number is one clause

The text says:

> $w\in\mathbb{Z}$ by patching local branches of $\theta$ along the loop.

There is no further argument.

### 8. "De Rham's theorem" is asked to include the dual of homology

Definition 3.9 says a pairing is perfect when every linear functional on $W$ is $\pair{v}{\cdot}$ for exactly one $v$. The next sentence says:

> De~Rham's theorem \cite[Ch.~18]{lee}: the descended pairing is perfect, i.e.\ integration identifies $H^k_{\mathrm{dR}}(M)$ with the dual space $H_k(M)^*$.

Lee's theorem in that chapter is the isomorphism of de Rham cohomology with singular cohomology. Identifying that with $H_k(M;\mathbb{R})^*$ also uses that, over a field, singular cohomology is the algebraic dual of singular homology. The essay does not separate those steps.

### 9. "As above" points at a face of one lower dimension

Just before Definition 2.3 the text says each $k$-simplex's faces are copies of $\Delta^{k-1}$. Definition 2.3 then says:

> For $\sigma$ a $(k+1)$-simplex, write $\sigma\!\restriction_{F_i}$ for $\sigma$ restricted to the $i$-th face and identified back with $\Delta^k$ (as above).

The identification with $\Delta^k$ is the same construction one dimension higher. "As above" refers to a sentence about $\Delta^{k-1}$.

## Citations not checked against the printed editions

These were left exactly as written. I did not confirm the exercise, definition, or theorem numbers in the cited printings:

- O'Neill, revised 2nd ed.: `\cite[\S4.6, Thm.~6.5]{oneill}` and `\cite[\S1.6, Ex.~8; \S2.1, Ex.~11]{oneill}`.
- Leinster: Def. 1.1.1, Def. 1.2.1, Constr. 1.1.9, Def. 1.2.10.
- Hatcher: §2.1, Lem. 2.1, and Thm. 2.10. (Those are the usual locations of $\partial^2 = 0$ and the prism operator, but the printed numbers were not rechecked.)
- Hopf, §2, and Whitney, Thm. 1.

## What was not treated as an error

The value $2\pi$ for the unit circle, the logical shape of the $d^2 = 0$ argument, $\partial^2 = 0$ as a cancellation in pairs, and the dictionary from $k = 0,1,2$ to the fundamental theorem, Kelvin–Stokes/Green, and the divergence theorem all match the usual statements. They were not rewritten.
