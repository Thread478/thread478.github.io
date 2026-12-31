---
title: "Derived Categories of Affine Schemes"
date: 2026-12-31
pdf: "/notes/derived-categories-affine-schemes-en.pdf"
draft: false
---

These are notes from part of my seminar; thanks to an LLM for organizing my handwritten manuscript into a TeX file.

---

## 1. Derived Categories

We begin by recalling the definition and basic properties of semi-separatedness. Throughout, a morphism of schemes is called *affine* if the preimage of every affine open subscheme is affine.

> **Definition 1.1 (Semi-separated morphisms and schemes).** A morphism of schemes $f \colon X \to Y$ is called *semi-separated* if the relative diagonal morphism $\Delta_{X/Y} \colon X \to X \times_Y X$ is affine. A scheme $X$ is called *semi-separated* if its structure morphism $X \to \operatorname{Spec} \mathbb{Z}$ is semi-separated, that is, the absolute diagonal $\Delta_X \colon X \to X \times_{\operatorname{Spec} \mathbb{Z}} X$ is affine.

Since being affine is local on the target, a scheme $X$ is semi-separated if and only if it admits an affine open cover $\{U_i\}$ such that every pairwise intersection $U_i \cap U_j = \Delta_X^{-1}(U_i \times_{\operatorname{Spec} \mathbb{Z}} U_j)$ is affine, which is equivalent to requiring that the intersection of any two affine open subschemes of $X$ be affine. In particular, $X$ is quasi-compact and semi-separated if and only if it admits a finite affine open cover with affine pairwise intersections.

> **Remark 1.2 (Basic properties of semi-separated morphisms).** Using only that affine morphisms are stable under base change and composition, and that the diagonal of any morphism of schemes is a locally closed immersion and hence a monomorphism, one readily verifies the following standard properties:
>
> 1. **Relation to affine, immersion, separated, and quasi-separated morphisms:** The diagonal of an affine or separated morphism is a closed immersion, and the diagonal of an open, closed, or locally closed immersion is an isomorphism; all of these are affine. Hence affine morphisms, immersions, and separated morphisms are semi-separated. In particular, affine schemes and separated schemes are semi-separated. Moreover, since affine morphisms are quasi-compact, every semi-separated morphism is quasi-separated, and every semi-separated scheme is quasi-separated.
>
> 2. **Base change and composition:** Semi-separated morphisms are stable under arbitrary base change and composition. For a base change $X' = X \times_Y Y' \to Y'$, the relative diagonal $\Delta_{X'/Y'}$ is the base change of $\Delta_{X/Y}$. For composable morphisms $X \xrightarrow{f} Y \xrightarrow{g} Z$, the diagonal $\Delta_{X/Z}$ factors as
>
>    $$
>    X \xrightarrow{\;\Delta_{X/Y}\;} X \times_Y X \xrightarrow{\;j\;} X \times_Z X,
>    $$
>
>    where $j$ is a base change of $\Delta_{Y/Z}$.
>
> 3. **Cancellation:** If the composite $g \circ f \colon X \to Z$ is semi-separated, then $f \colon X \to Y$ is automatically semi-separated with no hypothesis on $g$, because in the factorization above $j$ is a monomorphism and $\Delta_{X/Y}$ is the base change of $\Delta_{X/Z}$ along $j$. In particular, any morphism out of a semi-separated scheme is semi-separated. Since every morphism from a quasi-compact scheme to a quasi-separated scheme is quasi-compact, any morphism between quasi-compact and semi-separated schemes is automatically quasi-compact and semi-separated.
>
> 4. **Subschemes, fiber products, and morphisms from affine schemes:** From the preceding items it follows immediately that any locally closed subscheme—in particular any open or closed subscheme—of a semi-separated scheme is semi-separated, and that the fiber product of two semi-separated schemes over a semi-separated base is semi-separated. If $f \colon X \to Y$ is a morphism with $X$ affine and $Y$ semi-separated, then $f$ factors through its graph as
>
>    $$
>    X \xrightarrow{\;\Gamma_f\;} X \times_{\operatorname{Spec} \mathbb{Z}} Y \xrightarrow{\;\mathrm{pr}_2\;} Y,
>    $$
>
>    where $\Gamma_f$ is a base change of $\Delta_Y$ and $\mathrm{pr}_2$ is a base change of $X \to \operatorname{Spec} \mathbb{Z}$; both are affine, so $f$ is affine. In particular, the inclusion of any affine open subscheme into a semi-separated scheme is an affine morphism.

Unless otherwise stated, all schemes $X, Y, Z$, etc.\ are assumed to be *quasi-compact and semi-separated*. For any scheme $X$, let $\mathsf{Mod}(X)$ denote the category of sheaves of $\mathcal{O}_X$-modules, which is a Grothendieck abelian category, and let $\mathsf{QCoh}(X) \subset \mathsf{Mod}(X)$ denote the full subcategory of quasi-coherent $\mathcal{O}_X$-modules. For any commutative ring $R$, let $\mathsf{Mod}(R)$ denote the category of $R$-modules.

All complexes use cohomological grading, so differentials raise degrees by $1$; a single object is naturally regarded as a complex concentrated in degree $0$, also written $\mathcal{F}[0]$ when emphasis is helpful. A $\mathbb{Z}$-linear *differential graded category*, or *dg-category*, is a category enriched over the category $\mathsf{Ch}(\mathbb{Z})$ of cochain complexes of abelian groups.

> **Definition 1.3 (The dg-category of complexes $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$).** The *dg-category of complexes* $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ over $\mathsf{Mod}(X)$ is defined by the following data:
>
> 1. **Objects:** Cochain complexes $(\mathcal{M}^\bullet, d_{\mathcal{M}})$ in $\mathsf{Mod}(X)$, where $\mathcal{M}^i \in \mathsf{Mod}(X)$ and $d_{\mathcal{M}}^i \colon \mathcal{M}^i \to \mathcal{M}^{i+1}$ satisfy $d_{\mathcal{M}}^{i+1} \circ d_{\mathcal{M}}^i = 0$.
>
> 2. **Mapping complexes:** For any objects $\mathcal{M}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, the mapping complex $\operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}(\mathcal{M}, \mathcal{N})$, abbreviated $\operatorname{Hom}^{\bullet}(\mathcal{M}, \mathcal{N})$, is the cochain complex of abelian groups whose degree-$n$ term is
>
>    $$
>    \operatorname{Hom}^n(\mathcal{M}, \mathcal{N})
>        = \prod_{i \in \mathbb{Z}} \operatorname{Hom}_{\mathsf{Mod}(X)}(\mathcal{M}^i, \mathcal{N}^{i+n}),
>    $$
>
>    with differential $d \colon \operatorname{Hom}^n(\mathcal{M}, \mathcal{N}) \to \operatorname{Hom}^{n+1}(\mathcal{M}, \mathcal{N})$ defined on $f = (f^i)_{i \in \mathbb{Z}}$ by
>
>    $$
>    (df)^i = d_{\mathcal{N}}^{i+n} \circ f^i - (-1)^n f^{i+1} \circ d_{\mathcal{M}}^i,
>    $$
>
>    abbreviated $df = d_{\mathcal{N}} \circ f - (-1)^n f \circ d_{\mathcal{M}}$. A direct computation gives $d^2 = 0$.
>
> 3. **Composition and units:** For any objects $\mathcal{M}, \mathcal{N}, \mathcal{L} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, composition
>
>    $$
>    \circ \colon \operatorname{Hom}^{\bullet}(\mathcal{N}, \mathcal{L}) \otimes_{\mathbb{Z}} \operatorname{Hom}^{\bullet}(\mathcal{M}, \mathcal{N})
>        \longrightarrow \operatorname{Hom}^{\bullet}(\mathcal{M}, \mathcal{L})
>    $$
>
>    uses the total tensor product complex of Definition 1.5 and is given componentwise by $(g \circ f)^i = g^{i+n} \circ f^i$ for $g \in \operatorname{Hom}^m(\mathcal{N}, \mathcal{L})$ and $f \in \operatorname{Hom}^n(\mathcal{M}, \mathcal{N})$. It is associative and satisfies the graded Leibniz rule
>
>    $$
>    d(g \circ f) = (dg) \circ f + (-1)^m g \circ (df),
>    $$
>
>    so it is a chain map in $\mathsf{Ch}(\mathbb{Z})$. The identity morphism $\mathrm{id}_{\mathcal{M}} \in \mathrm{Z}^0(\operatorname{Hom}^{\bullet}(\mathcal{M}, \mathcal{M}))$ serves as the unit.

> **Remark 1.4.** By Definition 1.3, the degree-$0$ cocycles $\mathrm{Z}^0(\operatorname{Hom}^{\bullet}(\mathcal{M}, \mathcal{N}))$ are precisely the ordinary chain maps, and the degree-$0$ cohomology $\mathrm{H}^0(\operatorname{Hom}^{\bullet}(\mathcal{M}, \mathcal{N}))$ consists of chain maps modulo chain homotopy. Thus we recover the underlying category of complexes and the classical homotopy category:
>
> $$
> \mathrm{Z}^0\bigl(\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))\bigr) = \mathsf{Ch}(\mathsf{Mod}(X)), \qquad
>   \mathrm{H}^0\bigl(\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))\bigr) = \mathsf{K}(\mathsf{Mod}(X)).
> $$
>
> For any additive category $\mathsf{A}$, in particular $\mathsf{Mod}(R)$ and $\mathsf{QCoh}(X)$, the exact same construction defines its dg-category of complexes $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{A})$, and we likewise write $\mathrm{Z}^0(\mathsf{Ch}_{\mathrm{dg}}(\mathsf{A})) = \mathsf{Ch}(\mathsf{A})$ and $\mathrm{H}^0(\mathsf{Ch}_{\mathrm{dg}}(\mathsf{A})) = \mathsf{K}(\mathsf{A})$.

A complex $\mathcal{A} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ is called *acyclic* if $\mathcal{H}^n(\mathcal{A}) = 0$ for all $n \in \mathbb{Z}$. A closed degree-$0$ morphism, i.e., a chain map $f \colon \mathcal{M} \to \mathcal{N}$, is called a *quasi-isomorphism* if the induced map on cohomology sheaves $\mathcal{H}^n(f) \colon \mathcal{H}^n(\mathcal{M}) \to \mathcal{H}^n(\mathcal{N})$ is an isomorphism for all $n \in \mathbb{Z}$.

> **Definition 1.5 (Tensor product of complexes).** For any complexes $\mathcal{M}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, their *total tensor product complex* $\mathcal{M} \otimes_{\mathcal{O}_X} \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ has degree-$n$ term
>
> $$
> (\mathcal{M} \otimes_{\mathcal{O}_X} \mathcal{N})^n
>   = \bigoplus_{p+q=n} \mathcal{M}^p \otimes_{\mathcal{O}_X} \mathcal{N}^q,
> $$
>
> with differential defined on local sections $x \in \mathcal{M}^p$ and $y \in \mathcal{N}^q$ by
>
> $$
> d_{\mathcal{M} \otimes \mathcal{N}}(x \otimes y)
>   = d_{\mathcal{M}}(x) \otimes y + (-1)^p x \otimes d_{\mathcal{N}}(y).
> $$
>
> A direct check shows that $d_{\mathcal{M} \otimes \mathcal{N}}^2 = 0$.

The tensor product of complexes in $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ is naturally associative, commutes with arbitrary direct sums, and satisfies graded commutativity: the map defined on local sections $x \in \mathcal{M}^p$ and $y \in \mathcal{N}^q$ by the Koszul sign $x \otimes y \mapsto (-1)^{pq} y \otimes x$ yields a natural isomorphism $\mathcal{M} \otimes_{\mathcal{O}_X} \mathcal{N} \xrightarrow{\sim} \mathcal{N} \otimes_{\mathcal{O}_X} \mathcal{M}$.

> **Definition 1.6 ($K$-injective and $K$-flat complexes).** Let $\mathcal{I}, \mathcal{F} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$.
>
> 1. We say that $\mathcal{I}$ is *$K$-injective* if for every acyclic complex $\mathcal{A} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, the mapping complex $\operatorname{Hom}^{\bullet}(\mathcal{A}, \mathcal{I})$ is acyclic; equivalently, for every acyclic complex $\mathcal{A}$,
>
>    $$
>    \operatorname{Hom}_{\mathsf{K}(\mathsf{Mod}(X))}(\mathcal{A}, \mathcal{I})
>        = \mathrm{H}^0\bigl(\operatorname{Hom}^{\bullet}(\mathcal{A}, \mathcal{I})\bigr) = 0.
>    $$
>
> 2. We say that $\mathcal{F}$ is *$K$-flat* if for every acyclic complex $\mathcal{A} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, the tensor product complex $\mathcal{F} \otimes_{\mathcal{O}_X} \mathcal{A}$ is acyclic.

> **Remark 1.7.** Using the mapping cone introduced below, one sees immediately that:
>
> 1. A complex $\mathcal{I}$ is $K$-injective if and only if the functor $\operatorname{Hom}^{\bullet}(-, \mathcal{I})$ sends all quasi-isomorphisms to quasi-isomorphisms; in particular, any quasi-isomorphism between $K$-injective complexes is a chain homotopy equivalence.
>
> 2. A complex $\mathcal{F}$ is $K$-flat if and only if the functor $\mathcal{F} \otimes_{\mathcal{O}_X} -$ preserves quasi-isomorphisms; the tensor product of two $K$-flat complexes is again $K$-flat.
>
> 3. As classical special cases, any bounded-below complex of injective $\mathcal{O}_X$-modules is $K$-injective, and any bounded-above complex of flat $\mathcal{O}_X$-modules is $K$-flat.

Even for unbounded complexes, functorial $K$-injective and $K$-flat replacements always exist:

> **Theorem 1.8 (Existence of $K$-injective and $K$-flat replacements; Spaltenstein et al.).** The following hold on $\mathsf{Ch}(\mathsf{Mod}(X))$:
>
> 1. There exist a functor $\mathcal{I} \colon \mathsf{Ch}(\mathsf{Mod}(X)) \to \mathsf{Ch}(\mathsf{Mod}(X))$ and a natural transformation $\eta \colon \mathrm{id} \Rightarrow \mathcal{I}$ such that for every $\mathcal{M}$, the complex $\mathcal{I}(\mathcal{M})$ is $K$-injective and may be taken to consist of injective $\mathcal{O}_X$-modules, while $\eta_{\mathcal{M}} \colon \mathcal{M} \to \mathcal{I}(\mathcal{M})$ is a quasi-isomorphism.
>
> 2. There exist a functor $\mathcal{F} \colon \mathsf{Ch}(\mathsf{Mod}(X)) \to \mathsf{Ch}(\mathsf{Mod}(X))$ and a natural transformation $\varepsilon \colon \mathcal{F} \Rightarrow \mathrm{id}$ such that for every $\mathcal{M}$, the complex $\mathcal{F}(\mathcal{M})$ is $K$-flat and may be taken to consist of flat $\mathcal{O}_X$-modules, while $\varepsilon_{\mathcal{M}} \colon \mathcal{F}(\mathcal{M}) \to \mathcal{M}$ is a quasi-isomorphism.

> **Remark 1.9.**
>
> 1. Existence was established by Spaltenstein. Part (1) of Theorem 1.8 holds for every Grothendieck abelian category, such as $\mathsf{Mod}(R)$ and $\mathsf{QCoh}(X)$, with functorial constructions due to Serpé. Part (2) holds for the category of modules on any ringed space, with functorial constructions documented in the Stacks Project.
>
> 2. Replacement functors $\mathcal{I}, \mathcal{F}$ obtained via the small object argument or free resolutions are generally not additive on $\mathsf{Ch}(\mathsf{Mod}(X))$, so they cannot be viewed directly as strict dg-functors on $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$. Nevertheless, on the homotopy category, letting $\mathsf{K}\text{-}\mathsf{Inj}(X) \subset \mathsf{K}(\mathsf{Mod}(X))$ denote the full subcategory of $K$-injective complexes, $\mathcal{I}$ descends naturally to a left adjoint of the inclusion $\mathsf{K}\text{-}\mathsf{Inj}(X) \hookrightarrow \mathsf{K}(\mathsf{Mod}(X))$ and is therefore automatically triangulated; at the dg-category level, replacement is canonically functorial in the sense of quasi-functors.

> **Definition 1.10 (The dg-derived categories $\mathsf{D}_{\mathrm{dg}}(X)$ and $\mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$).**
>
> 1. Let
>
>    $$
>    \mathsf{D}_{\mathrm{dg}}(X) := \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))_{K\text{-}\mathrm{inj}} \subset \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))
>    $$
>
>    be the full dg-subcategory consisting of all $K$-injective complexes, called the *dg-derived category* of $\mathsf{Mod}(X)$. Its degree-$0$ cohomology category recovers the classical derived category
>
>    $$
>    \mathsf{D}(\mathsf{Mod}(X)) := \mathrm{H}^0(\mathsf{D}_{\mathrm{dg}}(X)) = \mathsf{K}\text{-}\mathsf{Inj}(X) \simeq \mathsf{K}(\mathsf{Mod}(X))[\mathrm{qis}^{-1}],
>    $$
>
>    and for any objects $\mathcal{M}, \mathcal{N} \in \mathsf{D}_{\mathrm{dg}}(X)$, the mapping complex
>
>    $$
>    \operatorname{Hom}^{\bullet}_{\mathsf{D}_{\mathrm{dg}}(X)}(\mathcal{M}, \mathcal{N})
>        = \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}(\mathcal{M}, \mathcal{N})
>    $$
>
>    directly computes the derived mapping complex $\mathbf{R}\!\operatorname{Hom}_X(\mathcal{M}, \mathcal{N})$. For any Grothendieck abelian category $\mathsf{A}$, such as $\mathsf{Mod}(R)$ or $\mathsf{QCoh}(X)$, we similarly define $\mathsf{D}_{\mathrm{dg}}(\mathsf{A}) := \mathsf{Ch}_{\mathrm{dg}}(\mathsf{A})_{K\text{-}\mathrm{inj}}$ and abbreviate $\mathsf{D}_{\mathrm{dg}}(R) := \mathsf{D}_{\mathrm{dg}}(\mathsf{Mod}(R))$.
>
> 2. Let $\mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X) \subset \mathsf{D}_{\mathrm{dg}}(X)$ be the full dg-subcategory of objects with quasi-coherent cohomology:
>
>    $$
>    \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)
>        := \bigl\{\, \mathcal{M} \in \mathsf{D}_{\mathrm{dg}}(X) \;\big|\; \mathcal{H}^n(\mathcal{M}) \in \mathsf{QCoh}(X),\;\forall\, n \in \mathbb{Z} \,\bigr\}.
>    $$
>
>    We further denote by $\mathsf{D}_{\mathrm{dg},\mathrm{qc}}^b(X) \subset \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$, and correspondingly $\mathsf{D}_{\mathrm{dg}}^b(R) \subset \mathsf{D}_{\mathrm{dg}}(R)$, the full dg-subcategory of objects with only finitely many nonzero cohomology sheaves or modules.
>
> 3. A complex $\mathcal{E} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ is called *perfect* if for every point $x \in X$ there exists an open neighborhood $U \subset X$ of $x$ such that $\mathcal{E}|_U$ is equivalent in $\mathsf{D}_{\mathrm{dg}}(U)$ to a bounded complex of finite-rank locally free $\mathcal{O}_U$-modules. In other words, the two are connected by a zigzag of quasi-isomorphisms in $\mathsf{Ch}(\mathsf{Mod}(U))$; equivalently, on a sufficiently small affine open neighborhood $U$, it is equivalent to a bounded complex of finite-rank free $\mathcal{O}_U$-modules. Let $\mathsf{Perf}(X) \subset \mathsf{D}_{\mathrm{dg},\mathrm{qc}}^b(X)$ denote the full dg-subcategory of perfect complexes.

In what follows, whenever an arbitrary complex $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ is regarded as an object of $\mathsf{D}_{\mathrm{dg}}(X)$, we implicitly replace it by its $K$-injective replacement $\mathcal{I}(\mathcal{M})$. The symbol $\simeq$ between complexes or dg-objects denotes quasi-isomorphism, which in $\mathsf{D}_{\mathrm{dg}}(X)$ is the same as chain homotopy equivalence. Functors, equivalences, and adjunctions between dg-categories are understood in the sense of dg-quasi-functors, i.e., in $\mathsf{Hqe}$.

> **Definition 1.11 (Shifts and mapping cones).**
>
> 1. For a complex $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ and $k \in \mathbb{Z}$, its *$k$-th shift* $\mathcal{M}[k] \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ is defined by $(\mathcal{M}[k])^n = \mathcal{M}^{n+k}$ and $d_{\mathcal{M}[k]}^n = (-1)^k d_{\mathcal{M}}^{n+k}$. In particular, $\mathcal{H}^n(\mathcal{M}[1]) = \mathcal{H}^{n+1}(\mathcal{M})$.
>
> 2. For a closed degree-$0$ morphism $f \colon \mathcal{M} \to \mathcal{N}$, its *mapping cone* $\operatorname{Cone}(f) \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ is defined by
>
>    $$
>    \operatorname{Cone}(f)^n = \mathcal{N}^n \oplus \mathcal{M}^{n+1}, \qquad
>        d_{\operatorname{Cone}(f)}^n = \begin{pmatrix} d_{\mathcal{N}}^n & f^{n+1} \\ 0 & -d_{\mathcal{M}}^{n+1} \end{pmatrix}.
>    $$

A direct check gives $d_{\operatorname{Cone}(f)}^2 = 0$. Setting $\iota^n(y) = (y, 0)$ and $\pi^n(y, x) = x$, the maps $\iota \colon \mathcal{N} \to \operatorname{Cone}(f)$ and $\pi \colon \operatorname{Cone}(f) \to \mathcal{M}[1]$ are closed degree-$0$ morphisms forming the canonical sequence

$$
\mathcal{M} \xrightarrow{\;f\;} \mathcal{N} \xrightarrow{\;\iota\;} \operatorname{Cone}(f) \xrightarrow{\;\pi\;} \mathcal{M}[1],
$$

where $\iota \circ f$ is null-homotopic and $0 \to \mathcal{N} \xrightarrow{\iota} \operatorname{Cone}(f) \xrightarrow{\pi} \mathcal{M}[1] \to 0$ is a degreewise split short exact sequence.

> **Proposition 1.12.** A chain map $f \colon \mathcal{M} \to \mathcal{N}$ is a quasi-isomorphism if and only if $\operatorname{Cone}(f)$ is acyclic.

**Proof.** Taking cohomology sheaves of the short exact sequence $0 \to \mathcal{N} \xrightarrow{\iota} \operatorname{Cone}(f) \xrightarrow{\pi} \mathcal{M}[1] \to 0$ yields the long exact sequence

$$
\begin{aligned}
    \cdots &\longrightarrow \mathcal{H}^{n-1}(\operatorname{Cone}(f)) \xrightarrow{\mathcal{H}^{n-1}(\pi)} \mathcal{H}^{n-1}(\mathcal{M}[1]) \xrightarrow{\;\delta^{n-1}\;} \mathcal{H}^n(\mathcal{N}) \\
           &\xrightarrow{\mathcal{H}^n(\iota)} \mathcal{H}^n(\operatorname{Cone}(f)) \xrightarrow{\mathcal{H}^n(\pi)} \mathcal{H}^n(\mathcal{M}[1]) \xrightarrow{\;\delta^n\;} \mathcal{H}^{n+1}(\mathcal{N}) \longrightarrow \cdots
  \end{aligned}
$$

Under the identification $\mathcal{H}^{n-1}(\mathcal{M}[1]) = \mathcal{H}^n(\mathcal{M})$, lift a local cocycle $x \in \ker(d_{\mathcal{M}}^n)$ along $\pi^{n-1}$ to $(0, x) \in \operatorname{Cone}(f)^{n-1}$ and apply the differential: $d_{\operatorname{Cone}(f)}^{n-1}(0, x) = (f^n(x), 0) = \iota^n(f^n(x))$. Hence the connecting homomorphism $\delta^{n-1}$ is precisely $\mathcal{H}^n(f)$, and the long exact sequence becomes

$$
\begin{aligned}
    \cdots &\longrightarrow \mathcal{H}^{n-1}(\operatorname{Cone}(f)) \xrightarrow{\mathcal{H}^{n-1}(\pi)} \mathcal{H}^n(\mathcal{M}) \xrightarrow{\mathcal{H}^n(f)} \mathcal{H}^n(\mathcal{N}) \\
           &\xrightarrow{\mathcal{H}^n(\iota)} \mathcal{H}^n(\operatorname{Cone}(f)) \xrightarrow{\mathcal{H}^n(\pi)} \mathcal{H}^{n+1}(\mathcal{M}) \xrightarrow{\mathcal{H}^{n+1}(f)} \mathcal{H}^{n+1}(\mathcal{N}) \longrightarrow \cdots
  \end{aligned}
$$

If $\mathcal{H}^n(\operatorname{Cone}(f)) = 0$ for all $n \in \mathbb{Z}$, exactness immediately implies that each $\mathcal{H}^n(f)$ is an isomorphism. Conversely, if $\mathcal{H}^n(f)$ is an isomorphism for all $n \in \mathbb{Z}$, then surjectivity of $\mathcal{H}^n(f)$ gives $\mathcal{H}^n(\iota) = 0$ and injectivity of $\mathcal{H}^{n+1}(f)$ gives $\mathcal{H}^n(\pi) = 0$, so $\mathcal{H}^n(\operatorname{Cone}(f)) = \ker(\mathcal{H}^n(\pi)) = \operatorname{im}(\mathcal{H}^n(\iota)) = 0$. $\square$

Since $\mathsf{QCoh}(X) \subset \mathsf{Mod}(X)$ is closed under kernels, cokernels, extensions, and arbitrary direct sums, the long exact sequence of a mapping cone shows that $\mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$ is closed in $\mathsf{D}_{\mathrm{dg}}(X)$ under shifts, mapping cones, and arbitrary homotopy direct sums. The exact inclusion $\mathsf{QCoh}(X) \hookrightarrow \mathsf{Mod}(X)$ preserves quasi-isomorphisms and therefore induces a canonical dg-quasi-functor $\Phi \colon \mathsf{D}_{\mathrm{dg}}(\mathsf{QCoh}(X)) \to \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$.

> **Theorem 1.13 (Bökstedt–Neeman).** For any quasi-compact and semi-separated scheme $X$, the canonical comparison functor $\Phi \colon \mathsf{D}_{\mathrm{dg}}(\mathsf{QCoh}(X)) \xrightarrow{\sim} \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$ is a dg-quasi-equivalence.

> **Remark 1.14.** Bökstedt–Neeman originally stated this result for separated schemes, and the same argument extends directly to quasi-compact and semi-separated schemes; see also [`Tag 09T4`](https://stacks.math.columbia.edu/tag/09T4) in the Stacks Project. The key ingredient is that semi-separatedness ensures the intersection of any two affine open subschemes is affine. Despite this quasi-equivalence, a $K$-injective object in $\mathsf{QCoh}(X)$ need not be $K$-injective in $\mathsf{Mod}(X)$, so it is more convenient to work directly inside $\mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X) \subset \mathsf{D}_{\mathrm{dg}}(X)$, where $K$-injective and $K$-flat replacements and all derived functors on $\mathsf{Mod}(X)$ are available verbatim.

## 2. Derived Functors

All definitions and results in this section hold for arbitrary morphisms of schemes, and indeed of ringed spaces, without requiring the quasi-compact and semi-separated hypothesis.

> **Definition 2.1 (The sheaf $\mathcal{H}\mathit{om}$ complex).** For any complexes $\mathcal{M}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, define the *sheaf $\mathcal{H}\mathit{om}$ complex* $\mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N}) \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ by setting, for every open subset $U \subset X$ and $n \in \mathbb{Z}$,
>
> $$
> \begin{aligned}
>     \mathcal{H}\mathit{om}^n_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})(U)
>     &:= \operatorname{Hom}^n_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(U))}(\mathcal{M}|_U, \mathcal{N}|_U) \\
>     &= \prod_{i \in \mathbb{Z}} \operatorname{Hom}_{\mathsf{Mod}(U)}(\mathcal{M}^i|_U, \mathcal{N}^{i+n}|_U),
>   \end{aligned}
> $$
>
> so that $\mathcal{H}\mathit{om}^n_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N}) = \prod_{i \in \mathbb{Z}} \mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}^i, \mathcal{N}^{i+n})$, with differential given by $(df)^i = d_{\mathcal{N}}^{i+n} \circ f^i - (-1)^n f^{i+1} \circ d_{\mathcal{M}}^i$.

Directly from the definition,

$$
\Gamma\bigl(X, \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})\bigr)
  = \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}(\mathcal{M}, \mathcal{N}).
$$

For any $\mathcal{L}, \mathcal{M}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, setting $\Phi(f)(l)(m) = f(l \otimes m)$ for local sections $l \in \mathcal{L}^p$ and $m \in \mathcal{M}^q$ and checking the signs on differentials yields a natural isomorphism

$$
\mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{L} \otimes_{\mathcal{O}_X} \mathcal{M}, \mathcal{N})
  \xrightarrow{\;\sim\;}
  \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}\bigl(\mathcal{L},\; \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})\bigr). \tag{1}
$$

Taking global sections gives a natural isomorphism of mapping complexes:

$$
\operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}(\mathcal{L} \otimes_{\mathcal{O}_X} \mathcal{M}, \mathcal{N})
  \xrightarrow{\;\sim\;}
  \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}\bigl(\mathcal{L},\; \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})\bigr). \tag{2}
$$

> **Lemma 2.2 (Preservation and closure properties of $K$-injective complexes).** In the dg-categories of complexes $\mathsf{Ch}_{\mathrm{dg}}$, $K$-injective complexes enjoy the following properties:
>
> 1. **Right adjoints to exact left adjoints:** Let $L \colon \mathsf{C} \rightleftarrows \mathsf{D} \colon R$ be an adjoint pair of additive functors between abelian categories. If $L$ is exact, then $R \colon \mathsf{Ch}_{\mathrm{dg}}(\mathsf{D}) \to \mathsf{Ch}_{\mathrm{dg}}(\mathsf{C})$ preserves $K$-injective complexes. In particular:
>
>    - for any open immersion $j \colon U \hookrightarrow X$, the restriction functor $j^* = (-)|_U \colon \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X)) \to \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(U))$ preserves $K$-injective complexes;
>
>    - for any flat morphism $f \colon X \to Y$, the pushforward $f_* \colon \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X)) \to \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$ preserves $K$-injective complexes;
>
>    - for an affine scheme $X = \operatorname{Spec} R$, the global sections functor $\Gamma(X, -) \colon \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X)) \to \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(R))$ preserves $K$-injective complexes.
>
> 2. **Sheaf $\mathcal{H}\mathit{om}$ from a $K$-flat complex:** If $\mathcal{F} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ is $K$-flat and $\mathcal{I} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ is $K$-injective, then $\mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{F}, \mathcal{I}) \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ is $K$-injective.
>
> 3. **Closure properties:** In $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, $K$-injective complexes are closed under shifts, mapping cones, and arbitrary direct products.

**Proof.**

1. For any acyclic complex $A \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{C})$ and any $K$-injective complex $I \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{D})$, exactness of $L$ implies that $L(A)$ is acyclic, so $\operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{C})}(A, R(I)) \cong \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{D})}(L(A), I)$ is acyclic. Thus $R(I)$ is $K$-injective. The three special cases follow from the exact left adjoints given by extension by zero $j_!$, flat pullback $f^*$, and $\widetilde{(-)} \colon \mathsf{Mod}(R) \to \mathsf{Mod}(X)$, respectively.

2. For any acyclic complex $\mathcal{A} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, isomorphism (2) gives

   $$
   \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}\bigl(\mathcal{A},\; \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{F}, \mathcal{I})\bigr)
       \cong \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}(\mathcal{A} \otimes_{\mathcal{O}_X} \mathcal{F},\; \mathcal{I}).
   $$

   Since $\mathcal{F}$ is $K$-flat and $\mathcal{I}$ is $K$-injective, the right-hand side is acyclic; hence $\mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{F}, \mathcal{I})$ is $K$-injective.

3. Closure under shifts is clear. For any closed degree-$0$ morphism $g \colon \mathcal{I}_1 \to \mathcal{I}_2$, the short exact sequence $0 \to \mathcal{I}_2 \to \operatorname{Cone}(g) \to \mathcal{I}_1[1] \to 0$ splits degreewise, so applying $\operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}(\mathcal{A}, -)$ preserves exactness; the long exact sequence in cohomology shows that $\operatorname{Cone}(g)$ is $K$-injective. For any family of $K$-injective complexes $\{\mathcal{I}_\alpha\}$ and any acyclic complex $\mathcal{A} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$,

   $$
   \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}\Bigl(\mathcal{A},\; \prod_\alpha \mathcal{I}_\alpha\Bigr)
       \cong \prod_\alpha \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}(\mathcal{A}, \mathcal{I}_\alpha),
   $$

   so exactness of arbitrary products of abelian groups implies that $\prod_\alpha \mathcal{I}_\alpha$ is $K$-injective.

$\square$

> **Lemma 2.3 (Preservation and closure properties of $K$-flat complexes).** In the dg-categories of complexes $\mathsf{Ch}_{\mathrm{dg}}$, $K$-flat complexes enjoy the following properties:
>
> 1. **Tensor products:** If $\mathcal{F}_1, \mathcal{F}_2 \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ are both $K$-flat, then their tensor product $\mathcal{F}_1 \otimes_{\mathcal{O}_X} \mathcal{F}_2 \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ is also $K$-flat.
>
> 2. **Closure properties:** In $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, $K$-flat complexes are closed under shifts, mapping cones, and arbitrary direct sums.
>
> 3. **Arbitrary pullbacks:** For any morphism of schemes $f \colon X \to Y$, the pullback $f^*$ from $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$ to $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ preserves $K$-flat complexes and preserves quasi-isomorphisms between $K$-flat complexes.

**Proof.**

1. For any acyclic complex $\mathcal{A} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, associativity of the tensor product yields $(\mathcal{F}_1 \otimes_{\mathcal{O}_X} \mathcal{F}_2) \otimes_{\mathcal{O}_X} \mathcal{A} \cong \mathcal{F}_1 \otimes_{\mathcal{O}_X} (\mathcal{F}_2 \otimes_{\mathcal{O}_X} \mathcal{A})$, which is acyclic by the $K$-flatness of $\mathcal{F}_2$ and then of $\mathcal{F}_1$.

2. Closure under shifts is clear. For a closed degree-$0$ morphism $g \colon \mathcal{F}_1 \to \mathcal{F}_2$, the degreewise split short exact sequence $0 \to \mathcal{F}_2 \to \operatorname{Cone}(g) \to \mathcal{F}_1[1] \to 0$ remains exact after tensoring with any acyclic complex $\mathcal{A}$, so the long exact sequence in cohomology shows that $\operatorname{Cone}(g)$ is $K$-flat. For any family of $K$-flat complexes $\{\mathcal{F}_\alpha\}$, the isomorphism $(\bigoplus_\alpha \mathcal{F}_\alpha) \otimes_{\mathcal{O}_X} \mathcal{A} \cong \bigoplus_\alpha (\mathcal{F}_\alpha \otimes_{\mathcal{O}_X} \mathcal{A})$ and exactness of arbitrary direct sums in $\mathsf{Mod}(X)$ show that $\bigoplus_\alpha \mathcal{F}_\alpha$ is $K$-flat.

3. Let $\mathcal{F} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$ be $K$-flat. For any point $y \in Y$ and any acyclic complex $B \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(\mathcal{O}_{Y,y}))$, let $i_{y,*} B \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$ be the skyscraper complex at $y$, taking value $B$ on open sets containing $y$ and $0$ otherwise. Its stalk is $B$ at every $z \in \overline{\{y\}}$ and $0$ elsewhere, so it is acyclic. Hence $\mathcal{F} \otimes_{\mathcal{O}_Y} i_{y,*} B$ is acyclic, and taking stalks at $y$ gives that $\mathcal{F}_y \otimes_{\mathcal{O}_{Y,y}} B \cong (\mathcal{F} \otimes_{\mathcal{O}_Y} i_{y,*} B)_y$ is acyclic. Thus $\mathcal{F}_y$ is $K$-flat in $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(\mathcal{O}_{Y,y}))$. Consequently, for any acyclic complex $\mathcal{A} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ and any point $x \in X$, setting $y = f(x)$, the stalk

   $$
   (f^*\mathcal{F} \otimes_{\mathcal{O}_X} \mathcal{A})_x
       \cong (\mathcal{F}_y \otimes_{\mathcal{O}_{Y,y}} \mathcal{O}_{X,x}) \otimes_{\mathcal{O}_{X,x}} \mathcal{A}_x
       \cong \mathcal{F}_y \otimes_{\mathcal{O}_{Y,y}} \mathcal{A}_x
   $$

   is acyclic, so $f^*\mathcal{F} \otimes_{\mathcal{O}_X} \mathcal{A}$ is acyclic and $f^*\mathcal{F}$ is $K$-flat.

   Suppose furthermore that $\mathcal{F}$ is both $K$-flat and acyclic. For any $x \in X$, set $y = f(x)$ and choose a free resolution $P \xrightarrow{\sim} \mathcal{O}_{X,x}$ of $\mathcal{O}_{X,x}$ over $\mathcal{O}_{Y,y}$. By Remark 1.7(3), $P$ is $K$-flat, so we obtain a quasi-isomorphism $\mathcal{F}_y \otimes_{\mathcal{O}_{Y,y}} P \xrightarrow{\sim} \mathcal{F}_y \otimes_{\mathcal{O}_{Y,y}} \mathcal{O}_{X,x} \cong (f^*\mathcal{F})_x$. The left-hand side is acyclic, so $f^*\mathcal{F}$ is acyclic. Finally, for a quasi-isomorphism $g \colon \mathcal{F}_1 \xrightarrow{\sim} \mathcal{F}_2$ between $K$-flat complexes, part (2) implies that $\operatorname{Cone}(g)$ is both $K$-flat and acyclic, so $\operatorname{Cone}(f^*g) \cong f^*(\operatorname{Cone}(g))$ is acyclic, and Proposition 1.12 shows that $f^*g$ is a quasi-isomorphism.

$\square$

> **Definition 2.4 (Derived functors).** Let $f \colon X \to Y$ be a morphism of schemes. Using the functorial $K$-injective replacement $\mathcal{M} \xrightarrow{\sim} \mathcal{I}(\mathcal{M})$ and $K$-flat replacement $\mathcal{F}(\mathcal{M}) \xrightarrow{\sim} \mathcal{M}$ fixed in Theorem 1.8, we define the following derived functors on objects of $\mathsf{Ch}_{\mathrm{dg}}$:
>
> 1. **Derived mapping complex and derived sheaf $\mathcal{H}\mathit{om}$:** For any $\mathcal{M}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, define
>
>    $$
>    \begin{aligned}
>    \mathbf{R}\!\operatorname{Hom}_X(\mathcal{M}, \mathcal{N})
>        &:= \operatorname{Hom}^{\bullet}_{\mathsf{D}_{\mathrm{dg}}(X)}\bigl(\mathcal{I}(\mathcal{M}),\; \mathcal{I}(\mathcal{N})\bigr)
>         \simeq \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}\bigl(\mathcal{M},\; \mathcal{I}(\mathcal{N})\bigr), \\
>        \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})
>        &:= \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}\bigl(\mathcal{M},\; \mathcal{I}(\mathcal{N})\bigr) \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X)).
>    \end{aligned}
>    $$
>
> 2. **Derived tensor product:** For any $\mathcal{M}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, define
>
>    $$
>    \mathcal{M} \otimes^{\mathbf{L}}_{\mathcal{O}_X} \mathcal{N}
>        := \mathcal{F}(\mathcal{M}) \otimes_{\mathcal{O}_X} \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X)).
>    $$
>
> 3. **Derived pushforward and derived global sections:** For any $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, define
>
>    $$
>    \mathbf{R}f_*(\mathcal{M}) := f_*\bigl(\mathcal{I}(\mathcal{M})\bigr) \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y)), \qquad
>        \mathbf{R}\Gamma(X, \mathcal{M}) := \Gamma\bigl(X, \mathcal{I}(\mathcal{M})\bigr) \in \mathsf{Ch}_{\mathrm{dg}}(\mathbb{Z}).
>    $$
>
>    When $X = \operatorname{Spec} R$, the complex $\mathbf{R}\Gamma(X, \mathcal{M})$ takes values in $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(R))$, and in fact lands directly in $\mathsf{D}_{\mathrm{dg}}(R)$ by Lemma 2.2(1). For a single sheaf $\mathcal{F} \in \mathsf{Mod}(X)$, we denote its sheaf cohomology groups by $\mathrm{H}^p(X, \mathcal{F}) := \mathrm{H}^p(\mathbf{R}\Gamma(X, \mathcal{F}))$.
>
> 4. **Derived pullback:** For any $\mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$, define
>
>    $$
>    \mathbf{L}f^*(\mathcal{N}) := f^*\bigl(\mathcal{F}(\mathcal{N})\bigr) \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X)).
>    $$

We now verify that these definitions are well-defined up to quasi-isomorphism and satisfy the basic compatibility properties, ensuring that they descend cleanly to $\mathsf{D}_{\mathrm{dg}}$.

> **Lemma 2.5 (Well-definedness and compatibilities of derived functors).** Let $f \colon X \to Y$ be a morphism of schemes.
>
> 1. **Preservation of quasi-isomorphisms:** Every derived functor in Definition 2.4 sends quasi-isomorphisms to quasi-isomorphisms in each variable, and hence is independent of the choice of replacements up to quasi-isomorphism.
>
> 2. **$K$-injective model and global sections of $\mathbf{R}\!\mathcal{H}\mathit{om}$:** For any $\mathcal{M}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, the natural map
>
>    $$
>    \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})
>        = \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}\bigl(\mathcal{M}, \mathcal{I}(\mathcal{N})\bigr)
>        \xrightarrow{\;\sim\;}
>        \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}\bigl(\mathcal{F}(\mathcal{M}), \mathcal{I}(\mathcal{N})\bigr)
>    $$
>
>    is a quasi-isomorphism, and the right-hand side is $K$-injective. Taking global sections gives a natural quasi-isomorphism
>
>    $$
>    \mathbf{R}\Gamma\bigl(X, \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})\bigr)
>        \simeq \mathbf{R}\!\operatorname{Hom}_X(\mathcal{M}, \mathcal{N}).
>    $$
>
> 3. **Symmetry, associativity, and pullback compatibility of $\otimes^{\mathbf{L}}$:** For any complexes $\mathcal{M}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, there is a natural roof of quasi-isomorphisms
>
>    $$
>    \mathcal{F}(\mathcal{M}) \otimes_{\mathcal{O}_X} \mathcal{N}
>        \xleftarrow{\;\sim\;}
>        \mathcal{F}(\mathcal{M}) \otimes_{\mathcal{O}_X} \mathcal{F}(\mathcal{N})
>        \xrightarrow{\;\sim\;}
>        \mathcal{M} \otimes_{\mathcal{O}_X} \mathcal{F}(\mathcal{N}),
>    $$
>
>    so the derived tensor product is symmetric and associative. Moreover, for any $\mathcal{K}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$, there is a natural quasi-isomorphism
>
>    $$
>    \mathbf{L}f^*\bigl(\mathcal{K} \otimes^{\mathbf{L}}_{\mathcal{O}_Y} \mathcal{N}\bigr)
>        \simeq \mathbf{L}f^*(\mathcal{K}) \otimes^{\mathbf{L}}_{\mathcal{O}_X} \mathbf{L}f^*(\mathcal{N}). \tag{3}
>    $$
>
> 4. **Composition of $\mathbf{L}f^*$ and compatibility of $\mathbf{R}f_*$ with open restriction:** For composable morphisms $X \xrightarrow{f} Y \xrightarrow{g} Z$, we have $\mathbf{L}(g \circ f)^* \simeq \mathbf{L}f^* \circ \mathbf{L}g^*$. For any open immersion $j \colon V \hookrightarrow Y$, letting $f_V \colon f^{-1}(V) \to V$ be the restriction of $f$, there is a natural quasi-isomorphism $(\mathbf{R}f_*\mathcal{M})|_V \simeq \mathbf{R}f_{V,*}(\mathcal{M}|_{f^{-1}(V)})$ for every $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$.

**Proof.**

1. If $\mathcal{M} \xrightarrow{\sim} \mathcal{M}'$ is a quasi-isomorphism, then $\mathcal{M}|_U \xrightarrow{\sim} \mathcal{M}'|_U$ is still a quasi-isomorphism for every open subset $U \subset X$. By Lemma 2.2(1), $\mathcal{I}(\mathcal{N})|_U$ is $K$-injective on $U$, so

   $$
   \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}\bigl(\mathcal{M}', \mathcal{I}(\mathcal{N})\bigr)(U)
       \longrightarrow
       \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}\bigl(\mathcal{M}, \mathcal{I}(\mathcal{N})\bigr)(U)
   $$

   is a quasi-isomorphism for every open $U$. In particular, setting $U = X$ shows that $\mathbf{R}\!\operatorname{Hom}_X$ preserves quasi-isomorphisms in its first variable, and it induces a quasi-isomorphism of complexes of sheaves. If $\mathcal{N} \xrightarrow{\sim} \mathcal{N}'$ is a quasi-isomorphism, then $\mathcal{I}(\mathcal{N}) \xrightarrow{\sim} \mathcal{I}(\mathcal{N}')$ is a quasi-isomorphism between $K$-injective complexes and hence a chain homotopy equivalence; applying the additive functors $\operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}(\mathcal{M}, -)$, $\mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{M}, -)$, $f_*$, and $\Gamma(X, -)$ preserves chain homotopy equivalences, so $\mathbf{R}\!\operatorname{Hom}_X$, $\mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}$, $\mathbf{R}f_*$, and $\mathbf{R}\Gamma$ all preserve quasi-isomorphisms. For $\otimes^{\mathbf{L}}_{\mathcal{O}_X}$ and $\mathbf{L}f^*$, preservation of quasi-isomorphisms follows directly from the definition of $K$-flatness, the roof in (3) below, and Lemma 2.3(3).

2. By (1), $\mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{I}(\mathcal{N})) \to \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{F}(\mathcal{M}), \mathcal{I}(\mathcal{N}))$ is a quasi-isomorphism, and the right-hand side is $K$-injective by Lemma 2.2(2). Thus we obtain a chain of natural quasi-isomorphisms:

   $$
   \begin{aligned}
         \mathbf{R}\Gamma\bigl(X, \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})\bigr)
         &\simeq \Gamma\Bigl(X, \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}\bigl(\mathcal{F}(\mathcal{M}), \mathcal{I}(\mathcal{N})\bigr)\Bigr) \\
         &= \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}\bigl(\mathcal{F}(\mathcal{M}), \mathcal{I}(\mathcal{N})\bigr) \\
         &\xleftarrow{\;\sim\;} \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}\bigl(\mathcal{M}, \mathcal{I}(\mathcal{N})\bigr)
         \simeq \mathbf{R}\!\operatorname{Hom}_X(\mathcal{M}, \mathcal{N}).
       \end{aligned}
   $$

3. The roof of quasi-isomorphisms follows immediately from the $K$-flatness of $\mathcal{F}(\mathcal{M})$ and $\mathcal{F}(\mathcal{N})$. For $\mathcal{K}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$, Lemma 2.3(1) implies that $\mathcal{F}(\mathcal{K}) \otimes_{\mathcal{O}_Y} \mathcal{F}(\mathcal{N})$ is $K$-flat on $Y$, and Lemma 2.3(3) implies that $f^*\mathcal{F}(\mathcal{K})$ is $K$-flat on $X$. Hence

   $$
   \begin{aligned}
         \mathbf{L}f^*\bigl(\mathcal{K} \otimes^{\mathbf{L}}_{\mathcal{O}_Y} \mathcal{N}\bigr)
         &\simeq f^*\bigl(\mathcal{F}(\mathcal{K}) \otimes_{\mathcal{O}_Y} \mathcal{F}(\mathcal{N})\bigr) \\
         &\cong f^*\mathcal{F}(\mathcal{K}) \otimes_{\mathcal{O}_X} f^*\mathcal{F}(\mathcal{N})
          \simeq \mathbf{L}f^*(\mathcal{K}) \otimes^{\mathbf{L}}_{\mathcal{O}_X} \mathbf{L}f^*(\mathcal{N}).
       \end{aligned}
   $$

4. For $\mathcal{L} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Z))$, Lemma 2.3(3) shows that $g^*\mathcal{F}(\mathcal{L})$ is $K$-flat on $Y$, so

   $$
   \mathbf{L}f^*(\mathbf{L}g^*\mathcal{L})
       \simeq f^*\bigl(g^*\mathcal{F}(\mathcal{L})\bigr)
       \cong (g \circ f)^*\mathcal{F}(\mathcal{L})
       = \mathbf{L}(g \circ f)^*\mathcal{L}.
   $$

   For an open immersion $j \colon V \hookrightarrow Y$, Lemma 2.2(1) implies that $\mathcal{I}(\mathcal{M})|_{f^{-1}(V)}$ remains $K$-injective on $f^{-1}(V)$, and therefore

   $$
   (\mathbf{R}f_*\mathcal{M})|_V
       = (f_*\mathcal{I}(\mathcal{M}))|_V
       = f_{V,*}\bigl(\mathcal{I}(\mathcal{M})|_{f^{-1}(V)}\bigr)
       \simeq \mathbf{R}f_{V,*}\bigl(\mathcal{M}|_{f^{-1}(V)}\bigr).
   $$

$\square$

> **Proposition 2.6 (Fundamental adjunctions).** Let $f \colon X \to Y$ be a morphism of schemes. The derived functors above satisfy the following three fundamental dg-adjunctions:
>
> 1. **Tensor–$\mathcal{H}\mathit{om}$ adjunction:** For any $\mathcal{L}, \mathcal{M}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, there are natural quasi-isomorphisms of mapping complexes and of complexes of sheaves:
>
>    $$
>    \begin{aligned}
>    \mathbf{R}\!\operatorname{Hom}_X\bigl(\mathcal{L} \otimes^{\mathbf{L}}_{\mathcal{O}_X} \mathcal{M},\; \mathcal{N}\bigr)
>        &\simeq \mathbf{R}\!\operatorname{Hom}_X\bigl(\mathcal{L},\; \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})\bigr), \\
>        \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}\bigl(\mathcal{L} \otimes^{\mathbf{L}}_{\mathcal{O}_X} \mathcal{M},\; \mathcal{N}\bigr)
>        &\simeq \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}\bigl(\mathcal{L},\; \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})\bigr).
>    \end{aligned}
>    $$
>
> 2. **Pullback–pushforward adjunction:** For any $\mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$ and $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, there is a natural quasi-isomorphism of mapping complexes:
>
>    $$
>    \mathbf{R}\!\operatorname{Hom}_X\bigl(\mathbf{L}f^*\mathcal{N},\; \mathcal{M}\bigr)
>        \simeq \mathbf{R}\!\operatorname{Hom}_Y\bigl(\mathcal{N},\; \mathbf{R}f_*\mathcal{M}\bigr).
>    $$
>
> 3. **Sheafified pullback–pushforward adjunction:** For any $\mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$ and $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, there is a natural quasi-isomorphism:
>
>    $$
>    \mathbf{R}f_* \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}\bigl(\mathbf{L}f^*\mathcal{N},\; \mathcal{M}\bigr)
>        \simeq \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_Y}\bigl(\mathcal{N},\; \mathbf{R}f_*\mathcal{M}\bigr).
>    $$

**Proof.**

1. By Lemma 2.5(2), $\mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{F}(\mathcal{M}), \mathcal{I}(\mathcal{N}))$ is a $K$-injective model for $\mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})$, while $\mathcal{L} \otimes_{\mathcal{O}_X} \mathcal{F}(\mathcal{M}) \simeq \mathcal{L} \otimes^{\mathbf{L}}_{\mathcal{O}_X} \mathcal{M}$. Applying isomorphism (1) yields the sheafified quasi-isomorphism:

   $$
   \begin{aligned}
         \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}\bigl(\mathcal{L} \otimes^{\mathbf{L}}_{\mathcal{O}_X} \mathcal{M},\; \mathcal{N}\bigr)
         &\simeq \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}\bigl(\mathcal{L} \otimes_{\mathcal{O}_X} \mathcal{F}(\mathcal{M}),\; \mathcal{I}(\mathcal{N})\bigr) \\
         &\cong \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}\bigl(\mathcal{L},\; \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{F}(\mathcal{M}), \mathcal{I}(\mathcal{N}))\bigr) \\
         &\simeq \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}\bigl(\mathcal{L},\; \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})\bigr).
       \end{aligned}
   $$

   Similarly, applying (2) and using the $K$-injectivity of $\mathcal{I}(\mathcal{N})$ and $\mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{F}(\mathcal{M}), \mathcal{I}(\mathcal{N}))$ yields the quasi-isomorphism of mapping complexes:

   $$
   \begin{aligned}
         \mathbf{R}\!\operatorname{Hom}_X\bigl(\mathcal{L} \otimes^{\mathbf{L}}_{\mathcal{O}_X} \mathcal{M},\; \mathcal{N}\bigr)
         &\simeq \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}\bigl(\mathcal{L} \otimes_{\mathcal{O}_X} \mathcal{F}(\mathcal{M}),\; \mathcal{I}(\mathcal{N})\bigr) \\
         &\cong \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}\bigl(\mathcal{L},\; \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{F}(\mathcal{M}), \mathcal{I}(\mathcal{N}))\bigr) \\
         &\simeq \mathbf{R}\!\operatorname{Hom}_X\bigl(\mathcal{L},\; \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})\bigr).
       \end{aligned}
   $$

2. Let $\alpha_{\mathcal{N}} \colon \mathcal{F}_Y(\mathcal{N}) \xrightarrow{\sim} \mathcal{N}$ be the functorial $K$-flat replacement on $Y$, let $\beta_{\mathcal{M}} \colon \mathcal{M} \xrightarrow{\sim} \mathcal{I}_X(\mathcal{M})$ be the functorial $K$-injective replacement on $X$, and choose a $K$-injective replacement $\gamma \colon f_*\mathcal{I}_X(\mathcal{M}) \xrightarrow{\sim} \mathcal{J}$ on $Y$, so that $\mathcal{J}$ models $\mathbf{R}f_*\mathcal{M}$. Consider the explicit chain map

   $$
   \begin{aligned}
         \Phi_{\mathcal{N}, \mathcal{M}} \colon
         \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}\bigl(f^*\mathcal{F}_Y(\mathcal{N}),\; \mathcal{I}_X(\mathcal{M})\bigr)
         &\xrightarrow{\;\cong\;} \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))}\bigl(\mathcal{F}_Y(\mathcal{N}),\; f_*\mathcal{I}_X(\mathcal{M})\bigr) \\
         &\xrightarrow{\;\gamma_*\;} \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))}\bigl(\mathcal{F}_Y(\mathcal{N}),\; \mathcal{J}\bigr),
       \end{aligned}
   $$

   whose left- and right-hand sides model $\mathbf{R}\!\operatorname{Hom}_X(\mathbf{L}f^*\mathcal{N}, \mathcal{M})$ and $\mathbf{R}\!\operatorname{Hom}_Y(\mathcal{N}, \mathbf{R}f_*\mathcal{M})$, respectively. For every $n \in \mathbb{Z}$, both $\mathcal{I}_X(\mathcal{M})[n]$ and $\mathcal{I}_X(\mathcal{M}[n])$ are $K$-injective replacements of $\mathcal{M}[n]$ and hence chain homotopy equivalent in $\mathsf{K}(\mathsf{Mod}(X))$, while $\mathcal{J}[n]$ is a $K$-injective replacement of $f_*(\mathcal{I}_X(\mathcal{M})[n])$. By shifting, it suffices to prove that $\mathrm{H}^0(\Phi_{\mathcal{N}, \mathcal{M}})$ is a bijection for all $\mathcal{N}, \mathcal{M}$.

   Let $u \colon \mathrm{id} \Rightarrow f_* f^*$ and $c \colon f^* f_* \Rightarrow \mathrm{id}$ denote the unit and counit of the ordinary adjunction $f^* \dashv f_*$. In $\mathrm{H}^0(\mathsf{D}_{\mathrm{dg}})$, define the derived unit and counit

   $$
   \eta_{\mathcal{N}} := f_*(\beta_{f^*\mathcal{F}_Y(\mathcal{N})}) \circ u_{\mathcal{F}_Y(\mathcal{N})} \circ \alpha_{\mathcal{N}}^{-1}, \qquad
       \varepsilon_{\mathcal{M}} := \beta_{\mathcal{M}}^{-1} \circ c_{\mathcal{I}_X(\mathcal{M})} \circ f^*(\alpha_{f_*\mathcal{I}_X(\mathcal{M})}),
   $$

   giving morphisms $\eta_{\mathcal{N}} \colon \mathcal{N} \to \mathbf{R}f_*\mathbf{L}f^*\mathcal{N}$ and $\varepsilon_{\mathcal{M}} \colon \mathbf{L}f^*\mathbf{R}f_*\mathcal{M} \to \mathcal{M}$. We check both triangle identities:

   - Replacing $\mathcal{N}$ by $\mathcal{F}_Y(\mathcal{N})$, we may assume that $\mathcal{N}$ is already $K$-flat. Set $\mathcal{P} := f^*\mathcal{N}$, $\mathcal{J}_X := \mathcal{I}_X(\mathcal{P})$, and $\tilde{\eta}_{\mathcal{N}} := f_*(\beta_{\mathcal{P}}) \circ u_{\mathcal{N}} \colon \mathcal{N} \to f_*\mathcal{J}_X = \mathbf{R}f_*\mathcal{P}$. By naturality of $\beta$ and $u$, in $\mathrm{H}^0(\mathsf{D}_{\mathrm{dg}}(Y))$ we have

      $$
      \tilde{\eta}_{\mathcal{N}}
            = f_*\mathcal{I}_X\bigl(f^*(\alpha_{\mathcal{N}})\bigr) \circ f_*(\beta_{f^*\mathcal{F}_Y(\mathcal{N})}) \circ u_{\mathcal{F}_Y(\mathcal{N})} \circ \alpha_{\mathcal{N}}^{-1}
            = \mathbf{R}f_*\bigl(f^*(\alpha_{\mathcal{N}})\bigr) \circ \eta_{\mathcal{N}}.
      $$

      By Lemma 2.3(3), $f^*(\alpha_{\mathcal{N}}) \colon \mathbf{L}f^*\mathcal{N} \xrightarrow{\sim} \mathcal{P}$ is a quasi-isomorphism and hence an isomorphism in $\mathrm{H}^0(\mathsf{D}_{\mathrm{dg}}(X))$. By naturality of $\alpha$ and $c$ together with the ordinary triangle identity $c_{\mathcal{P}} \circ f^*(u_{\mathcal{N}}) = \mathrm{id}_{\mathcal{P}}$,

      $$
      \begin{aligned}
              c_{\mathcal{J}_X} \circ f^*(\alpha_{f_*\mathcal{J}_X}) \circ f^*\mathcal{F}_Y(\tilde{\eta}_{\mathcal{N}})
              &= c_{\mathcal{J}_X} \circ f^* f_*(\beta_{\mathcal{P}}) \circ f^*(u_{\mathcal{N}}) \circ f^*(\alpha_{\mathcal{N}}) \\
              &= \beta_{\mathcal{P}} \circ c_{\mathcal{P}} \circ f^*(u_{\mathcal{N}}) \circ f^*(\alpha_{\mathcal{N}})
               = \beta_{\mathcal{P}} \circ f^*(\alpha_{\mathcal{N}}).
            \end{aligned}
      $$

      Composing on the left with $\beta_{\mathcal{P}}^{-1}$ in $\mathrm{H}^0(\mathsf{D}_{\mathrm{dg}}(X))$ gives $\varepsilon_{\mathcal{P}} \circ \mathbf{L}f^*\mathbf{R}f_*(f^*(\alpha_{\mathcal{N}})) \circ \mathbf{L}f^*(\eta_{\mathcal{N}}) = f^*(\alpha_{\mathcal{N}})$. By naturality of $\varepsilon$ along the isomorphism $f^*(\alpha_{\mathcal{N}}) \colon \mathbf{L}f^*\mathcal{N} \xrightarrow{\sim} \mathcal{P}$, we have $\varepsilon_{\mathcal{P}} \circ \mathbf{L}f^*\mathbf{R}f_*(f^*(\alpha_{\mathcal{N}})) = f^*(\alpha_{\mathcal{N}}) \circ \varepsilon_{\mathbf{L}f^*\mathcal{N}}$, and cancelling $f^*(\alpha_{\mathcal{N}})$ on the left gives $\varepsilon_{\mathbf{L}f^*\mathcal{N}} \circ \mathbf{L}f^*(\eta_{\mathcal{N}}) = \mathrm{id}_{\mathbf{L}f^*\mathcal{N}}$.

   - Replacing $\mathcal{M}$ by $\mathcal{I}_X(\mathcal{M})$, we may assume that $\mathcal{M} = \mathcal{I}$ is already $K$-injective. Set $\mathcal{Q} := \mathcal{F}_Y(f_*\mathcal{I})$, $\alpha := \alpha_{f_*\mathcal{I}}$, and $\tilde{\varepsilon}_{\mathcal{I}} := c_{\mathcal{I}} \circ f^*(\alpha) \colon \mathbf{L}f^*(f_*\mathcal{I}) \to \mathcal{I}$. Since $\beta_{\mathcal{I}}$ is a chain homotopy equivalence, $f_*(\beta_{\mathcal{I}}) \colon f_*\mathcal{I} \xrightarrow{\sim} \mathbf{R}f_*\mathcal{I}$ is a quasi-isomorphism and hence an isomorphism in $\mathrm{H}^0(\mathsf{D}_{\mathrm{dg}}(Y))$. By naturality of $\alpha$ and $c$, in $\mathrm{H}^0(\mathsf{D}_{\mathrm{dg}}(X))$ we have

      $$
      \tilde{\varepsilon}_{\mathcal{I}}
            = \beta_{\mathcal{I}}^{-1} \circ c_{\mathcal{I}_X(\mathcal{I})} \circ f^*(\alpha_{f_*\mathcal{I}_X(\mathcal{I})}) \circ f^*\mathcal{F}_Y\bigl(f_*(\beta_{\mathcal{I}})\bigr)
            = \varepsilon_{\mathcal{I}} \circ \mathbf{L}f^*\bigl(f_*(\beta_{\mathcal{I}})\bigr).
      $$

      By naturality of $\beta$ and $u$ together with the ordinary triangle identity $f_*(c_{\mathcal{I}}) \circ u_{f_*\mathcal{I}} = \mathrm{id}_{f_*\mathcal{I}}$,

      $$
      f_*\mathcal{I}_X(\tilde{\varepsilon}_{\mathcal{I}}) \circ f_*(\beta_{f^*\mathcal{Q}}) \circ u_{\mathcal{Q}}
            = f_*(\beta_{\mathcal{I}}) \circ f_*(c_{\mathcal{I}}) \circ u_{f_*\mathcal{I}} \circ \alpha
            = f_*(\beta_{\mathcal{I}}) \circ \alpha.
      $$

      Composing on the right with $\alpha^{-1}$ in $\mathrm{H}^0(\mathsf{D}_{\mathrm{dg}}(Y))$ yields $\mathbf{R}f_*(\varepsilon_{\mathcal{I}}) \circ \mathbf{R}f_*\mathbf{L}f^*(f_*(\beta_{\mathcal{I}})) \circ \eta_{f_*\mathcal{I}} = f_*(\beta_{\mathcal{I}})$. By naturality of $\eta$ along the isomorphism $f_*(\beta_{\mathcal{I}}) \colon f_*\mathcal{I} \xrightarrow{\sim} \mathbf{R}f_*\mathcal{I}$, we have $\mathbf{R}f_*\mathbf{L}f^*(f_*(\beta_{\mathcal{I}})) \circ \eta_{f_*\mathcal{I}} = \eta_{\mathbf{R}f_*\mathcal{I}} \circ f_*(\beta_{\mathcal{I}})$, and cancelling $f_*(\beta_{\mathcal{I}})$ on the right gives $\mathbf{R}f_*(\varepsilon_{\mathcal{I}}) \circ \eta_{\mathbf{R}f_*\mathcal{I}} = \mathrm{id}_{\mathbf{R}f_*\mathcal{I}}$.

   Under the canonical identifications induced by $\alpha_{\mathcal{N}}, \beta_{\mathcal{M}}, \gamma$, the map $\mathrm{H}^0(\Phi_{\mathcal{N}, \mathcal{M}})$ coincides with the adjunction bijection $g \mapsto \mathbf{R}f_*(g) \circ \eta_{\mathcal{N}}$. Thus $\Phi_{\mathcal{N}, \mathcal{M}}$ induces an isomorphism in every cohomological degree, yielding the desired natural quasi-isomorphism of mapping complexes.

3. Retaining the notation of (2), Lemmas 2.3(3) and 2.2(2) imply that $\mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(f^*\mathcal{F}_Y(\mathcal{N}), \mathcal{I}_X(\mathcal{M}))$ is a $K$-injective model for $\mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathbf{L}f^*\mathcal{N}, \mathcal{M})$, while $\mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_Y}(\mathcal{F}_Y(\mathcal{N}), \mathcal{J})$ is a $K$-injective model for $\mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_Y}(\mathcal{N}, \mathbf{R}f_*\mathcal{M})$. Consider the explicit chain map in $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$:

   $$
   \begin{aligned}
         f_*\mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}\bigl(f^*\mathcal{F}_Y(\mathcal{N}),\; \mathcal{I}_X(\mathcal{M})\bigr)
         &\xrightarrow{\;\cong\;} \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_Y}\bigl(\mathcal{F}_Y(\mathcal{N}),\; f_*\mathcal{I}_X(\mathcal{M})\bigr) \\
         &\xrightarrow{\;\gamma_*\;} \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_Y}\bigl(\mathcal{F}_Y(\mathcal{N}),\; \mathcal{J}\bigr),
       \end{aligned}
   $$

   where the first isomorphism comes from applying the ordinary adjunction $f_V^* \dashv f_{V,*}$ to the restricted morphism $f_V \colon f^{-1}(V) \to V$ on each open subset $V \subset Y$. For every open $V \subset Y$, Lemmas 2.3(3) and 2.2(1) ensure that the restrictions $\mathcal{F}_Y(\mathcal{N})|_V$, $\mathcal{I}_X(\mathcal{M})|_{f^{-1}(V)}$, and $\mathcal{J}|_V$ remain $K$-flat and $K$-injective replacements, respectively, so taking sections over $V$ reproduces the quasi-isomorphism $\Phi$ of (2) for $f_V$. Hence the chain map induces a quasi-isomorphism on every open subset, and is therefore a quasi-isomorphism in $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$:

   $$
   \mathbf{R}f_* \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}\bigl(\mathbf{L}f^*\mathcal{N},\; \mathcal{M}\bigr)
       \simeq \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_Y}\bigl(\mathcal{N},\; \mathbf{R}f_*\mathcal{M}\bigr).
   $$

$\square$

> **Remark 2.7.** From the adjunction in Proposition 2.6(2) and the composition law $\mathbf{L}(g \circ f)^* \simeq \mathbf{L}f^* \circ \mathbf{L}g^*$ of Lemma 2.5(4), it follows immediately that derived pushforward also respects composition: for composable morphisms $X \xrightarrow{f} Y \xrightarrow{g} Z$, we have $\mathbf{R}(g \circ f)_* \simeq \mathbf{R}g_* \circ \mathbf{R}f_*$. In particular, taking $\mathcal{N} = \mathcal{O}_Y$ in Proposition 2.6(2) gives, for any $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$,
>
> $$
> \mathbf{R}\Gamma(X, \mathcal{M})
>   \simeq \mathbf{R}\!\operatorname{Hom}_X(\mathcal{O}_X, \mathcal{M})
>   \simeq \mathbf{R}\!\operatorname{Hom}_X(\mathbf{L}f^*\mathcal{O}_Y, \mathcal{M})
>   \simeq \mathbf{R}\!\operatorname{Hom}_Y(\mathcal{O}_Y, \mathbf{R}f_*\mathcal{M})
>   \simeq \mathbf{R}\Gamma(Y, \mathbf{R}f_*\mathcal{M}).
> $$

Finally, we record the projection formula between derived pushforward and derived tensor product for perfect complexes. Given a morphism $f \colon X \to Y$ and complexes $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ and $\mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$, combining the counit $\varepsilon_{\mathcal{M}} \colon \mathbf{L}f^*(\mathbf{R}f_*\mathcal{M}) \to \mathcal{M}$ of $\mathbf{L}f^* \dashv \mathbf{R}f_*$ with the monoidal compatibility (3) yields a morphism

$$
\mathbf{L}f^*\bigl(\mathbf{R}f_*\mathcal{M} \otimes^{\mathbf{L}}_{\mathcal{O}_Y} \mathcal{N}\bigr)
  \simeq \mathbf{L}f^*(\mathbf{R}f_*\mathcal{M}) \otimes^{\mathbf{L}}_{\mathcal{O}_X} \mathbf{L}f^*\mathcal{N}
  \xrightarrow{\;\varepsilon_{\mathcal{M}} \otimes \mathrm{id}\;}
  \mathcal{M} \otimes^{\mathbf{L}}_{\mathcal{O}_X} \mathbf{L}f^*\mathcal{N}.
$$

Applying the adjunction $\mathbf{L}f^* \dashv \mathbf{R}f_*$ of Proposition 2.6(2), this canonically induces the *projection morphism* in $\mathsf{D}_{\mathrm{dg}}(Y)$:

$$
\pi_{\mathcal{M}, \mathcal{N}} \colon
  \mathbf{R}f_*\mathcal{M} \otimes^{\mathbf{L}}_{\mathcal{O}_Y} \mathcal{N}
  \longrightarrow
  \mathbf{R}f_*\bigl(\mathcal{M} \otimes^{\mathbf{L}}_{\mathcal{O}_X} \mathbf{L}f^*\mathcal{N}\bigr).
$$

> **Proposition 2.8 (Projection formula).** Let $f \colon X \to Y$ be a morphism. For any $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ and any perfect complex $\mathcal{N} \in \mathsf{Perf}(Y)$, the projection morphism
>
> $$
> \pi_{\mathcal{M}, \mathcal{N}} \colon
>   \mathbf{R}f_*\mathcal{M} \otimes^{\mathbf{L}}_{\mathcal{O}_Y} \mathcal{N}
>   \xrightarrow{\;\sim\;}
>   \mathbf{R}f_*\bigl(\mathcal{M} \otimes^{\mathbf{L}}_{\mathcal{O}_X} \mathbf{L}f^*\mathcal{N}\bigr)
> $$
>
> is a quasi-isomorphism in $\mathsf{D}_{\mathrm{dg}}(Y)$.

**Proof.** See [`Tag 0B54`](https://stacks.math.columbia.edu/tag/0B54), and also [`Tag 0B53`](https://stacks.math.columbia.edu/tag/0B53), in the Stacks Project. $\square$

## 3. Spectral Sequences

We assume familiarity with the basic framework of cohomological spectral sequences and their convergence. In particular, let $(K^{\bullet,\bullet}, d_h, d_v)$ be a double complex in an abelian category whose horizontal and vertical differentials $d_h \colon K^{p,q} \to K^{p+1,q}$ and $d_v \colon K^{p,q} \to K^{p,q+1}$ satisfy $d_h^2 = d_v^2 = 0$ and $d_h d_v = d_v d_h$. Its total complex is defined by $\operatorname{Tot}(K)^n := \bigoplus_{p+q=n} K^{p,q}$ with differential $d_{\operatorname{Tot}}|_{K^{p,q}} := d_h + (-1)^p d_v$. If there exists an integer $q_0$ such that $K^{p,q} = 0$ whenever $p < 0$ or $q < q_0$, then both the column filtration $F_{\mathrm{I}}^p \operatorname{Tot}(K)^n := \bigoplus_{a \ge p} K^{a, n-a}$ and the row filtration $F_{\mathrm{II}}^p \operatorname{Tot}(K)^n := \bigoplus_{b \ge p} K^{n-b, b}$ are finite in each total degree $n$, and therefore induce two strongly convergent cohomological spectral sequences abutting to $\mathrm{H}^\bullet(\operatorname{Tot}(K))$:

$$
\begin{aligned}
{}^{\mathrm{I}}E_2^{p,q} &= \mathrm{H}^p_h\bigl(\mathrm{H}^q_v(K^{\bullet,\bullet})\bigr) \Longrightarrow \mathrm{H}^{p+q}\bigl(\operatorname{Tot}(K)\bigr), \\
  {}^{\mathrm{II}}E_2^{p,q} &= \mathrm{H}^p_v\bigl(\mathrm{H}^q_h(K^{\bullet,\bullet})\bigr) \Longrightarrow \mathrm{H}^{p+q}\bigl(\operatorname{Tot}(K)\bigr).
\end{aligned}
$$

For any left exact additive functor $F \colon \mathsf{A} \to \mathsf{B}$ between Grothendieck abelian categories and any $M \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{A})$, we write $\mathbf{R}F(M) := F(\mathcal{I}(M))$, and $\mathrm{R}^p F(A) := \mathrm{H}^p(\mathbf{R}F(A))$ for $A \in \mathsf{A}$.

> **Theorem 3.1 (Hypercohomology spectral sequence).** Let $F \colon \mathsf{A} \to \mathsf{B}$ be a left exact additive functor between Grothendieck abelian categories.
>
> 1. For any cohomologically bounded-below complex $M \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{A})$, meaning there exists $q_0 \in \mathbb{Z}$ with $\mathrm{H}^q(M) = 0$ for all $q < q_0$, there is a strongly convergent cohomological spectral sequence
>
>    $$
>    E_2^{p,q} = \mathrm{R}^p F\bigl(\mathrm{H}^q(M)\bigr) \Longrightarrow \mathrm{H}^{p+q}\bigl(\mathbf{R}F(M)\bigr).
>    $$
>
> 2. In particular, for any scheme $X$ and any cohomologically bounded-below complex $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, setting $F = \Gamma(X, -)$ yields the *hypercohomology spectral sequence*
>
>    $$
>    E_2^{p,q} = \mathrm{H}^p\bigl(X,\; \mathcal{H}^q(\mathcal{M})\bigr) \Longrightarrow \mathrm{H}^{p+q}\bigl(\mathbf{R}\Gamma(X, \mathcal{M})\bigr),
>    $$
>
>    and for a morphism $f \colon X \to Y$, setting $F = f_*$ yields $E_2^{p,q} = \mathrm{R}^p f_*\bigl(\mathcal{H}^q(\mathcal{M})\bigr) \Longrightarrow \mathcal{H}^{p+q}(\mathbf{R}f_*\mathcal{M})$.

**Proof.** It clearly suffices to prove (1). First replace $M$ by its canonical truncation $\tau_{\ge q_0} M$, defined by $(\tau_{\ge q_0} M)^n = 0$ for $n < q_0$, $M^{q_0}/\operatorname{im}(d_M^{q_0-1})$ for $n = q_0$, and $M^n$ for $n > q_0$. Since $\mathrm{H}^q(M) = 0$ for $q < q_0$, the canonical projection $M \to \tau_{\ge q_0} M$ is a quasi-isomorphism; we may therefore assume from the outset that $M^q = 0$ for all $q < q_0$.

We construct a *Cartan–Eilenberg injective resolution* $I^{\bullet,\bullet}$ of $M$ as follows. For each $q \in \mathbb{Z}$, let $\mathrm{B}^q := \operatorname{im}(d_M^{q-1})$, $\mathrm{Z}^q := \ker(d_M^q)$, and $\mathrm{H}^q := \mathrm{Z}^q / \mathrm{B}^q$; all three vanish for $q < q_0$, and $\mathrm{B}^{q_0} = 0$ since $M^{q_0-1} = 0$. Choose an injective resolution $\mathrm{B}^q \xrightarrow{\sim} \mathrm{B}_v^{\bullet, q}$ for each $q > q_0$, setting $\mathrm{B}_v^{\bullet, q} = 0$ uniformly for $q \le q_0$, and choose an injective resolution $\mathrm{H}^q \xrightarrow{\sim} \mathrm{H}_v^{\bullet, q}$ for each $q \ge q_0$, setting $\mathrm{H}_v^{\bullet, q} = 0$ for $q < q_0$. Applying the horseshoe lemma successively to the short exact sequences

$$
0 \longrightarrow \mathrm{B}^q \longrightarrow \mathrm{Z}^q \longrightarrow \mathrm{H}^q \longrightarrow 0, \qquad
  0 \longrightarrow \mathrm{Z}^q \longrightarrow M^q \longrightarrow \mathrm{B}^{q+1} \longrightarrow 0,
$$

we obtain injective resolutions $\mathrm{Z}_v^{\bullet, q}$ of $\mathrm{Z}^q$ and $I^{\bullet, q}$ of $M^q$, with horizontal differential $d_h$, such that for every $(p, q)$ there are split short exact sequences

$$
0 \longrightarrow \mathrm{B}_v^{p,q} \longrightarrow \mathrm{Z}_v^{p,q} \longrightarrow \mathrm{H}_v^{p,q} \longrightarrow 0, \qquad
  0 \longrightarrow \mathrm{Z}_v^{p,q} \longrightarrow I^{p,q} \longrightarrow \mathrm{B}_v^{p,q+1} \longrightarrow 0,
$$

compatible with the horizontal differential $d_h$ and the augmentations. Define the vertical differential $d_v^{p,q} \colon I^{p,q} \to I^{p,q+1}$ as the composite

$$
I^{p,q} \twoheadrightarrow \mathrm{B}_v^{p,q+1} \hookrightarrow \mathrm{Z}_v^{p,q+1} \hookrightarrow I^{p,q+1}.
$$

Then $d_v^2 = 0$, $d_h d_v = d_v d_h$, and $I^{p,q} = 0$ whenever $p < 0$ or $q < q_0$. Viewing $M$ as a double complex concentrated in column $0$, the augmentation $\alpha \colon M \to \operatorname{Tot}(I^{\bullet,\bullet})$ induces an isomorphism ${}^{\mathrm{II}}E_1^{p,q}(M) \xrightarrow{\sim} \mathrm{H}^q_h(I^{\bullet, p})$ on the $E_1$-page of the row filtration spectral sequences, equal to $M^p$ for $q = 0$ and $0$ for $q > 0$, so $\alpha \colon M \xrightarrow{\sim} \operatorname{Tot}(I^{\bullet,\bullet})$ is a quasi-isomorphism. Moreover, for every $n \in \mathbb{Z}$, $\operatorname{Tot}(I)^n = \bigoplus_{p+q=n} I^{p,q}$ is a finite direct sum of injective objects, hence injective, and vanishes for $n < q_0$, so $\operatorname{Tot}(I^{\bullet,\bullet})$ is $K$-injective by Remark 1.7(3). Therefore,

$$
\mathbf{R}F(M) \simeq F\bigl(\operatorname{Tot}(I^{\bullet,\bullet})\bigr) = \operatorname{Tot}\bigl(F(I^{\bullet,\bullet})\bigr).
$$

Now consider the column filtration spectral sequence ${}^{\mathrm{I}}E$ of the double complex $K^{\bullet,\bullet} := F(I^{\bullet,\bullet})$. Since the two short exact sequences above split for every $(p, q)$, any additive functor $F$ preserves them; combined with $\mathrm{B}_v^{p,q} = 0$ for $q \le q_0$, this gives $\operatorname{im}(F(d_v^{p,q-1})) = F(\mathrm{B}_v^{p,q})$ and $\ker(F(d_v^{p,q})) = F(\mathrm{Z}_v^{p,q})$ for all $p, q$. Hence

$$
{}^{\mathrm{I}}E_1^{p,q}
  = \mathrm{H}^q_v\bigl(F(I^{p,\bullet})\bigr)
  \cong F(\mathrm{H}_v^{p,q}),
$$

compatibly with the horizontal differential $F(d_h)$. Because $\mathrm{H}_v^{\bullet, q}$ is an injective resolution of $\mathrm{H}^q(M)$, taking horizontal cohomology yields

$$
{}^{\mathrm{I}}E_2^{p,q}
  = \mathrm{H}^p_h\bigl(F(\mathrm{H}_v^{\bullet, q})\bigr)
  = \mathrm{R}^p F\bigl(\mathrm{H}^q(M)\bigr)
  \Longrightarrow \mathrm{H}^{p+q}\bigl(\operatorname{Tot}(F(I^{\bullet,\bullet}))\bigr)
  \cong \mathrm{H}^{p+q}\bigl(\mathbf{R}F(M)\bigr).
$$

In the diagram below we abbreviate $\mathrm{H}^q := \mathrm{H}^q(M)$; all nonzero entries lie in the region $p \ge 0,\; q \ge q_0$:

<div class="comm-diagram">
<svg viewBox="0 0 600 265" width="600" height="265" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hypercohomology spectral sequence E2 page" style="font-family: KaTeX_Main, 'Times New Roman', Georgia, serif; font-size: 13.5px;">
  <defs>
    <marker id="ss-arrow-1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 L 2.2 5 z" fill="currentColor"/>
    </marker>
    <marker id="ss-arrow-1-soft" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 L 2.2 5 z" fill="currentColor" fill-opacity="0.75"/>
    </marker>
  </defs>
  <text x="300" y="22" text-anchor="middle" font-size="14" fill="currentColor">
    <tspan font-style="italic">E</tspan><tspan baseline-shift="sub" font-size="72%">2</tspan><tspan baseline-shift="super" font-size="72%" dx="-5" font-style="italic">p,q</tspan><tspan dx="2"> = R</tspan><tspan baseline-shift="super" font-size="72%" font-style="italic">p</tspan><tspan font-style="italic">F</tspan>(H<tspan baseline-shift="super" font-size="72%" font-style="italic">q</tspan>(<tspan font-style="italic">M</tspan>)) ⟹ H<tspan baseline-shift="super" font-size="72%" font-style="italic">p+q</tspan>(<tspan font-weight="bold">R</tspan><tspan font-style="italic">F</tspan>(<tspan font-style="italic">M</tspan>))
  </text>
  <!-- Shaded region p >= 0, q >= q_0 -->
  <rect x="75" y="55" width="460" height="165" fill="currentColor" fill-opacity="0.06"/>
  <!-- Grid lines -->
  <g stroke="currentColor" stroke-opacity="0.18" stroke-width="1">
    <line x1="190" y1="55" x2="190" y2="220"/>
    <line x1="305" y1="55" x2="305" y2="220"/>
    <line x1="420" y1="55" x2="420" y2="220"/>
    <line x1="535" y1="55" x2="535" y2="220"/>
    <line x1="75" y1="55" x2="535" y2="55"/>
    <line x1="75" y1="110" x2="535" y2="110"/>
    <line x1="75" y1="165" x2="535" y2="165"/>
  </g>
  <!-- Axes -->
  <line x1="75" y1="220" x2="565" y2="220" stroke="currentColor" stroke-width="1.3" marker-end="url(#ss-arrow-1)"/>
  <line x1="75" y1="220" x2="75" y2="34" stroke="currentColor" stroke-width="1.3" marker-end="url(#ss-arrow-1)"/>
  <text x="574" y="224" font-style="italic" fill="currentColor">p</text>
  <text x="75" y="25" text-anchor="middle" font-style="italic" fill="currentColor">q</text>
  <!-- Ticks -->
  <g fill="currentColor" font-size="13" text-anchor="middle">
    <text x="132.5" y="241">0</text>
    <text x="247.5" y="241">1</text>
    <text x="362.5" y="241">2</text>
    <text x="477.5" y="241">3</text>
  </g>
  <g fill="currentColor" font-size="13" text-anchor="end">
    <text x="66" y="197"><tspan font-style="italic">q</tspan><tspan baseline-shift="sub" font-size="72%">0</tspan></text>
    <text x="66" y="142"><tspan font-style="italic">q</tspan><tspan baseline-shift="sub" font-size="72%">0</tspan>+1</text>
    <text x="66" y="87"><tspan font-style="italic">q</tspan><tspan baseline-shift="sub" font-size="72%">0</tspan>+2</text>
  </g>
  <!-- Total-degree diagonal p + q = q_0 + 2 -->
  <line x1="84" y1="59" x2="411" y2="216" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="2 3"/>
  <rect x="262" y="160" width="84" height="17" rx="2" fill="var(--bg)" fill-opacity="0.88"/>
  <text x="304" y="172.5" text-anchor="middle" font-size="11.5" fill="currentColor" fill-opacity="0.78"><tspan font-style="italic">p+q</tspan> = <tspan font-style="italic">q</tspan><tspan baseline-shift="sub" font-size="72%">0</tspan>+2</text>
  <!-- Dashed d_2 differentials -->
  <line x1="168" y1="90" x2="328" y2="128" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.15" stroke-dasharray="4 3" marker-end="url(#ss-arrow-1-soft)"/>
  <line x1="283" y1="90" x2="443" y2="128" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.15" stroke-dasharray="4 3" marker-end="url(#ss-arrow-1-soft)"/>
  <rect x="239" y="96" width="16" height="13" rx="2" fill="var(--bg)" fill-opacity="0.9"/>
  <text x="247" y="106" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity="0.82"><tspan font-style="italic">d</tspan><tspan baseline-shift="sub" font-size="72%">2</tspan></text>
  <rect x="354" y="96" width="16" height="13" rx="2" fill="var(--bg)" fill-opacity="0.9"/>
  <text x="362" y="106" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity="0.82"><tspan font-style="italic">d</tspan><tspan baseline-shift="sub" font-size="72%">2</tspan></text>
  <!-- E_2 entries -->
  <g fill="currentColor" font-size="13" text-anchor="middle">
    <!-- Row q_0 -->
    <text x="132.5" y="197">R<tspan baseline-shift="super" font-size="70%">0</tspan><tspan font-style="italic">F</tspan>(H<tspan baseline-shift="super" font-size="70%" font-style="italic">q₀</tspan>)</text>
    <text x="247.5" y="197">R<tspan baseline-shift="super" font-size="70%">1</tspan><tspan font-style="italic">F</tspan>(H<tspan baseline-shift="super" font-size="70%" font-style="italic">q₀</tspan>)</text>
    <text x="362.5" y="197">R<tspan baseline-shift="super" font-size="70%">2</tspan><tspan font-style="italic">F</tspan>(H<tspan baseline-shift="super" font-size="70%" font-style="italic">q₀</tspan>)</text>
    <text x="477.5" y="197">R<tspan baseline-shift="super" font-size="70%">3</tspan><tspan font-style="italic">F</tspan>(H<tspan baseline-shift="super" font-size="70%" font-style="italic">q₀</tspan>)</text>
    <!-- Row q_0+1 -->
    <text x="132.5" y="142">R<tspan baseline-shift="super" font-size="70%">0</tspan><tspan font-style="italic">F</tspan>(H<tspan baseline-shift="super" font-size="70%" font-style="italic">q₀</tspan><tspan baseline-shift="super" font-size="70%">+1</tspan>)</text>
    <text x="247.5" y="142">R<tspan baseline-shift="super" font-size="70%">1</tspan><tspan font-style="italic">F</tspan>(H<tspan baseline-shift="super" font-size="70%" font-style="italic">q₀</tspan><tspan baseline-shift="super" font-size="70%">+1</tspan>)</text>
    <text x="362.5" y="142">R<tspan baseline-shift="super" font-size="70%">2</tspan><tspan font-style="italic">F</tspan>(H<tspan baseline-shift="super" font-size="70%" font-style="italic">q₀</tspan><tspan baseline-shift="super" font-size="70%">+1</tspan>)</text>
    <text x="477.5" y="142">R<tspan baseline-shift="super" font-size="70%">3</tspan><tspan font-style="italic">F</tspan>(H<tspan baseline-shift="super" font-size="70%" font-style="italic">q₀</tspan><tspan baseline-shift="super" font-size="70%">+1</tspan>)</text>
    <!-- Row q_0+2 -->
    <text x="132.5" y="87">R<tspan baseline-shift="super" font-size="70%">0</tspan><tspan font-style="italic">F</tspan>(H<tspan baseline-shift="super" font-size="70%" font-style="italic">q₀</tspan><tspan baseline-shift="super" font-size="70%">+2</tspan>)</text>
    <text x="247.5" y="87">R<tspan baseline-shift="super" font-size="70%">1</tspan><tspan font-style="italic">F</tspan>(H<tspan baseline-shift="super" font-size="70%" font-style="italic">q₀</tspan><tspan baseline-shift="super" font-size="70%">+2</tspan>)</text>
    <text x="362.5" y="87">R<tspan baseline-shift="super" font-size="70%">2</tspan><tspan font-style="italic">F</tspan>(H<tspan baseline-shift="super" font-size="70%" font-style="italic">q₀</tspan><tspan baseline-shift="super" font-size="70%">+2</tspan>)</text>
    <text x="477.5" y="87">R<tspan baseline-shift="super" font-size="70%">3</tspan><tspan font-style="italic">F</tspan>(H<tspan baseline-shift="super" font-size="70%" font-style="italic">q₀</tspan><tspan baseline-shift="super" font-size="70%">+2</tspan>)</text>
  </g>
</svg>
</div>

$\square$

> **Theorem 3.2 (Grothendieck spectral sequence).** Let $F \colon \mathsf{A} \to \mathsf{B}$ and $G \colon \mathsf{B} \to \mathsf{C}$ be left exact additive functors between Grothendieck abelian categories. Suppose that $F$ sends every injective object of $\mathsf{A}$ to a $G$-acyclic object, i.e., $\mathrm{R}^p G(F(I)) = 0$ for every injective $I \in \mathsf{A}$ and every $p > 0$. Then for any cohomologically bounded-below complex $M \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{A})$:
>
> 1. the natural morphism induced by the $K$-injective replacement $\eta \colon \mathrm{id} \Rightarrow \mathcal{I}_{\mathsf{B}}$,
>
>    $$
>    \mathbf{R}(G \circ F)(M) = G\bigl(F(\mathcal{I}_{\mathsf{A}}(M))\bigr)
>        \xrightarrow{\;G(\eta_{F(\mathcal{I}_{\mathsf{A}}(M))})\;}
>        G\Bigl(\mathcal{I}_{\mathsf{B}}\bigl(F(\mathcal{I}_{\mathsf{A}}(M))\bigr)\Bigr)
>        = (\mathbf{R}G \circ \mathbf{R}F)(M),
>    $$
>
>    is a quasi-isomorphism;
>
> 2. there is a strongly convergent *Grothendieck spectral sequence*
>
>    $$
>    E_2^{p,q} = (\mathrm{R}^p G)\bigl(\mathrm{H}^q(\mathbf{R}F(M))\bigr)
>        \Longrightarrow \mathrm{H}^{p+q}\bigl(\mathbf{R}(G \circ F)(M)\bigr).
>    $$
>
> In particular, when $M$ is a single object $A \in \mathsf{A}$ concentrated in degree $0$, we obtain $E_2^{p,q} = (\mathrm{R}^p G)((\mathrm{R}^q F)(A)) \Longrightarrow \mathrm{R}^{p+q}(G \circ F)(A)$.

**Proof.** For (1), suppose $\mathrm{H}^q(M) = 0$ for all $q < q_0$. By the proof of Theorem 3.1, taking the total complex of a Cartan–Eilenberg resolution of $\tau_{\ge q_0} M$ yields a quasi-isomorphism $M \xrightarrow{\sim} I^\bullet$ where each $I^n$ is injective and $I^n = 0$ for $n < q_0$. Since $I^\bullet$ is $K$-injective, we have $\mathbf{R}F(M) \simeq F(I^\bullet)$ and $\mathbf{R}(G \circ F)(M) \simeq G(F(I^\bullet))$. Set $J^\bullet := F(I^\bullet) \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{B})$; its terms are $G$-acyclic and vanish in degrees $< q_0$. Take a Cartan–Eilenberg injective resolution $K^{\bullet,\bullet}$ of $J^\bullet$ in $\mathsf{B}$. As above, $J^\bullet \xrightarrow{\sim} \operatorname{Tot}(K^{\bullet,\bullet})$ is a $K$-injective replacement, so $\mathbf{R}G(J^\bullet) \simeq \operatorname{Tot}(G(K^{\bullet,\bullet}))$. The row filtration spectral sequence of the double complex $G(K^{\bullet,\bullet})$ reads

$$
{}^{\mathrm{II}}E_1^{p,q}
  = \mathrm{H}^q_h\bigl(G(K^{\bullet, p})\bigr)
  = \mathrm{R}^q G(J^p)
  = \begin{cases}
      G(J^p), & q = 0, \\
      0, & q > 0.
    \end{cases}
$$

Its ${}^{\mathrm{II}}E_1$-page is concentrated in a single row:

<div class="comm-diagram">
<svg viewBox="0 0 600 250" width="600" height="250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Grothendieck spectral sequence E1 page" style="font-family: KaTeX_Main, 'Times New Roman', Georgia, serif; font-size: 13.5px;">
  <defs>
    <marker id="ss-arrow-2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 L 2.2 5 z" fill="currentColor"/>
    </marker>
  </defs>
  <text x="300" y="22" text-anchor="middle" font-size="14" fill="currentColor">
    <tspan baseline-shift="super" font-size="72%">II</tspan><tspan font-style="italic">E</tspan><tspan baseline-shift="sub" font-size="72%">1</tspan><tspan baseline-shift="super" font-size="72%" dx="-5" font-style="italic">p,q</tspan><tspan dx="2"> = R</tspan><tspan baseline-shift="super" font-size="72%" font-style="italic">q</tspan><tspan font-style="italic">G</tspan>(<tspan font-style="italic">J</tspan><tspan baseline-shift="super" font-size="72%" font-style="italic">p</tspan>) ⟹ H<tspan baseline-shift="super" font-size="72%" font-style="italic">p+q</tspan>(<tspan font-weight="bold">R</tspan><tspan font-style="italic">G</tspan>(<tspan font-style="italic">J</tspan><tspan baseline-shift="super" font-size="72%">•</tspan>))
  </text>
  <!-- Shaded q = 0 row -->
  <rect x="65" y="154" width="476" height="50" fill="currentColor" fill-opacity="0.08"/>
  <!-- Grid lines -->
  <g stroke="currentColor" stroke-opacity="0.18" stroke-width="1">
    <line x1="184" y1="54" x2="184" y2="204"/>
    <line x1="303" y1="54" x2="303" y2="204"/>
    <line x1="422" y1="54" x2="422" y2="204"/>
    <line x1="541" y1="54" x2="541" y2="204"/>
    <line x1="65" y1="54" x2="541" y2="54"/>
    <line x1="65" y1="104" x2="541" y2="104"/>
    <line x1="65" y1="154" x2="541" y2="154"/>
  </g>
  <!-- Axes -->
  <line x1="65" y1="204" x2="570" y2="204" stroke="currentColor" stroke-width="1.3" marker-end="url(#ss-arrow-2)"/>
  <line x1="65" y1="204" x2="65" y2="34" stroke="currentColor" stroke-width="1.3" marker-end="url(#ss-arrow-2)"/>
  <text x="579" y="208" font-style="italic" fill="currentColor">p</text>
  <text x="65" y="25" text-anchor="middle" font-style="italic" fill="currentColor">q</text>
  <!-- Ticks -->
  <g fill="currentColor" font-size="13" text-anchor="middle">
    <text x="124.5" y="226"><tspan font-style="italic">q</tspan><tspan baseline-shift="sub" font-size="72%">0</tspan></text>
    <text x="243.5" y="226"><tspan font-style="italic">q</tspan><tspan baseline-shift="sub" font-size="72%">0</tspan>+1</text>
    <text x="362.5" y="226"><tspan font-style="italic">q</tspan><tspan baseline-shift="sub" font-size="72%">0</tspan>+2</text>
    <text x="481.5" y="226"><tspan font-style="italic">q</tspan><tspan baseline-shift="sub" font-size="72%">0</tspan>+3</text>
  </g>
  <g fill="currentColor" font-size="13" text-anchor="end">
    <text x="55" y="184">0</text>
    <text x="55" y="134">1</text>
    <text x="55" y="84">2</text>
  </g>
  <!-- Row q = 0 entries -->
  <g fill="currentColor" font-size="13" text-anchor="middle">
    <text x="124.5" y="184"><tspan font-style="italic">G</tspan>(<tspan font-style="italic">J</tspan><tspan baseline-shift="super" font-size="70%" font-style="italic">q₀</tspan>)</text>
    <text x="243.5" y="184"><tspan font-style="italic">G</tspan>(<tspan font-style="italic">J</tspan><tspan baseline-shift="super" font-size="70%" font-style="italic">q₀</tspan><tspan baseline-shift="super" font-size="70%">+1</tspan>)</text>
    <text x="362.5" y="184"><tspan font-style="italic">G</tspan>(<tspan font-style="italic">J</tspan><tspan baseline-shift="super" font-size="70%" font-style="italic">q₀</tspan><tspan baseline-shift="super" font-size="70%">+2</tspan>)</text>
    <text x="481.5" y="184"><tspan font-style="italic">G</tspan>(<tspan font-style="italic">J</tspan><tspan baseline-shift="super" font-size="70%" font-style="italic">q₀</tspan><tspan baseline-shift="super" font-size="70%">+3</tspan>)</text>
  </g>
  <!-- d_1 arrows -->
  <g stroke="currentColor" stroke-width="1.15" marker-end="url(#ss-arrow-2)">
    <line x1="154" y1="179" x2="207" y2="179"/>
    <line x1="278" y1="179" x2="326" y2="179"/>
    <line x1="397" y1="179" x2="445" y2="179"/>
  </g>
  <g fill="currentColor" font-size="11" text-anchor="middle">
    <text x="180.5" y="172"><tspan font-style="italic">d</tspan><tspan baseline-shift="sub" font-size="72%">1</tspan></text>
    <text x="302" y="172"><tspan font-style="italic">d</tspan><tspan baseline-shift="sub" font-size="72%">1</tspan></text>
    <text x="421" y="172"><tspan font-style="italic">d</tspan><tspan baseline-shift="sub" font-size="72%">1</tspan></text>
  </g>
  <!-- Zero rows q = 1, 2 -->
  <g fill="currentColor" font-size="13" text-anchor="middle">
    <text x="124.5" y="134">0</text><text x="243.5" y="134">0</text><text x="362.5" y="134">0</text><text x="481.5" y="134">0</text>
    <text x="124.5" y="84">0</text><text x="243.5" y="84">0</text><text x="362.5" y="84">0</text><text x="481.5" y="84">0</text>
  </g>
</svg>
</div>

Thus the spectral sequence degenerates at $E_2$, and the augmentation $G(J^\bullet) \to \operatorname{Tot}(G(K^{\bullet,\bullet})) \simeq \mathbf{R}G(J^\bullet)$ induces an isomorphism on cohomology, hence is a quasi-isomorphism. Since $I^\bullet \simeq \mathcal{I}_{\mathsf{A}}(M)$ and $\operatorname{Tot}(K^{\bullet,\bullet}) \simeq \mathcal{I}_{\mathsf{B}}(J^\bullet)$ are chain homotopy equivalences between $K$-injective complexes, this augmentation represents $G(\eta_{F(\mathcal{I}_{\mathsf{A}}(M))})$ in the homotopy category, proving that $\mathbf{R}(G \circ F)(M) \xrightarrow{\sim} (\mathbf{R}G \circ \mathbf{R}F)(M)$.

For (2), the model $\mathbf{R}F(M) \simeq J^\bullet$ shows that $\mathbf{R}F(M)$ is also cohomologically bounded below, with $\mathrm{H}^q(\mathbf{R}F(M)) = 0$ for all $q < q_0$. Applying Theorem 3.1(1) to the functor $G$ and the complex $\mathbf{R}F(M)$, and combining with the quasi-isomorphism $\mathbf{R}G(\mathbf{R}F(M)) \simeq \mathbf{R}(G \circ F)(M)$ from (1), we obtain

$$
E_2^{p,q}
  = (\mathrm{R}^p G)\bigl(\mathrm{H}^q(\mathbf{R}F(M))\bigr)
  \Longrightarrow \mathrm{H}^{p+q}\bigl(\mathbf{R}(G \circ F)(M)\bigr).
$$

$\square$

We now deduce the three most frequently used special cases of the Grothendieck spectral sequence on $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$. Denote by $\mathsf{PMod}(X)$ the category of presheaves of $\mathcal{O}_X$-modules on $X$; it is a Grothendieck abelian category in which exactness and cohomology are computed sectionwise on each open subset.

> **Corollary 3.3 (Čech spectral sequence).** Let $\mathfrak{U} = \{U_i\}_{i \in I}$ be an open cover of a scheme $X$. For any cohomologically bounded-below complex $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ and any $q \in \mathbb{Z}$, let $\underline{\mathcal{H}}^q(\mathcal{M}) \in \mathsf{PMod}(X)$ denote the presheaf of $\mathcal{O}_X$-modules sending an open subset $U \subset X$ to $\mathrm{H}^q(\mathbf{R}\Gamma(U, \mathcal{M}|_U))$. Then there is a strongly convergent *Čech spectral sequence*
>
> $$
> E_2^{p,q} = \check{\mathrm{H}}^p\bigl(\mathfrak{U},\; \underline{\mathcal{H}}^q(\mathcal{M})\bigr)
>   \Longrightarrow \mathrm{H}^{p+q}\bigl(\mathbf{R}\Gamma(X, \mathcal{M})\bigr).
> $$
>
> In particular, for a single sheaf $\mathcal{F} \in \mathsf{Mod}(X)$, if $\mathrm{H}^q(U_{i_0 \cdots i_p}, \mathcal{F}) = 0$ for all finite intersections $U_{i_0 \cdots i_p} := U_{i_0} \cap \cdots \cap U_{i_p}$ and all $q > 0$, then the spectral sequence degenerates at $E_2$ and yields canonical isomorphisms $\check{\mathrm{H}}^p(\mathfrak{U}, \mathcal{F}) \xrightarrow{\sim} \mathrm{H}^p(X, \mathcal{F})$ for all $p \ge 0$.

**Proof.** Consider the forgetful inclusion $\iota \colon \mathsf{Mod}(X) \hookrightarrow \mathsf{PMod}(X)$. Since its left adjoint—sheafification $(-)^{\#} \colon \mathsf{PMod}(X) \to \mathsf{Mod}(X)$—is exact, $\iota$ is left exact and sends every injective sheaf in $\mathsf{Mod}(X)$ to an injective presheaf in $\mathsf{PMod}(X)$. For $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, Lemma 2.2(1) implies that $\mathcal{I}(\mathcal{M})|_U$ remains a $K$-injective replacement on each open subset $U \subset X$, so $(\mathrm{H}^q(\mathbf{R}\iota(\mathcal{M})))(U) = \mathrm{H}^q(\mathcal{I}(\mathcal{M})(U)) = \mathrm{H}^q(\mathbf{R}\Gamma(U, \mathcal{M}|_U))$, i.e., $\mathrm{H}^q(\mathbf{R}\iota(\mathcal{M})) = \underline{\mathcal{H}}^q(\mathcal{M})$.

On the other hand, for any $\mathcal{P} \in \mathsf{PMod}(X)$, consider the Čech cochain complex associated to $\mathfrak{U}$:

$$
\begin{aligned}
\check{C}^p(\mathfrak{U}, \mathcal{P})
  &:= \prod_{(i_0, \dots, i_p) \in I^{p+1}} \mathcal{P}(U_{i_0 \cdots i_p}), \\
  (d\alpha)_{i_0 \cdots i_{p+1}}
  &:= \sum_{k=0}^{p+1} (-1)^k \alpha_{i_0 \cdots \widehat{i_k} \cdots i_{p+1}}\big|_{U_{i_0 \cdots i_{p+1}}},
\end{aligned}
$$

and write $\check{\mathrm{H}}^p(\mathfrak{U}, \mathcal{P}) := \mathrm{H}^p(\check{C}^\bullet(\mathfrak{U}, \mathcal{P}))$. Because exactness in $\mathsf{PMod}(X)$ is checked sectionwise and arbitrary products of abelian groups are exact, the functor $\check{C}^\bullet(\mathfrak{U}, -)$ is exact, so $\{\check{\mathrm{H}}^p(\mathfrak{U}, -)\}_{p \ge 0}$ forms a $\delta$-functor. To identify it as the right derived functors of the left exact functor

$$
G := \check{\mathrm{H}}^0(\mathfrak{U}, -) \colon \mathsf{PMod}(X) \longrightarrow \mathsf{Mod}(\mathbb{Z}),
$$

it suffices to show that its higher terms vanish on injective presheaves. For any open subset $U \subset X$, let $j_{U,!}^{\mathrm{pre}}(\mathcal{O}_U) \in \mathsf{PMod}(X)$ denote the presheaf equal to $\mathcal{O}_X(V)$ for $V \subset U$ and $0$ otherwise; there is a natural isomorphism $\operatorname{Hom}_{\mathsf{PMod}(X)}(j_{U,!}^{\mathrm{pre}}(\mathcal{O}_U), \mathcal{P}) \cong \mathcal{P}(U)$. Set

$$
\mathcal{L}_p := \bigoplus_{(i_0, \dots, i_p) \in I^{p+1}} j_{U_{i_0 \cdots i_p},!}^{\mathrm{pre}}(\mathcal{O}_{U_{i_0 \cdots i_p}}),
$$

and let $\mathcal{Z}_{\mathfrak{U}} \in \mathsf{PMod}(X)$ denote the presheaf equal to $\mathcal{O}_X(V)$ if $V$ is contained in some $U_i$ and $0$ otherwise. The chain complex $\cdots \to \mathcal{L}_2 \to \mathcal{L}_1 \to \mathcal{L}_0 \to \mathcal{Z}_{\mathfrak{U}} \to 0$ with alternating face maps is exact on every open subset $V \subset X$: if $V$ is not contained in any $U_i$, every term vanishes; if $V \subset U_{i_*}$, prepending the index $i_*$ provides an explicit contracting homotopy. Applying the exact functor $\operatorname{Hom}_{\mathsf{PMod}(X)}(-, \mathcal{J})$ to any injective presheaf $\mathcal{J} \in \mathsf{PMod}(X)$ shows that $0 \to \check{\mathrm{H}}^0(\mathfrak{U}, \mathcal{J}) \to \check{C}^\bullet(\mathfrak{U}, \mathcal{J})$ is exact, so $\check{\mathrm{H}}^p(\mathfrak{U}, \mathcal{J}) = 0$ for all $p > 0$, and hence $\mathrm{R}^p G = \check{\mathrm{H}}^p(\mathfrak{U}, -)$.

Finally, the sheaf axiom gives $G \circ \iota = \Gamma(X, -)$. Applying Theorem 3.2(2) to $F = \iota$, $G = \check{\mathrm{H}}^0(\mathfrak{U}, -)$, and $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ yields the desired spectral sequence. When $\mathcal{M} = \mathcal{F}[0]$ and $\mathrm{H}^q(U_{i_0 \cdots i_p}, \mathcal{F}) = 0$ for all $q > 0$, every row with $q > 0$ on the $E_2$-page vanishes:

<div class="comm-diagram">
<svg viewBox="0 0 600 250" width="600" height="250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cech spectral sequence E2 page" style="font-family: KaTeX_Main, 'Times New Roman', Georgia, serif; font-size: 13.5px;">
  <defs>
    <marker id="ss-arrow-3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 L 2.2 5 z" fill="currentColor"/>
    </marker>
    <marker id="ss-arrow-3-soft" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 L 2.2 5 z" fill="currentColor" fill-opacity="0.75"/>
    </marker>
  </defs>
  <text x="300" y="22" text-anchor="middle" font-size="14" fill="currentColor">
    <tspan font-style="italic">E</tspan><tspan baseline-shift="sub" font-size="72%">2</tspan><tspan baseline-shift="super" font-size="72%" dx="-5" font-style="italic">p,q</tspan><tspan dx="2"> = Ȟ</tspan><tspan baseline-shift="super" font-size="72%" font-style="italic">p</tspan>(𝔘, <tspan text-decoration="underline">ℋ</tspan><tspan baseline-shift="super" font-size="72%" font-style="italic">q</tspan>(ℱ)) ⟹ H<tspan baseline-shift="super" font-size="72%" font-style="italic">p+q</tspan>(<tspan font-style="italic">X</tspan>, ℱ)
  </text>
  <!-- Shaded q = 0 row -->
  <rect x="65" y="154" width="476" height="50" fill="currentColor" fill-opacity="0.08"/>
  <!-- Grid lines -->
  <g stroke="currentColor" stroke-opacity="0.18" stroke-width="1">
    <line x1="184" y1="54" x2="184" y2="204"/>
    <line x1="303" y1="54" x2="303" y2="204"/>
    <line x1="422" y1="54" x2="422" y2="204"/>
    <line x1="541" y1="54" x2="541" y2="204"/>
    <line x1="65" y1="54" x2="541" y2="54"/>
    <line x1="65" y1="104" x2="541" y2="104"/>
    <line x1="65" y1="154" x2="541" y2="154"/>
  </g>
  <!-- Axes -->
  <line x1="65" y1="204" x2="570" y2="204" stroke="currentColor" stroke-width="1.3" marker-end="url(#ss-arrow-3)"/>
  <line x1="65" y1="204" x2="65" y2="34" stroke="currentColor" stroke-width="1.3" marker-end="url(#ss-arrow-3)"/>
  <text x="579" y="208" font-style="italic" fill="currentColor">p</text>
  <text x="65" y="25" text-anchor="middle" font-style="italic" fill="currentColor">q</text>
  <!-- Ticks -->
  <g fill="currentColor" font-size="13" text-anchor="middle">
    <text x="124.5" y="226">0</text>
    <text x="243.5" y="226">1</text>
    <text x="362.5" y="226">2</text>
    <text x="481.5" y="226">3</text>
  </g>
  <g fill="currentColor" font-size="13" text-anchor="end">
    <text x="55" y="184">0</text>
    <text x="55" y="134">1</text>
    <text x="55" y="84">2</text>
  </g>
  <!-- Diagonal p + q = 2 -->
  <line x1="74" y1="58" x2="412" y2="200" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="2 3"/>
  <rect x="160" y="96" width="52" height="16" rx="2" fill="var(--bg)" fill-opacity="0.9"/>
  <text x="186" y="108" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity="0.78"><tspan font-style="italic">p+q</tspan> = 2</text>
  <!-- Dashed differential d_2 = 0 from (1,1) to (3,0) -->
  <line x1="255" y1="133" x2="454" y2="173" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.15" stroke-dasharray="4 3" marker-end="url(#ss-arrow-3-soft)"/>
  <rect x="336" y="138" width="42" height="15" rx="2" fill="var(--bg)" fill-opacity="0.92"/>
  <text x="357" y="149.5" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity="0.82"><tspan font-style="italic">d</tspan><tspan baseline-shift="sub" font-size="72%">2</tspan> = 0</text>
  <!-- Row q = 0 entries -->
  <g fill="currentColor" font-size="13" text-anchor="middle">
    <text x="124.5" y="184">Ȟ<tspan baseline-shift="super" font-size="70%">0</tspan>(𝔘, ℱ)</text>
    <text x="243.5" y="184">Ȟ<tspan baseline-shift="super" font-size="70%">1</tspan>(𝔘, ℱ)</text>
    <text x="362.5" y="184">Ȟ<tspan baseline-shift="super" font-size="70%">2</tspan>(𝔘, ℱ)</text>
    <text x="481.5" y="184">Ȟ<tspan baseline-shift="super" font-size="70%">3</tspan>(𝔘, ℱ)</text>
  </g>
  <!-- Zero rows q = 1, 2 -->
  <g fill="currentColor" font-size="13" text-anchor="middle">
    <text x="124.5" y="134">0</text><text x="243.5" y="134">0</text><text x="362.5" y="134">0</text><text x="481.5" y="134">0</text>
    <text x="124.5" y="84">0</text><text x="243.5" y="84">0</text><text x="362.5" y="84">0</text><text x="481.5" y="84">0</text>
  </g>
</svg>
</div>

Hence the spectral sequence degenerates at $E_2$, and reading along the diagonal $p + q = n$ yields the canonical isomorphism $\check{\mathrm{H}}^n(\mathfrak{U}, \mathcal{F}) \xrightarrow{\sim} \mathrm{H}^n(X, \mathcal{F})$. $\square$

> **Corollary 3.4 (Leray spectral sequence).** Let $X \xrightarrow{f} Y \xrightarrow{g} Z$ be morphisms. For any cohomologically bounded-below complex $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, there are strongly convergent *Leray spectral sequences*:
>
> $$
> \begin{aligned}
> E_2^{p,q} = \mathrm{H}^p\bigl(Y,\; \mathcal{H}^q(\mathbf{R}f_*\mathcal{M})\bigr)
>     &\Longrightarrow \mathrm{H}^{p+q}\bigl(\mathbf{R}\Gamma(X, \mathcal{M})\bigr), \\
>   E_2^{p,q} = \mathrm{R}^p g_*\bigl(\mathcal{H}^q(\mathbf{R}f_*\mathcal{M})\bigr)
>     &\Longrightarrow \mathcal{H}^{p+q}\bigl(\mathbf{R}(g \circ f)_*\mathcal{M}\bigr).
> \end{aligned}
> $$

**Proof.** For any injective sheaf $\mathcal{I} \in \mathsf{Mod}(X)$, the complex $\mathcal{I}[0]$ is $K$-injective, so Remark 2.7 yields

$$
\mathbf{R}\Gamma(Y, f_*\mathcal{I}) \simeq \mathbf{R}\Gamma(Y, \mathbf{R}f_*\mathcal{I}) \simeq \mathbf{R}\Gamma(X, \mathcal{I}) \simeq \Gamma(X, \mathcal{I})[0]
$$

and $\mathbf{R}g_*(f_*\mathcal{I}) \simeq \mathbf{R}g_*(\mathbf{R}f_*\mathcal{I}) \simeq \mathbf{R}(g \circ f)_*\mathcal{I} \simeq (g \circ f)_*\mathcal{I}[0]$. Thus $f_*\mathcal{I}$ is simultaneously $\Gamma(Y, -)$-acyclic and $g_*$-acyclic. Applying Theorem 3.2(2) to $(F, G) = (f_*, \Gamma(Y, -))$ and $(f_*, g_*)$ for the complex $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ gives both Leray spectral sequences. $\square$

> **Corollary 3.5 (Local-to-global $\operatorname{Ext}$ spectral sequence).** Let $\mathcal{M}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$, where $\mathcal{M}$ is cohomologically bounded above, i.e., $\mathcal{H}^i(\mathcal{M}) = 0$ for $i \gg 0$, and $\mathcal{N}$ is cohomologically bounded below, i.e., $\mathcal{H}^j(\mathcal{N}) = 0$ for $j \ll 0$. Setting $\mathcal{E}\mathit{xt}^q_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N}) := \mathcal{H}^q(\mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N}))$ and $\operatorname{Ext}^n_X(\mathcal{M}, \mathcal{N}) := \mathrm{H}^n(\mathbf{R}\!\operatorname{Hom}_X(\mathcal{M}, \mathcal{N}))$, there is a strongly convergent *local-to-global $\operatorname{Ext}$ spectral sequence*
>
> $$
> E_2^{p,q} = \mathrm{H}^p\bigl(X,\; \mathcal{E}\mathit{xt}^q_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})\bigr)
>   \Longrightarrow \operatorname{Ext}^{p+q}_X(\mathcal{M}, \mathcal{N}).
> $$

**Proof.** Suppose $\mathcal{H}^i(\mathcal{M}) = 0$ for $i > a$ and $\mathcal{H}^j(\mathcal{N}) = 0$ for $j < b$. Taking the upper canonical truncation $\tau_{\le a}\mathcal{M}$, which equals $\mathcal{M}^n$ for $n < a$, $\ker(d_{\mathcal{M}}^a)$ for $n = a$, and $0$ for $n > a$, gives a quasi-isomorphism $\tau_{\le a}\mathcal{M} \xrightarrow{\sim} \mathcal{M}$. As in the proof of Theorem 3.1, choose a bounded-below injective resolution $\mathcal{N} \xrightarrow{\sim} \mathcal{I}^\bullet$ with $\mathcal{I}^j = 0$ for $j < b$. By Lemma 2.5(1), $\mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N}) \simeq \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\tau_{\le a}\mathcal{M}, \mathcal{I}^\bullet)$, whose degree-$n$ term is $\prod_{k \le a} \mathcal{H}\mathit{om}_{\mathcal{O}_X}((\tau_{\le a}\mathcal{M})^k, \mathcal{I}^{k+n})$ and therefore vanishes for $n < b - a$. Hence $\mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})$ is cohomologically bounded below. Applying Theorem 3.1(2) to it and using the quasi-isomorphism $\mathbf{R}\Gamma(X, \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})) \simeq \mathbf{R}\!\operatorname{Hom}_X(\mathcal{M}, \mathcal{N})$ from Lemma 2.5(2) yields the desired spectral sequence. When $\mathcal{M}$ is concentrated in degree $0$, this can also be seen by applying Theorem 3.2(2) to $F = \mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, -)$ and $G = \Gamma(X, -)$. $\square$

## 4. Cohomology of Affine Schemes

In this section, we apply the spectral sequences established above to prove three fundamental properties of quasi-coherent sheaves on affine schemes: Serre's vanishing theorem together with its derived version, the dg-derived equivalence in the affine case, and the converse to vanishing, namely Serre's criterion for affineness.

> **Theorem 4.1 (Serre's vanishing theorem for affine schemes).** Let $X = \operatorname{Spec} R$ be an affine scheme. For every quasi-coherent sheaf $\mathcal{F} \in \mathsf{QCoh}(X)$ and every integer $p > 0$,
>
> $$
> \mathrm{H}^p(X, \mathcal{F}) = 0.
> $$

**Proof.** Write $\mathcal{F} \cong \widetilde{M}$ for some $M \in \mathsf{Mod}(R)$. We proceed in two steps.

First, let $\mathfrak{U} = \{D(f_1), \dots, D(f_r)\}$ be any finite principal open cover of $X$, so that $f_1, \dots, f_r \in R$ generate the unit ideal. Consider the augmented Čech complex

$$
0 \longrightarrow M \longrightarrow \check{C}^0(\mathfrak{U}, \widetilde{M}) \longrightarrow \check{C}^1(\mathfrak{U}, \widetilde{M}) \longrightarrow \cdots,
$$

where $\check{C}^s(\mathfrak{U}, \widetilde{M}) = \bigoplus_{(i_0, \dots, i_s)} M_{f_{i_0} \cdots f_{i_s}}$. Since $(f_1, \dots, f_r) = R$, exactness of a complex of $R$-modules can be checked after localizing at each $f_j$. Fix $1 \le j \le r$, and set $\check{C}^{-1}(\mathfrak{U}, \widetilde{M}) := M$, whose localization at $f_j$ is $M_{f_j}$. After localizing the augmented complex at $f_j$, define $h^s \colon \check{C}^s(\mathfrak{U}, \widetilde{M})_{f_j} \to \check{C}^{s-1}(\mathfrak{U}, \widetilde{M})_{f_j}$ by $h^{-1} := 0$ and $(h^s\alpha)_{i_0 \cdots i_{s-1}} := \alpha_{j, i_0, \dots, i_{s-1}}$. A direct calculation shows $d h + h d = \mathrm{id}$, so the localized augmented complex is contractible and the original augmented complex is exact. In particular, $\check{\mathrm{H}}^s(\mathfrak{U}, \widetilde{M}) = 0$ for all $s > 0$.

Next, we prove by induction on $p \ge 1$ that $\mathrm{H}^p(\operatorname{Spec} R, \widetilde{M}) = 0$ for every commutative ring $R$ and every $M \in \mathsf{Mod}(R)$. Fix $p \ge 1$ and assume the statement holds for all $1 \le t < p$ and all commutative rings. Let $\xi \in \mathrm{H}^p(X, \widetilde{M})$ and choose an injective resolution $\widetilde{M} \xrightarrow{\sim} \mathcal{I}^\bullet$. Since $\mathcal{I}^{p-1} \to \mathcal{I}^p \to \mathcal{I}^{p+1}$ is exact as a sequence of sheaves, a global cocycle representing $\xi$ is locally a coboundary around every point. Because the principal open subsets form a basis for the topology and $X$ is quasi-compact, there exists a finite principal open cover $\mathfrak{U} = \{D(f_1), \dots, D(f_r)\}$ such that $\xi|_{D(f_i)} = 0 \in \mathrm{H}^p(D(f_i), \widetilde{M})$ for every $i$. Consider the Čech spectral sequence of Corollary 3.3:

$$
E_2^{s, t} = \check{\mathrm{H}}^s\bigl(\mathfrak{U},\; \underline{\mathcal{H}}^t(\widetilde{M})\bigr)
  \Longrightarrow \mathrm{H}^{s+t}(X, \widetilde{M}).
$$

Each finite intersection $D(f_{i_0} \cdots f_{i_s}) = \operatorname{Spec}(R_{f_{i_0} \cdots f_{i_s}})$ is again affine, with $\widetilde{M}|_{D(g)} \cong \widetilde{M_g}$. By the induction hypothesis, $E_2^{s, t} = 0$ for all $1 \le t < p$ and all $s \ge 0$; by the first step, $E_2^{s, 0} = \check{\mathrm{H}}^s(\mathfrak{U}, \widetilde{M}) = 0$ for all $s > 0$. The $E_2$-page is depicted below for $p \ge 3$, drawn geometrically for $p = 3$; when $p = 1$ the intermediate rows $1 \le t < p$ are empty and $d_{p+1} = d_2$, and when $p = 2$ only the row $t = 1$ appears. We abbreviate $\underline{\mathcal{H}}^t := \underline{\mathcal{H}}^t(\widetilde{M})$, and stars denote entries irrelevant to the diagonal $s + t = p$:

<div class="comm-diagram">
<svg viewBox="0 0 640 315" width="640" height="315" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cech spectral sequence E2 page for Serre vanishing induction" style="font-family: KaTeX_Main, 'Times New Roman', Georgia, serif; font-size: 13.5px;">
  <defs>
    <marker id="ss-arrow-4" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 L 2.2 5 z" fill="currentColor"/>
    </marker>
    <marker id="ss-arrow-4-soft" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 L 2.2 5 z" fill="currentColor" fill-opacity="0.75"/>
    </marker>
  </defs>
  <text x="325" y="22" text-anchor="middle" font-size="14" fill="currentColor">
    <tspan font-style="italic">E</tspan><tspan baseline-shift="sub" font-size="72%">2</tspan><tspan baseline-shift="super" font-size="72%" dx="-5" font-style="italic">s,t</tspan><tspan dx="2"> = Ȟ</tspan><tspan baseline-shift="super" font-size="72%" font-style="italic">s</tspan>(𝔘, <tspan text-decoration="underline">ℋ</tspan><tspan baseline-shift="super" font-size="72%" font-style="italic">t</tspan>(<tspan font-style="italic">M̃</tspan>)) ⟹ H<tspan baseline-shift="super" font-size="72%" font-style="italic">s+t</tspan>(<tspan font-style="italic">X</tspan>, <tspan font-style="italic">M̃</tspan>)
  </text>
  <!-- Highlighted cells (0, p) and (0, 0) -->
  <rect x="70" y="54" width="102" height="54" fill="currentColor" fill-opacity="0.11"/>
  <rect x="70" y="216" width="102" height="54" fill="currentColor" fill-opacity="0.06"/>
  <!-- Grid lines -->
  <g stroke="currentColor" stroke-opacity="0.18" stroke-width="1">
    <line x1="172" y1="54" x2="172" y2="270"/>
    <line x1="274" y1="54" x2="274" y2="270"/>
    <line x1="376" y1="54" x2="376" y2="270"/>
    <line x1="478" y1="54" x2="478" y2="270"/>
    <line x1="580" y1="54" x2="580" y2="270"/>
    <line x1="70" y1="54" x2="580" y2="54"/>
    <line x1="70" y1="108" x2="580" y2="108"/>
    <line x1="70" y1="162" x2="580" y2="162"/>
    <line x1="70" y1="216" x2="580" y2="216"/>
  </g>
  <!-- Axes -->
  <line x1="70" y1="270" x2="610" y2="270" stroke="currentColor" stroke-width="1.3" marker-end="url(#ss-arrow-4)"/>
  <line x1="70" y1="270" x2="70" y2="34" stroke="currentColor" stroke-width="1.3" marker-end="url(#ss-arrow-4)"/>
  <text x="619" y="274" font-style="italic" fill="currentColor">s</text>
  <text x="70" y="25" text-anchor="middle" font-style="italic" fill="currentColor">t</text>
  <!-- Ticks -->
  <g fill="currentColor" font-size="13" text-anchor="middle">
    <text x="121" y="292">0</text>
    <text x="223" y="292">1</text>
    <text x="325" y="292">2</text>
    <text x="427" y="292" font-style="italic">p</text>
    <text x="529" y="292"><tspan font-style="italic">p</tspan>+1</text>
  </g>
  <g fill="currentColor" font-size="13" text-anchor="end">
    <text x="60" y="248">0</text>
    <text x="60" y="194">1</text>
    <text x="60" y="140"><tspan font-style="italic">p</tspan>−1</text>
    <text x="60" y="86"><tspan font-style="italic">p</tspan></text>
  </g>
  <!-- Diagonal s + t = p -->
  <line x1="78" y1="58" x2="469" y2="265" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="2 3"/>
  <rect x="350" y="207" width="52" height="16" rx="2" fill="var(--bg)" fill-opacity="0.9"/>
  <text x="376" y="219" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity="0.78"><tspan font-style="italic">s+t</tspan> = <tspan font-style="italic">p</tspan></text>
  <!-- Outgoing differentials d_2 = 0 and d_{p+1} = 0 -->
  <line x1="158" y1="90" x2="314" y2="132" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.15" stroke-dasharray="4 3" marker-end="url(#ss-arrow-4-soft)"/>
  <rect x="218" y="99" width="44" height="15" rx="2" fill="var(--bg)" fill-opacity="0.92"/>
  <text x="240" y="110.5" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity="0.82"><tspan font-style="italic">d</tspan><tspan baseline-shift="sub" font-size="72%">2</tspan> = 0</text>
  <path d="M 164 87 Q 375 110 520 232" fill="none" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.15" stroke-dasharray="4 3" marker-end="url(#ss-arrow-4-soft)"/>
  <rect x="372" y="138" width="54" height="16" rx="2" fill="var(--bg)" fill-opacity="0.92"/>
  <text x="399" y="149.5" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity="0.82"><tspan font-style="italic">d</tspan><tspan baseline-shift="sub" font-size="72%" font-style="italic">p</tspan><tspan baseline-shift="sub" font-size="72%">+1</tspan> = 0</text>
  <!-- Entries -->
  <g fill="currentColor" font-size="13" text-anchor="middle">
    <!-- Row t = 0 -->
    <text x="121" y="248" font-style="italic">M</text>
    <text x="223" y="248">0</text><text x="325" y="248">0</text><text x="427" y="248">0</text><text x="529" y="248">0</text>
    <!-- Row t = 1 -->
    <text x="121" y="194">0</text><text x="223" y="194">0</text><text x="325" y="194">0</text><text x="427" y="194">0</text><text x="529" y="194">0</text>
    <!-- Row t = p-1 -->
    <text x="121" y="140">0</text><text x="223" y="140">0</text><text x="325" y="140">0</text><text x="427" y="140">0</text><text x="529" y="140">0</text>
    <!-- Row t = p -->
    <text x="121" y="86" font-size="12.5">Ȟ<tspan baseline-shift="super" font-size="70%">0</tspan>(𝔘, <tspan text-decoration="underline">ℋ</tspan><tspan baseline-shift="super" font-size="70%" font-style="italic">p</tspan>)</text>
    <text x="223" y="86">*</text><text x="325" y="86">*</text><text x="427" y="86">*</text><text x="529" y="86">*</text>
  </g>
</svg>
</div>

Thus on the total-degree diagonal $s + t = p$ only the term $(0, p)$ can be nonzero, and all differentials $d_r$ with $r \ge 2$ entering or leaving $(0, p)$ hit zero terms. Consequently, the edge morphism

$$
\mathrm{H}^p(X, \widetilde{M})
  \xrightarrow{\;\sim\;} E_\infty^{0, p}
  = E_2^{0, p}
  = \check{\mathrm{H}}^0\bigl(\mathfrak{U},\; \underline{\mathcal{H}}^p(\widetilde{M})\bigr)
  \hookrightarrow \prod_{i=1}^r \mathrm{H}^p\bigl(D(f_i), \widetilde{M}\bigr)
$$

is injective. By the construction of the column filtration edge morphism in Theorems 3.1 and 3.2, for $F = \iota$ and $G = \check{\mathrm{H}}^0(\mathfrak{U}, -)$, taking degree-$0$ sections under $G$ is compatible with the inclusion $\check{\mathrm{H}}^0(\mathfrak{U}, -) \hookrightarrow \prod_i (-)(D(f_i))$, so this composite is precisely the natural restriction map $\xi \mapsto (\xi|_{D(f_i)})_{i=1}^r$. Since $\xi|_{D(f_i)} = 0$ for every $i$, we conclude that $\xi = 0$. $\square$

For any complex $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ with $K$-injective replacement $\mathcal{I} := \mathcal{I}(\mathcal{M})$, let $\mathcal{Z}^n(\mathcal{I}) := \ker(d_{\mathcal{I}}^n)$ denote the sheaf of $n$-cocycles. Since $\Gamma(X, -)$ is left exact, $\mathrm{Z}^n(\Gamma(X, \mathcal{I})) = \Gamma(X, \mathcal{Z}^n(\mathcal{I}))$, and the composite

$$
\Gamma(X, \mathcal{I}^{n-1}) \longrightarrow \Gamma\bigl(X, \mathcal{Z}^n(\mathcal{I})\bigr) \longrightarrow \Gamma\bigl(X, \mathcal{H}^n(\mathcal{I})\bigr)
$$

vanishes, inducing a canonical morphism

$$
\mathrm{H}^n\bigl(\mathbf{R}\Gamma(X, \mathcal{M})\bigr) \longrightarrow \Gamma\bigl(X, \mathcal{H}^n(\mathcal{M})\bigr).
$$

> **Proposition 4.2 (Derived version of affine vanishing).** Let $X = \operatorname{Spec} R$ be an affine scheme. For any, not necessarily bounded, complex $\mathcal{M} \in \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$ and any $n \in \mathbb{Z}$, the canonical morphism above is an isomorphism:
>
> $$
> \mathrm{H}^n\bigl(\mathbf{R}\Gamma(X, \mathcal{M})\bigr) \xrightarrow{\;\sim\;} \Gamma\bigl(X, \mathcal{H}^n(\mathcal{M})\bigr).
> $$

**Proof.** We proceed in two steps.

*Step 1: $\mathcal{M}$ is cohomologically bounded below.* Apply the hypercohomology spectral sequence of Theorem 3.1(2) to $\mathcal{M}$:

$$
E_2^{p, q} = \mathrm{H}^p\bigl(X,\; \mathcal{H}^q(\mathcal{M})\bigr)
  \Longrightarrow \mathrm{H}^{p+q}\bigl(\mathbf{R}\Gamma(X, \mathcal{M})\bigr).
$$

Since $\mathcal{H}^q(\mathcal{M}) \in \mathsf{QCoh}(X)$, Theorem 4.1 gives $E_2^{p,q} = 0$ for all $p > 0$:

<div class="comm-diagram">
<svg viewBox="0 0 600 315" width="600" height="315" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hypercohomology spectral sequence E2 page for derived affine vanishing" style="font-family: KaTeX_Main, 'Times New Roman', Georgia, serif; font-size: 13.5px;">
  <defs>
    <marker id="ss-arrow-5" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 L 2.2 5 z" fill="currentColor"/>
    </marker>
    <marker id="ss-arrow-5-soft" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 0 1.2 L 9 5 L 0 8.8 L 2.2 5 z" fill="currentColor" fill-opacity="0.75"/>
    </marker>
  </defs>
  <text x="308" y="22" text-anchor="middle" font-size="14" fill="currentColor">
    <tspan font-style="italic">E</tspan><tspan baseline-shift="sub" font-size="72%">2</tspan><tspan baseline-shift="super" font-size="72%" dx="-5" font-style="italic">p,q</tspan><tspan dx="2"> = H</tspan><tspan baseline-shift="super" font-size="72%" font-style="italic">p</tspan>(<tspan font-style="italic">X</tspan>, ℋ<tspan baseline-shift="super" font-size="72%" font-style="italic">q</tspan>(ℳ)) ⟹ H<tspan baseline-shift="super" font-size="72%" font-style="italic">p+q</tspan>(<tspan font-weight="bold">R</tspan>Γ(<tspan font-style="italic">X</tspan>, ℳ))
  </text>
  <!-- Shaded p = 0 column -->
  <rect x="75" y="54" width="136" height="216" fill="currentColor" fill-opacity="0.08"/>
  <!-- Grid lines -->
  <g stroke="currentColor" stroke-opacity="0.18" stroke-width="1">
    <line x1="211" y1="54" x2="211" y2="270"/>
    <line x1="322" y1="54" x2="322" y2="270"/>
    <line x1="433" y1="54" x2="433" y2="270"/>
    <line x1="544" y1="54" x2="544" y2="270"/>
    <line x1="75" y1="54" x2="544" y2="54"/>
    <line x1="75" y1="108" x2="544" y2="108"/>
    <line x1="75" y1="162" x2="544" y2="162"/>
    <line x1="75" y1="216" x2="544" y2="216"/>
  </g>
  <!-- Axes -->
  <line x1="75" y1="270" x2="574" y2="270" stroke="currentColor" stroke-width="1.3" marker-end="url(#ss-arrow-5)"/>
  <line x1="75" y1="270" x2="75" y2="34" stroke="currentColor" stroke-width="1.3" marker-end="url(#ss-arrow-5)"/>
  <text x="583" y="274" font-style="italic" fill="currentColor">p</text>
  <text x="75" y="25" text-anchor="middle" font-style="italic" fill="currentColor">q</text>
  <!-- Ticks -->
  <g fill="currentColor" font-size="13" text-anchor="middle">
    <text x="143" y="292">0</text>
    <text x="266.5" y="292">1</text>
    <text x="377.5" y="292">2</text>
    <text x="488.5" y="292">3</text>
  </g>
  <g fill="currentColor" font-size="13" text-anchor="end">
    <text x="66" y="248"><tspan font-style="italic">n</tspan>−2</text>
    <text x="66" y="194"><tspan font-style="italic">n</tspan>−1</text>
    <text x="66" y="140"><tspan font-style="italic">n</tspan></text>
    <text x="66" y="86"><tspan font-style="italic">n</tspan>+1</text>
  </g>
  <!-- Diagonal p + q = n -->
  <line x1="86" y1="114" x2="424" y2="265" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="2 3"/>
  <rect x="296" y="207" width="52" height="16" rx="2" fill="var(--bg)" fill-opacity="0.9"/>
  <text x="322" y="219" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity="0.78"><tspan font-style="italic">p+q</tspan> = <tspan font-style="italic">n</tspan></text>
  <!-- Dashed differential d_2 = 0 from (0, n+1) to (2, n) -->
  <line x1="196" y1="90" x2="365" y2="132" stroke="currentColor" stroke-opacity="0.75" stroke-width="1.15" stroke-dasharray="4 3" marker-end="url(#ss-arrow-5-soft)"/>
  <rect x="260" y="99" width="44" height="15" rx="2" fill="var(--bg)" fill-opacity="0.92"/>
  <text x="282" y="110.5" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity="0.82"><tspan font-style="italic">d</tspan><tspan baseline-shift="sub" font-size="72%">2</tspan> = 0</text>
  <!-- Column p = 0 entries -->
  <g fill="currentColor" font-size="12.5" text-anchor="middle">
    <text x="143" y="248">Γ(<tspan font-style="italic">X</tspan>, ℋ<tspan baseline-shift="super" font-size="70%" font-style="italic">n</tspan><tspan baseline-shift="super" font-size="70%">−2</tspan>(ℳ))</text>
    <text x="143" y="194">Γ(<tspan font-style="italic">X</tspan>, ℋ<tspan baseline-shift="super" font-size="70%" font-style="italic">n</tspan><tspan baseline-shift="super" font-size="70%">−1</tspan>(ℳ))</text>
    <text x="143" y="140">Γ(<tspan font-style="italic">X</tspan>, ℋ<tspan baseline-shift="super" font-size="70%" font-style="italic">n</tspan>(ℳ))</text>
    <text x="143" y="86">Γ(<tspan font-style="italic">X</tspan>, ℋ<tspan baseline-shift="super" font-size="70%" font-style="italic">n</tspan><tspan baseline-shift="super" font-size="70%">+1</tspan>(ℳ))</text>
  </g>
  <!-- Zero columns p = 1, 2, 3 -->
  <g fill="currentColor" font-size="13" text-anchor="middle">
    <text x="266.5" y="248">0</text><text x="377.5" y="248">0</text><text x="488.5" y="248">0</text>
    <text x="266.5" y="194">0</text><text x="377.5" y="194">0</text><text x="488.5" y="194">0</text>
    <text x="266.5" y="140">0</text><text x="377.5" y="140">0</text><text x="488.5" y="140">0</text>
    <text x="266.5" y="86">0</text><text x="377.5" y="86">0</text><text x="488.5" y="86">0</text>
  </g>
</svg>
</div>

The spectral sequence degenerates at $E_2$:

$$
E_\infty^{p, q} = E_2^{p, q} =
  \begin{cases}
    \Gamma\bigl(X, \mathcal{H}^q(\mathcal{M})\bigr), & p = 0, \\
    0, & p \ne 0.
  \end{cases}
$$

Along the total-degree diagonal $p + q = n$, only $(p, q) = (0, n)$ can be nonzero, so the filtration on $\mathrm{H}^n(\mathbf{R}\Gamma(X, \mathcal{M}))$ has a single nontrivial graded piece, giving the canonical isomorphism

$$
\mathrm{H}^n\bigl(\mathbf{R}\Gamma(X, \mathcal{M})\bigr) \xrightarrow{\;\sim\;} E_\infty^{0, n} = E_2^{0, n} = \Gamma\bigl(X, \mathcal{H}^n(\mathcal{M})\bigr).
$$

*Step 2: The general unbounded case.* For any $\mathcal{M} \in \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$ and any integer $k \ge 0$, consider the canonical truncation $\tau_{\ge -k}\mathcal{M}$, the canonical projection $\pi_k \colon \mathcal{M} \to \tau_{\ge -k}\mathcal{M}$, and the transition epimorphism $q_k \colon \tau_{\ge -(k+1)}\mathcal{M} \twoheadrightarrow \tau_{\ge -k}\mathcal{M}$, which satisfy $q_k \circ \pi_{k+1} = \pi_k$. Applying the functorial $K$-injective replacement $\mathcal{I}$ of Theorem 1.8(1), set $\mathcal{I}_k := \mathcal{I}(\tau_{\ge -k}\mathcal{M})$, $p_k := \mathcal{I}(q_k) \colon \mathcal{I}_{k+1} \to \mathcal{I}_k$, and $f_k := \eta_{\tau_{\ge -k}\mathcal{M}} \circ \pi_k \colon \mathcal{M} \to \mathcal{I}_k$, so that $p_k \circ f_{k+1} = f_k$ holds strictly. Let $\mathcal{P} := \prod_{k \ge 0} \mathcal{I}_k$, define $\phi := \mathrm{id}_{\mathcal{P}} - p \colon \mathcal{P} \to \mathcal{P}$ where $p((s_k)_{k \ge 0}) = (p_k(s_{k+1}))_{k \ge 0}$, and form the homotopy inverse limit

$$
\mathcal{L} := \operatorname{Cone}\bigl(\mathcal{P} \xrightarrow{\;\phi\;} \mathcal{P}\bigr)[-1] \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X)).
$$

By Lemma 2.2(3), $\mathcal{L}$ is $K$-injective. By Definition 1.11, $\mathcal{L}^n = \mathcal{P}^{n-1} \oplus \mathcal{P}^n$ with differential $d_{\mathcal{L}}^n(y, x) = (-d_{\mathcal{P}}^{n-1} y - \phi^n(x),\; d_{\mathcal{P}}^n x)$. Since $\phi \circ (f_k)_{k \ge 0} = 0$, the map $\varphi^n(z) := (0, (f_k^n(z))_{k \ge 0})$ defines a closed degree-$0$ morphism $\varphi \colon \mathcal{M} \to \mathcal{L}$ whose composite with the projection $\mathrm{pr}_k \circ \pi[-1] \colon \mathcal{L} \to \mathcal{P} \to \mathcal{I}_k$ is precisely $f_k$.

Let $U = D(g) = \operatorname{Spec}(R_g) \subset X$ be any principal affine open subset. Because $\Gamma(U, -)$ commutes strictly with arbitrary products, shifts, and mapping cones, the long exact sequence in cohomology of $\mathcal{L}(U) = \operatorname{Cone}(\mathcal{P}(U) \xrightarrow{\phi} \mathcal{P}(U))[-1]$ together with the exactness of arbitrary products in $\mathsf{Mod}(\mathbb{Z})$ yields, for each $n \in \mathbb{Z}$, a short exact sequence

$$
0 \longrightarrow \operatorname{coker}\bigl(\mathrm{H}^{n-1}(\phi(U))\bigr)
    \longrightarrow \mathrm{H}^n\bigl(\mathcal{L}(U)\bigr)
    \xrightarrow{\;\mathrm{H}^n(\pi[-1](U))\;} \ker\bigl(\mathrm{H}^n(\phi(U))\bigr)
    \longrightarrow 0.
$$

By Lemma 2.2(1), $\mathcal{I}_k|_U$ is a $K$-injective replacement of $(\tau_{\ge -k}\mathcal{M})|_U$ on the affine scheme $U$, so Step 1 gives, for every $m \in \mathbb{Z}$ and $k \ge 0$,

$$
\mathrm{H}^m\bigl(\mathcal{I}_k(U)\bigr)
  \xrightarrow{\;\sim\;} \Gamma\bigl(U,\; \mathcal{H}^m(\tau_{\ge -k}\mathcal{M})\bigr)
  = \begin{cases}
      \Gamma\bigl(U,\; \mathcal{H}^m(\mathcal{M})\bigr), & m \ge -k, \\
      0, & m < -k,
    \end{cases}
$$

with transition maps $p_k$ inducing the identity for $k \ge \max(0, -m)$. Thus $\mathrm{H}^m(\phi(U))$ is surjective for every $m \in \mathbb{Z}$: indeed, setting $N := \max(0, -m)$, for any $(b_k) \in \prod_{k \ge 0} \mathrm{H}^m(\mathcal{I}_k(U))$ we take $a_k = 0$ for $k \le N$ and define $a_{k+1} = a_k - b_k$ recursively for $k \ge N$, solving $a_k - p_k(a_{k+1}) = b_k$. Moreover, projection onto any component with $k \ge \max(0, -n)$ induces an isomorphism $\ker(\mathrm{H}^n(\phi(U))) \xrightarrow{\sim} \mathrm{H}^n(\mathcal{I}_k(U))$. Therefore, for every $n \in \mathbb{Z}$ and every $k \ge \max(0, -n)$, we obtain an isomorphism

$$
\mathrm{H}^n\bigl(\mathcal{L}(U)\bigr)
  \xrightarrow{\;\sim\;} \mathrm{H}^n\bigl(\mathcal{I}_k(U)\bigr)
  \xrightarrow{\;\sim\;} \Gamma\bigl(U,\; \mathcal{H}^n(\mathcal{M})\bigr).
$$

Taking the filtered colimit of these isomorphisms over the neighborhood basis $\{D(g)\}_{x \in D(g)}$ of any point $x \in X$ and comparing with $\mathrm{pr}_k \circ \pi[-1] \circ \varphi = f_k$, note that for $k \ge \max(0, -n)$ the map $\mathcal{H}^n(f_k) = \mathcal{H}^n(\eta_{\tau_{\ge -k}\mathcal{M}}) \circ \mathcal{H}^n(\pi_k)$ is an isomorphism. Hence the map on stalks $\mathcal{H}^n(\varphi)_x \colon \mathcal{H}^n(\mathcal{M})_x \to \mathcal{H}^n(\mathcal{L})_x$ is an isomorphism for all $x \in X$ and $n \in \mathbb{Z}$, so $\varphi \colon \mathcal{M} \xrightarrow{\sim} \mathcal{L}$ is a quasi-isomorphism and $\mathcal{L}$ is a $K$-injective replacement of $\mathcal{M}$. Taking $U = X$ yields

$$
\mathrm{H}^n\bigl(\mathbf{R}\Gamma(X, \mathcal{M})\bigr)
  \cong \mathrm{H}^n\bigl(\mathcal{L}(X)\bigr)
  \xrightarrow{\;\sim\;} \Gamma\bigl(X,\; \mathcal{H}^n(\mathcal{M})\bigr).
$$

By naturality of the canonical morphism $\mathrm{H}^n(\mathbf{R}\Gamma(X, -)) \to \Gamma(X, \mathcal{H}^n(-))$ along $\pi_k \colon \mathcal{M} \to \tau_{\ge -k}\mathcal{M}$, and the fact that $\mathcal{H}^n(\pi_k)$ is an isomorphism whenever $k \ge \max(0, -n)$, this isomorphism coincides with the canonical morphism. $\square$

For an affine scheme $X = \operatorname{Spec} R$, classical algebraic geometry provides an adjoint equivalence of abelian categories

$$
\widetilde{(-)} \colon \mathsf{Mod}(R) \;\rightleftarrows\; \mathsf{QCoh}(X) \colon \Gamma(X, -).
$$

Viewing $\widetilde{(-)}$ as the composite $\mathsf{Mod}(R) \xrightarrow{\sim} \mathsf{QCoh}(X) \hookrightarrow \mathsf{Mod}(X)$, it is an exact functor and remains left adjoint to the global sections functor $\Gamma(X, -) \colon \mathsf{Mod}(X) \to \mathsf{Mod}(R)$.

> **Theorem 4.3 (dg-derived equivalence for affine schemes).** Let $X = \operatorname{Spec} R$ be an affine scheme. The pair of dg-quasi-functors
>
> $$
> \widetilde{(-)} \colon \mathsf{D}_{\mathrm{dg}}(R) \;\rightleftarrows\; \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X) \colon \mathbf{R}\Gamma(X, -)
> $$
>
> forms a mutually quasi-inverse dg-adjoint quasi-equivalence, which restricts to a dg-quasi-equivalence $\mathsf{D}_{\mathrm{dg}}^b(R) \simeq \mathsf{D}_{\mathrm{dg},\mathrm{qc}}^b(X)$ between the bounded subcategories.

**Proof.** We first check that both functors are well-defined. For $N \in \mathsf{D}_{\mathrm{dg}}(R)$, exactness of $\widetilde{(-)}$ and its landing in $\mathsf{QCoh}(X)$ give $\mathcal{H}^n(\widetilde{N}) \cong \widetilde{\mathrm{H}^n(N)} \in \mathsf{QCoh}(X)$, so after $K$-injective replacement $\widetilde{N}$ lies in $\mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$. Conversely, every $\mathcal{M} \in \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$ is already $K$-injective by Definition 1.10(2), so Lemma 2.2(1) immediately gives $\mathbf{R}\Gamma(X, \mathcal{M}) \simeq \Gamma(X, \mathcal{M}) \in \mathsf{D}_{\mathrm{dg}}(R)$; in fact, $\Gamma(X, -) \colon \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X) \to \mathsf{D}_{\mathrm{dg}}(R)$ is a strict dg-functor.

For any $N \in \mathsf{D}_{\mathrm{dg}}(R)$ and $\mathcal{M} \in \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$, the ordinary adjunction $\widetilde{(-)} \dashv \Gamma(X, -)$ directly yields a natural quasi-isomorphism of mapping complexes:

$$
\begin{aligned}
    \operatorname{Hom}^{\bullet}_{\mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)}(\widetilde{N}, \mathcal{M})
    &\simeq \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}\bigl(\widetilde{N},\; \mathcal{M}\bigr) \\
    &\cong \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(R))}\bigl(N,\; \Gamma(X, \mathcal{M})\bigr) \\
    &\simeq \operatorname{Hom}^{\bullet}_{\mathsf{D}_{\mathrm{dg}}(R)}\bigl(N,\; \mathbf{R}\Gamma(X, \mathcal{M})\bigr).
  \end{aligned}
$$

To prove that this dg-adjunction is a quasi-equivalence, it suffices to verify that both the unit $\eta_N \colon N \to \mathbf{R}\Gamma(X, \widetilde{N})$ and the counit $\varepsilon_{\mathcal{M}} \colon \widetilde{\mathbf{R}\Gamma(X, \mathcal{M})} \to \mathcal{M}$ are quasi-isomorphisms:

- For any $N \in \mathsf{D}_{\mathrm{dg}}(R)$ and $n \in \mathbb{Z}$, since $\widetilde{N} \in \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$, the composite of $\mathrm{H}^n(\eta_N) \colon \mathrm{H}^n(N) \to \mathrm{H}^n(\mathbf{R}\Gamma(X, \widetilde{N}))$ with the canonical isomorphism $\mathrm{H}^n(\mathbf{R}\Gamma(X, \widetilde{N})) \xrightarrow{\sim} \Gamma(X, \mathcal{H}^n(\widetilde{N}))$ of Proposition 4.2 equals the canonical isomorphism induced by the equivalence $\mathsf{Mod}(R) \simeq \mathsf{QCoh}(X)$ and the exactness of $\widetilde{(-)}$:

   $$
   \mathrm{H}^n(N)
       \xrightarrow{\;\sim\;} \Gamma\bigl(X, \widetilde{\mathrm{H}^n(N)}\bigr)
       \xrightarrow{\;\sim\;} \Gamma\bigl(X, \mathcal{H}^n(\widetilde{N})\bigr).
   $$

   Hence $\mathrm{H}^n(\eta_N)$ is an isomorphism for all $n \in \mathbb{Z}$, so $\eta_N$ is a quasi-isomorphism.

- For any $\mathcal{M} \in \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$ and $n \in \mathbb{Z}$, exactness of $\widetilde{(-)}$ and the fact that $\mathcal{H}^n(\mathcal{M}) \in \mathsf{QCoh}(X)$, together with Proposition 4.2 and $\mathsf{Mod}(R) \simeq \mathsf{QCoh}(X)$, show that $\varepsilon_{\mathcal{M}}$ induces on cohomology sheaves the composite

   $$
   \mathcal{H}^n\bigl(\widetilde{\mathbf{R}\Gamma(X, \mathcal{M})}\bigr)
       \cong \widetilde{\mathrm{H}^n\bigl(\mathbf{R}\Gamma(X, \mathcal{M})\bigr)}
       \xrightarrow{\;\sim\;} \widetilde{\Gamma\bigl(X, \mathcal{H}^n(\mathcal{M})\bigr)}
       \xrightarrow{\;\sim\;} \mathcal{H}^n(\mathcal{M}),
   $$

   so $\mathcal{H}^n(\varepsilon_{\mathcal{M}})$ is an isomorphism for all $n \in \mathbb{Z}$, and hence $\varepsilon_{\mathcal{M}}$ is a quasi-isomorphism.

Therefore $\widetilde{(-)}$ and $\mathbf{R}\Gamma(X, -)$ give a dg-quasi-equivalence $\mathsf{D}_{\mathrm{dg}}(R) \simeq \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$. Moreover, by Proposition 4.2, $\mathcal{M}$ has only finitely many nonzero cohomology sheaves if and only if $\mathbf{R}\Gamma(X, \mathcal{M})$ has only finitely many nonzero cohomology modules, so the equivalence restricts to $\mathsf{D}_{\mathrm{dg}}^b(R) \simeq \mathsf{D}_{\mathrm{dg},\mathrm{qc}}^b(X)$. $\square$

> **Remark 4.4.** The proof above is completely independent of Theorem 1.13 and provides a self-contained proof of the Bökstedt–Neeman theorem in the affine case, namely $\mathsf{D}_{\mathrm{dg}}(R) \simeq \mathsf{D}_{\mathrm{dg}}(\mathsf{QCoh}(\operatorname{Spec} R)) \simeq \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(\operatorname{Spec} R)$.

We next translate the derived functors of Section 2 across the equivalence of Theorem 4.3 into derived operations on complexes of modules, and deduce the basic cohomological properties of affine morphisms. Below, the derived tensor product $-\otimes^{\mathbf{L}}_R-$ and derived mapping complex $\mathbf{R}\!\operatorname{Hom}_R$ on $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(R))$ are defined using $K$-flat and $K$-injective replacements in the same way.

> **Proposition 4.5 (Compatibility of derived functors under the affine equivalence).** Let $\varphi \colon R \to S$ be a homomorphism of commutative rings, inducing the affine morphism $f \colon X = \operatorname{Spec} S \to Y = \operatorname{Spec} R$.
>
> 1. **Derived tensor product:** For any $M, N \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(R))$, there is a natural quasi-isomorphism
>
>    $$
>    \widetilde{M} \otimes^{\mathbf{L}}_{\mathcal{O}_Y} \widetilde{N}
>        \simeq \widetilde{M \otimes^{\mathbf{L}}_R N}.
>    $$
>
> 2. **Derived pullback and pushforward:** For any $M \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(R))$ and $N \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(S))$, denoting by $N_R \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(R))$ the complex obtained from $N$ by restriction of scalars along $\varphi$, there are natural quasi-isomorphisms
>
>    $$
>    \mathbf{L}f^*(\widetilde{M}) \simeq \widetilde{M \otimes^{\mathbf{L}}_R S}, \qquad
>        \mathbf{R}f_*(\widetilde{N}) \simeq \widetilde{N_R}.
>    $$
>
> 3. **Derived mapping complexes and perfect complexes:** For any $M, N \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(R))$, there is a natural quasi-isomorphism $\mathbf{R}\!\operatorname{Hom}_Y(\widetilde{M}, \widetilde{N}) \simeq \mathbf{R}\!\operatorname{Hom}_R(M, N)$. Letting $\mathsf{Perf}(R) \subset \mathsf{D}_{\mathrm{dg}}(R)$ denote the full dg-subcategory of objects equivalent in $\mathsf{D}_{\mathrm{dg}}(R)$ to bounded complexes of finitely generated projective $R$-modules, the functor $\widetilde{(-)}$ restricts to a dg-quasi-equivalence $\mathsf{Perf}(R) \xrightarrow{\sim} \mathsf{Perf}(Y)$. Moreover, when $M \in \mathsf{Perf}(R)$, there is a natural sheafified quasi-isomorphism $\mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_Y}(\widetilde{M}, \widetilde{N}) \simeq \widetilde{\mathbf{R}\!\operatorname{Hom}_R(M, N)}$.

**Proof.** We first observe that if $P \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(R))$ is $K$-flat, then $\widetilde{P} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$ is also $K$-flat. Indeed, for any acyclic complex $\mathcal{A} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$ and any prime $\mathfrak{p} \in \operatorname{Spec} R$, taking stalks at $\mathfrak{p}$ gives

$$
\bigl(\widetilde{P} \otimes_{\mathcal{O}_Y} \mathcal{A}\bigr)_{\mathfrak{p}}
  \cong (P \otimes_R R_{\mathfrak{p}}) \otimes_{R_{\mathfrak{p}}} \mathcal{A}_{\mathfrak{p}}
  \cong P \otimes_R \mathcal{A}_{\mathfrak{p}}.
$$

Since $\mathcal{A}_{\mathfrak{p}}$ is acyclic and $P$ is $K$-flat, the right-hand side is acyclic; hence $\widetilde{P} \otimes_{\mathcal{O}_Y} \mathcal{A}$ is acyclic.

1. Choose a $K$-flat replacement $P \xrightarrow{\sim} M$ in $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(R))$. Since $\widetilde{(-)}$ is exact and preserves $K$-flatness, $\widetilde{P} \xrightarrow{\sim} \widetilde{M}$ is a $K$-flat replacement of $\widetilde{M}$, and therefore $\widetilde{M} \otimes^{\mathbf{L}}_{\mathcal{O}_Y} \widetilde{N} \simeq \widetilde{P} \otimes_{\mathcal{O}_Y} \widetilde{N} \cong \widetilde{P \otimes_R N} \simeq \widetilde{M \otimes^{\mathbf{L}}_R N}$.

2. Using the same $K$-flat replacement $P \xrightarrow{\sim} M$, we obtain $\mathbf{L}f^*(\widetilde{M}) \simeq f^*(\widetilde{P}) \cong \widetilde{P \otimes_R S} \simeq \widetilde{M \otimes^{\mathbf{L}}_R S}$. For derived pushforward, consider the natural closed degree-$0$ morphism

   $$
   \widetilde{N_R} \xrightarrow{\;\cong\;} f_*(\widetilde{N})
       \xrightarrow{\;f_*(\eta_{\widetilde{N}})\;} f_*\bigl(\mathcal{I}(\widetilde{N})\bigr)
       = \mathbf{R}f_*(\widetilde{N}).
   $$

   For any principal open subset $D(g) \subset Y$, its preimage $f^{-1}(D(g)) = D(\varphi(g)) = \operatorname{Spec}(S_{\varphi(g)})$ is affine; taking sections over $D(g)$ turns the morphism above into

   $$
   (N_R)_g \cong \Gamma\bigl(D(\varphi(g)), \widetilde{N}\bigr)
       \longrightarrow \Gamma\bigl(D(\varphi(g)), \mathcal{I}(\widetilde{N})\bigr)
       \simeq \mathbf{R}\Gamma\bigl(D(\varphi(g)), \widetilde{N}|_{D(\varphi(g))}\bigr).
   $$

   By Proposition 4.2 applied to $D(\varphi(g))$, this induces an isomorphism in every cohomological degree, and hence is a quasi-isomorphism on all stalks. Thus $\widetilde{N_R} \xrightarrow{\sim} \mathbf{R}f_*(\widetilde{N})$.

3. The quasi-isomorphism $\mathbf{R}\!\operatorname{Hom}_Y(\widetilde{M}, \widetilde{N}) \simeq \mathbf{R}\!\operatorname{Hom}_R(M, N)$ follows directly from the dg-quasi-equivalence of Theorem 4.3. If $P \in \mathsf{Perf}(R)$ is a bounded complex of finitely generated projective $R$-modules, then $\widetilde{P} \in \mathsf{Perf}(Y)$ because finitely generated projective modules are locally finite free on $\operatorname{Spec} R$. Conversely, if $\widetilde{M} \in \mathsf{Perf}(Y)$, then $M \in \mathsf{Perf}(R)$ by [`Tag 08EB`](https://stacks.math.columbia.edu/tag/08EB) in the Stacks Project, so $\widetilde{(-)}$ restricts to a dg-quasi-equivalence $\mathsf{Perf}(R) \xrightarrow{\sim} \mathsf{Perf}(Y)$.

   Finally, suppose $M \in \mathsf{Perf}(R)$, and replace $M$ by a bounded complex $P \simeq M$ of finitely generated projective $R$-modules. Because $P$ is bounded and termwise projective, $\operatorname{Hom}^{\bullet}_R(P, -)$ and $\operatorname{Hom}^{\bullet}_{R_g}(P_g, -)$ preserve quasi-isomorphisms of complexes of $R$-modules and $R_g$-modules, respectively, so $\mathbf{R}\!\operatorname{Hom}_R(M, N) \simeq \operatorname{Hom}^{\bullet}_R(P, N)$. Because $P$ is bounded and termwise finitely generated projective, for every principal open $D(g) = \operatorname{Spec}(R_g)$ there is a canonical isomorphism $\operatorname{Hom}^{\bullet}_R(P, N)_g \xrightarrow{\cong} \operatorname{Hom}^{\bullet}_{R_g}(P_g, N_g)$, yielding a strict isomorphism $\widetilde{\operatorname{Hom}^{\bullet}_R(P, N)} \cong \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_Y}(\widetilde{P}, \widetilde{N})$. The natural morphism

   $$
   \begin{aligned}
         \widetilde{\mathbf{R}\!\operatorname{Hom}_R(M, N)}
         &\simeq \widetilde{\operatorname{Hom}^{\bullet}_R(P, N)}
         \cong \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_Y}(\widetilde{P}, \widetilde{N}) \\
         &\longrightarrow \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_Y}\bigl(\widetilde{P}, \mathcal{I}(\widetilde{N})\bigr)
         = \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_Y}(\widetilde{P}, \widetilde{N})
       \end{aligned}
   $$

   therefore induces on each principal open $D(g)$ the composite

   $$
   \operatorname{Hom}^{\bullet}_{R_g}(P_g, N_g)
       \xrightarrow{\;\sim\;} \mathbf{R}\!\operatorname{Hom}_{R_g}(P_g, N_g)
       \simeq \mathbf{R}\!\operatorname{Hom}_{D(g)}(\widetilde{P_g}, \widetilde{N_g})
       \simeq \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_Y}(\widetilde{P}, \widetilde{N})(D(g)),
   $$

   where the last two steps follow from Theorem 4.3 and Lemma 2.2(1), respectively. Thus it is a quasi-isomorphism.

$\square$

> **Corollary 4.6 (Cohomology of affine morphisms).** Let $f \colon X \to Y$ be an affine morphism, meaning that $f^{-1}(V) \subset X$ is affine for every affine open subset $V \subset Y$. Then:
>
> 1. for any $\mathcal{M} \in \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$, we have $\mathbf{R}f_*\mathcal{M} \in \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(Y)$, and the canonical map $\mathcal{H}^n(\mathbf{R}f_*\mathcal{M}) \xrightarrow{\sim} f_*(\mathcal{H}^n(\mathcal{M}))$ is an isomorphism for all $n \in \mathbb{Z}$;
>
> 2. for any quasi-coherent sheaf $\mathcal{F} \in \mathsf{QCoh}(X)$, we have $f_*\mathcal{F} \in \mathsf{QCoh}(Y)$, $\mathrm{R}^p f_*\mathcal{F} = 0$ for all $p > 0$, and canonical isomorphisms $\mathrm{H}^p(Y, f_*\mathcal{F}) \xrightarrow{\sim} \mathrm{H}^p(X, \mathcal{F})$ for all $p \ge 0$.

**Proof.** For (1), set $\mathcal{I} := \mathcal{I}(\mathcal{M})$. Since $f_*$ is left exact, $\mathcal{Z}^n(f_*\mathcal{I}) = f_*(\mathcal{Z}^n(\mathcal{I}))$, and the composite $f_*(\mathcal{I}^{n-1}) \to f_*(\mathcal{Z}^n(\mathcal{I})) \to f_*(\mathcal{H}^n(\mathcal{I}))$ vanishes, inducing a global canonical morphism of sheaves

$$
\mathcal{H}^n(\mathbf{R}f_*\mathcal{M}) = \mathcal{H}^n(f_*\mathcal{I})
  \longrightarrow f_*\bigl(\mathcal{H}^n(\mathcal{I})\bigr)
  \cong f_*\bigl(\mathcal{H}^n(\mathcal{M})\bigr).
$$

Both quasi-coherence of the target and the property of being an isomorphism are local on $Y$. Let $V = \operatorname{Spec} R \subset Y$ be an affine open subset, and write $U := f^{-1}(V) = \operatorname{Spec} S$ and $f_V \colon U \to V$. By Lemma 2.5(4), $(\mathbf{R}f_*\mathcal{M})|_V \simeq \mathbf{R}f_{V,*}(\mathcal{M}|_U)$. By Theorem 4.3, setting $N := \mathbf{R}\Gamma(U, \mathcal{M}|_U) \in \mathsf{D}_{\mathrm{dg}}(S)$ gives $\mathcal{M}|_U \simeq \widetilde{N}$. By Proposition 4.5(2), $\mathbf{R}f_{V,*}(\mathcal{M}|_U) \simeq \widetilde{N_R} \in \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(V)$, and the restriction of the canonical morphism to $V$ becomes the isomorphism $\mathcal{H}^n(\widetilde{N_R}) \cong \widetilde{\mathrm{H}^n(N)_R} \cong f_{V,*}(\widetilde{\mathrm{H}^n(N)}) \cong f_*(\mathcal{H}^n(\mathcal{M}))|_V$. This proves (1).

For (2), applying (1) to $\mathcal{M} = \mathcal{F}[0]$ immediately gives $f_*\mathcal{F} \in \mathsf{QCoh}(Y)$ and $\mathrm{R}^p f_*\mathcal{F} = \mathcal{H}^p(\mathbf{R}f_*\mathcal{F}) = 0$ for $p > 0$, so $\mathbf{R}f_*\mathcal{F} \simeq f_*\mathcal{F}[0]$. Taking cohomology in the quasi-isomorphism $\mathbf{R}\Gamma(X, \mathcal{F}) \simeq \mathbf{R}\Gamma(Y, \mathbf{R}f_*\mathcal{F}) \simeq \mathbf{R}\Gamma(Y, f_*\mathcal{F})$ of Remark 2.7 yields $\mathrm{H}^p(Y, f_*\mathcal{F}) \xrightarrow{\sim} \mathrm{H}^p(X, \mathcal{F})$. Equivalently, the Leray spectral sequence of Corollary 3.4 degenerates at $E_2$ to the single row $q = 0$. $\square$

> **Theorem 4.7 (Serre's criterion for affineness).** Let $X$ be a quasi-compact and semi-separated scheme. The following conditions are equivalent:
>
> 1. $X$ is affine;
>
> 2. $\mathrm{H}^p(X, \mathcal{F}) = 0$ for every $\mathcal{F} \in \mathsf{QCoh}(X)$ and every $p > 0$;
>
> 3. $\mathrm{H}^1(X, \mathcal{I}) = 0$ for every quasi-coherent ideal sheaf $\mathcal{I} \subset \mathcal{O}_X$.

**Proof.** $(1) \Rightarrow (2)$ is Theorem 4.1, and $(2) \Rightarrow (3)$ is trivial. We prove $(3) \Rightarrow (1)$. Set $A := \Gamma(X, \mathcal{O}_X)$. For any global section $f \in A$, let $X_f$ be its nonvanishing locus, i.e., the principal open subset

$$
X_f := \bigl\{\, y \in X \;\big|\; f_y \notin \mathfrak{m}_y \,\bigr\}
       = \bigl\{\, y \in X \;\big|\; f(y) \neq 0 \in \kappa(y) \,\bigr\}.
$$

Its intersection with any affine open $U \subset X$ is the distinguished affine open $X_f \cap U = U_{f|_U}$, and $X_f$ is the preimage of $D(f)$ under the canonical morphism $\varphi \colon X \to \operatorname{Spec} A$. We prove that $\varphi \colon X \to \operatorname{Spec} A$ is an isomorphism in four steps.

*Step 1: Approximating affine neighborhoods of closed points by principal opens.* Let $x \in X$ be a closed point and $U_x \subset X$ an affine open neighborhood of $x$. Equip the closed subsets $Z := X \setminus U_x$ and $Z \cup \{x\}$ with their reduced induced closed subscheme structures, and denote their quasi-coherent ideal sheaves by $\mathcal{I}_Z, \mathcal{I}_{Z \cup \{x\}} \subset \mathcal{O}_X$. Because $x$ is closed, $Z \cup \{x\}$ agrees with $Z$ on $X \setminus \{x\}$, while $\mathcal{I}_Z|_{U_x} = \mathcal{O}_{U_x}$. Checking on stalks gives a short exact sequence in $\mathsf{Mod}(X)$:

$$
0 \longrightarrow \mathcal{I}_{Z \cup \{x\}} \longrightarrow \mathcal{I}_Z \longrightarrow i_{x,*} \kappa(x) \longrightarrow 0,
$$

where $i_{x,*} \kappa(x)$ is the skyscraper sheaf at $x$ with value the residue field $\kappa(x)$. In the long exact sequence of sheaf cohomology, condition (3) gives $\mathrm{H}^1(X, \mathcal{I}_{Z \cup \{x\}}) = 0$, so the map $\Gamma(X, \mathcal{I}_Z) \to \kappa(x)$ is surjective. Choose $f_x \in \Gamma(X, \mathcal{I}_Z) \subset A$ mapping to $1 \in \kappa(x)$. Then $f_x$ vanishes on $Z$ and is nonzero at $x$, so $x \in X_{f_x} \subset U_x$. Since $U_x$ is affine, $X_{f_x} = (U_x)_{f_x|_{U_x}}$ is also affine.

*Step 2: Extracting a finite affine cover by quasi-compactness.* Let $W_0 := \bigcup_{x \text{ closed}} X_{f_x} \subset X$. Its complement $T := X \setminus W_0$ is a closed subset containing no closed points. In any quasi-compact scheme, Zorn's lemma implies that every nonempty closed subset contains a closed point; hence $T = \emptyset$, so $\{X_{f_x}\}$ covers $X$. By quasi-compactness of $X$, there exist finitely many elements $f_1, \dots, f_n \in A$ such that $X = \bigcup_{i=1}^n X_{f_i}$ with each $X_{f_i}$ affine.

*Step 3: Showing that $f_1, \dots, f_n$ generate the unit ideal of $A$.* Set $\mathcal{J}_0 = 0$, and for each $1 \le k \le n$ let $\mathcal{J}_k := (f_1, \dots, f_k)\mathcal{O}_X \subset \mathcal{O}_X$ be the quasi-coherent ideal sheaf generated by $f_1, \dots, f_k$. We prove by induction on $k$ that the map

$$
A^{\oplus k} \longrightarrow \Gamma(X, \mathcal{J}_k), \qquad
  (a_1, \dots, a_k) \longmapsto \sum_{i=1}^k a_i f_i,
$$

is surjective. For any $1 \le k \le n$, the kernel $\mathcal{I}_k = \ker(\mathcal{O}_X \xrightarrow{\cdot f_k} \mathcal{O}_X / \mathcal{J}_{k-1}) \subset \mathcal{O}_X$ of the epimorphism $\mathcal{O}_X \xrightarrow{\cdot f_k} \mathcal{J}_k / \mathcal{J}_{k-1}$ is a quasi-coherent ideal sheaf. From the short exact sequence

$$
0 \longrightarrow \mathcal{I}_k \longrightarrow \mathcal{O}_X \xrightarrow{\;\cdot f_k\;} \mathcal{J}_k / \mathcal{J}_{k-1} \longrightarrow 0
$$

and the vanishing $\mathrm{H}^1(X, \mathcal{I}_k) = 0$, the map $A = \Gamma(X, \mathcal{O}_X) \xrightarrow{\cdot f_k} \Gamma(X, \mathcal{J}_k / \mathcal{J}_{k-1})$ is surjective. Given any $s \in \Gamma(X, \mathcal{J}_k)$, choose $a_k \in A$ such that $s - a_k f_k$ maps to $0$ in $\Gamma(X, \mathcal{J}_k / \mathcal{J}_{k-1})$. By left exactness of $\Gamma(X, -)$, we have $s - a_k f_k \in \Gamma(X, \mathcal{J}_{k-1})$, and the induction hypothesis gives $s = \sum_{i=1}^k a_i f_i$ for some $a_i \in A$. Since $X = \bigcup_{i=1}^n X_{f_i}$, at every point at least one $f_i$ is a unit in the stalk, so $\mathcal{J}_n = \mathcal{O}_X$. Applying the claim to $1 \in \Gamma(X, \mathcal{O}_X) = \Gamma(X, \mathcal{J}_n)$ yields $(f_1, \dots, f_n) = A$.

*Step 4: Verifying that $\varphi \colon X \to \operatorname{Spec} A$ is an isomorphism.* Since $(f_1, \dots, f_n) = A$, the open subsets $\{D(f_i)\}_{i=1}^n$ cover $\operatorname{Spec} A$ and satisfy $\varphi^{-1}(D(f_i)) = X_{f_i}$. Because both $X_{f_i}$ and $D(f_i) = \operatorname{Spec}(A_{f_i})$ are affine, it suffices to show that for every $f \in A$, the canonical ring homomorphism $A_f = \Gamma(X, \mathcal{O}_X)_f \to \Gamma(X_f, \mathcal{O}_X)$ is an isomorphism. Since $X$ is quasi-compact and semi-separated, choose a finite affine open cover $X = \bigcup_\alpha U_\alpha$; then every pairwise intersection $U_\alpha \cap U_\beta$ is also affine, and the sheaf axiom gives an exact sequence

$$
0 \longrightarrow \Gamma(X, \mathcal{O}_X)
    \longrightarrow \prod_\alpha \Gamma(U_\alpha, \mathcal{O}_X)
    \longrightarrow \prod_{\alpha,\beta} \Gamma(U_\alpha \cap U_\beta, \mathcal{O}_X).
$$

Both products are finite, and localization $(-)_f$ preserves exactness and finite products, while $\Gamma(U, \mathcal{O}_X)_f \xrightarrow{\sim} \Gamma(U_f, \mathcal{O}_X)$ holds for every affine open $U$. Comparing with the sheaf axiom exact sequence for the cover $\{U_{\alpha, f}\}$ of $X_f$ yields $A_f \xrightarrow{\sim} \Gamma(X_f, \mathcal{O}_X)$. Thus every restriction $\varphi|_{X_{f_i}} \colon X_{f_i} \to D(f_i)$ is an isomorphism, and hence $\varphi \colon X \to \operatorname{Spec} A$ is an isomorphism. $\square$

> **Remark 4.8.** Theorem 4.7 holds more generally for any quasi-compact and quasi-separated scheme: in Step 4, when proving $A_f \xrightarrow{\sim} \Gamma(X_f, \mathcal{O}_X)$, one simply covers each quasi-compact intersection $U_\alpha \cap U_\beta$ by finitely many affine open subsets.
