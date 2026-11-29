---
title: "Stokes' Theorem as Duality: d = ∂ᵀ"
date: 2026-07-01
dateLabel: "July 2026"
description: "Strider Settgast. Differential Geometry (Prof. Soumya Sinha Babu), Florida Institute of Technology."
pdf: "/essays/stokes-theorem-as-duality.pdf"
---

## 1. Duality in three forms

In vector calculus the fundamental theorem of calculus is recast as the FTC for line integrals, the divergence theorem, and the Kelvin–Stokes theorem (whose planar case is Green's theorem). In this paper I attempt to reunify them into a single case of duality using the language of category theory. The duality itself is Stokes' theorem, and the categorical structure of the de Rham complex follows from it. My goal is to add context to this statement: the boundary operator is the transpose of the exterior derivative.

## 2. The categorical view of integration

### Chains and forms

Integration is formally defined over forms and chains. Fix a smooth manifold $M$.

<a id="def-form"></a>

> **Definition 2.1** (Differential form). A *differential $k$-form* $\omega$ on $M$ smoothly assigns to each point $p \in M$ an alternating, multilinear map
>
> $$
> \omega_p \colon \underbrace{T_pM \times \dots \times T_pM}_{k \text{ copies}} \to \mathbb{R}.
> $$
>
> We denote the vector space of $k$-forms by $\Omega^k(M)$. For a smooth map $\phi \colon N \to M$, the *pullback* $\phi^*\omega \in \Omega^k(N)$ is defined pointwise by
>
> $$
> (\phi^*\omega)_p(v_1, \dots, v_k) = \omega_{\phi(p)}\bigl(d\phi_p(v_1), \dots, d\phi_p(v_k)\bigr)
> $$
>
> for tangent vectors $v_1, \dots, v_k \in T_pN$, where $d\phi_p$ is the differential of $\phi$.

<a id="def-simplex"></a>

> **Definition 2.2** (Standard simplex). $\Delta^k = \bigl\{(t_1,\dots,t_k) \in \mathbb{R}^k : t_i \ge 0,\ \textstyle\sum_i t_i \le 1\bigr\}$, with vertices $v_0=0$, $v_i=e_i$.

Each $k$-simplex has $k+1$ faces $F_i$ of dimension $k-1$, one opposite each vertex $v_i$, each canonically a copy of $\Delta^{k-1}$ (drop $v_i$, relabel the rest in order).

<a id="def-chain"></a>

> **Definition 2.3** (Smooth chain; boundary). A *smooth singular $k$-simplex* in $M$ is a smooth map $\sigma\colon \Delta^k \to M$; a *$k$-chain* $c = \sum_i a_i\,\sigma_i \in C_k(M)$ is a formal $\mathbb{R}$-linear combination of these. For $\sigma$ a $(k+1)$-simplex, write $\sigma\!\restriction_{F_i}$ for $\sigma$ restricted to the $i$-th face and identified back with $\Delta^k$ (the same relabeling, one dimension up). The *boundary operator* $\partial \colon C_{k+1}(M) \to C_k(M)$ is
>
> $$
> \partial \sigma \;=\; \sum_{i=0}^{k+1} (-1)^i\, \sigma\!\restriction_{F_i}.
> $$

![Two triangles with vertices v0, v1, and v2. The left-hand triangle is labeled raw faces and has a red upward arrow on the edge from v0 to v2. The right-hand triangle is labeled as the boundary of sigma, one consistent loop, and that edge is reversed.](./stokes-figures/fig1-boundary.svg)

*Figure 1. The sign $(-1)^i$ flips the odd-indexed face so $\partial\sigma$ traverses the boundary as one loop $v_0\to v_1\to v_2\to v_0$.*

### Integration, Duality, and Stokes' Theorem

<a id="def-pairing"></a>

> **Definition 2.4** (Integration pairing). For $\omega \in \Omega^k(M)$ and $c = \sum_i a_i \sigma_i \in C_k(M)$, define
>
> $$
> \left\langle \omega,\, c \right\rangle \;:=\; \int_c \omega \;:=\; \sum_i a_i \int_{\Delta^k} \sigma_i^*\,\omega.
> $$

Bilinear in $(\omega,c)$; a pairing $\Omega^k(M) \times C_k(M) \to \mathbb{R}$ for each $k$.

<a id="def-transpose"></a>

> **Definition 2.5** (Transpose with respect to pairings). Let $\left\langle \cdot,\, \cdot \right\rangle \colon V \times W \to \mathbb{R}$ and $\left\langle \cdot,\, \cdot \right\rangle' \colon V' \times W' \to \mathbb{R}$ be bilinear pairings of vector spaces. Linear maps $A \colon V \to V'$ and $B \colon W' \to W$ are *transposes* (or *adjoints*) of one another if
>
> $$
> \left\langle Av,\, w' \right\rangle' \;=\; \left\langle v,\, Bw' \right\rangle \qquad \text{for all } v \in V,\ w' \in W'.
> $$
>
> This is the defining property of the matrix transpose in the pairings $\langle x,y\rangle = x^{\mathsf{T}}y$ on $\mathbb{R}^n$; we write $A = B^{\mathsf{T}}$ (equivalently $B = A^{\mathsf{T}}$). Note $A$ and $B$ point in opposite directions.

$\partial$ lowers degree by $1$, $d$ raises it by $1$. Stokes' theorem [[2, Ch. 16; for smooth chains, Ch. 18]](#ref-lee) (surface case: [[1, §4.6, Thm. 6.5]](#ref-oneill)):

<a id="thm-stokes"></a>

> **Theorem 2.6** (Stokes). For every $\omega \in \Omega^k(M)$ and every smooth $(k+1)$-chain $c$,
>
> $$
> \left\langle d\omega,\, c \right\rangle \;=\; \left\langle \omega,\, \partial c \right\rangle,
> $$
>
> i.e. $d = \partial^{\mathsf{T}}$.

![Commutative square. Top arrow d times the identity, from k-forms times (k+1)-chains to (k+1)-forms times (k+1)-chains. Left arrow identity times the boundary. Both routes end at the real numbers by the pairing.](./stokes-figures/fig2-stokes-square.svg)

*Figure 2. The square commutes: both routes compute $\left\langle d\omega,\, c \right\rangle=\left\langle \omega,\, \partial c \right\rangle$.*

### Category theoretic definitions

<a id="def-category"></a>

> **Definition 2.7** (Category). A *category* $\mathcal{C}$ consists of a class of *objects*, and for each pair of objects $A,B$ a set of *morphisms* $\mathrm{Hom}_{\mathcal{C}}(A,B)$, together with an associative composition
>
> $$
> \mathrm{Hom}_{\mathcal{C}}(B,C)\times\mathrm{Hom}_{\mathcal{C}}(A,B) \longrightarrow \mathrm{Hom}_{\mathcal{C}}(A,C), \qquad (g,f)\mapsto g\circ f,
> $$
>
> and an identity morphism $\mathrm{id}_A \in \mathrm{Hom}_{\mathcal{C}}(A,A)$ for each object $A$, satisfying $\mathrm{id}_B\circ f = f = f\circ\mathrm{id}_A$ for every $f\colon A\to B$ [[3, §1.1, Def. 1.1.1]](#ref-leinster).

![Objects A, B, C, and D in a row, with arrows f, g, and h, the composite g after f bending from A to C, and the composite h after g bending from B to D.](./stokes-figures/fig3-associativity.svg)

*Figure 3. Associativity: the two routes $A\to D$, through $g\circ f$ then $h$ or through $f$ then $h\circ g$, agree: $h\circ(g\circ f) = (h\circ g)\circ f$.*

<a id="def-functor"></a>

> **Definition 2.8** (Functor). A *functor* $F\colon \mathcal{C} \to \mathcal{D}$ assigns to each object $A$ of $\mathcal{C}$ an object $FA$ of $\mathcal{D}$, and to each morphism $f\colon A\to B$ a morphism $Ff\colon FA\to FB$, such that $F(\mathrm{id}_A)=\mathrm{id}_{FA}$ and $F(g\circ f) = Fg\circ Ff$ [[3, §1.2, Def. 1.2.1]](#ref-leinster).

![Square of a covariant functor: f from A to B on top, F downward to FA and FB, and Ff along the bottom.](./stokes-figures/fig4-functor.svg)

*Figure 4. $f\colon A\to B \mapsto Ff\colon FA\to FB$, same direction:* covariant.

<a id="def-opposite"></a>

> **Definition 2.9** (Opposite category). The *opposite category* $\mathcal{C}^{\mathrm{op}}$ has the same objects as $\mathcal{C}$, with
>
> $$
> \mathrm{Hom}_{\mathcal{C}^{\mathrm{op}}}(A,B) \;:=\; \mathrm{Hom}_{\mathcal{C}}(B,A),
> $$
>
> and composition $f \circ_{\mathrm{op}} g := g \circ f$ [[3, §1.1, Constr. 1.1.9]](#ref-leinster).

<a id="def-contravariant"></a>

> **Definition 2.10** (Contravariant functor). A *contravariant functor* $F \colon \mathcal{C} \to \mathcal{D}$ is an ordinary (covariant, [Definition 2.8](#def-functor)) functor $F \colon \mathcal{C}^{\mathrm{op}} \to \mathcal{D}$. Explicitly: $F$ sends $f\colon A\to B$ in $\mathcal{C}$ to $Ff \colon FB \to FA$ in $\mathcal{D}$, with $F(\mathrm{id}_A)=\mathrm{id}_{FA}$ and $F(g\circ f) = Ff \circ Fg$ [[3, §1.2, Def. 1.2.10]](#ref-leinster).

<a id="def-push"></a>

> **Definition 2.11** (Pushforward of chains; pullback of forms). For a smooth map $f \colon M \to N$, the *pushforward* of a singular simplex $\sigma\colon \Delta^k \to M$ is $f_*\sigma := f \circ \sigma \colon \Delta^k \to N$, extended linearly to $f_* \colon C_k(M) \to C_k(N)$. The *pullback* of $\omega \in \Omega^k(N)$ is the form $f^*\omega \in \Omega^k(M)$ with
>
> $$
> (f^*\omega)_p(v_1,\dots,v_k) \;=\; \omega_{f(p)}(df_p v_1, \dots, df_p v_k).
> $$

$C_k(-)$ is a covariant functor $\mathbf{Man}\to\mathbf{Vect}$; $\Omega^k(-)$ is contravariant, i.e. a functor $\mathbf{Man}^{\mathrm{op}}\to\mathbf{Vect}$ ([Definitions 2.8](#def-functor)–[2.10](#def-contravariant)).

![Two squares. On the left, chains push forward: f from M to N and f-star from C_k(M) to C_k(N). On the right, forms pull back: the bottom arrow f-star points from Omega^k(N) back to Omega^k(M).](./stokes-figures/fig5-push-pull.svg)

*Figure 5. Chains push forward ($f_*$, covariant); forms pull back ($f^*$, contravariant).*

They are transposes: $\left\langle f^*\omega,\, c \right\rangle_M = \left\langle \omega,\, f_* c \right\rangle_N$, i.e. $f^* = (f_*)^{\mathsf{T}}$.

Dualization is itself contravariant: $V \mapsto V^*$, $B \mapsto B^{\mathsf{T}}$ is a functor $\mathbf{Vect}^{\mathrm{op}} \to \mathbf{Vect}$ — taking transposes reverses every arrow. [Theorem 2.6](#thm-stokes) says $d$ is the transpose of $\partial$ with respect to the integration pairing: $d$ is $\partial$ read in the opposite category. This is not yet an exact duality. $\Omega^k(M)$ is not the whole dual space $C_k(M)^*$; [Lemma 3.2](#lem-sep) below shows only that $\omega \mapsto \left\langle \omega,\, \cdot \right\rangle$ embeds forms into it. The duality becomes exact after descent, on cohomology, by de Rham's theorem ([end of Section 3](#def-perfect)). That is why $d$ raises degree where $\partial$ lowers it, and why $f^* = (f_*)^{\mathsf{T}}$.

## 3. Nilpotency and its consequences

<a id="prop-boundary"></a>

> **Proposition 3.1.** $\partial^2 = 0$.

> **Proof sketch.** Each $(k-1)$-face of a $(k+1)$-simplex $\sigma$ is a face of exactly two $k$-faces of $\sigma$, and the alternating signs in $\partial$ assign the two occurrences opposite signs, so all terms of $\partial(\partial\sigma)$ cancel in pairs [[4, §2.1, Lem. 2.1]](#ref-hatcher), [[2, Ch. 18]](#ref-lee).

Transporting this across the pairing needs the pairing to separate forms:

<a id="lem-sep"></a>

> **Lemma 3.2** (Separation). If $\omega \in \Omega^k(M)$ satisfies $\left\langle \omega,\, c \right\rangle = 0$ for every smooth $k$-chain $c$, then $\omega = 0$.

> **Proof sketch.** If $\omega_p(v_1,\dots,v_k) \ne 0$ at some $p$, work in a chart at $p$, identifying $p$ and the $v_i$ with their coordinates, and let $\sigma_\varepsilon(t) = p + \varepsilon\sum_i t_i v_i$ be the affine $k$-simplex with vertices $p,\, p+\varepsilon v_1,\, \dots,\, p+\varepsilon v_k$. Since $d\sigma_\varepsilon(e_i) = \varepsilon v_i$,
>
> $$
> \sigma_\varepsilon^*\omega = \varepsilon^k\,\omega_{\sigma_\varepsilon(t)}(v_1,\dots,v_k)\,dt_1\wedge\dots\wedge dt_k,
> $$
>
> and $\Delta^k$ has volume $1/k!$. By continuity of $\omega$, $\left\langle \omega,\, \sigma_\varepsilon \right\rangle = \tfrac{\varepsilon^k}{k!}\,\omega_p(v_1,\dots,v_k) + o(\varepsilon^k) \ne 0$ for small $\varepsilon$.

<a id="thm-dsquared"></a>

> **Theorem 3.3.** $d^2 = 0$.

> **Proof.** For every $\omega \in \Omega^k(M)$ and every smooth $(k+2)$-chain $c$, two applications of [Theorem 2.6](#thm-stokes) give
>
> $$
> \left\langle d^2\omega,\, c \right\rangle = \left\langle d\omega,\, \partial c \right\rangle = \left\langle \omega,\, \partial^2 c \right\rangle = 0
> $$
>
> by [Proposition 3.1](#prop-boundary). [Lemma 3.2](#lem-sep) then forces $d^2\omega = 0$.

<a id="rem-separation"></a>

> **Remark 3.4.** $\left\langle d^2\omega,\, c \right\rangle = 0$ for all $c$ says only that $d^2\omega$ integrates to zero. [Lemma 3.2](#lem-sep) — nondegeneracy of the pairing in the form slot, i.e. injectivity of $\omega \mapsto \left\langle \omega,\, \cdot \right\rangle$ — upgrades this to $d^2\omega = 0$. It is the only analytic step in the paper; it is what converts statements about the pairing into statements about forms and, after descent, about the topology of $M$.

![Two horizontal complexes. The upper row is singular chains C_{k+1}, C_k, C_{k-1} with boundary maps pointing right and a curved arrow labeled 0. The lower row is differential forms Omega^{k+1}, Omega^k, Omega^{k-1} in the same columns, with exterior derivatives pointing left and a curved arrow labeled 0.](./stokes-figures/fig6-complexes.svg)

*Figure 6. The chain complex $(C_\bullet(M),\partial)$ and its transpose, the cochain complex $(\Omega^\bullet(M),d)$, aligned so that each column pairs under $\left\langle \cdot,\, \cdot \right\rangle$. Each $d$ points opposite the $\partial$ above it; $\partial^2=0$ and $d^2=0$.*

> **Remark 3.5.** The equality of mixed partials is the smooth shadow of the combinatorial fact that a face of a face is shared by two faces.

### Descent

> **Definition 3.6** (Closed, exact, cycle, boundary). A form $\omega \in \Omega^k(M)$ is *closed* if $d\omega = 0$ and *exact* if $\omega = d\eta$ for some $\eta \in \Omega^{k-1}(M)$. A chain $c \in C_k(M)$ is a *cycle* if $\partial c = 0$ and a *boundary* if $c = \partial b$ for some $b \in C_{k+1}(M)$.

Exact $\Rightarrow$ closed, boundary $\Rightarrow$ cycle ([Theorem 3.3](#thm-dsquared), [Proposition 3.1](#prop-boundary)):

> **Definition 3.7** (De Rham cohomology; singular homology).
>
> $$
> H^k_{\mathrm{dR}}(M) \;:=\; \frac{\{\text{closed }k\text{-forms}\}}{\{\text{exact }k\text{-forms}\}},
> \qquad
> H_k(M) \;:=\; \frac{\{k\text{-cycles}\}}{\{k\text{-boundaries}\}}.
> $$

<a id="def-descent"></a>

> **Definition 3.8** (Descent of a pairing). Let $\left\langle \cdot,\, \cdot \right\rangle\colon V\times W\to\mathbb{R}$ be a bilinear pairing and $V_0\subseteq V$, $W_0\subseteq W$ subspaces. The pairing *descends* to $V/V_0 \times W/W_0$ if $\left\langle v_0,\, w \right\rangle = 0 = \left\langle v,\, w_0 \right\rangle$ for all $v\in V$, $w\in W$, $v_0\in V_0$, $w_0\in W_0$. Here $[v]\in V/V_0$ means $v$ with any difference lying in $V_0$ ignored (the coset of $v$): $[v]=[v']$ exactly when $v-v'\in V_0$ (similarly $[w]$), so adding any $v_0\in V_0$ to $v$ does not change $[v]$. Then $\left\langle [v],\, [w] \right\rangle := \left\langle v,\, w \right\rangle$ is well defined — changing representatives changes nothing, since by bilinearity
>
> $$
> \left\langle v+v_0,\, w+w_0 \right\rangle \;=\; \left\langle v,\, w \right\rangle + \underbrace{\left\langle v_0,\, w \right\rangle + \left\langle v,\, w_0 \right\rangle + \left\langle v_0,\, w_0 \right\rangle}_{=\,0\ \text{by hypothesis}}.
> $$

Take $V=\{\text{closed }k\text{-forms}\}$, $V_0=\{\text{exact}\}$, $W=\{k\text{-cycles}\}$, $W_0=\{\text{boundaries}\}$. The order of operations matters: the integration pairing is first *restricted* to closed forms and cycles — only on these subspaces do the two vanishings hold. Stokes' theorem ([Theorem 2.6](#thm-stokes)) gives each one, used once in each direction: closed against boundary, $\left\langle \omega,\, \partial b \right\rangle = \left\langle d\omega,\, b \right\rangle = 0$ since $d\omega = 0$; exact against cycle, $\left\langle d\eta,\, c \right\rangle = \left\langle \eta,\, \partial c \right\rangle = 0$ since $\partial c = 0$. (On all of $\Omega^k(M)\times C_k(M)$ neither vanishing is true: an exact form pairs nontrivially with a non-cycle.) So the pairing descends to $\left\langle \cdot,\, \cdot \right\rangle\colon H^k_{\mathrm{dR}}(M) \times H_k(M) \to \mathbb{R}$.

<a id="def-perfect"></a>

> **Definition 3.9** (Perfect pairing). A pairing $\left\langle \cdot,\, \cdot \right\rangle\colon V\times W\to\mathbb{R}$ is *perfect* if it matches $V$ with the functionals on $W$ completely: every linear functional on $W$ equals $\left\langle v,\, \cdot \right\rangle$ for exactly one $v\in V$.

De Rham's theorem [[2, Ch. 18]](#ref-lee) identifies $H^k_{\mathrm{dR}}(M)$, by integration over smooth chains, with real singular cohomology; over $\mathbb{R}$, singular cohomology is the dual of singular homology (universal coefficients, [[4, §3.1]](#ref-hatcher)). Together: the descended pairing is perfect, i.e. integration identifies $H^k_{\mathrm{dR}}(M)$ with the dual space $H_k(M)^*$.

## 4. Topological effects

On $M = \mathbb{R}^2 \smallsetminus \{0\}$, the form $\omega_0 = (x\,dy - y\,dx)/(x^2 + y^2)$ agrees locally with $d\theta$ (a local branch of the polar angle), hence is closed.

> **Definition 4.1** (Winding number). For a $1$-cycle $c$ in $M = \mathbb{R}^2 \smallsetminus \{0\}$, the *winding number* of $c$ about the origin is $w(c) := \frac{1}{2\pi}\left\langle \omega_0,\, c \right\rangle$.

For the unit circle as a singular $1$-simplex on $\Delta^1=[0,1]$, $\gamma(t) = (\cos 2\pi t, \sin 2\pi t)$, the pullbacks are $\gamma^*dx = -2\pi\sin 2\pi t\,dt$ and $\gamma^*dy = 2\pi\cos 2\pi t\,dt$, so

$$
\gamma^*\omega_0 = \frac{\cos 2\pi t\cdot 2\pi\cos 2\pi t + \sin 2\pi t\cdot 2\pi\sin 2\pi t}{\cos^2 2\pi t + \sin^2 2\pi t}\,dt = 2\pi\,dt,
\qquad
\left\langle \omega_0,\, \gamma \right\rangle = \int_0^1 2\pi\,dt = 2\pi \ne 0.
$$

If $\omega_0$ were exact ($\omega_0\in V_0$), [Definition 3.8](#def-descent) would force $\left\langle \omega_0,\, \gamma \right\rangle=0$; if $\gamma$ were a boundary ($\gamma\in W_0$), likewise. Since $\left\langle \omega_0,\, \gamma \right\rangle=2\pi\ne 0$: $[\omega_0] \ne 0$ in $H^1_{\mathrm{dR}}(M)$ and $[\gamma] \ne 0$ in $H_1(M)$.

<a id="def-homotopy"></a>

> **Definition 4.2** (Smooth homotopy of loops). Smooth loops $c_0,c_1\colon S^1\to M$ are *homotopic* if there is a smooth $H\colon S^1\times[0,1]\to M$ with $H(\cdot,0)=c_0$, $H(\cdot,1)=c_1$. Cutting the cylinder $S^1\times[0,1]$ along a diagonal ([Figure 7](#fig-homotopy)) realizes $H$ as a signed sum of two singular $2$-simplices. Precompose $H$ with the quotient of the square onto the cylinder, and write $[a,b,c]$ for $H$ restricted to the triangle with those corners in that order, with $v_0,v_1$ on the bottom and $w_0,w_1$ on the top. Set $\sigma_1 = [v_0,v_1,w_1]$, $\sigma_2 = [v_0,w_0,w_1]$, and $H := \sigma_2 - \sigma_1$. Then
>
> $$
> \partial\sigma_1 = [v_1,w_1] - [v_0,w_1] + c_0, \qquad \partial\sigma_2 = c_1 - [v_0,w_1] + [v_0,w_0].
> $$
>
> The diagonal $[v_0,w_1]$ cancels in $\sigma_2-\sigma_1$, and the vertical edges $[v_0,w_0]$, $[v_1,w_1]$ are both the path $t\mapsto H(\ast,t)$ at the glued base point $\ast\in S^1$, so they cancel too. Hence $\partial H = c_1 - c_0$, and $\left\langle \omega,\, \partial H \right\rangle = \left\langle \omega,\, c_1 \right\rangle - \left\langle \omega,\, c_0 \right\rangle$ for every $\omega\in\Omega^1(M)$ — the $n=1$ case of the prism construction [[4, Thm. 2.10]](#ref-hatcher), smooth version in [[2, Ch. 18]](#ref-lee).

<a id="fig-homotopy"></a>

![A square model of a cylinder with corners v0 and v1 on the bottom and w0 and w1 on the top. The bottom edge c0 and the top edge c1 both point right. The left and right edges are labeled glue and point up. A diagonal from v0 to w1 cuts the square into triangles sigma1, below right, and sigma2, above left.](./stokes-figures/fig7-homotopy.svg)

*Figure 7. $S^1\times[0,1]$ as a square with its vertical sides glued, cut along the diagonal into $\sigma_1 = [v_0,v_1,w_1]$ and $\sigma_2 = [v_0,w_0,w_1]$, with $H = \sigma_2 - \sigma_1$. The arrows show the loops $c_0$, $c_1$ and the glued edge, not the orientation of $\partial H$. In $\partial H$ the diagonal cancels, the two copies of the glued edge cancel, and top minus bottom survives: $\partial H = c_1 - c_0$ ([Definition 4.2](#def-homotopy)).*

$\left\langle \omega_0,\, c_1 \right\rangle - \left\langle \omega_0,\, c_0 \right\rangle = \left\langle \omega_0,\, \partial H \right\rangle = \left\langle d\omega_0,\, H \right\rangle = 0$ ([Theorem 2.6](#thm-stokes), $d\omega_0=0$), so $w(c_0)=w(c_1)$. For a loop $c\colon[0,1]\to M$ with $c(0)=c(1)$, patching local branches of $\theta$ along $c$ gives a continuous angle $\theta(t)$ with $c^*\omega_0 = \theta'(t)\,dt$, so $\left\langle \omega_0,\, c \right\rangle = \theta(1)-\theta(0) \in 2\pi\mathbb{Z}$ and $w(c)\in\mathbb{Z}$. (For a real $1$-cycle such as $\tfrac12\gamma$, $w$ need not be an integer.)

<a id="rem-homotopy"></a>

> **Remark 4.3.** The construction converts a deformation into a chain: homotopic loops differ by a boundary, $c_1 - c_0 = \partial H$, which is the descent condition $W_0 = \{\text{boundaries}\}$. Pairing with a closed form is therefore constant on homotopy classes, so $w$ is an invariant of loops up to deformation: no loop homotopic to $\gamma$ bounds in $\mathbb{R}^2\smallsetminus\{0\}$.

The same construction applied to $\gamma'\colon S^1 \to \mathbb{R}^2\smallsetminus\{0\}$, the derivative of a regular closed curve $\gamma\colon S^1\to\mathbb{R}^2$, gives the turning number $\tau(\gamma) := w(\gamma')$; Hopf's Umlaufsatz [[5, §2]](#ref-hopf) and the Whitney–Graustein theorem [[6, Thm. 1]](#ref-whitney) describe it further.

## 5. The generalization of three classical theorems

On $\mathbb{R}^3$, fix the Euclidean metric and orientation; forms identify with vector-calculus objects [[1, §1.6, Ex. 8; §2.1, Ex. 11]](#ref-oneill):

| $k$ | $\Omega^k(\mathbb{R}^3) \cong$ | $d$ | $\left\langle \omega,\, c \right\rangle$ | $\left\langle d\omega,\, c \right\rangle = \left\langle \omega,\, \partial c \right\rangle$ |
| --- | --- | --- | --- | --- |
| $0$ | functions $f$ | $\nabla f$ | evaluation at points | FTC for line integrals |
| $1$ | vector fields $\mathbf{F}$ | $\nabla \times \mathbf{F}$ | line integral $\int_c \mathbf{F}\cdot d\boldsymbol{\ell}$ | Kelvin–Stokes/Green |
| $2$ | vector fields $\mathbf{F}$ | $\nabla \cdot \mathbf{F}$ | flux $\iint_c \mathbf{F}\cdot d\mathbf{S}$ | divergence theorem |

At $k=0$: $\partial c = q-p$ for a path $c$ from $p$ to $q$, so $\int_c \nabla f \cdot d\boldsymbol{\ell} = f(q) - f(p)$ (FTC). Under this dictionary the de Rham complex becomes the sequence grad, curl, div, and $d^2 = 0$ ([Theorem 3.3](#thm-dsquared)) specializes to the classical identities $\nabla \times (\nabla f) = 0$ and $\nabla \cdot (\nabla \times \mathbf{F}) = 0$.

## References

<a id="ref-oneill"></a>

1. B. O'Neill, *Elementary Differential Geometry*, revised 2nd ed., Academic Press, 2006.

<a id="ref-lee"></a>

2. J. M. Lee, *Introduction to Smooth Manifolds*, 2nd ed., GTM 218, Springer, 2012.

<a id="ref-leinster"></a>

3. T. Leinster, *Basic Category Theory*, Cambridge Studies in Advanced Mathematics 143, Cambridge University Press, 2014.

<a id="ref-hatcher"></a>

4. A. Hatcher, *Algebraic Topology*, Cambridge University Press, 2002.

<a id="ref-hopf"></a>

5. H. Hopf, “Über die Drehung der Tangenten und Sehnen ebener Kurven,” *Compositio Mathematica* **2** (1935), 50–62.

<a id="ref-whitney"></a>

6. H. Whitney, “On regular closed curves in the plane,” *Compositio Mathematica* **4** (1937), 276–284.
