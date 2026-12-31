---
title: "The Weil Conjectures for Curves"
date: 2026-06-01
pdf: "/notes/weil-conjectures-curves-en.pdf"
draft: false
---

This is my undergraduate thesis. I have kept almost all of the original content—including plenty of standard thesis boilerplate—and posted it directly here; roughly speaking, it is a retelling of Weil's 1940 proof.

---

> **Abstract.** In his landmark 1949 paper *Numbers of solutions of equations in finite fields* published in *Bull. Amer. Math. Soc.*, André Weil formulated the celebrated Weil conjectures, which became one of the primary driving forces behind twentieth-century number theory and algebraic geometry. This thesis reconstructs Weil's 1940–1941 proof of the Weil conjectures for algebraic curves over finite fields, reformulated in the modern scheme-theoretic and sheaf-cohomological language, and extends the result to curves that are not geometrically irreducible.
>
> We begin by reviewing the foundations of modern algebraic geometry—rational points, Galois orbits, Weil and Cartier divisors, and invertible sheaves—reducing the point-counting problem over finite fields to the study of divisor class groups. We give a self-contained inductive proof of the Riemann–Roch theorem for smooth projective geometrically irreducible curves over an arbitrary base field, from which we deduce the rationality and functional equation of the local $\zeta$-function. Next, we develop intersection theory on smooth projective surfaces together with the Hodge index theorem, compute the intersection numbers of fibers, the diagonal, and Frobenius graphs on the product surface $C \times C$, and establish the Castelnuovo–Severi inequality, thereby proving the Riemann Hypothesis (Hasse–Weil bound) for curves. Finally, by analyzing the field of global sections $\Gamma(X, \mathcal{O}_X)$, we generalize all three assertions to arbitrary irreducible smooth projective curves over $\mathbb{F}_q$, and verify the theory explicitly on $\mathbb{P}^1$, supersingular elliptic curves, the cubic Fermat curve, $\mathbb{P}^1_{\mathbb{F}_{q^2}}/\mathbb{F}_q$, and a nodal cubic curve.
>
> **Keywords:** Weil conjectures; Algebraic curves; Finite fields; Local $\zeta$-function; Intersection theory

## Notation

| Symbol | Description |
| :--- | :--- |
| $\mathbb{F}_q$ / $\mathbb{F}_{q^m}$ | Finite field with $q$ elements and its degree-$m$ extension |
| $\overline{\mathbb{F}}_q$ | Algebraic closure of $\mathbb{F}_q$ |
| $X$ | Smooth projective geometrically irreducible curve over $\mathbb{F}_q$ |
| $g$ / $K(X)$ | Genus of $X$ / Function field of $X$ |
| $N_m$ | Number of $\mathbb{F}_{q^m}$-rational points $\#X(\mathbb{F}_{q^m})$ |
| $\operatorname{Div}(X)$ | Group of Weil (equivalently Cartier) divisors on $X$ |
| $\deg(D)$ | Degree of a divisor $D$ |
| $D_1 \sim D_2$ | Linear equivalence of divisors $D_1$ and $D_2$ |
| $K_X$ (or $K$) | Canonical divisor on $X$ |
| $\mathscr{L}(D)$ | Invertible sheaf $\mathcal{O}_X(D)$ associated with $D$ |
| $\ell(D)$ | Dimension of global sections $\dim_k \mathrm{H}^0(X, \mathcal{O}_X(D))$ |
| $Z(X, t)$ | Local $\zeta$-function of $X$ |
| $X \times X$ | Product surface formed by the fiber product of $X$ with itself |
| $(D_1 \cdot D_2)$ / $D^2$ | Intersection number of divisors $D_1, D_2$ / Self-intersection number of $D$ |
| $\Delta$ / $\Gamma_{F^s}$ | Diagonal divisor / Graph divisor of the $s$-th iterate Frobenius morphism |

---

## 1. Introduction

### 1.1 Background and Motivation

A central problem in number theory is the study of polynomial systems

$$
\begin{cases}
f_1(x_1, x_2, \dots, x_n) = 0, \\
f_2(x_1, x_2, \dots, x_n) = 0, \\
\vdots \\
f_m(x_1, x_2, \dots, x_n) = 0,
\end{cases}
$$

seeking solutions over arithmetic fields such as $\mathbb{Q}$, $\mathbb{C}$, or—as studied in this work—finite fields $\mathbb{F}_q$, together with the asymptotic behavior of the number of solutions under finite field extensions $\mathbb{F}_{q^m}/\mathbb{F}_q$.

Geometrically, such equations cut out an affine variety $V(I) = \{ a \in \bar{k}^n \mid f(a) = 0,\ \forall f \in I \}$ inside $\mathbb{A}_k^n$, or a projective variety inside $\mathbb{P}_k^n$ upon homogenization. Solutions over extension fields correspond to rational points of the underlying variety.

Between 1940 and 1941, while imprisoned in Rouen, André Weil investigated the fundamental one-dimensional case—smooth, projective, geometrically irreducible curves over finite fields—announcing his results in *Sur les fonctions zêta des variétés algébriques* (*C. R. Acad. Sci. Paris*). By 1949, through explicit calculations with Gauss sums, Jacobi sums, and diagonal hypersurfaces, Weil recognized that the behavior observed on curves reflected a deep cohomological principle governing arbitrary higher-dimensional projective varieties, leading to the **Weil conjectures**.

#### Historical Genesis

As early as 1924, E. Artin (*Quadratische Körper im Gebiete der höheren Kongruenzen I, II*, *Math. Z.*) introduced congruence $\zeta$-functions for function fields over finite fields, highlighting the striking analogy between quadratic number fields $\mathbb{Q}(\sqrt{-D})$ and function fields $\mathbb{F}_p(x, \sqrt{f(x)})$. Replacing ideals of $\mathbb{Z}$ by monic polynomials in $\mathbb{F}_q[x]$ yields

$$
L(s) = \sum_{A} \frac{1}{|A|^s} = \prod_{P} \left( 1 - \frac{1}{|P|^s} \right)^{-1},
$$

where $A$ runs over monic polynomials, $P$ runs over monic irreducible polynomials, and $|A| = \#(\mathbb{F}_q[x]/(A))$.

Between 1933 and 1936, H. Hasse used the endomorphism ring of elliptic curves to prove the Riemann Hypothesis for genus $g = 1$, establishing the Hasse bound:

$$
|N_1 - (q + 1)| \leq 2\sqrt{q}.
$$

To extend Hasse's theorem to curves of arbitrary genus $g$, Weil rebuilt the foundations of abstract algebraic geometry over arbitrary ground fields (*Foundations of Algebraic Geometry*, 1946; *Sur les courbes algébriques et les variétés qui s'en déduisent*, 1948), proving the Riemann Hypothesis for curves via intersection theory on $C \times C$, before formulating his general conjectures in 1949.

#### Statement of the Weil Conjectures

Let $X$ be a smooth projective variety of dimension $n$ over $\mathbb{F}_q$, and let $N_m = \#X(\mathbb{F}_{q^m})$. Its local $\zeta$-function is defined as the formal power series

$$
Z(X, t) = \exp \left( \sum_{m=1}^{\infty} \frac{N_m}{m} t^m \right).
$$

The Weil conjectures comprise four assertions:

1. **Rationality**: $Z(X, t) \in \mathbb{Q}(t)$ is a rational function of $t$.
2. **Functional Equation**: With $\chi$ denoting the Euler characteristic of $X$,
   $$
   Z(X, t) = \pm q^{\frac{n\chi}{2}} t^\chi Z\left(X, \frac{1}{q^n t}\right).
   $$
3. **Riemann Hypothesis**: $Z(X, t)$ admits an alternating factorization
   $$
   Z(X, t) = \frac{P_1(t) P_3(t) \cdots P_{2n-1}(t)}{P_0(t) P_2(t) \cdots P_{2n}(t)},
   $$
   with $P_i(t) \in \mathbb{Z}[t]$, $P_0(t) = 1 - t$, $P_{2n}(t) = 1 - q^n t$, such that for each $1 \le i \le 2n-1$, every root $\alpha$ of $P_i(t) = \prod_j (1 - \alpha_{ij} t)$ in $\mathbb{C}$ satisfies $|\alpha| = q^{-i/2}$ (equivalently $|\alpha_{ij}| = q^{i/2}$). Under $t = q^{-s}$, the zeros lie on the critical lines $\operatorname{Re}(s) = i/2$.
4. **Betti Numbers**: If $X$ arises via good reduction modulo a prime ideal $\mathfrak{p}$ from a smooth projective variety $\mathcal{X}$ over a number field $K \subset \mathbb{C}$, then $\deg P_i(t) = \beta_i(\mathcal{X}(\mathbb{C}))$, the $i$-th topological Betti number of the complex manifold $\mathcal{X}(\mathbb{C})$.

For an algebraic curve ($n = 1$), only $P_0(t) = 1 - t$, $P_2(t) = 1 - qt$, and $P_1(t)$ of degree $2g$ remain.

#### Resolution in Higher Dimensions

In 1960, B. Dwork proved rationality for arbitrary algebraic varieties via $p$-adic analysis. A. Grothendieck and M. Artin subsequently developed scheme theory and $\ell$-adic étale cohomology, establishing rationality, the functional equation, and the Betti number comparison via Poincaré duality and the Grothendieck–Lefschetz trace formula. Finally, in 1974, P. Deligne (*La conjecture de Weil : I*, *Publ. Math. IHÉS*) proved the Riemann Hypothesis in full generality by combining Lefschetz pencils, monodromy representations, and Rankin's method from modular forms, earning the 1978 Fields Medal.

### 1.2 Modern Developments

The circle of ideas inaugurated by the Weil conjectures continues to shape modern arithmetic geometry:

- **Étale Cohomology**: Replacing open subsets $U \hookrightarrow X$ by étale morphisms $f: Y \to X$ and taking inverse limits for primes $\ell \neq p$ gives
  $$
  \mathrm{H}^i(X_{\text{ét}}, \mathbb{Z}_\ell) := \varprojlim_n \mathrm{H}^i(X_{\text{ét}}, \mathbb{Z}/\ell^n\mathbb{Z}), \qquad \mathrm{H}^i(X_{\text{ét}}, \mathbb{Q}_\ell) := \mathrm{H}^i(X_{\text{ét}}, \mathbb{Z}_\ell) \otimes_{\mathbb{Z}_\ell} \mathbb{Q}_\ell,
  $$
  carrying natural continuous Galois representations—a cornerstone of $L$-functions, exponential sum bounds, and Wiles's proof of Fermat's Last Theorem.
- **$p$-adic Cohomology**: Following Dwork, Monsky–Washnitzer cohomology, crystalline cohomology, and Berthelot's rigid cohomology provide $p$-adic Weil cohomology theories in characteristic $p$.
- **Grothendieck's Standard Conjectures**: Grothendieck's conjectures on algebraic cycles—algebraicity of the inverse Lefschetz operator, algebraicity of Künneth projectors, and equivalence of homological and numerical equivalence—were bypassed by Deligne and remain open in general (though established for curves, surfaces, and key cases of abelian varieties).
- **$p$-adic Hodge Theory and Motives**: Seeking $p$-adic analogues of the classical Hodge decomposition $\mathrm{H}^n(X(\mathbb{C}), \mathbb{C}) \cong \bigoplus_{p+q=n} \mathrm{H}^q(X, \Omega^p)$ led Fontaine, Faltings, and Scholze to crystalline/prismatic cohomology and perfectoid spaces, while Grothendieck's vision of Motives and Voevodsky's motivic cohomology unify cohomological invariants across arithmetic geometry.

### 1.3 Outline of This Thesis

We focus on smooth projective curves over finite fields, giving a complete scheme-theoretic account of Weil's proof and its extensions:

1. **Sections 2.1–2.4** establish the scheme-theoretic preliminaries (geometric integrality, $K$-rational points and Galois orbits, Weil and Cartier divisors, invertible sheaves, Euler characteristics, and Serre duality) and prove the Riemann–Roch theorem for curves over arbitrary base fields.
2. **Section 2.5** develops intersection theory on smooth projective surfaces from the Euler characteristic pairing, proving the surface Riemann–Roch theorem, the adjunction formula, strict positivity for ample divisors, and the **Hodge index theorem**.
3. **Sections 2.6–2.7** prove the Weil conjectures for geometrically irreducible curves: rationality and the functional equation via Riemann–Roch and finiteness of the class number $h = \#\operatorname{Pic}^0(X)$, followed by transverse intersection of $\Gamma_{F^s}$ and $\Delta$ on $S = \bar{X} \times_{\bar{k}} \bar{X}$, intersection number computations, the **Castelnuovo–Severi inequality**, and the Riemann Hypothesis.
4. **Sections 2.8–2.9** extend the theorem to arbitrary irreducible smooth projective curves via the global section field $k' = \Gamma(X, \mathcal{O}_X)$, and examine five explicit families of curves.

---

## 2. Proof of the Weil Conjectures for Curves

Throughout, let $k$ be an arbitrary base field (not assumed algebraically closed), with primary interest in $k = \mathbb{F}_q$. A **$k$-variety** means a separated, integral scheme of finite type over $k$.

### 2.1 Basic Concepts

#### 2.1.1 Geometric Irreducibility and Geometric Integrality

> **Definition 2.1.1 (Geometrically Reduced Scheme).** A $k$-scheme $X$ is **geometrically reduced** if it satisfies any of the equivalent conditions of Proposition 2.1.2.

> **Proposition 2.1.2.** For a $k$-scheme $X$, the following are equivalent:
> 1. $X$ is geometrically reduced;
> 2. For every reduced $k$-scheme $Y$, the fiber product $X \times_k Y$ is reduced;
> 3. $X$ is reduced, and for every maximal point $\eta \in X$, the residue field $\kappa(\eta)$ is a separable extension of $k$;
> 4. There exists a perfect extension $\Omega/k$ such that $X_\Omega$ is reduced;
> 5. For every finite purely inseparable extension $K/k$, $X_K$ is reduced.

**Proof.** See Görtz & Wedhorn, *Algebraic Geometry I*, Proposition 5.49. $\square$

> **Definition 2.1.3 (Geometrically Irreducible Scheme).** A $k$-scheme $X$ is **geometrically irreducible** if it satisfies any of the equivalent conditions of Proposition 2.1.4.

> **Proposition 2.1.4.** For a $k$-scheme $X$, the following are equivalent:
> 1. $X$ is geometrically irreducible;
> 2. For every irreducible $k$-scheme $Y$, the product $X \times_k Y$ is irreducible;
> 3. $X$ is irreducible, and $k$ is separably algebraically closed in the residue field $\kappa(\eta)$ of the generic point $\eta \in X$;
> 4. There exists a separably closed extension $\Omega/k$ such that $X_\Omega$ is irreducible;
> 5. For every finite separable extension $K/k$, $X_K$ is irreducible.

**Proof.** See Görtz & Wedhorn, *Algebraic Geometry I*, Proposition 5.50. $\square$

> **Definition 2.1.5 (Geometrically Integral Scheme).** A $k$-scheme $X$ is **geometrically integral** if $X \times_k \bar{k}$ is an integral scheme.

> **Lemma 2.1.6 (Characterization of Geometric Regularity).** Let $X$ be a locally Noetherian scheme over a field $k$. The following are equivalent:
> 1. $X$ is geometrically regular;
> 2. For every finitely generated field extension $k'/k$, $X_{k'}$ is regular;
> 3. For every finite purely inseparable field extension $k'/k$, $X_{k'}$ is regular;
> 4. For every affine open $U \subset X$, the ring $\mathcal{O}_X(U)$ is geometrically regular over $k$;
> 5. There exists an affine open covering $X = \bigcup U_i$ such that each $\mathcal{O}_X(U_i)$ is geometrically regular over $k$.

**Proof.** See *Stacks Project*, Tag 038V, Lemma 33.12.3. $\square$

> **Lemma 2.1.7 (Geometric Irreducibility of Proper Geometrically Regular Schemes).** Let $X$ be a nonempty proper geometrically regular scheme over a field $k$. The following are equivalent:
> 1. $\mathrm{H}^0(X, \mathcal{O}_X) = k$;
> 2. $X$ is geometrically connected;
> 3. $X$ is geometrically irreducible;
> 4. $X$ is geometrically integral.

**Proof.** See *Stacks Project*, Tag 0FD3, Lemma 33.10.7. $\square$

#### 2.1.2 Rational Points and Galois Orbits

> **Definition 2.1.8 ($K$-Rational Points and Galois Action).** Let $X$ be a $k$-scheme and $K/k$ a field extension. The set of **$K$-rational points** is
> $$
> X(K) = \operatorname{Hom}_{k}(\operatorname{Spec} K, X).
> $$
> If $K/k$ is Galois with group $G = \operatorname{Gal}(K/k)$, an element $\sigma \in G$ acts on $P \in X(K)$ via
> $$
> \sigma \cdot P := P \circ \operatorname{Spec}(\sigma^{-1}),
> $$
> where $\operatorname{Spec}(\sigma^{-1}): \operatorname{Spec} K \to \operatorname{Spec} K$ is induced by $\sigma^{-1}: K \to K$.

> **Proposition 2.1.9 (Characterization of $k'$-Rational Points).** Let $X$ be a $k$-scheme and $k'/k$ a field extension. Elements $f \in X(k') = \operatorname{Hom}_k(\operatorname{Spec} k', X)$ are in canonical bijection with pairs $(x, \iota)$, where $x \in X$ is a topological point and $\iota: k(x) \hookrightarrow k'$ is a $k$-embedding of its residue field. In particular, $X(k)$ corresponds bijectively to closed points $x \in X$ with $k(x) = k$.

**Proof.** A morphism $f: \operatorname{Spec} k' \to X$ sends the unique point of $\operatorname{Spec} k'$ to some $x \in X$ and induces a local ring homomorphism $f^\sharp_x: \mathcal{O}_{X,x} \to k'$. Since $\mathfrak{m}_x$ must map to $(0) \subset k'$, $f^\sharp_x$ factors uniquely through a $k$-embedding of the residue field:

$$
\mathcal{O}_{X,x} \twoheadrightarrow \mathcal{O}_{X,x}/\mathfrak{m}_x = k(x) \hookrightarrow k'.
$$

Conversely, given $x \in X$ and $k(x) \hookrightarrow k'$, on any affine open neighborhood $U \ni x$ the composite $\mathcal{O}_X(U) \to \mathcal{O}_{X,x} \twoheadrightarrow k(x) \hookrightarrow k'$ defines a unique $k$-morphism $\operatorname{Spec} k' \to U \hookrightarrow X$. $\square$

> **Proposition 2.1.10 (Fibers and Galois Orbits).** Let $\bar{k}$ be an algebraic closure of a perfect field $k$, and let $\pi: \bar{X} = X \times_k \bar{k} \to X$ be the natural projection. For any closed point $x \in X$, the fiber $\bar{X}_x = \pi^{-1}(x)$ satisfies
> $$
> \# \bar{X}_x = [k(x) : k],
> $$
> and the absolute Galois group $G = \operatorname{Gal}(\bar{k}/k)$ acts transitively on $\bar{X}_x$.

**Proof.** By definition of fiber products, $\bar{X}_x \simeq \operatorname{Spec}(k(x) \otimes_k \bar{k})$. Since $k$ is perfect, the finite extension $k(x)/k$ is separable; by the primitive element theorem, $k(x) \simeq k[z]/(f(z))$ for an irreducible separable polynomial $f(z) \in k[z]$ of degree $n = [k(x):k]$. Over $\bar{k}$, $f$ splits into distinct roots $\alpha_1, \dots, \alpha_n$, so the Chinese Remainder Theorem yields

$$
k(x) \otimes_k \bar{k} \simeq \bar{k}[z]/(f(z)) \simeq \prod_{i=1}^n \bar{k}[z]/(z-\alpha_i) \implies \bar{X}_x \simeq \coprod_{i=1}^n \operatorname{Spec} \bar{k},
$$

which has precisely $n = [k(x):k]$ points. Irreducibility of $f$ over $k$ implies that $G$ permutes $\{\alpha_1, \dots, \alpha_n\}$ transitively, hence acts transitively on $\bar{X}_x$. $\square$

---

### 2.2 Divisors and Invertible Sheaves

Throughout this section, let $X$ be a regular integral scheme over $k$, and let $\mathcal{K}_X$ denote the constant sheaf of rational functions $K(X)$.

> **Definition 2.2.1 (Locally Free Sheaves and Picard Group).** An $\mathcal{O}_X$-module $\mathcal{F}$ on a scheme $X$ is **locally free of rank $r$** if every $x \in X$ admits an affine open neighborhood $U$ with $\mathcal{F}|_U \cong \mathcal{O}_U^{\oplus r}$. A locally free sheaf of rank $1$ is called an **invertible sheaf**. Isomorphism classes of invertible sheaves on $X$ form an abelian group under $\otimes_{\mathcal{O}_X}$, the **Picard group** $\operatorname{Pic}(X)$.

> **Definition 2.2.2 (Weil and Cartier Divisors).**
> 1. Let $X$ be a Noetherian, separated, integral scheme regular in codimension $1$. A **Weil divisor** is an element of the free abelian group $\operatorname{Div}(X)$ generated by irreducible closed subschemes $Y \subset X$ of codimension $1$ (prime divisors): $D = \sum_{\operatorname{codim} Y = 1} n_Y Y\ (n_Y \in \mathbb{Z})$. On a smooth projective curve, prime divisors are closed points $P \in X$.
> 2. A **Cartier divisor** on an integral scheme $X$ is a global section in $\Gamma(X, \mathcal{K}_X^\times / \mathcal{O}_X^\times)$, represented by local data $\{(U_i, f_i)\}$ with $f_i \in \mathcal{K}_X^\times(U_i)$ and $f_i/f_j \in \mathcal{O}_X^\times(U_i \cap U_j)$.

> **Proposition 2.2.3 (Divisor Class Groups and Picard Group).**
> 1. For any integral scheme $X$, there is a canonical isomorphism $\operatorname{CaCl}(X) \cong \operatorname{Pic}(X)$.
> 2. If $X$ is an integral locally factorial Noetherian scheme (in particular, a regular integral scheme), there is a natural isomorphism $\Gamma(X, \mathcal{K}_X^\times/\mathcal{O}_X^\times) \xrightarrow{\sim} \operatorname{Div}(X)$ inducing $\operatorname{CaCl}(X) \xrightarrow{\sim} \operatorname{Cl}(X)$.
> 3. Every principal divisor on a smooth projective curve $X$ has degree $0$, inducing a well-defined homomorphism $\deg: \operatorname{Cl}(X) \to \mathbb{Z}$.

**Proof.** For (1) and (2), see Lei Fu, *Etale Cohomology Theory*, Propositions 7.1.5 & 7.1.3; for (3), see Hartshorne, *Algebraic Geometry*, Theorem II.6.10. $\square$

Given an invertible sheaf $\mathscr{L}$ on an integral scheme $X$ and a nonzero global section $s \in \Gamma(X, \mathscr{L})$, choosing local trivializations $\varphi_U: \mathscr{L}|_U \xrightarrow{\sim} \mathcal{O}_U$ yields regular functions $\{(U, \varphi_U(s))\}$ well-defined up to units in $\Gamma(U, \mathcal{O}_X^\times)$, defining an effective Cartier divisor $(s)_0$ called the **divisor of zeros** of $s$.

> **Proposition 2.2.4 (Global Sections and Linear Equivalence).** Let $X$ be an integral scheme, $D_0$ a Cartier divisor on $X$, and $\mathscr{L} \cong \mathcal{O}_X(D_0)$. Then:
> 1. For every nonzero $s \in \Gamma(X, \mathscr{L})$, $(s)_0$ is effective and linearly equivalent to $D_0$;
> 2. Every effective divisor $D \sim D_0$ is of the form $D = (s)_0$ for some nonzero $s \in \Gamma(X, \mathscr{L})$;
> 3. Two nonzero sections $s, s' \in \Gamma(X, \mathscr{L})$ satisfy $(s)_0 = (s')_0$ if and only if $s' = u s$ for some global unit $u \in \Gamma(X, \mathcal{O}_X^\times)$.

**Proof.** (1) Identifying $\mathscr{L}$ with the subsheaf $\mathcal{O}_X(D_0) \subset \mathcal{K}_X$, a global section $s \neq 0$ corresponds to a rational function $f \in K(X)^\times$. If $D_0$ is represented by $\{(U_i, f_i)\}$, then $\mathcal{O}_X(D_0)|_{U_i}$ is generated by $f_i^{-1}$, and multiplication by $f_i$ trivializes $\mathcal{O}_X(D_0)|_{U_i} \xrightarrow{\sim} \mathcal{O}_{U_i}$, sending $s$ to $f_i f \in \Gamma(U_i, \mathcal{O}_X)$. Thus $(s)_0 = D_0 + \operatorname{div}(f) \sim D_0$ and $(s)_0 \ge 0$.

(2) If $D = D_0 + \operatorname{div}(f) \ge 0$, then $f_i f \in \Gamma(U_i, \mathcal{O}_X)$ for all $i$, so $f$ defines a nonzero section $s \in \Gamma(X, \mathcal{O}_X(D_0))$ with $D = (s)_0$.

(3) If $(s)_0 = (s')_0$ with corresponding rational functions $f, f'$, then $\operatorname{div}(f/f') = 0$, so $u = f/f'$ has valuation $0$ along all height-$1$ primes, hence $u \in \Gamma(X, \mathcal{O}_X^\times)$ and $s = u s'$. $\square$

> **Definition 2.2.5 (Complete Linear System).** The set $|D_0|$ of all effective divisors linearly equivalent to $D_0$ is called the **complete linear system** associated to $D_0$. Proposition 2.2.4 gives a natural bijection
> $$
> |D_0| \longleftrightarrow \bigl(\Gamma(X, \mathcal{O}_X(D_0)) \setminus \{0\}\bigr) \big/ \Gamma(X, \mathcal{O}_X^\times).
> $$
> When $X$ is a geometrically irreducible projective $k$-scheme, $\Gamma(X, \mathcal{O}_X^\times) = k^\times$, endowing $|D_0|$ with the structure of the $k$-rational points of a projective space of dimension $\dim_k \Gamma(X, \mathcal{O}_X(D_0)) - 1$.

---

### 2.3 Cohomological Preliminaries

> **Definition 2.3.1 (Euler Characteristic and Arithmetic Genus).** For a coherent sheaf $\mathcal{F}$ on a projective $k$-scheme $X$ of dimension $r$, the **Euler characteristic** and **arithmetic genus** are
> $$
> \chi(\mathcal{F}) = \sum_{i \ge 0} (-1)^i \dim_k \mathrm{H}^i(X, \mathcal{F}), \qquad p_a(X) = (-1)^r \bigl(\chi(\mathcal{O}_X) - 1\bigr).
> $$

> **Proposition 2.3.2 (Additivity of Euler Characteristic).** For any short exact sequence $0 \to \mathcal{F}' \to \mathcal{F} \to \mathcal{F}'' \to 0$ of coherent sheaves on a projective scheme $X$, one has $\chi(\mathcal{F}) = \chi(\mathcal{F}') + \chi(\mathcal{F}'')$.

**Proof.** Taking sheaf cohomology yields a bounded long exact sequence of finite-dimensional $k$-vector spaces:

$$
0 \to \mathrm{H}^0(X, \mathcal{F}') \to \mathrm{H}^0(X, \mathcal{F}) \to \mathrm{H}^0(X, \mathcal{F}'') \xrightarrow{\delta} \mathrm{H}^1(X, \mathcal{F}') \to \cdots
$$

The alternating sum of dimensions of any bounded exact sequence vanishes; regrouping terms yields $\chi(\mathcal{F}) = \chi(\mathcal{F}') + \chi(\mathcal{F}'')$. $\square$

> **Proposition 2.3.3 (Global Regular Functions on Integral Projective Schemes).** Let $X$ be an integral projective scheme over an algebraically closed field $k$. Then $\Gamma(X, \mathcal{O}_X) \cong k$. In particular, for a curve $X$, $p_a(X) = \dim_k \mathrm{H}^1(X, \mathcal{O}_X)$.

**Proof.** Any $f \in \Gamma(X, \mathcal{O}_X)$ defines a $k$-morphism $\tilde{f}: X \to \mathbb{A}^1_k$. Since $X$ is projective (hence proper) and irreducible, $\tilde{f}(X)$ is an irreducible proper closed subset of $\mathbb{A}^1_k$, which must be a single closed point. Because $k$ is algebraically closed, $f$ is a constant in $k$. $\square$

> **Definition 2.3.4 (Canonical Sheaf and Geometric Genus).** For a smooth $k$-variety $X$ of dimension $n$, the sheaf of relative Kähler differentials $\Omega_{X/k}$ is locally free of rank $n$ (Hartshorne, Theorem II.8.15). Its top exterior power $\omega_X = \bigwedge^n \Omega_{X/k}$ is the **canonical sheaf**, and $p_g(X) = \dim_k \mathrm{H}^0(X, \omega_X)$ is the **geometric genus**.

> **Theorem 2.3.5 (Serre Duality).** Let $X$ be an equidimensional Cohen–Macaulay projective scheme of dimension $n$ over $k$ with dualizing sheaf $\omega_X^\circ$ (equal to $\omega_X$ when $X$ is smooth). For every coherent sheaf $\mathcal{F}$ and $i \ge 0$, there is a natural isomorphism
> $$
> \operatorname{Ext}^i_{\mathcal{O}_X}(\mathcal{F}, \omega_X^\circ) \xrightarrow{\sim} \mathrm{H}^{n-i}(X, \mathcal{F})^\vee.
> $$

**Proof.** See Hartshorne, *Algebraic Geometry*, Theorem III.7.6. $\square$

> **Lemma 2.3.6 (Degree of Pullback under Finite Morphisms).** Let $f: X \to Y$ be a finite surjective morphism of smooth projective curves of degree $\deg(f) := [K(X):K(Y)]$. For any divisor $D$ on $Y$,
> $$
> \deg_X(f^*D) = \deg(f) \cdot \deg_Y(D).
> $$

**Proof.** See Hartshorne, *Algebraic Geometry*, Proposition II.6.9. $\square$

---

### 2.4 The Riemann–Roch Theorem for Curves

Let $X$ be a smooth projective geometrically irreducible curve over an arbitrary field $k$. For $D \in \operatorname{Div}(X)$, write $\mathscr{L}(D) = \mathcal{O}_X(D)$ and $\ell(D) := \dim_k \mathrm{H}^0(X, \mathscr{L}(D))$. The arithmetic and geometric genera of $X$ coincide and are denoted simply by $g := \dim_k \mathrm{H}^1(X, \mathcal{O}_X)$; by Lemma 2.1.7, $\dim_k \mathrm{H}^0(X, \mathcal{O}_X) = 1$.

> **Lemma 2.4.1 (Effective Divisors and Degree).** Let $D \in \operatorname{Div}(X)$. If $\ell(D) \neq 0$, then $\deg D \ge 0$. Moreover, if $\ell(D) \neq 0$ and $\deg D = 0$, then $D \sim 0$ (so $\mathscr{L}(D) \cong \mathcal{O}_X$).

**Proof.** If $\ell(D) \neq 0$, then $|D| \neq \emptyset$, so $D \sim E$ for some $E \ge 0$, whence $\deg D = \deg E \ge 0$. If furthermore $\deg D = 0$, then $\deg E = 0$; the only effective divisor of degree $0$ on a curve is $E = 0$, so $D \sim 0$. $\square$

> **Theorem 2.4.2 (Riemann–Roch for Curves).** Let $X$ be a smooth projective geometrically irreducible curve of genus $g$ over an arbitrary field $k$, and let $K$ be a canonical divisor ($\mathcal{O}_X(K) \cong \omega_X$). For every divisor $D \in \operatorname{Div}(X)$,
> $$
> \ell(D) - \ell(K - D) = \deg D + 1 - g.
> $$

**Proof.** By Serre duality in dimension one (Theorem 2.3.5),

$$
\mathrm{H}^1(X, \mathscr{L}(D))^\vee \cong \operatorname{Hom}_{\mathcal{O}_X}(\mathscr{L}(D), \omega_X) \cong \mathrm{H}^0\bigl(X, \omega_X \otimes \mathscr{L}(D)^\vee\bigr) = \mathrm{H}^0(X, \mathscr{L}(K - D)),
$$

so $\dim_k \mathrm{H}^1(X, \mathscr{L}(D)) = \ell(K - D)$, and the theorem reduces to

$$
\chi(\mathscr{L}(D)) = \deg D + 1 - g.
$$

We proceed by induction on the support of $D$. For $D = 0$, $\chi(\mathcal{O}_X) = 1 - g = \deg(0) + 1 - g$. Now let $P \in X$ be any closed point; it suffices to show that the formula holds for $D$ if and only if it holds for $D + P$. Viewing $P$ as a reduced closed subscheme with skyscraper structure sheaf $k(P)$ and ideal sheaf $\mathscr{L}(-P)$, we have the exact sequence

$$
0 \longrightarrow \mathscr{L}(-P) \longrightarrow \mathcal{O}_X \longrightarrow k(P) \longrightarrow 0.
$$

Tensoring with the invertible sheaf $\mathscr{L}(D + P)$ preserves exactness:

$$
0 \longrightarrow \mathscr{L}(D) \longrightarrow \mathscr{L}(D + P) \longrightarrow k(P) \otimes_{\mathcal{O}_X} \mathscr{L}(D + P) \longrightarrow 0.
$$

Since $\mathscr{L}(D + P)$ is locally trivial at $P$, $k(P) \otimes_{\mathcal{O}_X} \mathscr{L}(D + P) \cong k(P)$. By additivity of $\chi$ (Proposition 2.3.2) and vanishing of higher cohomology on zero-dimensional sheaves,

$$
\chi(\mathscr{L}(D + P)) - \chi(\mathscr{L}(D)) = \chi(k(P)) = \dim_k \Gamma(X, k(P)) = [k(P) : k] = \deg P.
$$

The right-hand side likewise increments by $(\deg(D + P) + 1 - g) - (\deg D + 1 - g) = \deg P$, completing the induction. $\square$

---

### 2.5 Intersection Theory on Smooth Projective Surfaces

#### 2.5.1 Definition of the Intersection Pairing and Surface Riemann–Roch

> **Lemma 2.5.1 (Projection Formula and Closed Immersions).**
> 1. Let $f: X \to Y$ be a morphism of schemes, $\mathcal{F}$ an $\mathcal{O}_X$-module, and $\mathcal{E}$ a finite-rank locally free $\mathcal{O}_Y$-module. Then $f_*(\mathcal{F} \otimes_{\mathcal{O}_X} f^*\mathcal{E}) \simeq f_*\mathcal{F} \otimes_{\mathcal{O}_Y} \mathcal{E}$.
> 2. If $i: C \hookrightarrow X$ is a closed immersion and $\mathcal{F}$ is a coherent sheaf on $C$, then $\mathrm{H}^p(C, \mathcal{F}) \simeq \mathrm{H}^p(X, i_*\mathcal{F})$ for all $p \ge 0$, hence $\chi(C, \mathcal{F}) = \chi(X, i_*\mathcal{F})$.

**Proof.** (1) Checking on stalks at $y \in Y$ where $\mathcal{E}_y \simeq \mathcal{O}_{Y,y}^{\oplus n}$, both sides reduce canonically to $(f_*\mathcal{F})_y^{\oplus n}$. (2) A closed immersion is affine, so pulling back an affine open cover of $X$ gives an affine open cover of $C$ on which the Čech complexes of $i_*\mathcal{F}$ and $\mathcal{F}$ are identical. $\square$

> **Definition 2.5.2 (Intersection Pairing).** Let $X$ be a smooth projective surface and $\mathcal{L}, \mathcal{M} \in \operatorname{Pic}(X)$. Their **intersection number** is defined by
> $$
> (\mathcal{L} \cdot \mathcal{M}) := \chi(X, \mathcal{L}^\vee \otimes \mathcal{M}^\vee) + \chi(X, \mathcal{O}_X) - \chi(X, \mathcal{L}^\vee) - \chi(X, \mathcal{M}^\vee).
> $$
> For divisors $D_1, D_2 \in \operatorname{Div}(X)$, we set $(D_1 \cdot D_2) := (\mathcal{O}_X(D_1) \cdot \mathcal{O}_X(D_2))$ and $D^2 := (D \cdot D)$.

> **Lemma 2.5.3 (Restriction Degree Formula).** Let $X$ be a smooth projective surface and $i: C \hookrightarrow X$ a smooth irreducible curve on $X$. For every $\mathscr{L} \in \operatorname{Pic}(X)$,
> $$
> (\mathcal{O}_X(C) \cdot \mathscr{L}) = \deg_C(\mathscr{L}|_C).
> $$

**Proof.** From $0 \to \mathcal{O}_X(-C) \to \mathcal{O}_X \to i_*\mathcal{O}_C \to 0$ and its twist by $\mathscr{L}^\vee$,

$$
0 \longrightarrow \mathcal{O}_X(-C) \otimes \mathscr{L}^\vee \longrightarrow \mathscr{L}^\vee \longrightarrow i_*(\mathscr{L}^\vee|_C) \longrightarrow 0,
$$

additivity of $\chi$ gives $\chi(X, \mathcal{O}_X) - \chi(X, \mathcal{O}_X(-C)) = \chi(C, \mathcal{O}_C)$ and $\chi(X, \mathscr{L}^\vee) - \chi(X, \mathcal{O}_X(-C) \otimes \mathscr{L}^\vee) = \chi(C, \mathscr{L}^\vee|_C)$. Substituting into Definition 2.5.2 yields $(\mathcal{O}_X(C) \cdot \mathscr{L}) = \chi(C, \mathcal{O}_C) - \chi(C, \mathscr{L}^\vee|_C)$. Applying the curve Riemann–Roch theorem on $C$ gives $\chi(C, \mathscr{L}^\vee|_C) = \deg_C(\mathscr{L}^\vee|_C) + \chi(C, \mathcal{O}_C)$, whence $(\mathcal{O}_X(C) \cdot \mathscr{L}) = -\deg_C(\mathscr{L}^\vee|_C) = \deg_C(\mathscr{L}|_C)$. $\square$

> **Proposition 2.5.4 (Symmetric Bilinearity and Local Intersection Multiplicity).**
> 1. The pairing $\operatorname{Pic}(X) \times \operatorname{Pic}(X) \to \mathbb{Z}$ is symmetric and bilinear.
> 2. If $C, C'$ are effective divisors sharing no common irreducible component, with local equations $f, g \in \mathcal{O}_{X,x}$ at $x \in C \cap C'$, and $m_x(C \cap C') := \operatorname{length}_{\mathcal{O}_{X,x}}(\mathcal{O}_{X,x}/(f,g))$, then
>    $$
>    (C \cdot C') = \sum_{x \in C \cap C'} m_x(C \cap C')[k(x):k] = \dim_k \mathrm{H}^0(X, \mathcal{O}_{C \cap C'}).
>    $$

**Proof.** (1) Symmetry is immediate from Definition 2.5.2; bilinearity follows from Lemma 2.5.3 and additivity of degree on $C$.

(2) Since $C$ and $C'$ share no common component and $\mathcal{O}_{X,x}$ is a UFD, $(f, g)$ is a regular sequence, yielding the Koszul resolution

$$
0 \longrightarrow \mathcal{O}_X(-C-C') \xrightarrow{\binom{g}{-f}} \mathcal{O}_X(-C) \oplus \mathcal{O}_X(-C') \xrightarrow{(f,\,g)} \mathcal{O}_X \longrightarrow \mathcal{O}_{C \cap C'} \longrightarrow 0.
$$

Taking Euler characteristics gives $(C \cdot C') = \chi(X, \mathcal{O}_{C \cap C'})$. Since $C \cap C'$ is zero-dimensional, higher cohomology vanishes and $\chi(X, \mathcal{O}_{C \cap C'}) = \dim_k \mathrm{H}^0(X, \mathcal{O}_{C \cap C'}) = \sum_{x \in C \cap C'} m_x(C \cap C')[k(x):k]$. $\square$

> **Theorem 2.5.5 (Riemann–Roch for Surfaces and Adjunction Formula).** Let $X$ be a smooth projective surface with canonical sheaf $\omega_X = \mathcal{O}_X(K_X)$.
> 1. For every $\mathcal{L} \in \operatorname{Pic}(X)$,
>    $$
>    \chi(X, \mathcal{L}) = \chi(X, \mathcal{O}_X) + \frac{1}{2}\bigl(\mathcal{L}^2 - (\mathcal{L} \cdot \omega_X)\bigr).
>    $$
> 2. **Adjunction Formula**: For any smooth irreducible curve $C \subset X$ of genus $g(C)$,
>    $$
>    2g(C) - 2 = C^2 + (C \cdot K_X).
>    $$

**Proof.** (1) Expanding $(\mathcal{L}^\vee \cdot (\mathcal{L} \otimes \omega_X^\vee))$ via Definition 2.5.2 and applying two-dimensional Serre duality ($\chi(\omega_X) = \chi(\mathcal{O}_X)$ and $\chi(\mathcal{L}^\vee \otimes \omega_X) = \chi(\mathcal{L})$) gives $2\chi(\mathcal{O}_X) - 2\chi(\mathcal{L})$. Expanding the same pairing by bilinearity gives $-\mathcal{L}^2 + (\mathcal{L} \cdot \omega_X)$. Equating both expressions and dividing by $2$ yields the result.

(2) Applying $\chi$ to $0 \to \mathcal{O}_X(-C) \to \mathcal{O}_X \to \mathcal{O}_C \to 0$ and substituting (1) for $\mathcal{L} = \mathcal{O}_X(-C)$ yields $1 - g(C) = \chi(\mathcal{O}_C) = -\frac{1}{2}(C^2 + C \cdot K_X)$, i.e., $2g(C) - 2 = C^2 + (C \cdot K_X)$. $\square$

#### 2.5.2 Ample Divisors and the Hodge Index Theorem

> **Theorem 2.5.6 (Strict Positivity of Ample Divisors).** Let $X$ be a smooth projective surface over an algebraically closed field $k$, $H$ an ample divisor on $X$, and $C > 0$ a nonzero effective divisor. Then $(H \cdot C) > 0$.

**Proof.** Writing $C = \sum_{i=1}^r n_i C_i\ (n_i > 0)$ as a positive sum of irreducible integral curves, we may assume $C$ is itself an irreducible projective integral curve. Choose $n > 0$ sufficiently large so that $\mathcal{L} = \mathcal{O}_X(nH)$ is very ample; then $n(H \cdot C) = \deg_C(\mathcal{L}|_C)$.

The restriction $\mathcal{L}_C := \mathcal{L}|_C$ remains very ample on $C$, inducing a closed immersion $i: C \hookrightarrow \mathbb{P}^m_k$ with $m \ge 1$, so $\dim_k \mathrm{H}^0(C, \mathcal{L}_C) \ge 2$. Any nonzero section $s \in \mathrm{H}^0(C, \mathcal{L}_C)$ defines an effective Cartier divisor $D = (s)_0 \ge 0$ with $\mathcal{L}_C \cong \mathcal{O}_C(D)$, giving $\deg_C(\mathcal{L}_C) = \deg D \ge 0$. If $\deg D = 0$, then $D = 0$ and $\mathcal{L}_C \cong \mathcal{O}_C$, forcing $\dim_k \mathrm{H}^0(C, \mathcal{L}_C) = \dim_k \mathrm{H}^0(C, \mathcal{O}_C) = 1$, contradicting $\dim_k \mathrm{H}^0(C, \mathcal{L}_C) \ge 2$. Hence $\deg_C(\mathcal{L}_C) > 0$ and $(H \cdot C) > 0$. $\square$

> **Lemma 2.5.7 ($\mathrm{H}^2$-Vanishing Threshold and Asymptotic Effectivity).** Let $H$ be an ample divisor on a smooth projective surface $X$.
> 1. Setting $n_0 = (K_X \cdot H)$, every divisor $D$ with $(D \cdot H) > n_0$ satisfies $\dim_k \mathrm{H}^2(X, \mathcal{O}_X(D)) = 0$.
> 2. If $(D \cdot H) > 0$ and $D^2 > 0$, then $\ell(nD) > 0$ for all integers $n \gg 0$.

**Proof.** (1) By Serre duality, $\dim_k \mathrm{H}^2(X, \mathcal{O}_X(D)) = \ell(K_X - D)$. If $\ell(K_X - D) > 0$, then $K_X - D$ is linearly equivalent to an effective divisor, so $((K_X - D) \cdot H) \ge 0$ by Theorem 2.5.6, i.e., $(D \cdot H) \le (K_X \cdot H) = n_0$. Taking the contrapositive yields (1).

(2) By surface Riemann–Roch for $nD$, when $n \gg 0$ we have $n(D \cdot H) > n_0$ so $\ell(K_X - nD) = 0$; dropping $-\dim_k \mathrm{H}^1 \le 0$ gives $\ell(nD) \ge \frac{1}{2}D^2 n^2 - \frac{1}{2}(D \cdot K_X)n + \chi(\mathcal{O}_X) \to +\infty$ as $n \to \infty$ since $D^2 > 0$. $\square$

> **Definition 2.5.8 (Numerical Equivalence and Néron–Severi Group).** A divisor $D$ is **numerically trivial** ($D \equiv 0$) if $(D \cdot E) = 0$ for every divisor $E$ on $X$. The quotient $\operatorname{Num}(X) = \operatorname{Pic}(X)/\!\equiv$ is a finitely generated free abelian group.

> **Theorem 2.5.9 (Hodge Index Theorem).** Let $H$ be an ample divisor on a smooth projective surface $X$. If a divisor $D$ satisfies $(D \cdot H) = 0$, then:
> 1. $D^2 \le 0$;
> 2. If moreover $D \not\equiv 0$, then $D^2 < 0$.

**Proof.** **Step 1 ($D^2 \le 0$)**: Suppose to the contrary that $D^2 > 0$. For $n \gg 0$, $H' = D + nH$ is ample and $(D \cdot H') = D^2 + n(D \cdot H) = D^2 > 0$. By Lemma 2.5.7(2) applied to $H'$ and $D$, there exists $m \gg 0$ such that $mD \sim E$ for a nonzero effective divisor $E > 0$. Theorem 2.5.6 then implies $m(D \cdot H) = (E \cdot H) > 0$, contradicting $(D \cdot H) = 0$.

**Step 2 ($D \not\equiv 0 \implies D^2 < 0$)**: Suppose $D^2 = 0$ while $D \not\equiv 0$, so $(D \cdot E) \neq 0$ for some divisor $E$. Define

$$
E' = (H^2)E - (E \cdot H)H.
$$

Then $(E' \cdot H) = 0$, and because $H^2 > 0$, $(D \cdot E') = (H^2)(D \cdot E) \neq 0$. Setting $D_n = nD + E'$ for $n \in \mathbb{Z}$, we have $(D_n \cdot H) = 0$ and

$$
D_n^2 = n^2 D^2 + 2n(D \cdot E') + (E')^2 = 2n(D \cdot E') + (E')^2.
$$

Since $2(D \cdot E') \neq 0$, choosing $n \in \mathbb{Z}$ of suitable sign and large magnitude gives $D_n^2 > 0$, contradicting Step 1. $\square$

> **Theorem 2.5.10 (Nakai–Moishezon Criterion).** A divisor $D$ on a smooth projective surface $X$ is ample if and only if $D^2 > 0$ and $(D \cdot C) > 0$ for every irreducible curve $C \subset X$. (See Hartshorne, *Algebraic Geometry*, Theorem V.1.10.)

---

### 2.6 Part I of the Weil Conjectures: Rationality and Functional Equation

Let $k = \mathbb{F}_q$ and let $X$ be a smooth projective geometrically irreducible curve of genus $g$ over $k$. Write $\deg(x) = [\kappa(x) : k]$ for closed points $x \in |X|$, $\deg(D) = \sum n_x \deg(x)$ for effective divisors $D = \sum n_x x$, and $k_s = \mathbb{F}_{q^s}$. Define the three counting sequences:

$$
\begin{aligned}
A_s &= \#\{ D \in \operatorname{Div}^+(X) \mid \deg(D) = s \} &&(\text{effective divisors of degree } s), \\
M_s &= \#\{ x \in |X| \mid \deg(x) = s \} &&(\text{closed points of degree } s), \\
N_s &= \#X(k_s) &&(k_s\text{-rational points}).
\end{aligned}
$$

> **Theorem 2.6.1 (Equivalent Expressions for the Local Zeta Function).** For a curve $X$ over $k = \mathbb{F}_q$, the following three formal power series in $\mathbb{Q}[[t]]$ coincide and define the **local Zeta function** $Z(X, t)$:
> $$
> \sum_{s=0}^\infty A_s t^s = \prod_{s=1}^\infty (1 - t^s)^{-M_s} = \exp \left( \sum_{s=1}^\infty \frac{N_s}{s} t^s \right).
> $$

**Proof.** **First equality**: Since $\operatorname{Div}^+(X)$ is the free commutative monoid on $|X|$, unique factorization converts the generating sum into an Euler product over closed points:

$$
\sum_{s=0}^\infty A_s t^s = \sum_{D \in \operatorname{Div}^+(X)} t^{\deg(D)} = \prod_{x \in |X|} \left( \sum_{n=0}^\infty t^{n\deg(x)} \right) = \prod_{x \in |X|} (1 - t^{\deg(x)})^{-1} = \prod_{s=1}^\infty (1 - t^s)^{-M_s}.
$$

**Second equality**: By Proposition 2.1.9, a $k_s$-rational point consists of a closed point $x \in |X|$ together with a $k$-embedding $\kappa(x) \hookrightarrow k_s$. Such an embedding exists if and only if $d = \deg(x) \mid s$, in which case there are exactly $d = \#\operatorname{Gal}(\kappa(x)/k)$ embeddings, yielding

$$
N_s = \sum_{d \mid s} d M_d.
$$

Taking the formal logarithm of the Euler product and setting $s = dk$ gives

$$
\log \left( \prod_{d=1}^\infty (1 - t^d)^{-M_d} \right) = -\sum_{d=1}^\infty M_d \log(1 - t^d) = \sum_{d=1}^\infty \sum_{k=1}^\infty M_d \frac{t^{dk}}{k} = \sum_{s=1}^\infty \frac{1}{s} \left( \sum_{d \mid s} d M_d \right) t^s = \sum_{s=1}^\infty \frac{N_s}{s} t^s.
$$

Exponentiating both sides completes the proof. $\square$

> **Theorem 2.6.2 (Cardinality of Complete Linear Systems and Finiteness of Class Number).**
> 1. For any $D \in \operatorname{Div}(X)$ with $\ell(D) > 0$,
>    $$
>    \#|D| = \frac{q^{\ell(D)} - 1}{q - 1}.
>    $$
> 2. For every $d \in \mathbb{Z}$, $\operatorname{Pic}^d(X)$ is finite. In particular, $\operatorname{Pic}^0(X)$ is a finite abelian group whose order $h := \#\operatorname{Pic}^0(X)$ is the **class number** of $X$.

**Proof.** (1) Geometric irreducibility implies $\Gamma(X, \mathcal{O}_X^\times) = k^\times$ (of order $q - 1$), acting freely on the $q^{\ell(D)} - 1$ nonzero vectors of the $\ell(D)$-dimensional $\mathbb{F}_q$-vector space $\Gamma(X, \mathcal{O}_X(D))$; Definition 2.2.5 gives $\#\!|D| = (q^{\ell(D)} - 1)/(q - 1)$.

(2) Embed $X \hookrightarrow \mathbb{P}^n_k$. Every closed point of degree $r \le d$ arises from the finite set $\mathbb{P}^n(\mathbb{F}_{q^r})$, so there are only finitely many closed points of degree $\le d$, and hence $\operatorname{Div}^d_+(X)$ is finite for every $d \ge 0$. For $d \ge 2g$ and $[D] \in \operatorname{Pic}^d(X)$, $\deg(K - D) = 2g - 2 - d < 0 \implies \ell(K - D) = 0$, so Riemann–Roch gives $\ell(D) = d + 1 - g \ge g + 1 \ge 1$, meaning $|D| \neq \emptyset$. Thus $\operatorname{Div}^d_+(X) \twoheadrightarrow \operatorname{Pic}^d(X)$ is surjective, proving finiteness for $d \ge 2g$; translation by a fixed positive-degree divisor (or coset structure over $\operatorname{Pic}^0(X)$) yields finiteness for all $d \in \mathbb{Z}$. $\square$

> **Lemma 2.6.3 (Existence of Divisors of Degree $1$).** Let $m$ be the greatest common divisor of the degrees of all closed points on $X$ (so $\deg(\operatorname{Div}(X)) = m\mathbb{Z}$ with $m \ge 1$). Then $m = 1$.

**Proof.** Note $A_s = 0$ whenever $m \nmid s$, while for $m \mid s$ and $s > 2g - 2$ we have $\#\operatorname{Pic}^s(X) = h$ and $A_s = h\frac{q^{s-g+1} - 1}{q - 1}$. Splitting $Z(X, t) = \sum_{r=0}^\infty A_{rm} t^{rm}$ at $2g - 2$ gives

$$
Z(X, t) = \sum_{rm \le 2g-2} A_{rm} t^{rm} + \frac{h}{q-1}\left( \frac{q^{r_0 m - g + 1} t^{r_0 m}}{1 - q^m t^m} - \frac{t^{r_0 m}}{1 - t^m} \right),
$$

where $r_0$ is the least integer with $r_0 m > 2g - 2$. As a meromorphic function on $\mathbb{C}$, $Z(X, t)$ has a **simple pole** at $t = 1$. Writing $f(u) = \prod_{s=1}^\infty (1 - u^s)^{-M_{ms}}$, we have $Z(X, t) = f(t^m)$, so $f(u)$ also has a simple pole at $u = 1$.

Now pass to $k_m = \mathbb{F}_{q^m}$ and consider the geometrically irreducible curve $X_{k_m} = X \times_k k_m$. Because $m \mid \deg_k(x)$ for every $x \in |X|$, every residue field $\kappa(x)$ contains $k_m$, so $x$ splits in $X_{k_m}$ into $m$ closed points of $k_m$-degree $\deg_k(x)/m$. Hence $M_s^* = m M_{ms}$ on $X_{k_m}$, and

$$
Z(X_{k_m}, u) = \prod_{s=1}^\infty (1 - u^s)^{-m M_{ms}} = f(u)^m.
$$

Applying the very same series calculation to $X_{k_m}/k_m$ shows that $Z(X_{k_m}, u)$ must have a **simple pole** at $u = 1$, whereas $f(u)^m$ has a **pole of order $m$** at $u = 1$. Consequently $m = 1$. $\square$

> **Theorem 2.6.4 (Rationality of the Zeta Function).** For a smooth projective geometrically irreducible curve $X$ of genus $g$ over $\mathbb{F}_q$,
> $$
> Z(X, t) = \frac{P(t)}{(1 - t)(1 - qt)},
> $$
> where $P(t) \in \mathbb{Z}[t]$ satisfies $P(0) = 1$, $\deg P(t) = 2g$, and leading term $q^g t^{2g}$. In particular, $P(t) = \prod_{i=1}^{2g}(1 - \alpha_i t)$ where each reciprocal root $\alpha_i$ is an algebraic integer.

**Proof.** For $g = 0$, $m = 1$ gives $\ell(D) = s + 1$ for all $s \ge 0$, $h = A_0 = 1$, and $Z(X, t) = \sum_{s=0}^\infty \frac{q^{s+1}-1}{q-1}t^s = \frac{1}{(1-t)(1-qt)}$, so $P(t) = 1$.

For $g \ge 1$, $\#\operatorname{Pic}^s(X) = h$ for every $s \in \mathbb{Z}$. Setting $A_s^* = \frac{h}{q-1}(q^{s-g+1} - 1)$, we have $A_s = A_s^*$ for all $s > 2g - 2$, so

$$
Z(X, t) = \sum_{s=0}^{2g-2} (A_s - A_s^*) t^s + \sum_{s=0}^\infty A_s^* t^s = Q(t) + \frac{h}{q-1}\left( \frac{q^{1-g}}{1 - qt} - \frac{1}{1 - t} \right),
$$

with $Q(t) = \sum_{s=0}^{2g-2}(A_s - A_s^*)t^s$. Putting over the common denominator $(1-t)(1-qt)$ shows $Z(X, t) = \frac{P(t)}{(1-t)(1-qt)}$, and since $Z(X, t) \in 1 + t\mathbb{Z}[[t]]$, $P(t) \in \mathbb{Z}[t]$ with $P(0) = 1$.

At $s = 2g - 2$, among the $h$ classes in $\operatorname{Pic}^{2g-2}(X)$, the canonical class $[K]$ has $\ell(K) = g$, while the remaining $h - 1$ classes $[D] \neq [K]$ satisfy $\ell(K - D) = 0$ by Lemma 2.4.1 and hence $\ell(D) = g - 1$. Summing gives

$$
A_{2g-2} = \frac{q^g - 1}{q - 1} + (h - 1)\frac{q^{g-1} - 1}{q - 1} = A_{2g-2}^* + q^{g-1}.
$$

Thus $Q(t)$ has degree $2g - 2$ with leading term $q^{g-1} t^{2g-2}$, so $P(t) = Q(t)(1-t)(1-qt) + \cdots$ has degree $2g$ and leading term $q^{g-1} t^{2g-2}(-t)(-qt) = q^g t^{2g}$. Because $t^{2g} P(1/t) \in \mathbb{Z}[t]$ is monic, all $\alpha_i$ are algebraic integers. $\square$

> **Proposition 2.6.5 (Functional Equation).** For a smooth projective geometrically irreducible curve $X$ of genus $g$ over $\mathbb{F}_q$,
> $$
> Z\left(X, \frac{1}{qt}\right) = q^{1-g} t^{2-2g} Z(X, t).
> $$

**Proof.** Put $L_d = \sum_{[C] \in \operatorname{Pic}^d(X)} q^{\ell(C)}$, so that

$$
Z(X, t) = \frac{1}{q - 1}\left( \sum_{d=0}^{2g-2} L_d t^d + \frac{h q^g t^{2g-1}}{1 - qt} - \frac{h}{1 - t} \right).
$$

Under the bijection $[C] \mapsto [K - C]$ from $\operatorname{Pic}^d(X)$ to $\operatorname{Pic}^{2g-2-d}(X)$, Riemann–Roch ($\ell(K - C) = \ell(C) - d - 1 + g$) yields $L_{2g-2-d} = q^{g-1-d} L_d$. Substituting $t \mapsto (qt)^{-1}$ and re-indexing $k = 2g - 2 - d$ in the finite sum gives

$$
\sum_{d=0}^{2g-2} L_d (qt)^{-d} = \sum_{k=0}^{2g-2} q^{g-1-k} L_k (qt)^{k+2-2g} = q^{1-g} t^{2-2g} \sum_{k=0}^{2g-2} L_k t^k,
$$

while the two rational tail terms swap under $t \mapsto (qt)^{-1}$ after extracting the same factor:

$$
\frac{h q^g (qt)^{1-2g}}{1 - t^{-1}} = -q^{1-g} t^{2-2g} \frac{h}{1 - t}, \qquad -\frac{h}{1 - (qt)^{-1}} = q^{1-g} t^{2-2g} \frac{h q^g t^{2g-1}}{1 - qt}.
$$

Adding the three pieces gives $Z(X, \frac{1}{qt}) = q^{1-g} t^{2-2g} Z(X, t)$. $\square$

---

### 2.7 Part II of the Weil Conjectures: Intersection Numbers and Riemann Hypothesis

#### 2.7.1 Analytic Lemmas on Power Sums

> **Lemma 2.7.1 (Dirichlet Simultaneous Phase Approximation and Power-Sum Lower Bound).**
> 1. Let $\lambda_1, \dots, \lambda_r \in \mathbb{C}$ satisfy $|\lambda_j| = 1$. For every $\epsilon > 0$, there exist infinitely many integers $m \ge 1$ such that $\operatorname{Re}(\lambda_j^m) > 1 - \epsilon$ for all $1 \le j \le r$.
> 2. For any nonzero complex numbers $\alpha_1, \dots, \alpha_t$, there exist infinitely many integers $m \ge 1$ such that
>    $$
>    \left| \sum_{j=1}^t \alpha_j^m \right| \ge \max_{1 \le j \le t} |\alpha_j|^m.
>    $$

**Proof.** (1) Write $\lambda_j = e^{2\pi i \theta_j}$ ($\theta_j \in \mathbb{R}$). By Dirichlet's simultaneous approximation theorem, the sequence $(\{m\theta_1\}, \dots, \{m\theta_r\})_{m \ge 1}$ on $(\mathbb{R}/\mathbb{Z})^r$ accumulates at $(0, \dots, 0)$, giving infinitely many $m \ge 1$ with $\cos(2\pi m\theta_j) > 1 - \epsilon$ for all $j$.

(2) Order $|\alpha_1| = \cdots = |\alpha_r| > |\alpha_{r+1}| \ge \cdots \ge |\alpha_t|$, set $A = |\alpha_1|$ and $\lambda_j = \alpha_j/A$. Taking $0 < \epsilon < \frac{1}{2r}$, part (1) provides infinitely many $m$ with $\sum_{j=1}^r \operatorname{Re}(\lambda_j^m) > r(1 - \epsilon)$, while $\sum_{j=r+1}^t \operatorname{Re}(\lambda_j^m) \to 0$ as $m \to \infty$ since $|\lambda_j| < 1$ for $j > r$. Hence for infinitely many sufficiently large $m$,

$$
\frac{1}{A^m}\left|\sum_{j=1}^t \alpha_j^m\right| \ge \operatorname{Re}\left(\frac{1}{A^m}\sum_{j=1}^t \alpha_j^m\right) \ge r(1 - \epsilon) - o(1) \ge 1. \qquad \square
$$

> **Proposition 2.7.2 (Equivalence of Riemann Hypothesis and Hasse–Weil Bound).** Write $Z(X, t) = \frac{\prod_{i=1}^{2g}(1 - \alpha_i t)}{(1-t)(1-qt)}$. The following are equivalent:
> 1. $|\alpha_i| = \sqrt{q}$ for all $i = 1, \dots, 2g$;
> 2. There exists a constant $c > 0$ such that $|N_s - q^s - 1| \le c \cdot q^{s/2}$ for all $s \ge 1$.

**Proof.** Taking formal logarithms of $Z(X, t)$ and comparing coefficients of $t^s$ yields

$$
N_s = q^s + 1 - \sum_{i=1}^{2g} \alpha_i^s.
$$

If (1) holds, the triangle inequality gives $|N_s - q^s - 1| \le 2g \cdot q^{s/2}$. Conversely, if (2) holds and $A = \max_i |\alpha_i|$, Lemma 2.7.1(2) gives $A^s \le c \cdot q^{s/2}$ for infinitely many $s$, so $A \le \lim_{s \to \infty} c^{1/s} q^{1/2} = \sqrt{q}$. Since $\prod_{i=1}^{2g} |\alpha_i| = q^g = (\sqrt{q})^{2g}$ by Theorem 2.6.4, no $|\alpha_i|$ can be strictly smaller than $\sqrt{q}$, forcing $|\alpha_i| = \sqrt{q}$ for every $i$. $\square$

#### 2.7.2 Transverse Intersection of the Frobenius Graph and the Diagonal

Set $k = \mathbb{F}_q$, $\bar{k} = \overline{\mathbb{F}}_q$, $\bar{X} = X \times_k \bar{k}$, and $S = \bar{X} \times_{\bar{k}} \bar{X}$. Let $F_X: X \to X$ be the absolute Frobenius ($a \mapsto a^q$), and let $F^s = F_X^s \times_k \operatorname{id}_{\bar{k}}: \bar{X} \to \bar{X}$ be its $s$-th iterate over $\bar{k}$. Denote by $\Delta \subset S$ the diagonal, by $\Gamma_{F^s} \subset S$ the graph of $F^s$, and by $Z = \Gamma_{F^s} \times_S \Delta$ their scheme-theoretic intersection.

> **Lemma 2.7.3 (Bijection between $k_s$-Rational Points and Geometric Intersection Points).** There is a canonical bijection between $X(k_s) = \operatorname{Hom}_k(\operatorname{Spec} k_s, X)$ and $Z(\bar{k}) = \operatorname{Hom}_{\bar{k}}(\operatorname{Spec} \bar{k}, Z)$.

**Proof.** By definition of fiber products, a morphism $z \in \operatorname{Hom}_{\bar{k}}(\operatorname{Spec} \bar{k}, Z)$ corresponds uniquely to a pair of $\bar{k}$-morphisms $u: \operatorname{Spec}\bar{k} \to \Gamma_{F^s}$ and $v: \operatorname{Spec}\bar{k} \to \Delta$ making the following diagram commute:

<div class="comm-diagram"><svg viewBox="0 0 540 245" width="520" height="236" xmlns="http://www.w3.org/2000/svg"><defs><marker id="arren1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="currentColor"/></marker></defs><g font-family="'Crimson Pro', 'Times New Roman', serif" font-size="15.5" fill="currentColor"><text x="20" y="34">Spec <tspan font-style="italic">k&#772;</tspan></text><text x="155" y="102"><tspan font-style="italic">Z</tspan> = &#915;<tspan font-size="11" baseline-shift="sub" font-style="italic">F<tspan font-size="9" baseline-shift="super">s</tspan></tspan> &#215;<tspan font-size="11" baseline-shift="sub" font-style="italic">S</tspan> &#916;</text><text x="342" y="102" font-style="italic">&#916;</text><text x="182" y="172">&#915;<tspan font-size="11" baseline-shift="sub" font-style="italic">F<tspan font-size="9" baseline-shift="super">s</tspan></tspan></text><text x="315" y="172"><tspan font-style="italic">S</tspan> = <tspan font-style="italic">X&#772;</tspan> &#215;<tspan font-size="11" baseline-shift="sub" font-style="italic">k&#772;</tspan> <tspan font-style="italic">X&#772;</tspan></text><text x="468" y="172" font-style="italic">X&#772;</text><text x="342" y="232" font-style="italic">X&#772;</text><text x="454" y="232">Spec <tspan font-style="italic">k&#772;</tspan></text><g stroke="currentColor" stroke-width="1.15" fill="none"><line x1="74" y1="38" x2="152" y2="86" marker-end="url(#arren1)"/><path d="M 52 44 Q 95 135 174 164" marker-end="url(#arren1)"/><path d="M 80 28 Q 225 32 334 88" marker-end="url(#arren1)"/><line x1="258" y1="97" x2="332" y2="97" marker-end="url(#arren1)"/><line x1="196" y1="112" x2="196" y2="152" marker-end="url(#arren1)"/><line x1="350" y1="110" x2="350" y2="152" marker-end="url(#arren1)"/><line x1="216" y1="167" x2="306" y2="167" marker-end="url(#arren1)"/><line x1="406" y1="167" x2="458" y2="167" marker-end="url(#arren1)"/><line x1="350" y1="182" x2="350" y2="214" marker-end="url(#arren1)"/><line x1="475" y1="182" x2="475" y2="214" marker-end="url(#arren1)"/><line x1="364" y1="227" x2="446" y2="227" marker-end="url(#arren1)"/></g><g font-size="13.5" font-style="italic"><text x="116" y="58">z</text><text x="98" y="132">u</text><text x="225" y="48">v</text><text x="357" y="136">&#948;</text><text x="256" y="161">&#947;</text><text x="428" y="160">p<tspan font-size="10" baseline-shift="sub" font-style="normal">2</tspan></text><text x="331" y="202">p<tspan font-size="10" baseline-shift="sub" font-style="normal">1</tspan></text></g></g></svg></div>

Composing $\gamma \circ u = \delta \circ v$ with $p_1$ and $p_2$ gives $u = v$ and $F^s \circ u = v$, i.e., a $\bar{k}$-morphism $x: \operatorname{Spec}\bar{k} \to \bar{X}$ satisfying $x = F^s \circ x$. Under the base-change adjunction $\operatorname{Hom}_{\bar{k}}(\operatorname{Spec}\bar{k}, \bar{X}) \simeq \operatorname{Hom}_k(\operatorname{Spec}\bar{k}, X)$:

<div class="comm-diagram"><svg viewBox="0 0 420 185" width="400" height="176" xmlns="http://www.w3.org/2000/svg"><defs><marker id="arren2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="currentColor"/></marker></defs><g font-family="'Crimson Pro', 'Times New Roman', serif" font-size="15.5" fill="currentColor"><text x="24" y="34">Spec <tspan font-style="italic">k&#772;</tspan></text><text x="315" y="34">Spec <tspan font-style="italic">k&#772;</tspan></text><text x="178" y="96" font-style="italic">X&#772;</text><text x="178" y="160" font-style="italic">X</text><text x="315" y="160">Spec <tspan font-style="italic">k</tspan></text><g stroke="currentColor" stroke-width="1.15" fill="none"><line x1="82" y1="29" x2="306" y2="29" marker-end="url(#arren2)"/><line x1="76" y1="40" x2="168" y2="86" marker-end="url(#arren2)"/><path d="M 52 44 Q 95 128 168 154" stroke-dasharray="4 3" marker-end="url(#arren2)"/><line x1="196" y1="86" x2="306" y2="38" marker-end="url(#arren2)"/><line x1="184" y1="106" x2="184" y2="142" marker-end="url(#arren2)"/><line x1="336" y1="44" x2="336" y2="142" marker-end="url(#arren2)"/><line x1="198" y1="155" x2="306" y2="155" marker-end="url(#arren2)"/></g><g font-size="13.5" font-style="italic"><text x="190" y="22" font-style="normal">id</text><text x="126" y="58">x</text><text x="92" y="128">x<tspan font-size="10" baseline-shift="sub">X</tspan></text></g></g></svg></div>

writing $x = x_X \times_k \operatorname{id}_{\bar{k}}$ and $F^s = F_X^s \times_k \operatorname{id}_{\bar{k}}$ forces $x_X = F_X^s \circ x_X$. On an affine open $U = \operatorname{Spec} A$ containing the image of $x_X$, the corresponding $k$-algebra map $\phi: A \to \bar{k}$ satisfies $\phi(a)^{q^s} = \phi(a)$ for all $a \in A$, so $\operatorname{Im}(\phi) \subseteq \mathbb{F}_{q^s} = k_s$. Thus $\phi$ factors uniquely through $A \to k_s \hookrightarrow \bar{k}$, giving a unique point in $X(k_s)$. Each step is invertible. $\square$

> **Theorem 2.7.4 (Transverse Intersection Theorem).** At every intersection point $P \in \Gamma_{F^s} \cap \Delta$ on $S = \bar{X} \times_{\bar{k}} \bar{X}$, the local intersection multiplicity is $1$:
> $$
> i(P; \Gamma_{F^s}, \Delta) = \operatorname{length}_{\mathcal{O}_{S, P}} \left( \frac{\mathcal{O}_{S, P}}{\mathcal{I}_\Delta + \mathcal{I}_{\Gamma_{F^s}}} \right) = 1.
> $$
> Consequently, by Proposition 2.5.4 and Lemma 2.7.3, $(\Gamma_{F^s} \cdot \Delta) = \#Z(\bar{k}) = \#X(k_s) = N_s$.

**Proof.** Let $P = (x, x)$ and choose a uniformizer $t \in \mathfrak{m}_x$ of the DVR $A = \mathcal{O}_{\bar{X}, x}$. In $\mathcal{O}_{S, P}$, set $u = t \otimes 1$ and $v = 1 \otimes t$, which generate $\mathfrak{m}_P = (u, v)$ by Lemma 2.7.6 below. The diagonal map $\delta^\sharp: a \otimes b \mapsto ab$ has kernel $\mathcal{I}_\Delta = (u - v)$, while $\gamma^\sharp: u \mapsto t,\ v \mapsto t^{q^s}$ has kernel $\mathcal{I}_{\Gamma_{F^s}} = (u^{q^s} - v)$. Evaluating the Jacobian matrix of $f = u^{q^s} - v$ and $g = u - v$ at $P$ (using $\operatorname{char}\bar{k} = p \mid q^s$) gives

$$
J(P) = \left.\begin{pmatrix} q^s u^{q^s - 1} & -1 \\ 1 & -1 \end{pmatrix}\right|_{P} = \begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix},
$$

which is invertible ($\det J(P) = 1$). Hence $(f, g) = (u, v) = \mathfrak{m}_P$, so $\mathcal{O}_{S,P}/(\mathcal{I}_{\Gamma_{F^s}} + \mathcal{I}_\Delta) \cong \bar{k}$ has length $1$. $\square$

#### 2.7.3 Intersection Numbers on the Product Surface

Fix $k = \overline{\mathbb{F}}_q$, let $C$ be a smooth projective curve of genus $g$ over $k$, and set $S = C \times_k C$ with projections $p_1, p_2: S \to C$. For closed points $x, y \in C(k)$, define the horizontal and vertical fibers $l = C \times_k \{y\} = p_2^{-1}(y)$ and $m = \{x\} \times_k C = p_1^{-1}(x)$.

> **Lemma 2.7.5 (Normal Sheaf, Pullback of Divisors, and Constant Morphisms).**
> 1. For an effective Cartier divisor $D \subset X$, $\mathcal{N}_{D/X} \cong \mathcal{O}_X(D)|_D$; when $D$ is a smooth curve on a smooth surface $X$, $D^2 = \deg_D(\mathcal{N}_{D/X})$.
> 2. If $f: X \to Y$ does not map into $\operatorname{Supp}(D)$, then $f^*(\mathcal{O}_Y(D)) \cong \mathcal{O}_X(f^*D)$.
> 3. If $g: L \to C$ is a constant morphism mapping onto a closed point $y \in C$, then $g^*\mathscr{L} \cong \mathcal{O}_L$ for every $\mathscr{L} \in \operatorname{Pic}(C)$.

**Proof.** (1) Dualizing the conormal sheaf $\mathcal{I}_D/\mathcal{I}_D^2 \cong \mathcal{O}_X(-D)|_D$ over $\mathcal{O}_D$ gives $\mathcal{N}_{D/X} \cong \mathcal{O}_X(D)|_D$, and Lemma 2.5.3 yields $D^2 = \deg_D(\mathcal{N}_{D/X})$. (2) Compare local generators $g_i^{-1} \otimes 1$ and $f^\sharp(g_i)^{-1}$. (3) Factor $g$ as $L \xrightarrow{\pi} \operatorname{Spec}\kappa(y) \xrightarrow{i_y} C$; any invertible sheaf on $\operatorname{Spec}\kappa(y)$ is trivial, so $g^*\mathscr{L} \cong \pi^*\mathcal{O}_{\operatorname{Spec}\kappa(y)} = \mathcal{O}_L$. $\square$

> **Lemma 2.7.6 (Intersection of Fibers and Local Parameters).**
> 1. The scheme-theoretic intersection $l \cap m = l \times_S m \cong \operatorname{Spec} k$ consists of the single reduced point $p = (x, y)$.
> 2. If $t_x \in \mathfrak{m}_x$ and $t_y \in \mathfrak{m}_y$ are uniformizers on $C$ at $x$ and $y$, then $\mathfrak{m}_p \subset \mathcal{O}_{S,p}$ is generated by $(t_x \otimes 1,\, 1 \otimes t_y)$.

**Proof.** (1) $(C \times_k \{y\}) \times_{C \times_k C} (\{x\} \times_k C) \cong \{x\} \times_k \{y\} \cong \operatorname{Spec}(k \otimes_k k) \cong \operatorname{Spec} k$.

(2) On affine neighborhoods $\operatorname{Spec} A \ni x$ and $\operatorname{Spec} B \ni y$, the projection conditions $p_1(p) = x$ and $p_2(p) = y$ force $I = \mathfrak{m}_A \otimes_k B + A \otimes_k \mathfrak{m}_B \subseteq \mathfrak{m}_p$. Since $(A \otimes_k B)/I \cong (A/\mathfrak{m}_A) \otimes_k (B/\mathfrak{m}_B) \cong k \otimes_k k \cong k$, $I$ is already maximal, so $\mathfrak{m}_p = I$. Localizing yields $\mathfrak{m}_p = (t_x \otimes 1,\, 1 \otimes t_y)$. $\square$

> **Proposition 2.7.7 (Fundamental Intersection Numbers on $S = C \times_k C$).** Let $\varphi: C \to C$ be a finite surjective morphism of degree $d$ with graph $\Gamma_\varphi \subset S$, and let $\Delta \subset S$ be the diagonal. Then:
> 1. $l^2 = 0,\quad m^2 = 0,\quad (l \cdot m) = 1$;
> 2. $(l \cdot \Delta) = 1,\quad (m \cdot \Delta) = 1,\quad \Delta^2 = 2 - 2g$;
> 3. $(l \cdot \Gamma_\varphi) = d,\quad (m \cdot \Gamma_\varphi) = 1,\quad \Gamma_\varphi^2 = d(2 - 2g)$.

**Proof.** **For (1)**: $\mathcal{O}_S(l) \cong p_2^*\mathcal{O}_C(y)$ pulls back along the constant composite $p_2 \circ i_y: l \to C$ to $\mathcal{O}_l$ by Lemma 2.7.5(3), so $l^2 = 0$ (and symmetrically $m^2 = 0$); Lemma 2.7.6 gives $(l \cdot m) = \operatorname{length}(\mathcal{O}_{S,p}/\mathfrak{m}_p) = 1$.

**For (2)**: Along $\delta: C \hookrightarrow S$, $p_2 \circ \delta = \operatorname{id}_C$ gives $(l \cdot \Delta) = \deg_C(\mathcal{O}_C(y)) = 1$ (and $(m \cdot \Delta) = 1$). Since the conormal sheaf of the diagonal is $\mathcal{I}_\Delta/\mathcal{I}_\Delta^2 \cong \Omega_{C/k} = \omega_C$ of degree $2g - 2$, its dual normal sheaf has degree $\Delta^2 = -(2g - 2) = 2 - 2g$.

**For (3)**: Along $\gamma = (\operatorname{id}_C, \varphi): C \hookrightarrow S$, Lemma 2.3.6 gives $(l \cdot \Gamma_\varphi) = \deg_C(\varphi^*\mathcal{O}_C(y)) = d$ and $(m \cdot \Gamma_\varphi) = \deg_C(\mathcal{O}_C(x)) = 1$. For $\Gamma_\varphi^2$, the canonical sheaf $\omega_S \cong p_1^*\omega_C \otimes p_2^*\omega_C$ satisfies $K_S \equiv (2g - 2)m + (2g - 2)l$, so $(\Gamma_\varphi \cdot K_S) = (2g - 2)(1 + d)$. Since $\Gamma_\varphi \cong C$ has genus $g$, the adjunction formula $2g - 2 = \Gamma_\varphi^2 + (\Gamma_\varphi \cdot K_S)$ yields $\Gamma_\varphi^2 = d(2 - 2g)$. $\square$

#### 2.7.4 The Castelnuovo–Severi Inequality and the Riemann Hypothesis

> **Lemma 2.7.8 (Castelnuovo's Inequality).** For any divisor $D$ on $S = C \times_k C$, put $d_1(D) = (D \cdot l)$ and $d_2(D) = (D \cdot m)$. Then
> $$
> D^2 \le 2 d_1(D) d_2(D).
> $$

**Proof.** On the subspace $V = \operatorname{span}_{\mathbb{Q}}(l, m, D) \subset \operatorname{Num}(S) \otimes \mathbb{Q}$, the intersection matrix with respect to $\{l, m, D\}$ is

$$
M = \begin{pmatrix} 0 & 1 & d_1(D) \\ 1 & 0 & d_2(D) \\ d_1(D) & d_2(D) & D^2 \end{pmatrix}, \qquad \det M = 2 d_1(D) d_2(D) - D^2.
$$

Suppose $\det M < 0$. Because the top-left $2 \times 2$ block $\binom{0\ 1}{1\ 0}$ has signature $(+, -)$ while the product of all three eigenvalues in an orthogonal basis has the negative sign of $\det M$, the form on $V$ must have signature $(+, +, -)$, so $V$ contains a two-dimensional strictly positive-definite subspace $W$.

Set $H = l + m$; since $H^2 = 2 > 0$ and $H$ intersects every irreducible curve positively, $H$ is ample by Theorem 2.5.10. The linear map $W \to \mathbb{Q},\ E \mapsto (E \cdot H)$ has a nontrivial kernel; clearing denominators produces an integral divisor $E \not\equiv 0$ in $W$ with $(E \cdot H) = 0$. Positive-definiteness of $W$ gives $E^2 > 0$, contradicting the Hodge index theorem (Theorem 2.5.9), which requires $E^2 < 0$. Hence $\det M \ge 0$, i.e., $D^2 \le 2 d_1(D) d_2(D)$. $\square$

> **Theorem 2.7.9 (Graph Intersection Inequality and Riemann Hypothesis for Curves).**
> 1. For every finite morphism $\varphi: C \to C$ of degree $d$, $|(\Gamma_\varphi \cdot \Delta) - 1 - d| \le 2g\sqrt{d}$.
> 2. **Riemann Hypothesis for Curves (Hasse–Weil Bound)**: For a smooth projective geometrically irreducible curve $X$ of genus $g$ over $\mathbb{F}_q$, the number $N_s = \#X(\mathbb{F}_{q^s})$ satisfies
>    $$
>    |N_s - q^s - 1| \le 2g\, q^{s/2} \qquad (\forall\, s \ge 1),
>    $$
>    and equivalently every reciprocal root $\alpha_i$ of $P(t) = \prod_{i=1}^{2g}(1 - \alpha_i t)$ satisfies $|\alpha_i| = \sqrt{q}$.

**Proof.** (1) By Lemma 2.7.8, the symmetric bilinear form $[D, E] := d_1(D)d_2(E) + d_1(E)d_2(D) - (D \cdot E)$ on $\operatorname{Num}(S) \otimes \mathbb{Q}$ satisfies $[D, D] = 2d_1(D)d_2(D) - D^2 \ge 0$, hence obeys Cauchy–Schwarz: $|[D, E]| \le \sqrt{[D, D] \cdot [E, E]}$. Setting $D = \Gamma_\varphi$ and $E = \Delta$, Proposition 2.7.7 gives $[\Delta, \Delta] = 2g$, $[\Gamma_\varphi, \Gamma_\varphi] = 2dg$, and $[\Gamma_\varphi, \Delta] = d + 1 - (\Gamma_\varphi \cdot \Delta)$, whence $|(\Gamma_\varphi \cdot \Delta) - 1 - d| \le \sqrt{2dg \cdot 2g} = 2g\sqrt{d}$.

(2) Taking $C = \bar{X}$ and $\varphi = F^s$ of degree $d = q^s$, Theorem 2.7.4 gives $(\Gamma_{F^s} \cdot \Delta) = N_s$, so (1) becomes $|N_s - q^s - 1| \le 2g\, q^{s/2}$. Proposition 2.7.2 then yields $|\alpha_i| = \sqrt{q}$ for all $1 \le i \le 2g$. $\square$

---

### 2.8 Extension to Geometrically Non-Irreducible Curves

We now drop geometric irreducibility and assume only that $X$ is an **irreducible** smooth projective one-dimensional scheme over $k = \mathbb{F}_q$.

> **Proposition 2.8.1 (Field of Global Sections and Base-Field Lift).** Let $X$ be an irreducible smooth projective curve over $k = \mathbb{F}_q$, and set $k' = \Gamma(X, \mathcal{O}_X)$. Then:
> 1. $k'$ is a finite field extension $k' \cong \mathbb{F}_{q^d}$ ($d = [k':k]$), the structure morphism factors canonically as $X \to \operatorname{Spec} k' \to \operatorname{Spec} k$, and $X$ viewed as a $k'$-curve is **geometrically irreducible**;
> 2. The local Zeta functions over $k$ and $k'$ satisfy
>    $$
>    Z(X/k, t) = Z(X/k', t^d).
>    $$

**Proof.** (1) Because $X$ is proper over $k$ and integral, $k' = \Gamma(X, \mathcal{O}_X)$ is a finite-dimensional integral domain over $k$, hence a finite field $\mathbb{F}_{q^d}$. Regarding $X$ as a proper geometrically regular $k'$-scheme, $\mathrm{H}^0(X, \mathcal{O}_X) = k'$, so $X/k'$ is geometrically irreducible by Lemma 2.1.7.

(2) For every $x \in |X|$, $k \subset k' \subset \kappa(x)$ implies $\deg_k(x) = d \cdot \deg_{k'}(x)$, so

$$
Z(X/k, t) = \prod_{x \in |X|} \bigl(1 - t^{d \cdot \deg_{k'}(x)}\bigr)^{-1} = \prod_{x \in |X|} \bigl(1 - (t^d)^{\deg_{k'}(x)}\bigr)^{-1} = Z(X/k', t^d). \qquad \square
$$

> **Theorem 2.8.2 (Weil Conjectures for Arbitrary Irreducible Smooth Projective Curves).** Let $X$ be an irreducible smooth projective curve over $k = \mathbb{F}_q$ with global section field $k' = \mathbb{F}_{q^d}$ and genus $g$ over $k'$. Then:
> 1. **Rationality**: $Z(X/k, t) = \dfrac{P(t^d)}{(1 - t^d)(1 - (qt)^d)}$ for $P(u) \in \mathbb{Z}[u]$ of degree $2g$;
> 2. **Functional Equation**: $Z\left(X/k, \dfrac{1}{qt}\right) = q^{d(1-g)} t^{2d(1-g)} Z(X/k, t)$;
> 3. **Riemann Hypothesis**: Every reciprocal root $\alpha_k$ in $P(t^d) = \prod_{k=1}^{2dg}(1 - \alpha_k t)$ satisfies $|\alpha_k| = \sqrt{q}$.

**Proof.** Apply Theorem 2.6.4, Proposition 2.6.5, and Theorem 2.7.9 to the geometrically irreducible curve $X/k'$ with $q' = q^d$ and $u = t^d$. For (3), factoring $P(u) = \prod_{i=1}^{2g}(1 - \gamma_i u)$ with $|\gamma_i| = \sqrt{q'} = q^{d/2}$, each root $\alpha_{ij}$ of $1 - \gamma_i t^d = \prod_{j=1}^d(1 - \alpha_{ij}t)$ satisfies $|\alpha_{ij}|^d = |\gamma_i| = q^{d/2}$, hence $|\alpha_{ij}| = \sqrt{q}$. $\square$

---

### 2.9 Explicit Examples

#### 2.9.1 The Projective Line $X = \mathbb{P}^1_{\mathbb{F}_q}$

From $\mathbb{P}^1(\mathbb{F}_{q^n}) = \mathbb{A}^1(\mathbb{F}_{q^n}) \sqcup \{\infty\}$, we have $N_n = q^n + 1$, giving

$$
Z(\mathbb{P}^1, t) = \exp\left(\sum_{n=1}^\infty \frac{q^n + 1}{n} t^n\right) = \frac{1}{(1 - t)(1 - qt)}.
$$

Here $g = 0$, $Z(\mathbb{P}^1, \frac{1}{qt}) = q t^2 Z(\mathbb{P}^1, t)$, and the polynomial degrees $(\deg P_0, \deg P_1, \deg P_2) = (1, 0, 1)$ match the singular Betti numbers of $\mathbb{CP}^1 \approx S^2$. (Over an algebraically closed field, every smooth projective curve of genus $0$ is isomorphic to $\mathbb{P}^1$; Hartshorne, Example IV.3.3.1.)

#### 2.9.2 Supersingular Elliptic Curve $E: y^2 = x^3 + x\ (q \equiv 3 \bmod 4)$

When $q \equiv 3 \pmod 4$, $-1$ is a quadratic non-residue in $\mathbb{F}_q^\times$. Setting $f(x) = x^3 + x$, $f(x) \neq 0$ for all $x \in \mathbb{F}_q^\times$ and $f(-x) = -f(x)$, so among $\{f(x), f(-x)\}$ exactly one is a nonzero square in $\mathbb{F}_q$. Thus each of the $\frac{q-1}{2}$ pairs $\{x, -x\}$ contributes $2$ rational points; adding $(0, 0)$ and $\mathcal{O}$ yields $N_1 = q + 1$. With $g = 1$ and $a = q + 1 - N_1 = 0$,

$$
Z(E/\mathbb{F}_q, t) = \frac{1 + qt^2}{(1 - t)(1 - qt)} = \frac{(1 - i\sqrt{q}\,t)(1 + i\sqrt{q}\,t)}{(1 - t)(1 - qt)},
$$

whose eigenvalues $\pm i\sqrt{q}$ have modulus $\sqrt{q}$, giving $N_s = q^s + 1$ for $s$ odd and $N_{2k} = q^{2k} + 1 - 2(-1)^k q^k$ for $s = 2k$ even.

#### 2.9.3 The Cubic Fermat Curve $x^3 + y^3 + z^3 = 0\ (q \equiv 1 \bmod 3)$

When $q \equiv 1 \pmod 3$, let $\chi$ be a multiplicative character of order $3$ on $\mathbb{F}_q^\times$. Classical character-sum counts (Ireland & Rosen) express $N_1$ via the Jacobi sum $\pi = J(\chi, \chi) = \sum_{u \in \mathbb{F}_q}\chi(u)\chi(1-u)$ (with $|\pi|^2 = q$):

$$
N_1 = q + 1 + \pi + \overline{\pi}, \qquad Z(X/\mathbb{F}_q, t) = \frac{1 + (\pi + \overline{\pi})t + qt^2}{(1 - t)(1 - qt)} = \frac{(1 + \pi t)(1 + \overline{\pi}t)}{(1 - t)(1 - qt)},
$$

verifying $|-\pi| = |-\overline{\pi}| = \sqrt{q}$ for this genus-$1$ curve and yielding $N_s = q^s + 1 - \bigl((-\pi)^s + (-\overline{\pi})^s\bigr)$.

#### 2.9.4 A Geometrically Non-Irreducible Curve $X = \mathbb{P}^1_{\mathbb{F}_{q^2}}$ over $\mathbb{F}_q$

Viewing $X = \mathbb{P}^1_{\mathbb{F}_{q^2}}$ as an $\mathbb{F}_q$-scheme ($d = 2,\ g = 0$), we have $X(\mathbb{F}_{q^s}) = \mathbb{P}^1(\mathbb{F}_{q^s}) \times \operatorname{Hom}_{\mathbb{F}_q}(\mathbb{F}_{q^2}, \mathbb{F}_{q^s})$, so $N_s = 0$ for $s$ odd and $N_{2m} = 2(q^{2m} + 1)$ for $s = 2m$ even. Direct summation gives

$$
Z(X/\mathbb{F}_q, t) = \frac{1}{(1 - t^2)(1 - q^2 t^2)},
$$

matching Theorem 2.8.2 for $d = 2$ and $g = 0$.

#### 2.9.5 A Nodal Cubic Curve $Y^2 Z = X^2(X + 2Z)\ (\operatorname{char}\mathbb{F}_q \neq 2)$

On the affine chart $C: y^2 = x^2(x + 2)$, the origin $(0, 0)$ is a node and the normalization $t = y/x \mapsto (t^2 - 2,\, t(t^2 - 2))$ identifies $\mathbb{A}^1 \setminus \{t^2 = 2\}$ with $C \setminus \{(0, 0)\}$. Letting $\epsilon = \left(\frac{2}{q}\right) \in \{\pm 1\}$ be the Legendre symbol, counting preimages of $(0, 0)$ together with $[0:1:0]$ gives $N_s = q^s + 1 - \epsilon^s$ for all $s \ge 1$, whence

$$
Z(X, t) = \frac{1 - \epsilon t}{(1 - t)(1 - qt)}.
$$

While rationality persists (as guaranteed for arbitrary varieties by Dwork's theorem), the extra numerator factor $1 - \epsilon t$ has reciprocal root $|\epsilon| = 1 = q^0 \neq \sqrt{q}$, illustrating why smoothness is essential for the pure-weight Riemann Hypothesis.

---

## 3. Further Directions

Several natural extensions emerge from the curve-theoretic framework developed above:

- **Singular Complete Curves**: Comparing a singular projective curve $X$ with its smooth normalization $\pi: \tilde{X} \to X$ across the finite set of singular fibers yields an exact rational correction factor for $Z(X, t)$.
- **Open (Affine) Curves**: Removing finitely many points breaks naive Serre duality and leads naturally to compactly supported étale cohomology $\mathrm{H}^i_c(U_{\bar{k}}, \mathbb{Q}_\ell)$.
- **Higher-Dimensional Varieties**: Moving beyond divisors on $C \times C$ requires Grothendieck's $\ell$-adic étale cohomology, the Lefschetz trace formula, and Deligne's theory of weights.
- **General Intersection Theory**: Extending codimension-$1$ divisor intersections on surfaces leads to Chow rings $A^*(X)$ and intersection products of arbitrary-codimension algebraic cycles.

## References

1. A. Weil, *Numbers of solutions of equations in finite fields*, Bull. Amer. Math. Soc. **55** (1949), 497–508.
2. A. Weil, *Sur les courbes algébriques et les variétés qui s'en déduisent*, Hermann, Paris, 1948.
3. R. Hartshorne, *Algebraic Geometry*, Graduate Texts in Mathematics **52**, Springer, 1977.
4. U. Görtz, T. Wedhorn, *Algebraic Geometry I: Schemes*, Vieweg+Teubner / Springer, 2010.
5. L. Fu, *Etale Cohomology Theory*, Nankai Tracts in Mathematics **13**, World Scientific, 2011.
6. K. Ireland, M. Rosen, *A Classical Introduction to Modern Number Theory*, 2nd ed., Springer, 1990.
7. P. Deligne, *La conjecture de Weil : I*, Publ. Math. IHÉS **43** (1974), 273–307.
8. The Stacks Project Authors, *Stacks Project*, `https://stacks.math.columbia.edu`.
