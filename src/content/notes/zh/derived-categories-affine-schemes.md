---
title: "仿射概形的导出范畴"
date: 2026-12-31
pdf: "/notes/derived-categories-affine-schemes-zh.pdf"
draft: false
---

这篇是我讨论班的一部分笔记，感谢LLM把我的手稿整理成tex文件。

---

## 1. 导出范畴

首先回顾半分离性的定义与常见性质。下文将仿射态射理解为在任意仿射开集下的原像均为仿射开集的概形态射。

> **定义 1.1（半分离态射与半分离概形）.** 称概形态射 $f \colon X \to Y$ 为<em>半分离态射</em>（semi-separated morphism），如果相对对角态射 $\Delta_{X/Y} \colon X \to X \times_Y X$ 是仿射态射。称概形 $X$ 为<em>半分离概形</em>（semi-separated scheme），如果结构态射 $X \to \operatorname{Spec} \mathbb{Z}$ 为半分离态射，即绝对对角线 $\Delta_X \colon X \to X \times_{\operatorname{Spec} \mathbb{Z}} X$ 为仿射态射。

按仿射态射在目标上的局部性，概形 $X$ 半分离当且仅当存在仿射开覆盖 $\{U_i\}$ 使得任意两个开集的交 $U_i \cap U_j = \Delta_X^{-1}(U_i \times_{\operatorname{Spec} \mathbb{Z}} U_j)$ 仍为仿射开集，从而等价于 $X$ 中任意两个仿射开集的交均为仿射开集。特别地，$X$ 拟紧半分离当且仅当存在有限仿射开覆盖使得任意两项之交均为仿射开集。

> **注 1.2（半分离态射的基本性质）.** 直接利用仿射态射对基变换与复合的封闭性，以及任意概形态射的对角线均为局部闭浸入、从而为单态射这一基本事实，容易验证如下常见性质：
>
> 1. **与仿射、浸入、分离及拟分离的关系**：仿射态射与分离态射的对角线为闭浸入，开浸入、闭浸入及局部闭浸入的对角线为同构，它们都是仿射态射。故仿射态射、浸入与分离态射皆为半分离态射；特别地，仿射概形与分离概形皆半分离。又因仿射态射必拟紧，半分离态射必拟分离，半分离概形必拟分离。
>
> 2. **基变换与复合**：半分离态射对任意基变换与复合封闭。事实上，对基变换 $X' = X \times_Y Y' \to Y'$，相对对角线 $\Delta_{X'/Y'}$ 为 $\Delta_{X/Y}$ 的基变换；对可复合态射 $X \xrightarrow{f} Y \xrightarrow{g} Z$，相对对角线 $\Delta_{X/Z}$ 分解为
>
>    $$
>    X \xrightarrow{\;\Delta_{X/Y}\;} X \times_Y X \xrightarrow{\;j\;} X \times_Z X,
>    $$
>
>    其中 $j$ 为 $\Delta_{Y/Z}$ 沿 $f \times g$ 相关映射的基变换。
>
> 3. **消去律**：若复合态射 $g \circ f \colon X \to Z$ 为半分离态射，则无需对 $g$ 加任何假设，$f \colon X \to Y$ 自动半分离。这是因为在上述分解中，$j$ 为单态射，故 $\Delta_{X/Y}$ 恰为 $\Delta_{X/Z}$ 沿 $j$ 的基变换。特别地，从半分离概形出发的任意态射自动半分离；再结合拟紧概形到拟分离概形的任意态射必拟紧，拟紧半分离概形之间的任意态射自动拟紧半分离。
>
> 4. **子概形、纤维积与仿射源态射**：由前三条立知，半分离概形的任意局部闭子概形，特别是开子概形与闭子概形，仍半分离；半分离概形在半分离基底上的纤维积仍半分离。若态射 $f \colon X \to Y$ 的源 $X$ 仿射而目标 $Y$ 半分离，则 $f$ 经由图态射分解为
>
>    $$
>    X \xrightarrow{\;\Gamma_f\;} X \times_{\operatorname{Spec} \mathbb{Z}} Y \xrightarrow{\;\mathrm{pr}_2\;} Y,
>    $$
>
>    其中 $\Gamma_f$ 为 $\Delta_Y$ 的基变换，$\mathrm{pr}_2$ 为 $X \to \operatorname{Spec} \mathbb{Z}$ 的基变换，两者均仿射，从而 $f$ 为仿射态射。特别地，半分离概形中任意仿射开集的开浸入均为仿射态射。

除非另有说明，本文所涉概形 $X, Y, Z$ 等均假定为<em>拟紧半分离</em>概形。对任意概形 $X$，记 $\mathsf{Mod}(X)$ 为 $X$ 上的 $\mathcal{O}_X$-模层范畴，这是一个 Grothendieck 阿贝尔范畴；记 $\mathsf{QCoh}(X) \subset \mathsf{Mod}(X)$ 为拟凝聚 $\mathcal{O}_X$-模层构成的满子范畴。对任意交换环 $R$，记 $\mathsf{Mod}(R)$ 为 $R$-模范畴。

所有复形均采用上链分次（cohomological grading），即微分提高次数 $1$；单个对象自然视为集中在 $0$ 次的复形，需强调时亦记作 $\mathcal{F}[0]$。一个 $\mathbb{Z}$-线性的<em>微分分次范畴</em>（dg-范畴）是指在阿贝尔群上链复形范畴 $\mathsf{Ch}(\mathbb{Z})$ 上丰富的范畴。

> **定义 1.3（微分分次复形范畴 $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$）.** $\mathsf{Mod}(X)$ 上的<em>微分分次复形范畴</em> $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 由以下数据定义：
>
> 1. **对象**：$\mathsf{Mod}(X)$ 中的上链复形 $(\mathcal{M}^\bullet, d_{\mathcal{M}})$，其中 $\mathcal{M}^i \in \mathsf{Mod}(X)$，$d_{\mathcal{M}}^i \colon \mathcal{M}^i \to \mathcal{M}^{i+1}$ 满足 $d_{\mathcal{M}}^{i+1} \circ d_{\mathcal{M}}^i = 0$。
>
> 2. **态射复形**：对任意对象 $\mathcal{M}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，态射空间 $\operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}(\mathcal{M}, \mathcal{N})$ 简记为 $\operatorname{Hom}^{\bullet}(\mathcal{M}, \mathcal{N})$，它是阿贝尔群的上链复形：其 $n$ 次分量为
>
>    $$
>    \operatorname{Hom}^n(\mathcal{M}, \mathcal{N})
>        = \prod_{i \in \mathbb{Z}} \operatorname{Hom}_{\mathsf{Mod}(X)}(\mathcal{M}^i, \mathcal{N}^{i+n}),
>    $$
>
>    微分 $d \colon \operatorname{Hom}^n(\mathcal{M}, \mathcal{N}) \to \operatorname{Hom}^{n+1}(\mathcal{M}, \mathcal{N})$ 对 $f = (f^i)_{i \in \mathbb{Z}}$ 定义为
>
>    $$
>    (df)^i = d_{\mathcal{N}}^{i+n} \circ f^i - (-1)^n f^{i+1} \circ d_{\mathcal{M}}^i,
>    $$
>
>    简记为 $df = d_{\mathcal{N}} \circ f - (-1)^n f \circ d_{\mathcal{M}}$。直接验证可知 $d^2 = 0$。
>
> 3. **复合与单位元**：对任意对象 $\mathcal{M}, \mathcal{N}, \mathcal{L} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，复合映射
>
>    $$
>    \circ \colon \operatorname{Hom}^{\bullet}(\mathcal{N}, \mathcal{L}) \otimes_{\mathbb{Z}} \operatorname{Hom}^{\bullet}(\mathcal{M}, \mathcal{N})
>        \longrightarrow \operatorname{Hom}^{\bullet}(\mathcal{M}, \mathcal{L})
>    $$
>
>    按定义 1.5 取全张量积复形，并对 $g \in \operatorname{Hom}^m(\mathcal{N}, \mathcal{L})$ 与 $f \in \operatorname{Hom}^n(\mathcal{M}, \mathcal{N})$ 由逐分量复合 $(g \circ f)^i = g^{i+n} \circ f^i$ 给出。该复合满足结合律及分次 Leibniz 法则
>
>    $$
>    d(g \circ f) = (dg) \circ f + (-1)^m g \circ (df),
>    $$
>
>    因而是 $\mathsf{Ch}(\mathbb{Z})$ 中的链映射。恒等态射 $\mathrm{id}_{\mathcal{M}} \in \mathrm{Z}^0(\operatorname{Hom}^{\bullet}(\mathcal{M}, \mathcal{M}))$ 为单位元。

> **注 1.4.** 由定义 1.3，态射复形的 $0$ 次闭链 $\mathrm{Z}^0(\operatorname{Hom}^{\bullet}(\mathcal{M}, \mathcal{N}))$ 恰为通常的链映射集合，$0$ 次上同调 $\mathrm{H}^0(\operatorname{Hom}^{\bullet}(\mathcal{M}, \mathcal{N}))$ 恰为链映射模掉链同伦的等价类集合，由此分别恢复底层普通复形范畴与经典同伦范畴：
>
> $$
> \mathrm{Z}^0\bigl(\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))\bigr) = \mathsf{Ch}(\mathsf{Mod}(X)), \qquad
>   \mathrm{H}^0\bigl(\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))\bigr) = \mathsf{K}(\mathsf{Mod}(X)).
> $$
>
> 对任意加法范畴 $\mathsf{A}$，特别是 $\mathsf{Mod}(R)$ 与 $\mathsf{QCoh}(X)$，上述构造逐字定义其微分分次复形范畴 $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{A})$，并同样记 $\mathrm{Z}^0(\mathsf{Ch}_{\mathrm{dg}}(\mathsf{A})) = \mathsf{Ch}(\mathsf{A})$ 与 $\mathrm{H}^0(\mathsf{Ch}_{\mathrm{dg}}(\mathsf{A})) = \mathsf{K}(\mathsf{A})$。

称复形 $\mathcal{A} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 为<em>零调的</em>（acyclic），如果对所有 $n \in \mathbb{Z}$ 均有 $\mathcal{H}^n(\mathcal{A}) = 0$；称闭 $0$ 次态射即链映射 $f \colon \mathcal{M} \to \mathcal{N}$ 为<em>拟同构</em>（quasi-isomorphism），如果对所有 $n \in \mathbb{Z}$，诱导的上同调层态射 $\mathcal{H}^n(f) \colon \mathcal{H}^n(\mathcal{M}) \to \mathcal{H}^n(\mathcal{N})$ 均为同构。

> **定义 1.5（复形的张量积）.** 对任意复形 $\mathcal{M}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，其<em>全张量积复形</em> $\mathcal{M} \otimes_{\mathcal{O}_X} \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 的 $n$ 次分量为
>
> $$
> (\mathcal{M} \otimes_{\mathcal{O}_X} \mathcal{N})^n
>   = \bigoplus_{p+q=n} \mathcal{M}^p \otimes_{\mathcal{O}_X} \mathcal{N}^q,
> $$
>
> 微分在局部截面 $x \in \mathcal{M}^p$、$y \in \mathcal{N}^q$ 上定义为
>
> $$
> d_{\mathcal{M} \otimes \mathcal{N}}(x \otimes y)
>   = d_{\mathcal{M}}(x) \otimes y + (-1)^p x \otimes d_{\mathcal{N}}(y).
> $$
>
> 直接验证可知 $d_{\mathcal{M} \otimes \mathcal{N}}^2 = 0$。

复形的张量积在 $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 中自然满足结合律、与任意直和交换，以及分次交换律：在局部截面 $x \in \mathcal{M}^p$、$y \in \mathcal{N}^q$ 上由 Koszul 符号 $x \otimes y \mapsto (-1)^{pq} y \otimes x$ 定义的态射给出自然同构 $\mathcal{M} \otimes_{\mathcal{O}_X} \mathcal{N} \xrightarrow{\sim} \mathcal{N} \otimes_{\mathcal{O}_X} \mathcal{M}$。

> **定义 1.6（$K$-内射复形与 $K$-平坦复形）.** 设 $\mathcal{I}, \mathcal{F} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$。
>
> 1. 称 $\mathcal{I}$ 为<em>$K$-内射复形</em>（$K$-injective complex），如果对任意零调复形 $\mathcal{A} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，态射复形 $\operatorname{Hom}^{\bullet}(\mathcal{A}, \mathcal{I})$ 均是零调的；等价地，对任意零调复形 $\mathcal{A}$ 均有
>
>    $$
>    \operatorname{Hom}_{\mathsf{K}(\mathsf{Mod}(X))}(\mathcal{A}, \mathcal{I})
>        = \mathrm{H}^0\bigl(\operatorname{Hom}^{\bullet}(\mathcal{A}, \mathcal{I})\bigr) = 0.
>    $$
>
> 2. 称 $\mathcal{F}$ 为<em>$K$-平坦复形</em>（$K$-flat complex），如果对任意零调复形 $\mathcal{A} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，张量积复形 $\mathcal{F} \otimes_{\mathcal{O}_X} \mathcal{A}$ 均是零调的。

> **注 1.7.** 借助下文引入的映射锥可直接看出：
>
> 1. 复形 $\mathcal{I}$ 是 $K$-内射的，当且仅当函子 $\operatorname{Hom}^{\bullet}(-, \mathcal{I})$ 将所有拟同构映为拟同构；特别地，$K$-内射复形之间的任意拟同构必为链同伦等价。
>
> 2. 复形 $\mathcal{F}$ 是 $K$-平坦的，当且仅当函子 $\mathcal{F} \otimes_{\mathcal{O}_X} -$ 保持拟同构；两个 $K$-平坦复形的张量积仍是 $K$-平坦复形。
>
> 3. 作为经典特例，任意有下界的内射 $\mathcal{O}_X$-模层复形均是 $K$-内射的，任意有上界的平坦 $\mathcal{O}_X$-模层复形均是 $K$-平坦的。

对于无界复形，依然总存在函子性的 $K$-内射与 $K$-平坦替换：

> **定理 1.8（$K$-内射与 $K$-平坦替换的存在性，Spaltenstein 等）.** 在 $\mathsf{Ch}(\mathsf{Mod}(X))$ 上成立如下存在性结论：
>
> 1. 存在函子 $\mathcal{I} \colon \mathsf{Ch}(\mathsf{Mod}(X)) \to \mathsf{Ch}(\mathsf{Mod}(X))$ 及自然变换 $\eta \colon \mathrm{id} \Rightarrow \mathcal{I}$，使得对任意 $\mathcal{M}$，$\mathcal{I}(\mathcal{M})$ 为 $K$-内射复形且各项均可取为内射 $\mathcal{O}_X$-模层，而 $\eta_{\mathcal{M}} \colon \mathcal{M} \to \mathcal{I}(\mathcal{M})$ 为拟同构。
>
> 2. 存在函子 $\mathcal{F} \colon \mathsf{Ch}(\mathsf{Mod}(X)) \to \mathsf{Ch}(\mathsf{Mod}(X))$ 及自然变换 $\varepsilon \colon \mathcal{F} \Rightarrow \mathrm{id}$，使得对任意 $\mathcal{M}$，$\mathcal{F}(\mathcal{M})$ 为 $K$-平坦复形且各项均可取为平坦 $\mathcal{O}_X$-模层，而 $\varepsilon_{\mathcal{M}} \colon \mathcal{F}(\mathcal{M}) \to \mathcal{M}$ 为拟同构。

> **注 1.9.**
>
> 1. 上述存在性由 Spaltenstein 建立。定理 1.8(1) 对任意 Grothendieck 阿贝尔范畴，特别是 $\mathsf{Mod}(R)$ 与 $\mathsf{QCoh}(X)$，同样成立，其函子性构造可参见 Serpé；定理 1.8(2) 对任意环化空间上的模层范畴亦成立，其函子性构造可参见 Stacks Project。
>
> 2. 由小对象论证或自由模消解构造所得的替换函子 $\mathcal{I}, \mathcal{F}$ 在 $\mathsf{Ch}(\mathsf{Mod}(X))$ 上一般并非加法函子，因而不能直接视作 $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 上的严格 dg-函子。然而在同伦范畴上，记 $\mathsf{K}\text{-}\mathsf{Inj}(X) \subset \mathsf{K}(\mathsf{Mod}(X))$ 为 $K$-内射复形构成的满子范畴，则 $\mathcal{I}$ 自然下降为包含 $\mathsf{K}\text{-}\mathsf{Inj}(X) \hookrightarrow \mathsf{K}(\mathsf{Mod}(X))$ 的左伴随，从而自动成为三角函子；在 dg-范畴层面上，替换在拟函子意义下具有典范函子性。

> **定义 1.10（微分分次导出范畴 $\mathsf{D}_{\mathrm{dg}}(X)$ 与 $\mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$）.**
>
> 1. 记
>
>    $$
>    \mathsf{D}_{\mathrm{dg}}(X) := \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))_{K\text{-}\mathrm{inj}} \subset \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))
>    $$
>
>    为由所有 $K$-内射复形构成的满 dg-子范畴，称为 $\mathsf{Mod}(X)$ 的<em>微分分次导出范畴</em>。其 $0$ 次上同调范畴恢复经典导出范畴
>
>    $$
>    \mathsf{D}(\mathsf{Mod}(X)) := \mathrm{H}^0(\mathsf{D}_{\mathrm{dg}}(X)) = \mathsf{K}\text{-}\mathsf{Inj}(X) \simeq \mathsf{K}(\mathsf{Mod}(X))[\mathrm{qis}^{-1}];
>    $$
>
>    对任意对象 $\mathcal{M}, \mathcal{N} \in \mathsf{D}_{\mathrm{dg}}(X)$，态射复形
>
>    $$
>    \operatorname{Hom}^{\bullet}_{\mathsf{D}_{\mathrm{dg}}(X)}(\mathcal{M}, \mathcal{N})
>        = \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}(\mathcal{M}, \mathcal{N})
>    $$
>
>    直接实现导出态射复形 $\mathbf{R}\!\operatorname{Hom}_X(\mathcal{M}, \mathcal{N})$。对任意 Grothendieck 阿贝尔范畴 $\mathsf{A}$，特别是 $\mathsf{Mod}(R)$ 或 $\mathsf{QCoh}(X)$，同样定义 $\mathsf{D}_{\mathrm{dg}}(\mathsf{A}) := \mathsf{Ch}_{\mathrm{dg}}(\mathsf{A})_{K\text{-}\mathrm{inj}}$，并简记 $\mathsf{D}_{\mathrm{dg}}(R) := \mathsf{D}_{\mathrm{dg}}(\mathsf{Mod}(R))$。
>
> 2. 记 $\mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X) \subset \mathsf{D}_{\mathrm{dg}}(X)$ 为由所有具有拟凝聚上同调的对象构成的满 dg-子范畴：
>
>    $$
>    \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)
>        := \bigl\{\, \mathcal{M} \in \mathsf{D}_{\mathrm{dg}}(X) \;\big|\; \mathcal{H}^n(\mathcal{M}) \in \mathsf{QCoh}(X),\;\forall\, n \in \mathbb{Z} \,\bigr\}.
>    $$
>
>    进一步记 $\mathsf{D}_{\mathrm{dg},\mathrm{qc}}^b(X) \subset \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$，以及相应地 $\mathsf{D}_{\mathrm{dg}}^b(R) \subset \mathsf{D}_{\mathrm{dg}}(R)$，为仅有有限个非零上同调层或上同调模的对象构成的满 dg-子范畴。
>
> 3. 称复形 $\mathcal{E} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 为<em>完美复形</em>（perfect complex），如果对任意点 $x \in X$，存在 $x$ 的开邻域 $U \subset X$ 使得 $\mathcal{E}|_U$ 在 $\mathsf{D}_{\mathrm{dg}}(U)$ 中等价于有限秩局部自由 $\mathcal{O}_U$-模层的有界复形。也就是说，二者在 $\mathsf{Ch}(\mathsf{Mod}(U))$ 中由拟同构折线相连；等价地，在充分小的仿射开邻域 $U$ 上等价于有限秩自由 $\mathcal{O}_U$-模层的有界复形。记 $\mathsf{Perf}(X) \subset \mathsf{D}_{\mathrm{dg},\mathrm{qc}}^b(X)$ 为由所有完美复形构成的满 dg-子范畴。

下文中，将任意复形 $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 视作 $\mathsf{D}_{\mathrm{dg}}(X)$ 中的对象时，均默认取其 $K$-内射替换 $\mathcal{I}(\mathcal{M})$。复形或 dg-对象之间的符号 $\simeq$ 表示拟同构，在 $\mathsf{D}_{\mathrm{dg}}(X)$ 中即链同伦等价；dg-范畴之间的函子、等价与伴随均在 dg-拟函子，即 $\mathsf{Hqe}$ 的意义下理解。

> **定义 1.11（平移与映射锥）.**
>
> 1. 对复形 $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 与 $k \in \mathbb{Z}$，其<em>$k$ 次平移</em> $\mathcal{M}[k] \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 定义为 $(\mathcal{M}[k])^n = \mathcal{M}^{n+k}$、$d_{\mathcal{M}[k]}^n = (-1)^k d_{\mathcal{M}}^{n+k}$。特别地，$\mathcal{H}^n(\mathcal{M}[1]) = \mathcal{H}^{n+1}(\mathcal{M})$。
>
> 2. 对闭 $0$ 次态射 $f \colon \mathcal{M} \to \mathcal{N}$，其<em>映射锥</em>（mapping cone）$\operatorname{Cone}(f) \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 定义为
>
>    $$
>    \operatorname{Cone}(f)^n = \mathcal{N}^n \oplus \mathcal{M}^{n+1}, \qquad
>        d_{\operatorname{Cone}(f)}^n = \begin{pmatrix} d_{\mathcal{N}}^n & f^{n+1} \\ 0 & -d_{\mathcal{M}}^{n+1} \end{pmatrix}.
>    $$

直接验证可知 $d_{\operatorname{Cone}(f)}^2 = 0$。令 $\iota^n(y) = (y, 0)$、$\pi^n(y, x) = x$，则 $\iota \colon \mathcal{N} \to \operatorname{Cone}(f)$ 与 $\pi \colon \operatorname{Cone}(f) \to \mathcal{M}[1]$ 为闭 $0$ 次态射，构成典范序列

$$
\mathcal{M} \xrightarrow{\;f\;} \mathcal{N} \xrightarrow{\;\iota\;} \operatorname{Cone}(f) \xrightarrow{\;\pi\;} \mathcal{M}[1],
$$

其中 $\iota \circ f$ 零伦，且 $0 \to \mathcal{N} \xrightarrow{\iota} \operatorname{Cone}(f) \xrightarrow{\pi} \mathcal{M}[1] \to 0$ 为逐项分裂的短正合列。

> **命题 1.12.** 链映射 $f \colon \mathcal{M} \to \mathcal{N}$ 是拟同构，当且仅当 $\operatorname{Cone}(f)$ 是零调复形。

**证明.** 对短正合列 $0 \to \mathcal{N} \xrightarrow{\iota} \operatorname{Cone}(f) \xrightarrow{\pi} \mathcal{M}[1] \to 0$ 取上同调层，得长正合列

$$
\begin{aligned}
    \cdots &\longrightarrow \mathcal{H}^{n-1}(\operatorname{Cone}(f)) \xrightarrow{\mathcal{H}^{n-1}(\pi)} \mathcal{H}^{n-1}(\mathcal{M}[1]) \xrightarrow{\;\delta^{n-1}\;} \mathcal{H}^n(\mathcal{N}) \\
           &\xrightarrow{\mathcal{H}^n(\iota)} \mathcal{H}^n(\operatorname{Cone}(f)) \xrightarrow{\mathcal{H}^n(\pi)} \mathcal{H}^n(\mathcal{M}[1]) \xrightarrow{\;\delta^n\;} \mathcal{H}^{n+1}(\mathcal{N}) \longrightarrow \cdots
  \end{aligned}
$$

在等同 $\mathcal{H}^{n-1}(\mathcal{M}[1]) = \mathcal{H}^n(\mathcal{M})$ 下，对局部闭截面 $x \in \ker(d_{\mathcal{M}}^n)$，将其沿 $\pi^{n-1}$ 提升为 $(0, x) \in \operatorname{Cone}(f)^{n-1}$ 并作用微分，得 $d_{\operatorname{Cone}(f)}^{n-1}(0, x) = (f^n(x), 0) = \iota^n(f^n(x))$，故连接同态 $\delta^{n-1}$ 恰为 $\mathcal{H}^n(f)$。于是长正合列化为

$$
\begin{aligned}
    \cdots &\longrightarrow \mathcal{H}^{n-1}(\operatorname{Cone}(f)) \xrightarrow{\mathcal{H}^{n-1}(\pi)} \mathcal{H}^n(\mathcal{M}) \xrightarrow{\mathcal{H}^n(f)} \mathcal{H}^n(\mathcal{N}) \\
           &\xrightarrow{\mathcal{H}^n(\iota)} \mathcal{H}^n(\operatorname{Cone}(f)) \xrightarrow{\mathcal{H}^n(\pi)} \mathcal{H}^{n+1}(\mathcal{M}) \xrightarrow{\mathcal{H}^{n+1}(f)} \mathcal{H}^{n+1}(\mathcal{N}) \longrightarrow \cdots
  \end{aligned}
$$

若对所有 $n \in \mathbb{Z}$ 均有 $\mathcal{H}^n(\operatorname{Cone}(f)) = 0$，则由正合性立得 $\mathcal{H}^n(f)$ 均为同构。反之，若 $\mathcal{H}^n(f)$ 对所有 $n \in \mathbb{Z}$ 为同构，则 $\mathcal{H}^n(f)$ 为满射给出 $\mathcal{H}^n(\iota) = 0$，$\mathcal{H}^{n+1}(f)$ 为单射给出 $\mathcal{H}^n(\pi) = 0$，从而 $\mathcal{H}^n(\operatorname{Cone}(f)) = \ker(\mathcal{H}^n(\pi)) = \operatorname{im}(\mathcal{H}^n(\iota)) = 0$。 $\square$

由于 $\mathsf{QCoh}(X) \subset \mathsf{Mod}(X)$ 对核、上核、扩张与任意直和封闭，由映射锥的长正合列可知 $\mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$ 在 $\mathsf{D}_{\mathrm{dg}}(X)$ 中对平移、映射锥及任意同伦直和封闭。正合包含 $\mathsf{QCoh}(X) \hookrightarrow \mathsf{Mod}(X)$ 保持拟同构，从而诱导典范 dg-拟函子 $\Phi \colon \mathsf{D}_{\mathrm{dg}}(\mathsf{QCoh}(X)) \to \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$。

> **定理 1.13（Bökstedt–Neeman）.** 对任意拟紧半分离概形 $X$，典范比较函子 $\Phi \colon \mathsf{D}_{\mathrm{dg}}(\mathsf{QCoh}(X)) \xrightarrow{\sim} \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$ 是 dg-拟等价。

> **注 1.14.** Bökstedt–Neeman 原文陈述为分离概形，而同一论证直接推广至拟紧半分离概形，亦可参见 Stacks Project 的 [`Tag 09T4`](https://stacks.math.columbia.edu/tag/09T4)。定理 1.13 成立的关键在于半分离性保证了任意两个仿射开集的交仍为仿射开集。尽管有上述拟等价，但 $\mathsf{QCoh}(X)$ 中的 $K$-内射对象在 $\mathsf{Mod}(X)$ 中未必 $K$-内射，因此在后续构造中直接以 $\mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X) \subset \mathsf{D}_{\mathrm{dg}}(X)$ 为工作范畴更为便利，可直接沿用 $\mathsf{Mod}(X)$ 上的 $K$-内射与 $K$-平坦替换及全部导出函子。

## 2. 导出函子

本节各定义与结论对任意概形乃至环化空间之间的态射均成立，并不依赖于拟紧半分离假设。

> **定义 2.1（层 $\mathcal{H}\mathit{om}$ 复形）.** 对任意复形 $\mathcal{M}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，定义<em>层 $\mathcal{H}\mathit{om}$ 复形</em> $\mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N}) \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 如下：对任意开集 $U \subset X$ 与 $n \in \mathbb{Z}$，
>
> $$
> \begin{aligned}
>     \mathcal{H}\mathit{om}^n_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})(U)
>     &:= \operatorname{Hom}^n_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(U))}(\mathcal{M}|_U, \mathcal{N}|_U) \\
>     &= \prod_{i \in \mathbb{Z}} \operatorname{Hom}_{\mathsf{Mod}(U)}(\mathcal{M}^i|_U, \mathcal{N}^{i+n}|_U),
>   \end{aligned}
> $$
>
> 即 $\mathcal{H}\mathit{om}^n_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N}) = \prod_{i \in \mathbb{Z}} \mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}^i, \mathcal{N}^{i+n})$，微分由 $(df)^i = d_{\mathcal{N}}^{i+n} \circ f^i - (-1)^n f^{i+1} \circ d_{\mathcal{M}}^i$ 给出。

由定义直接有

$$
\Gamma\bigl(X, \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})\bigr)
  = \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}(\mathcal{M}, \mathcal{N}).
$$

对任意 $\mathcal{L}, \mathcal{M}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，在局部截面 $l \in \mathcal{L}^p$ 与 $m \in \mathcal{M}^q$ 上令 $\Phi(f)(l)(m) = f(l \otimes m)$，核对微分符号即得自然同构

$$
\mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{L} \otimes_{\mathcal{O}_X} \mathcal{M}, \mathcal{N})
  \xrightarrow{\;\sim\;}
  \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}\bigl(\mathcal{L},\; \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})\bigr), \tag{1}
$$

取全局截面即得态射复形的自然同构

$$
\operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}(\mathcal{L} \otimes_{\mathcal{O}_X} \mathcal{M}, \mathcal{N})
  \xrightarrow{\;\sim\;}
  \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}\bigl(\mathcal{L},\; \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})\bigr). \tag{2}
$$

> **引理 2.2（$K$-内射复形的保持与封闭性质）.** 在微分分次复形范畴 $\mathsf{Ch}_{\mathrm{dg}}$ 中，$K$-内射复形满足如下性质：
>
> 1. **正合左伴随对应的右伴随**：设 $L \colon \mathsf{C} \rightleftarrows \mathsf{D} \colon R$ 为阿贝尔范畴之间的伴随加法函子对，若 $L$ 正合，则 $R \colon \mathsf{Ch}_{\mathrm{dg}}(\mathsf{D}) \to \mathsf{Ch}_{\mathrm{dg}}(\mathsf{C})$ 保持 $K$-内射复形。特别地：
>
>    - 对任意开浸入 $j \colon U \hookrightarrow X$，限制 $j^* = (-)|_U \colon \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X)) \to \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(U))$ 保持 $K$-内射复形；
>
>    - 对任意平坦态射 $f \colon X \to Y$，前推 $f_* \colon \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X)) \to \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$ 保持 $K$-内射复形；
>
>    - 对仿射概形 $X = \operatorname{Spec} R$，全局截面 $\Gamma(X, -) \colon \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X)) \to \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(R))$ 保持 $K$-内射复形。
>
> 2. **与 $K$-平坦复形的层 $\mathcal{H}\mathit{om}$**：若 $\mathcal{F} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 是 $K$-平坦复形且 $\mathcal{I} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 是 $K$-内射复形，则 $\mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{F}, \mathcal{I}) \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 是 $K$-内射复形。
>
> 3. **封闭性**：在 $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 中，$K$-内射复形对平移、映射锥及任意直积封闭。

**证明.**

1. 对任意零调复形 $A \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{C})$ 与 $K$-内射复形 $I \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{D})$，因 $L$ 正合，$L(A)$ 零调，故 $\operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{C})}(A, R(I)) \cong \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{D})}(L(A), I)$ 零调，从而 $R(I)$ 是 $K$-内射复形。三个特例分别由正合左伴随零延拓 $j_!$、平坦拉回 $f^*$ 以及 $\widetilde{(-)} \colon \mathsf{Mod}(R) \to \mathsf{Mod}(X)$ 直接得出。

2. 对任意零调复形 $\mathcal{A} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，由 (2) 有

   $$
   \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}\bigl(\mathcal{A},\; \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{F}, \mathcal{I})\bigr)
       \cong \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}(\mathcal{A} \otimes_{\mathcal{O}_X} \mathcal{F},\; \mathcal{I}).
   $$

   因 $\mathcal{F}$ 为 $K$-平坦且 $\mathcal{I}$ 为 $K$-内射，右端零调，故 $\mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{F}, \mathcal{I})$ 为 $K$-内射复形。

3. 对平移的封闭性显然。对任意闭 $0$ 次态射 $g \colon \mathcal{I}_1 \to \mathcal{I}_2$，短正合列 $0 \to \mathcal{I}_2 \to \operatorname{Cone}(g) \to \mathcal{I}_1[1] \to 0$ 逐项分裂，施加 $\operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}(\mathcal{A}, -)$ 后仍保持短正合，由上同调长正合列立知 $\operatorname{Cone}(g)$ 是 $K$-内射复形。对任意一族 $K$-内射复形 $\{\mathcal{I}_\alpha\}$ 与零调复形 $\mathcal{A} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，有

   $$
   \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}\Bigl(\mathcal{A},\; \prod_\alpha \mathcal{I}_\alpha\Bigr)
       \cong \prod_\alpha \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}(\mathcal{A}, \mathcal{I}_\alpha),
   $$

   由阿贝尔群上任意直积的正合性即知 $\prod_\alpha \mathcal{I}_\alpha$ 是 $K$-内射复形。

$\square$

> **引理 2.3（$K$-平坦复形的保持与封闭性质）.** 在微分分次复形范畴 $\mathsf{Ch}_{\mathrm{dg}}$ 中，$K$-平坦复形满足如下性质：
>
> 1. **张量积**：若 $\mathcal{F}_1, \mathcal{F}_2 \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 均为 $K$-平坦复形，则 $\mathcal{F}_1 \otimes_{\mathcal{O}_X} \mathcal{F}_2 \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 亦为 $K$-平坦复形。
>
> 2. **封闭性**：在 $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 中，$K$-平坦复形对平移、映射锥及任意直和封闭。
>
> 3. **任意拉回**：对任意概形态射 $f \colon X \to Y$，拉回 $f^* \colon \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y)) \to \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 保持 $K$-平坦复形，且保持 $K$-平坦复形之间的拟同构。

**证明.**

1. 对任意零调复形 $\mathcal{A} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，由张量积的结合律有 $(\mathcal{F}_1 \otimes_{\mathcal{O}_X} \mathcal{F}_2) \otimes_{\mathcal{O}_X} \mathcal{A} \cong \mathcal{F}_1 \otimes_{\mathcal{O}_X} (\mathcal{F}_2 \otimes_{\mathcal{O}_X} \mathcal{A})$，依次由 $\mathcal{F}_2$ 与 $\mathcal{F}_1$ 的 $K$-平坦性即知整体零调。

2. 对平移的封闭性显然。对闭 $0$ 次态射 $g \colon \mathcal{F}_1 \to \mathcal{F}_2$，逐项分裂短正合列 $0 \to \mathcal{F}_2 \to \operatorname{Cone}(g) \to \mathcal{F}_1[1] \to 0$ 与任意零调复形 $\mathcal{A}$ 作张量积后仍正合，由上同调长正合列知 $\operatorname{Cone}(g)$ 为 $K$-平坦复形。对任意一族 $K$-平坦复形 $\{\mathcal{F}_\alpha\}$，由 $(\bigoplus_\alpha \mathcal{F}_\alpha) \otimes_{\mathcal{O}_X} \mathcal{A} \cong \bigoplus_\alpha (\mathcal{F}_\alpha \otimes_{\mathcal{O}_X} \mathcal{A})$ 及 $\mathsf{Mod}(X)$ 中任意直和的正合性即知 $\bigoplus_\alpha \mathcal{F}_\alpha$ 为 $K$-平坦复形。

3. 设 $\mathcal{F} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$ 为 $K$-平坦复形。对任意点 $y \in Y$ 及零调复形 $B \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(\mathcal{O}_{Y,y}))$，记 $i_{y,*} B \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$ 为 $y$ 处的摩天层复形，即在包含 $y$ 的开集上取 $B$、在其余开集上取 $0$；它在 $z \in \overline{\{y\}}$ 处的茎为 $B$、在其余点处的茎为 $0$，从而零调。故 $\mathcal{F} \otimes_{\mathcal{O}_Y} i_{y,*} B$ 零调，在 $y$ 处取茎得 $\mathcal{F}_y \otimes_{\mathcal{O}_{Y,y}} B \cong (\mathcal{F} \otimes_{\mathcal{O}_Y} i_{y,*} B)_y$ 零调，即 $\mathcal{F}_y$ 是 $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(\mathcal{O}_{Y,y}))$ 中的 $K$-平坦复形。由此，对任意零调复形 $\mathcal{A} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 与点 $x \in X$，记 $y = f(x)$，则

   $$
   (f^*\mathcal{F} \otimes_{\mathcal{O}_X} \mathcal{A})_x
       \cong (\mathcal{F}_y \otimes_{\mathcal{O}_{Y,y}} \mathcal{O}_{X,x}) \otimes_{\mathcal{O}_{X,x}} \mathcal{A}_x
       \cong \mathcal{F}_y \otimes_{\mathcal{O}_{Y,y}} \mathcal{A}_x
   $$

   零调，从而 $f^*\mathcal{F} \otimes_{\mathcal{O}_X} \mathcal{A}$ 零调，即 $f^*\mathcal{F}$ 是 $K$-平坦复形。

   又若 $\mathcal{F}$ 既是 $K$-平坦的又是零调的，对任意 $x \in X$ 记 $y = f(x)$，并取 $\mathcal{O}_{X,x}$ 作为 $\mathcal{O}_{Y,y}$-模的自由消解 $P \xrightarrow{\sim} \mathcal{O}_{X,x}$。由注 1.7(3) 知 $P$ 为 $K$-平坦复形，故得拟同构 $\mathcal{F}_y \otimes_{\mathcal{O}_{Y,y}} P \xrightarrow{\sim} \mathcal{F}_y \otimes_{\mathcal{O}_{Y,y}} \mathcal{O}_{X,x} \cong (f^*\mathcal{F})_x$；左端零调，故 $f^*\mathcal{F}$ 零调。对 $K$-平坦复形间的拟同构 $g \colon \mathcal{F}_1 \xrightarrow{\sim} \mathcal{F}_2$，由 (2) 知 $\operatorname{Cone}(g)$ 既 $K$-平坦又零调，于是 $\operatorname{Cone}(f^*g) \cong f^*(\operatorname{Cone}(g))$ 零调，由命题 1.12 知 $f^*g$ 为拟同构。

$\square$

> **定义 2.4（导出函子）.** 设 $f \colon X \to Y$ 为概形之间的态射。由定理 1.8 固定的 $K$-内射替换 $\mathcal{M} \xrightarrow{\sim} \mathcal{I}(\mathcal{M})$ 与 $K$-平坦替换 $\mathcal{F}(\mathcal{M}) \xrightarrow{\sim} \mathcal{M}$，对微分分次复形范畴 $\mathsf{Ch}_{\mathrm{dg}}$ 中的对象定义如下导出函子：
>
> 1. **导出态射复形与导出层 $\mathcal{H}\mathit{om}$**：对任意 $\mathcal{M}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，定义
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
> 2. **导出张量积**：对任意 $\mathcal{M}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，定义
>
>    $$
>    \mathcal{M} \otimes^{\mathbf{L}}_{\mathcal{O}_X} \mathcal{N}
>        := \mathcal{F}(\mathcal{M}) \otimes_{\mathcal{O}_X} \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X)).
>    $$
>
> 3. **导出前推与导出全局截面**：对任意 $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，定义
>
>    $$
>    \mathbf{R}f_*(\mathcal{M}) := f_*\bigl(\mathcal{I}(\mathcal{M})\bigr) \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y)), \qquad
>        \mathbf{R}\Gamma(X, \mathcal{M}) := \Gamma\bigl(X, \mathcal{I}(\mathcal{M})\bigr) \in \mathsf{Ch}_{\mathrm{dg}}(\mathbb{Z}).
>    $$
>
>    当 $X = \operatorname{Spec} R$ 时，$\mathbf{R}\Gamma(X, \mathcal{M})$ 取值于 $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(R))$，且由引理 2.2(1) 事实上直接落入 $\mathsf{D}_{\mathrm{dg}}(R)$。对单个模层 $\mathcal{F} \in \mathsf{Mod}(X)$，记其层上同调群为 $\mathrm{H}^p(X, \mathcal{F}) := \mathrm{H}^p(\mathbf{R}\Gamma(X, \mathcal{F}))$。
>
> 4. **导出拉回**：对任意 $\mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$，定义
>
>    $$
>    \mathbf{L}f^*(\mathcal{N}) := f^*\bigl(\mathcal{F}(\mathcal{N})\bigr) \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X)).
>    $$

下面先验证这些定义在拟同构意义下的良定性与基本相容性质，以确保它们良定地下降至 $\mathsf{D}_{\mathrm{dg}}$。

> **引理 2.5（导出函子的良定性与相容性）.** 设 $f \colon X \to Y$ 为概形之间的态射。
>
> 1. **保持拟同构**：定义 2.4 中的各类导出函子在各变元上均将拟同构映为拟同构，从而在拟同构意义下不依赖于替换的选取。
>
> 2. **$\mathbf{R}\!\mathcal{H}\mathit{om}$ 的 $K$-内射模型与全局截面**：对任意 $\mathcal{M}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，自然态射
>
>    $$
>    \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})
>        = \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}\bigl(\mathcal{M}, \mathcal{I}(\mathcal{N})\bigr)
>        \xrightarrow{\;\sim\;}
>        \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}\bigl(\mathcal{F}(\mathcal{M}), \mathcal{I}(\mathcal{N})\bigr)
>    $$
>
>    为拟同构，且右端为 $K$-内射复形。由此取全局截面可得自然拟同构
>
>    $$
>    \mathbf{R}\Gamma\bigl(X, \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})\bigr)
>        \simeq \mathbf{R}\!\operatorname{Hom}_X(\mathcal{M}, \mathcal{N}).
>    $$
>
> 3. **导出张量积的对称结合律与拉回相容性**：对任意 $\mathcal{M}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，有自然拟同构屋顶
>
>    $$
>    \mathcal{F}(\mathcal{M}) \otimes_{\mathcal{O}_X} \mathcal{N}
>        \xleftarrow{\;\sim\;}
>        \mathcal{F}(\mathcal{M}) \otimes_{\mathcal{O}_X} \mathcal{F}(\mathcal{N})
>        \xrightarrow{\;\sim\;}
>        \mathcal{M} \otimes_{\mathcal{O}_X} \mathcal{F}(\mathcal{N}),
>    $$
>
>    从而导出张量积对称且结合；并且对任意 $\mathcal{K}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$，有自然拟同构
>
>    $$
>    \mathbf{L}f^*\bigl(\mathcal{K} \otimes^{\mathbf{L}}_{\mathcal{O}_Y} \mathcal{N}\bigr)
>        \simeq \mathbf{L}f^*(\mathcal{K}) \otimes^{\mathbf{L}}_{\mathcal{O}_X} \mathbf{L}f^*(\mathcal{N}). \tag{3}
>    $$
>
> 4. **导出拉回的复合律与开限制相容性**：对可复合的态射 $X \xrightarrow{f} Y \xrightarrow{g} Z$，有 $\mathbf{L}(g \circ f)^* \simeq \mathbf{L}f^* \circ \mathbf{L}g^*$。对任意开浸入 $j \colon V \hookrightarrow Y$，记 $f_V \colon f^{-1}(V) \to V$ 为 $f$ 的限制，则对任意 $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 有自然拟同构 $(\mathbf{R}f_*\mathcal{M})|_V \simeq \mathbf{R}f_{V,*}(\mathcal{M}|_{f^{-1}(V)})$。

**证明.**

1. 若 $\mathcal{M} \xrightarrow{\sim} \mathcal{M}'$ 是拟同构，则对任意开集 $U \subset X$，$\mathcal{M}|_U \xrightarrow{\sim} \mathcal{M}'|_U$ 仍是拟同构；由引理 2.2(1)，$\mathcal{I}(\mathcal{N})|_U$ 在 $U$ 上 $K$-内射，故

   $$
   \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}\bigl(\mathcal{M}', \mathcal{I}(\mathcal{N})\bigr)(U)
       \longrightarrow
       \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}\bigl(\mathcal{M}, \mathcal{I}(\mathcal{N})\bigr)(U)
   $$

   对每个开集 $U$ 为拟同构，特别地取 $U = X$ 即得 $\mathbf{R}\!\operatorname{Hom}_X$ 对第一变元保持拟同构，从而诱导复形层的拟同构。若 $\mathcal{N} \xrightarrow{\sim} \mathcal{N}'$ 是拟同构，则 $\mathcal{I}(\mathcal{N}) \xrightarrow{\sim} \mathcal{I}(\mathcal{N}')$ 是 $K$-内射复形间的拟同构，从而为链同伦等价，经加法函子 $\operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}(\mathcal{M}, -)$、$\mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{M}, -)$、$f_*$ 与 $\Gamma(X, -)$ 后仍为链同伦等价，故 $\mathbf{R}\!\operatorname{Hom}_X$、$\mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}$、$\mathbf{R}f_*$ 与 $\mathbf{R}\Gamma$ 均保持拟同构。对于 $\otimes^{\mathbf{L}}_{\mathcal{O}_X}$ 与 $\mathbf{L}f^*$，保持拟同构直接由 $K$-平坦的定义、下文 (3) 的拟同构屋顶以及引理 2.3(3) 给出。

2. 由 (1) 知 $\mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{I}(\mathcal{N})) \to \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{F}(\mathcal{M}), \mathcal{I}(\mathcal{N}))$ 为拟同构，且由引理 2.2(2) 右端为 $K$-内射复形。由此可得自然拟同构链：

   $$
   \begin{aligned}
         \mathbf{R}\Gamma\bigl(X, \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})\bigr)
         &\simeq \Gamma\Bigl(X, \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}\bigl(\mathcal{F}(\mathcal{M}), \mathcal{I}(\mathcal{N})\bigr)\Bigr) \\
         &= \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}\bigl(\mathcal{F}(\mathcal{M}), \mathcal{I}(\mathcal{N})\bigr) \\
         &\xleftarrow{\;\sim\;} \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}\bigl(\mathcal{M}, \mathcal{I}(\mathcal{N})\bigr)
         \simeq \mathbf{R}\!\operatorname{Hom}_X(\mathcal{M}, \mathcal{N}).
       \end{aligned}
   $$

3. 拟同构屋顶直接由 $\mathcal{F}(\mathcal{M})$ 与 $\mathcal{F}(\mathcal{N})$ 的 $K$-平坦性得出。对 $\mathcal{K}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$，由引理 2.3(1) 知 $\mathcal{F}(\mathcal{K}) \otimes_{\mathcal{O}_Y} \mathcal{F}(\mathcal{N})$ 在 $Y$ 上 $K$-平坦，且由引理 2.3(3) 知 $f^*\mathcal{F}(\mathcal{K})$ 在 $X$ 上 $K$-平坦，故

   $$
   \begin{aligned}
         \mathbf{L}f^*\bigl(\mathcal{K} \otimes^{\mathbf{L}}_{\mathcal{O}_Y} \mathcal{N}\bigr)
         &\simeq f^*\bigl(\mathcal{F}(\mathcal{K}) \otimes_{\mathcal{O}_Y} \mathcal{F}(\mathcal{N})\bigr) \\
         &\cong f^*\mathcal{F}(\mathcal{K}) \otimes_{\mathcal{O}_X} f^*\mathcal{F}(\mathcal{N})
          \simeq \mathbf{L}f^*(\mathcal{K}) \otimes^{\mathbf{L}}_{\mathcal{O}_X} \mathbf{L}f^*(\mathcal{N}).
       \end{aligned}
   $$

4. 对 $\mathcal{L} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Z))$，由引理 2.3(3) 知 $g^*\mathcal{F}(\mathcal{L})$ 在 $Y$ 上 $K$-平坦，故

   $$
   \mathbf{L}f^*(\mathbf{L}g^*\mathcal{L})
       \simeq f^*\bigl(g^*\mathcal{F}(\mathcal{L})\bigr)
       \cong (g \circ f)^*\mathcal{F}(\mathcal{L})
       = \mathbf{L}(g \circ f)^*\mathcal{L}.
   $$

   对开浸入 $j \colon V \hookrightarrow Y$，由引理 2.2(1) 知 $\mathcal{I}(\mathcal{M})|_{f^{-1}(V)}$ 在 $f^{-1}(V)$ 上仍是 $K$-内射复形，从而

   $$
   (\mathbf{R}f_*\mathcal{M})|_V
       = (f_*\mathcal{I}(\mathcal{M}))|_V
       = f_{V,*}\bigl(\mathcal{I}(\mathcal{M})|_{f^{-1}(V)}\bigr)
       \simeq \mathbf{R}f_{V,*}\bigl(\mathcal{M}|_{f^{-1}(V)}\bigr).
   $$

$\square$

> **命题 2.6（基本伴随关系）.** 设 $f \colon X \to Y$ 为概形之间的态射，则上述导出函子满足如下三条基本 dg-伴随关系：
>
> 1. **导出张量与导出层 $\mathcal{H}\mathit{om}$ 的伴随**：对任意 $\mathcal{L}, \mathcal{M}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，有自然态射复形拟同构与层版本自然拟同构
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
> 2. **导出拉回与导出前推的伴随**：对任意 $\mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$ 与 $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，有自然态射复形拟同构
>
>    $$
>    \mathbf{R}\!\operatorname{Hom}_X\bigl(\mathbf{L}f^*\mathcal{N},\; \mathcal{M}\bigr)
>        \simeq \mathbf{R}\!\operatorname{Hom}_Y\bigl(\mathcal{N},\; \mathbf{R}f_*\mathcal{M}\bigr).
>    $$
>
> 3. **导出拉回与导出前推的层版本伴随**：对任意 $\mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$ 与 $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，有自然拟同构
>
>    $$
>    \mathbf{R}f_* \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}\bigl(\mathbf{L}f^*\mathcal{N},\; \mathcal{M}\bigr)
>        \simeq \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_Y}\bigl(\mathcal{N},\; \mathbf{R}f_*\mathcal{M}\bigr).
>    $$

**证明.**

1. 由引理 2.5(2)，$\mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{F}(\mathcal{M}), \mathcal{I}(\mathcal{N}))$ 是 $\mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})$ 的 $K$-内射模型，而 $\mathcal{L} \otimes_{\mathcal{O}_X} \mathcal{F}(\mathcal{M}) \simeq \mathcal{L} \otimes^{\mathbf{L}}_{\mathcal{O}_X} \mathcal{M}$。直接应用复形同构 (1) 即得层版本拟同构：

   $$
   \begin{aligned}
         \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}\bigl(\mathcal{L} \otimes^{\mathbf{L}}_{\mathcal{O}_X} \mathcal{M},\; \mathcal{N}\bigr)
         &\simeq \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}\bigl(\mathcal{L} \otimes_{\mathcal{O}_X} \mathcal{F}(\mathcal{M}),\; \mathcal{I}(\mathcal{N})\bigr) \\
         &\cong \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}\bigl(\mathcal{L},\; \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{F}(\mathcal{M}), \mathcal{I}(\mathcal{N}))\bigr) \\
         &\simeq \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}\bigl(\mathcal{L},\; \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})\bigr).
       \end{aligned}
   $$

   同理，应用同构 (2) 并利用 $\mathcal{I}(\mathcal{N})$ 与 $\mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{F}(\mathcal{M}), \mathcal{I}(\mathcal{N}))$ 的 $K$-内射性，即得态射复形拟同构：

   $$
   \begin{aligned}
         \mathbf{R}\!\operatorname{Hom}_X\bigl(\mathcal{L} \otimes^{\mathbf{L}}_{\mathcal{O}_X} \mathcal{M},\; \mathcal{N}\bigr)
         &\simeq \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}\bigl(\mathcal{L} \otimes_{\mathcal{O}_X} \mathcal{F}(\mathcal{M}),\; \mathcal{I}(\mathcal{N})\bigr) \\
         &\cong \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}\bigl(\mathcal{L},\; \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\mathcal{F}(\mathcal{M}), \mathcal{I}(\mathcal{N}))\bigr) \\
         &\simeq \mathbf{R}\!\operatorname{Hom}_X\bigl(\mathcal{L},\; \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})\bigr).
       \end{aligned}
   $$

2. 记 $\alpha_{\mathcal{N}} \colon \mathcal{F}_Y(\mathcal{N}) \xrightarrow{\sim} \mathcal{N}$ 为 $Y$ 上的函子性 $K$-平坦替换，$\beta_{\mathcal{M}} \colon \mathcal{M} \xrightarrow{\sim} \mathcal{I}_X(\mathcal{M})$ 为 $X$ 上的函子性 $K$-内射替换，并在 $Y$ 上取 $K$-内射替换 $\gamma \colon f_*\mathcal{I}_X(\mathcal{M}) \xrightarrow{\sim} \mathcal{J}$，从而 $\mathcal{J}$ 为 $\mathbf{R}f_*\mathcal{M}$ 的 $K$-内射模型。考虑如下显式链映射：

   $$
   \begin{aligned}
         \Phi_{\mathcal{N}, \mathcal{M}} \colon
         \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}\bigl(f^*\mathcal{F}_Y(\mathcal{N}),\; \mathcal{I}_X(\mathcal{M})\bigr)
         &\xrightarrow{\;\cong\;} \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))}\bigl(\mathcal{F}_Y(\mathcal{N}),\; f_*\mathcal{I}_X(\mathcal{M})\bigr) \\
         &\xrightarrow{\;\gamma_*\;} \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))}\bigl(\mathcal{F}_Y(\mathcal{N}),\; \mathcal{J}\bigr),
       \end{aligned}
   $$

   其中左端模型化 $\mathbf{R}\!\operatorname{Hom}_X(\mathbf{L}f^*\mathcal{N}, \mathcal{M})$，右端模型化 $\mathbf{R}\!\operatorname{Hom}_Y(\mathcal{N}, \mathbf{R}f_*\mathcal{M})$。此外，对每个整数 $n$，$\mathcal{I}_X(\mathcal{M})[n]$ 与 $\mathcal{I}_X(\mathcal{M}[n])$ 均为 $\mathcal{M}[n]$ 的 $K$-内射替换，从而在 $\mathsf{K}(\mathsf{Mod}(X))$ 中链同伦等价，且 $\mathcal{J}[n]$ 为 $f_*(\mathcal{I}_X(\mathcal{M})[n])$ 的 $K$-内射替换。故利用平移只需证明对任意 $\mathcal{N}, \mathcal{M}$，诱导映射 $\mathrm{H}^0(\Phi_{\mathcal{N}, \mathcal{M}})$ 为双射。

   记普通伴随 $f^* \dashv f_*$ 的单位与余单位为 $u \colon \mathrm{id} \Rightarrow f_* f^*$ 与 $c \colon f^* f_* \Rightarrow \mathrm{id}$。在 $\mathrm{H}^0(\mathsf{D}_{\mathrm{dg}})$ 中定义导出单位与余单位

   $$
   \eta_{\mathcal{N}} := f_*(\beta_{f^*\mathcal{F}_Y(\mathcal{N})}) \circ u_{\mathcal{F}_Y(\mathcal{N})} \circ \alpha_{\mathcal{N}}^{-1}, \qquad
       \varepsilon_{\mathcal{M}} := \beta_{\mathcal{M}}^{-1} \circ c_{\mathcal{I}_X(\mathcal{M})} \circ f^*(\alpha_{f_*\mathcal{I}_X(\mathcal{M})}),
   $$

   其中 $\eta_{\mathcal{N}} \colon \mathcal{N} \to \mathbf{R}f_*\mathbf{L}f^*\mathcal{N}$ 与 $\varepsilon_{\mathcal{M}} \colon \mathbf{L}f^*\mathbf{R}f_*\mathcal{M} \to \mathcal{M}$。我们来验证两条三角恒等式：

   - 替换 $\mathcal{N}$ 为 $\mathcal{F}_Y(\mathcal{N})$，不妨设 $\mathcal{N}$ 已是 $K$-平坦复形，记 $\mathcal{P} := f^*\mathcal{N}$、$\mathcal{J}_X := \mathcal{I}_X(\mathcal{P})$ 与 $\tilde{\eta}_{\mathcal{N}} := f_*(\beta_{\mathcal{P}}) \circ u_{\mathcal{N}} \colon \mathcal{N} \to f_*\mathcal{J}_X = \mathbf{R}f_*\mathcal{P}$。由 $\beta, u$ 的自然性，在 $\mathrm{H}^0(\mathsf{D}_{\mathrm{dg}}(Y))$ 中有

      $$
      \tilde{\eta}_{\mathcal{N}}
            = f_*\mathcal{I}_X\bigl(f^*(\alpha_{\mathcal{N}})\bigr) \circ f_*(\beta_{f^*\mathcal{F}_Y(\mathcal{N})}) \circ u_{\mathcal{F}_Y(\mathcal{N})} \circ \alpha_{\mathcal{N}}^{-1}
            = \mathbf{R}f_*\bigl(f^*(\alpha_{\mathcal{N}})\bigr) \circ \eta_{\mathcal{N}}.
      $$

      由引理 2.3(3) 知 $f^*(\alpha_{\mathcal{N}}) \colon \mathbf{L}f^*\mathcal{N} \xrightarrow{\sim} \mathcal{P}$ 为拟同构，从而在 $\mathrm{H}^0(\mathsf{D}_{\mathrm{dg}}(X))$ 中为同构；再由 $\alpha, c$ 的自然性以及普通三角恒等式 $c_{\mathcal{P}} \circ f^*(u_{\mathcal{N}}) = \mathrm{id}_{\mathcal{P}}$，有

      $$
      \begin{aligned}
              c_{\mathcal{J}_X} \circ f^*(\alpha_{f_*\mathcal{J}_X}) \circ f^*\mathcal{F}_Y(\tilde{\eta}_{\mathcal{N}})
              &= c_{\mathcal{J}_X} \circ f^* f_*(\beta_{\mathcal{P}}) \circ f^*(u_{\mathcal{N}}) \circ f^*(\alpha_{\mathcal{N}}) \\
              &= \beta_{\mathcal{P}} \circ c_{\mathcal{P}} \circ f^*(u_{\mathcal{N}}) \circ f^*(\alpha_{\mathcal{N}})
               = \beta_{\mathcal{P}} \circ f^*(\alpha_{\mathcal{N}}).
            \end{aligned}
      $$

      在 $\mathrm{H}^0(\mathsf{D}_{\mathrm{dg}}(X))$ 中左乘 $\beta_{\mathcal{P}}^{-1}$ 得 $\varepsilon_{\mathcal{P}} \circ \mathbf{L}f^*\mathbf{R}f_*(f^*(\alpha_{\mathcal{N}})) \circ \mathbf{L}f^*(\eta_{\mathcal{N}}) = f^*(\alpha_{\mathcal{N}})$；结合 $\varepsilon$ 沿同构 $f^*(\alpha_{\mathcal{N}}) \colon \mathbf{L}f^*\mathcal{N} \xrightarrow{\sim} \mathcal{P}$ 的自然性 $\varepsilon_{\mathcal{P}} \circ \mathbf{L}f^*\mathbf{R}f_*(f^*(\alpha_{\mathcal{N}})) = f^*(\alpha_{\mathcal{N}}) \circ \varepsilon_{\mathbf{L}f^*\mathcal{N}}$，左消 $f^*(\alpha_{\mathcal{N}})$ 即得 $\varepsilon_{\mathbf{L}f^*\mathcal{N}} \circ \mathbf{L}f^*(\eta_{\mathcal{N}}) = \mathrm{id}_{\mathbf{L}f^*\mathcal{N}}$。

   - 替换 $\mathcal{M}$ 为 $\mathcal{I}_X(\mathcal{M})$，不妨设 $\mathcal{M} = \mathcal{I}$ 已是 $K$-内射复形，记 $\mathcal{Q} := \mathcal{F}_Y(f_*\mathcal{I})$、$\alpha := \alpha_{f_*\mathcal{I}}$ 与 $\tilde{\varepsilon}_{\mathcal{I}} := c_{\mathcal{I}} \circ f^*(\alpha) \colon \mathbf{L}f^*(f_*\mathcal{I}) \to \mathcal{I}$。因 $\beta_{\mathcal{I}}$ 为链同伦等价，$f_*(\beta_{\mathcal{I}}) \colon f_*\mathcal{I} \xrightarrow{\sim} \mathbf{R}f_*\mathcal{I}$ 为拟同构，从而在 $\mathrm{H}^0(\mathsf{D}_{\mathrm{dg}}(Y))$ 中为同构；由 $\alpha, c$ 的自然性，在 $\mathrm{H}^0(\mathsf{D}_{\mathrm{dg}}(X))$ 中有

      $$
      \tilde{\varepsilon}_{\mathcal{I}}
            = \beta_{\mathcal{I}}^{-1} \circ c_{\mathcal{I}_X(\mathcal{I})} \circ f^*(\alpha_{f_*\mathcal{I}_X(\mathcal{I})}) \circ f^*\mathcal{F}_Y\bigl(f_*(\beta_{\mathcal{I}})\bigr)
            = \varepsilon_{\mathcal{I}} \circ \mathbf{L}f^*\bigl(f_*(\beta_{\mathcal{I}})\bigr).
      $$

      再由 $\beta, u$ 的自然性以及普通三角恒等式 $f_*(c_{\mathcal{I}}) \circ u_{f_*\mathcal{I}} = \mathrm{id}_{f_*\mathcal{I}}$，有

      $$
      f_*\mathcal{I}_X(\tilde{\varepsilon}_{\mathcal{I}}) \circ f_*(\beta_{f^*\mathcal{Q}}) \circ u_{\mathcal{Q}}
            = f_*(\beta_{\mathcal{I}}) \circ f_*(c_{\mathcal{I}}) \circ u_{f_*\mathcal{I}} \circ \alpha
            = f_*(\beta_{\mathcal{I}}) \circ \alpha.
      $$

      在 $\mathrm{H}^0(\mathsf{D}_{\mathrm{dg}}(Y))$ 中右乘 $\alpha^{-1}$ 得 $\mathbf{R}f_*(\varepsilon_{\mathcal{I}}) \circ \mathbf{R}f_*\mathbf{L}f^*(f_*(\beta_{\mathcal{I}})) \circ \eta_{f_*\mathcal{I}} = f_*(\beta_{\mathcal{I}})$；结合 $\eta$ 沿同构 $f_*(\beta_{\mathcal{I}}) \colon f_*\mathcal{I} \xrightarrow{\sim} \mathbf{R}f_*\mathcal{I}$ 的自然性 $\mathbf{R}f_*\mathbf{L}f^*(f_*(\beta_{\mathcal{I}})) \circ \eta_{f_*\mathcal{I}} = \eta_{\mathbf{R}f_*\mathcal{I}} \circ f_*(\beta_{\mathcal{I}})$，右消 $f_*(\beta_{\mathcal{I}})$ 即得 $\mathbf{R}f_*(\varepsilon_{\mathcal{I}}) \circ \eta_{\mathbf{R}f_*\mathcal{I}} = \mathrm{id}_{\mathbf{R}f_*\mathcal{I}}$。

   在 $\alpha_{\mathcal{N}}, \beta_{\mathcal{M}}, \gamma$ 诱导的典范等同下，$\mathrm{H}^0(\Phi_{\mathcal{N}, \mathcal{M}})$ 恰为上述伴随给出的双射 $g \mapsto \mathbf{R}f_*(g) \circ \eta_{\mathcal{N}}$，故 $\Phi_{\mathcal{N}, \mathcal{M}}$ 在所有上同调次数上均为同构，即得态射复形的自然拟同构。

3. 沿用 (2) 的记号，由引理 2.3(3) 与引理 2.2(2) 可知，复形 $\mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(f^*\mathcal{F}_Y(\mathcal{N}), \mathcal{I}_X(\mathcal{M}))$ 模型化 $\mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathbf{L}f^*\mathcal{N}, \mathcal{M})$ 且为 $K$-内射复形，而 $\mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_Y}(\mathcal{F}_Y(\mathcal{N}), \mathcal{J})$ 模型化 $\mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_Y}(\mathcal{N}, \mathbf{R}f_*\mathcal{M})$ 且为 $K$-内射复形。考察 $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$ 中的显式链映射

   $$
   \begin{aligned}
         f_*\mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}\bigl(f^*\mathcal{F}_Y(\mathcal{N}),\; \mathcal{I}_X(\mathcal{M})\bigr)
         &\xrightarrow{\;\cong\;} \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_Y}\bigl(\mathcal{F}_Y(\mathcal{N}),\; f_*\mathcal{I}_X(\mathcal{M})\bigr) \\
         &\xrightarrow{\;\gamma_*\;} \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_Y}\bigl(\mathcal{F}_Y(\mathcal{N}),\; \mathcal{J}\bigr),
       \end{aligned}
   $$

   其中第一个同构由逐开集 $V \subset Y$ 对限制态射 $f_V \colon f^{-1}(V) \to V$ 应用普通伴随 $f_V^* \dashv f_{V,*}$ 给出。对任意开集 $V \subset Y$，由引理 2.3(3) 与引理 2.2(1)，限制 $\mathcal{F}_Y(\mathcal{N})|_V$、$\mathcal{I}_X(\mathcal{M})|_{f^{-1}(V)}$ 与 $\mathcal{J}|_V$ 分别为相应的 $K$-平坦与 $K$-内射替换，故在 $V$ 上取截面恰化为 (2) 中对应于 $f_V$ 的态射复形拟同构 $\Phi$。因此上述链映射在每个开集上诱导拟同构，从而是 $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$ 中的拟同构，即得

   $$
   \mathbf{R}f_* \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}\bigl(\mathbf{L}f^*\mathcal{N},\; \mathcal{M}\bigr)
       \simeq \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_Y}\bigl(\mathcal{N},\; \mathbf{R}f_*\mathcal{M}\bigr).
   $$

$\square$

> **注 2.7.** 由命题 2.6(2) 的伴随性以及引理 2.5(4) 中导出拉回的复合律 $\mathbf{L}(g \circ f)^* \simeq \mathbf{L}f^* \circ \mathbf{L}g^*$，立即推出导出前推亦满足复合律：对可复合的态射 $X \xrightarrow{f} Y \xrightarrow{g} Z$，有 $\mathbf{R}(g \circ f)_* \simeq \mathbf{R}g_* \circ \mathbf{R}f_*$。特别地，对任意 $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，在命题 2.6(2) 中取 $\mathcal{N} = \mathcal{O}_Y$ 可得
>
> $$
> \mathbf{R}\Gamma(X, \mathcal{M})
>   \simeq \mathbf{R}\!\operatorname{Hom}_X(\mathcal{O}_X, \mathcal{M})
>   \simeq \mathbf{R}\!\operatorname{Hom}_X(\mathbf{L}f^*\mathcal{O}_Y, \mathcal{M})
>   \simeq \mathbf{R}\!\operatorname{Hom}_Y(\mathcal{O}_Y, \mathbf{R}f_*\mathcal{M})
>   \simeq \mathbf{R}\Gamma(Y, \mathbf{R}f_*\mathcal{M}).
> $$

最后建立导出前推与导出张量积在完美复形情形下的投射公式。对态射 $f \colon X \to Y$ 以及任意 $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$、$\mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$，结合伴随 $\mathbf{L}f^* \dashv \mathbf{R}f_*$ 的余单位态射 $\varepsilon_{\mathcal{M}} \colon \mathbf{L}f^*(\mathbf{R}f_*\mathcal{M}) \to \mathcal{M}$ 与拉回的张量相容性 (3)，可得态射

$$
\mathbf{L}f^*\bigl(\mathbf{R}f_*\mathcal{M} \otimes^{\mathbf{L}}_{\mathcal{O}_Y} \mathcal{N}\bigr)
  \simeq \mathbf{L}f^*(\mathbf{R}f_*\mathcal{M}) \otimes^{\mathbf{L}}_{\mathcal{O}_X} \mathbf{L}f^*\mathcal{N}
  \xrightarrow{\;\varepsilon_{\mathcal{M}} \otimes \mathrm{id}\;}
  \mathcal{M} \otimes^{\mathbf{L}}_{\mathcal{O}_X} \mathbf{L}f^*\mathcal{N}.
$$

再次应用命题 2.6(2) 的伴随关系 $\mathbf{L}f^* \dashv \mathbf{R}f_*$，上式在 $\mathsf{D}_{\mathrm{dg}}(Y)$ 中典范地诱导出<em>投射态射</em>（projection morphism）

$$
\pi_{\mathcal{M}, \mathcal{N}} \colon
  \mathbf{R}f_*\mathcal{M} \otimes^{\mathbf{L}}_{\mathcal{O}_Y} \mathcal{N}
  \longrightarrow
  \mathbf{R}f_*\bigl(\mathcal{M} \otimes^{\mathbf{L}}_{\mathcal{O}_X} \mathbf{L}f^*\mathcal{N}\bigr).
$$

> **命题 2.8（投射公式）.** 设 $f \colon X \to Y$ 为态射，则对任意 $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 与任意完美复形 $\mathcal{N} \in \mathsf{Perf}(Y)$，投射态射
>
> $$
> \pi_{\mathcal{M}, \mathcal{N}} \colon
>   \mathbf{R}f_*\mathcal{M} \otimes^{\mathbf{L}}_{\mathcal{O}_Y} \mathcal{N}
>   \xrightarrow{\;\sim\;}
>   \mathbf{R}f_*\bigl(\mathcal{M} \otimes^{\mathbf{L}}_{\mathcal{O}_X} \mathbf{L}f^*\mathcal{N}\bigr)
> $$
>
> 为 $\mathsf{D}_{\mathrm{dg}}(Y)$ 中的拟同构。

**证明.** 详见 Stacks Project 的 [`Tag 0B54`](https://stacks.math.columbia.edu/tag/0B54)，亦见 [`Tag 0B53`](https://stacks.math.columbia.edu/tag/0B53)。 $\square$

## 3. 谱序列

下文假定熟知上同调型谱序列及其收敛性的基本框架。特别地，设 $(K^{\bullet,\bullet}, d_h, d_v)$ 为某阿贝尔范畴中的双复形，其水平与竖直微分 $d_h \colon K^{p,q} \to K^{p+1,q}$、$d_v \colon K^{p,q} \to K^{p,q+1}$ 满足 $d_h^2 = d_v^2 = 0$ 与 $d_h d_v = d_v d_h$；记其总复形为 $\operatorname{Tot}(K)^n := \bigoplus_{p+q=n} K^{p,q}$，微分取 $d_{\operatorname{Tot}}|_{K^{p,q}} := d_h + (-1)^p d_v$。若存在整数 $q_0$ 使得 $K^{p,q} = 0$ 对所有 $p < 0$ 或 $q < q_0$ 成立，则总复形上的列滤过 $F_{\mathrm{I}}^p \operatorname{Tot}(K)^n := \bigoplus_{a \ge p} K^{a, n-a}$ 与行滤过 $F_{\mathrm{II}}^p \operatorname{Tot}(K)^n := \bigoplus_{b \ge p} K^{n-b, b}$ 在每个总次数 $n$ 上均只有有限步非平凡，从而诱导两个强收敛于 $\mathrm{H}^\bullet(\operatorname{Tot}(K))$ 的上同调谱序列：

$$
\begin{aligned}
{}^{\mathrm{I}}E_2^{p,q} &= \mathrm{H}^p_h\bigl(\mathrm{H}^q_v(K^{\bullet,\bullet})\bigr) \Longrightarrow \mathrm{H}^{p+q}\bigl(\operatorname{Tot}(K)\bigr), \\
  {}^{\mathrm{II}}E_2^{p,q} &= \mathrm{H}^p_v\bigl(\mathrm{H}^q_h(K^{\bullet,\bullet})\bigr) \Longrightarrow \mathrm{H}^{p+q}\bigl(\operatorname{Tot}(K)\bigr).
\end{aligned}
$$

对任意两个 Grothendieck 阿贝尔范畴之间的左正合加法函子 $F \colon \mathsf{A} \to \mathsf{B}$ 及任意 $M \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{A})$，记其右导出函子为 $\mathbf{R}F(M) := F(\mathcal{I}(M))$，并在对象 $A \in \mathsf{A}$ 上记 $\mathrm{R}^p F(A) := \mathrm{H}^p(\mathbf{R}F(A))$。

> **定理 3.1（超上同调谱序列）.** 设 $F \colon \mathsf{A} \to \mathsf{B}$ 为 Grothendieck 阿贝尔范畴之间的左正合加法函子。
>
> 1. 对任意上同调下有界的复形 $M \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{A})$，即存在 $q_0 \in \mathbb{Z}$ 使得 $\mathrm{H}^q(M) = 0$ 对所有 $q < q_0$ 成立，存在强收敛的上同调谱序列
>
>    $$
>    E_2^{p,q} = \mathrm{R}^p F\bigl(\mathrm{H}^q(M)\bigr) \Longrightarrow \mathrm{H}^{p+q}\bigl(\mathbf{R}F(M)\bigr).
>    $$
>
> 2. 特别地，对任意概形 $X$ 及上同调下有界的复形 $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，取 $F = \Gamma(X, -)$ 得<em>超上同调谱序列</em>
>
>    $$
>    E_2^{p,q} = \mathrm{H}^p\bigl(X,\; \mathcal{H}^q(\mathcal{M})\bigr) \Longrightarrow \mathrm{H}^{p+q}\bigl(\mathbf{R}\Gamma(X, \mathcal{M})\bigr);
>    $$
>
>    对态射 $f \colon X \to Y$，取 $F = f_*$ 则得 $E_2^{p,q} = \mathrm{R}^p f_*\bigl(\mathcal{H}^q(\mathcal{M})\bigr) \Longrightarrow \mathcal{H}^{p+q}(\mathbf{R}f_*\mathcal{M})$。

**证明.** 显然只需证明 (1)。先用典范截断替换 $M$：令 $(\tau_{\ge q_0} M)^n$ 在 $n < q_0$ 时为 $0$，在 $n = q_0$ 时为 $M^{q_0}/\operatorname{im}(d_M^{q_0-1})$，在 $n > q_0$ 时为 $M^n$。由于当 $q < q_0$ 时 $\mathrm{H}^q(M) = 0$，典范投影 $M \to \tau_{\ge q_0} M$ 为拟同构；故不妨从一开始假定 $M^q = 0$ 对所有 $q < q_0$ 成立。

构造 $M$ 的 <em>Cartan–Eilenberg 内射消解</em> $I^{\bullet,\bullet}$ 如下。对每个 $q \in \mathbb{Z}$，记 $\mathrm{B}^q := \operatorname{im}(d_M^{q-1})$、$\mathrm{Z}^q := \ker(d_M^q)$ 与 $\mathrm{H}^q := \mathrm{Z}^q / \mathrm{B}^q$；当 $q < q_0$ 时三者均为 $0$，且因 $M^{q_0-1} = 0$ 还有 $\mathrm{B}^{q_0} = 0$。为每个 $q > q_0$ 选取内射消解 $\mathrm{B}^q \xrightarrow{\sim} \mathrm{B}_v^{\bullet, q}$，当 $q \le q_0$ 时统一取零复形 $\mathrm{B}_v^{\bullet, q} = 0$；为每个 $q \ge q_0$ 选取内射消解 $\mathrm{H}^q \xrightarrow{\sim} \mathrm{H}_v^{\bullet, q}$，当 $q < q_0$ 时取零复形 $\mathrm{H}_v^{\bullet, q} = 0$。依次对短正合列

$$
0 \longrightarrow \mathrm{B}^q \longrightarrow \mathrm{Z}^q \longrightarrow \mathrm{H}^q \longrightarrow 0, \qquad
  0 \longrightarrow \mathrm{Z}^q \longrightarrow M^q \longrightarrow \mathrm{B}^{q+1} \longrightarrow 0
$$

应用马蹄引理（horseshoe lemma），得到 $\mathrm{Z}^q$ 与 $M^q$ 的内射消解 $\mathrm{Z}_v^{\bullet, q}$、$I^{\bullet, q}$，其水平微分记作 $d_h$，使得对每个 $(p, q)$ 均有裂短正合列

$$
0 \longrightarrow \mathrm{B}_v^{p,q} \longrightarrow \mathrm{Z}_v^{p,q} \longrightarrow \mathrm{H}_v^{p,q} \longrightarrow 0, \qquad
  0 \longrightarrow \mathrm{Z}_v^{p,q} \longrightarrow I^{p,q} \longrightarrow \mathrm{B}_v^{p,q+1} \longrightarrow 0,
$$

且与水平微分 $d_h$ 及增广态射相容。定义竖直微分 $d_v^{p,q} \colon I^{p,q} \to I^{p,q+1}$ 为复合

$$
I^{p,q} \twoheadrightarrow \mathrm{B}_v^{p,q+1} \hookrightarrow \mathrm{Z}_v^{p,q+1} \hookrightarrow I^{p,q+1}.
$$

则 $d_v^2 = 0$、$d_h d_v = d_v d_h$，且当 $p < 0$ 或 $q < q_0$ 时 $I^{p,q} = 0$。考察增广态射 $\alpha \colon M \to \operatorname{Tot}(I^{\bullet,\bullet})$：将 $M$ 视为集中在第 $0$ 列的双复形，则 $\alpha$ 在行滤过谱序列的第 $1$ 页上诱导同构 ${}^{\mathrm{II}}E_1^{p,q}(M) \xrightarrow{\sim} \mathrm{H}^q_h(I^{\bullet, p})$，其在 $q = 0$ 时为 $M^p$、在 $q > 0$ 时为 $0$，从而 $\alpha \colon M \xrightarrow{\sim} \operatorname{Tot}(I^{\bullet,\bullet})$ 为拟同构。又因对每个 $n \in \mathbb{Z}$，$\operatorname{Tot}(I)^n = \bigoplus_{p+q=n} I^{p,q}$ 是有限个内射对象的直和从而仍为内射对象，且在 $n < q_0$ 时为零，故由注 1.7(3) 知 $\operatorname{Tot}(I^{\bullet,\bullet})$ 是 $K$-内射复形。由此得

$$
\mathbf{R}F(M) \simeq F\bigl(\operatorname{Tot}(I^{\bullet,\bullet})\bigr) = \operatorname{Tot}\bigl(F(I^{\bullet,\bullet})\bigr).
$$

现对双复形 $K^{\bullet,\bullet} := F(I^{\bullet,\bullet})$ 考察列滤过谱序列 ${}^{\mathrm{I}}E$。由于对每个 $(p, q)$ 上述两个短正合列均分裂，任何加法函子 $F$ 均保持之，且因 $q \le q_0$ 时 $\mathrm{B}_v^{p, q} = 0$，对所有 $p, q$ 均有 $\operatorname{im}(F(d_v^{p,q-1})) = F(\mathrm{B}_v^{p,q})$ 与 $\ker(F(d_v^{p,q})) = F(\mathrm{Z}_v^{p,q})$，于是

$$
{}^{\mathrm{I}}E_1^{p,q}
  = \mathrm{H}^q_v\bigl(F(I^{p,\bullet})\bigr)
  \cong F(\mathrm{H}_v^{p,q}),
$$

且该同构与水平微分 $F(d_h)$ 相容。因为 $\mathrm{H}_v^{\bullet, q}$ 是 $\mathrm{H}^q(M)$ 的内射消解，取水平上同调立得

$$
{}^{\mathrm{I}}E_2^{p,q}
  = \mathrm{H}^p_h\bigl(F(\mathrm{H}_v^{\bullet, q})\bigr)
  = \mathrm{R}^p F\bigl(\mathrm{H}^q(M)\bigr)
  \Longrightarrow \mathrm{H}^{p+q}\bigl(\operatorname{Tot}(F(I^{\bullet,\bullet}))\bigr)
  \cong \mathrm{H}^{p+q}\bigl(\mathbf{R}F(M)\bigr).
$$

下图中简记 $\mathrm{H}^q := \mathrm{H}^q(M)$，非零项均位于区域 $p \ge 0,\; q \ge q_0$ 内：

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

> **定理 3.2（Grothendieck 复合函子谱序列）.** 设 $F \colon \mathsf{A} \to \mathsf{B}$ 与 $G \colon \mathsf{B} \to \mathsf{C}$ 为 Grothendieck 阿贝尔范畴之间的左正合加法函子。假设 $F$ 将 $\mathsf{A}$ 中的每个内射对象映为 $G$-非循环对象，即对任意内射对象 $I \in \mathsf{A}$ 与任意 $p > 0$，均有 $\mathrm{R}^p G(F(I)) = 0$。则对任意上同调下有界的复形 $M \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{A})$：
>
> 1. 由 $K$-内射替换 $\eta \colon \mathrm{id} \Rightarrow \mathcal{I}_{\mathsf{B}}$ 诱导的自然态射
>
>    $$
>    \mathbf{R}(G \circ F)(M) = G\bigl(F(\mathcal{I}_{\mathsf{A}}(M))\bigr)
>        \xrightarrow{\;G(\eta_{F(\mathcal{I}_{\mathsf{A}}(M))})\;}
>        G\Bigl(\mathcal{I}_{\mathsf{B}}\bigl(F(\mathcal{I}_{\mathsf{A}}(M))\bigr)\Bigr)
>        = (\mathbf{R}G \circ \mathbf{R}F)(M)
>    $$
>
>    为拟同构；
>
> 2. 存在强收敛的 <em>Grothendieck 谱序列</em>
>
>    $$
>    E_2^{p,q} = (\mathrm{R}^p G)\bigl(\mathrm{H}^q(\mathbf{R}F(M))\bigr)
>        \Longrightarrow \mathrm{H}^{p+q}\bigl(\mathbf{R}(G \circ F)(M)\bigr).
>    $$
>
> 特别地，当 $M$ 为集中在 $0$ 次的对象 $A \in \mathsf{A}$ 时，有 $E_2^{p,q} = (\mathrm{R}^p G)((\mathrm{R}^q F)(A)) \Longrightarrow \mathrm{R}^{p+q}(G \circ F)(A)$。

**证明.** 对于 (1)，设对所有 $q < q_0$ 有 $\mathrm{H}^q(M) = 0$。由定理 3.1 的证明，对 $\tau_{\ge q_0} M$ 取 Cartan–Eilenberg 消解的总复形即得拟同构 $M \xrightarrow{\sim} I^\bullet$，其中 $I^n$ 均为内射对象且当 $n < q_0$ 时 $I^n = 0$。因 $I^\bullet$ 为 $K$-内射复形，有 $\mathbf{R}F(M) \simeq F(I^\bullet)$ 与 $\mathbf{R}(G \circ F)(M) \simeq G(F(I^\bullet))$。记 $J^\bullet := F(I^\bullet) \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{B})$，其各项均为 $G$-非循环对象且在次数 $< q_0$ 处为零。取 $J^\bullet$ 在 $\mathsf{B}$ 中的 Cartan–Eilenberg 内射消解 $K^{\bullet,\bullet}$，则如上 $J^\bullet \xrightarrow{\sim} \operatorname{Tot}(K^{\bullet,\bullet})$ 为 $K$-内射替换，从而 $\mathbf{R}G(J^\bullet) \simeq \operatorname{Tot}(G(K^{\bullet,\bullet}))$。考察双复形 $G(K^{\bullet,\bullet})$ 的行滤过谱序列：

$$
{}^{\mathrm{II}}E_1^{p,q}
  = \mathrm{H}^q_h\bigl(G(K^{\bullet, p})\bigr)
  = \mathrm{R}^q G(J^p)
  = \begin{cases}
      G(J^p), & q = 0, \\
      0, & q > 0.
    \end{cases}
$$

其 ${}^{\mathrm{II}}E_1$ 页退化为单行：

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

由此该谱序列在 $E_2$ 页退化，增广态射 $G(J^\bullet) \to \operatorname{Tot}(G(K^{\bullet,\bullet})) \simeq \mathbf{R}G(J^\bullet)$ 在上同调上诱导同构，即为拟同构。因 $I^\bullet \simeq \mathcal{I}_{\mathsf{A}}(M)$ 与 $\operatorname{Tot}(K^{\bullet,\bullet}) \simeq \mathcal{I}_{\mathsf{B}}(J^\bullet)$ 均为 $K$-内射复形之间的链同伦等价，该增广态射在同伦范畴中即代表 $G(\eta_{F(\mathcal{I}_{\mathsf{A}}(M))})$，从而证明了 $\mathbf{R}(G \circ F)(M) \xrightarrow{\sim} (\mathbf{R}G \circ \mathbf{R}F)(M)$。

对于 (2)，由上述模型 $\mathbf{R}F(M) \simeq J^\bullet$ 可见 $\mathbf{R}F(M)$ 亦具有下有界上同调，即 $\mathrm{H}^q(\mathbf{R}F(M)) = 0$ 对所有 $q < q_0$ 成立。对函子 $G$ 与复形 $\mathbf{R}F(M)$ 应用定理 3.1(1)，并结合 (1) 中的拟同构 $\mathbf{R}G(\mathbf{R}F(M)) \simeq \mathbf{R}(G \circ F)(M)$，立得

$$
E_2^{p,q}
  = (\mathrm{R}^p G)\bigl(\mathrm{H}^q(\mathbf{R}F(M))\bigr)
  \Longrightarrow \mathrm{H}^{p+q}\bigl(\mathbf{R}(G \circ F)(M)\bigr).
$$

$\square$

下面在 $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 上导出 Grothendieck 谱序列的三个最常用特例。记 $\mathsf{PMod}(X)$ 为 $X$ 上的 $\mathcal{O}_X$-模预层范畴；这是一个 Grothendieck 阿贝尔范畴，其中正合性与上同调均逐开集计算。

> **推论 3.3（Čech 谱序列）.** 设 $\mathfrak{U} = \{U_i\}_{i \in I}$ 为概形 $X$ 的一个开覆盖。对任意上同调下有界的复形 $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 及 $q \in \mathbb{Z}$，记 $\underline{\mathcal{H}}^q(\mathcal{M}) \in \mathsf{PMod}(X)$ 为将开集 $U \subset X$ 映至 $\mathrm{H}^q(\mathbf{R}\Gamma(U, \mathcal{M}|_U))$ 的 $\mathcal{O}_X$-模预层。则存在强收敛的 <em>Čech 谱序列</em>：
>
> $$
> E_2^{p,q} = \check{\mathrm{H}}^p\bigl(\mathfrak{U},\; \underline{\mathcal{H}}^q(\mathcal{M})\bigr)
>   \Longrightarrow \mathrm{H}^{p+q}\bigl(\mathbf{R}\Gamma(X, \mathcal{M})\bigr).
> $$
>
> 特别地，对集中在 $0$ 次的模层 $\mathcal{F} \in \mathsf{Mod}(X)$，若对所有有限交 $U_{i_0 \cdots i_p} := U_{i_0} \cap \cdots \cap U_{i_p}$ 与所有 $q > 0$ 均有 $\mathrm{H}^q(U_{i_0 \cdots i_p}, \mathcal{F}) = 0$，则该谱序列在 $E_2$ 页退化并给出对所有 $p \ge 0$ 成立的典范同构 $\check{\mathrm{H}}^p(\mathfrak{U}, \mathcal{F}) \xrightarrow{\sim} \mathrm{H}^p(X, \mathcal{F})$。

**证明.** 考虑遗忘函子 $\iota \colon \mathsf{Mod}(X) \hookrightarrow \mathsf{PMod}(X)$。由于 $\iota$ 的左伴随——层化函子 $(-)^{\#} \colon \mathsf{PMod}(X) \to \mathsf{Mod}(X)$——是正合函子，故 $\iota$ 左正合且将 $\mathsf{Mod}(X)$ 中的每个内射层映为 $\mathsf{PMod}(X)$ 中的内射预层。对 $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，由引理 2.2(1) 知 $\mathcal{I}(\mathcal{M})|_U$ 在每个开集 $U \subset X$ 上仍为 $K$-内射替换，故 $(\mathrm{H}^q(\mathbf{R}\iota(\mathcal{M})))(U) = \mathrm{H}^q(\mathcal{I}(\mathcal{M})(U)) = \mathrm{H}^q(\mathbf{R}\Gamma(U, \mathcal{M}|_U))$，即 $\mathrm{H}^q(\mathbf{R}\iota(\mathcal{M})) = \underline{\mathcal{H}}^q(\mathcal{M})$。

另一方面，对任意 $\mathcal{P} \in \mathsf{PMod}(X)$，考察开覆盖 $\mathfrak{U}$ 的 Čech 上链复形

$$
\begin{aligned}
\check{C}^p(\mathfrak{U}, \mathcal{P})
  &:= \prod_{(i_0, \dots, i_p) \in I^{p+1}} \mathcal{P}(U_{i_0 \cdots i_p}), \\
  (d\alpha)_{i_0 \cdots i_{p+1}}
  &:= \sum_{k=0}^{p+1} (-1)^k \alpha_{i_0 \cdots \widehat{i_k} \cdots i_{p+1}}\big|_{U_{i_0 \cdots i_{p+1}}},
\end{aligned}
$$

记 $\check{\mathrm{H}}^p(\mathfrak{U}, \mathcal{P}) := \mathrm{H}^p(\check{C}^\bullet(\mathfrak{U}, \mathcal{P}))$。因 $\mathsf{PMod}(X)$ 中正合性逐开集定义且阿贝尔群的任意直积正合，函子 $\check{C}^\bullet(\mathfrak{U}, -)$ 正合，故 $\{\check{\mathrm{H}}^p(\mathfrak{U}, -)\}_{p \ge 0}$ 构成 $\delta$-函子。为说明它是左正合函子

$$
G := \check{\mathrm{H}}^0(\mathfrak{U}, -) \colon \mathsf{PMod}(X) \longrightarrow \mathsf{Mod}(\mathbb{Z})
$$

的右导出函子，只需验证其在内射预层上高次消失：对任意开集 $U \subset X$，记 $j_{U,!}^{\mathrm{pre}}(\mathcal{O}_U) \in \mathsf{PMod}(X)$ 为在 $V \subset U$ 上取 $\mathcal{O}_X(V)$、其余开集上取 $0$ 的预层，则自然有 $\operatorname{Hom}_{\mathsf{PMod}(X)}(j_{U,!}^{\mathrm{pre}}(\mathcal{O}_U), \mathcal{P}) \cong \mathcal{P}(U)$。令

$$
\mathcal{L}_p := \bigoplus_{(i_0, \dots, i_p) \in I^{p+1}} j_{U_{i_0 \cdots i_p},!}^{\mathrm{pre}}(\mathcal{O}_{U_{i_0 \cdots i_p}}),
$$

并记 $\mathcal{Z}_{\mathfrak{U}} \in \mathsf{PMod}(X)$ 为在被某个 $U_i$ 包含的开集 $V$ 上取 $\mathcal{O}_X(V)$、其余开集上取 $0$ 的预层。带交错面映射的链复形 $\cdots \to \mathcal{L}_2 \to \mathcal{L}_1 \to \mathcal{L}_0 \to \mathcal{Z}_{\mathfrak{U}} \to 0$ 在每个开集 $V \subset X$ 上均正合：若 $V$ 不含于任何 $U_i$，则各项为零；若 $V \subset U_{i_*}$，则向首项插入指标 $i_*$ 给出显式收缩同伦。对内射预层 $\mathcal{J} \in \mathsf{PMod}(X)$ 施加正合函子 $\operatorname{Hom}_{\mathsf{PMod}(X)}(-, \mathcal{J})$，即得 $0 \to \check{\mathrm{H}}^0(\mathfrak{U}, \mathcal{J}) \to \check{C}^\bullet(\mathfrak{U}, \mathcal{J})$ 正合，故对所有 $p > 0$ 有 $\check{\mathrm{H}}^p(\mathfrak{U}, \mathcal{J}) = 0$，从而 $\mathrm{R}^p G = \check{\mathrm{H}}^p(\mathfrak{U}, -)$。

最后，由层公理知 $G \circ \iota = \Gamma(X, -)$。对 $F = \iota$、$G = \check{\mathrm{H}}^0(\mathfrak{U}, -)$ 与复形 $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 应用定理 3.2(2) 即得所求谱序列。当 $\mathcal{M} = \mathcal{F}[0]$ 且对所有 $q > 0$ 有 $\mathrm{H}^q(U_{i_0 \cdots i_p}, \mathcal{F}) = 0$ 时，$E_2$ 页所有 $q > 0$ 行均为零：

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

由此谱序列在 $E_2$ 页退化，沿对角线 $p + q = n$ 即得典范同构 $\check{\mathrm{H}}^n(\mathfrak{U}, \mathcal{F}) \xrightarrow{\sim} \mathrm{H}^n(X, \mathcal{F})$。 $\square$

> **推论 3.4（Leray 谱序列）.** 设 $X \xrightarrow{f} Y \xrightarrow{g} Z$ 为态射。对任意上同调下有界的复形 $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，存在强收敛的 <em>Leray 谱序列</em>：
>
> $$
> \begin{aligned}
> E_2^{p,q} = \mathrm{H}^p\bigl(Y,\; \mathcal{H}^q(\mathbf{R}f_*\mathcal{M})\bigr)
>     &\Longrightarrow \mathrm{H}^{p+q}\bigl(\mathbf{R}\Gamma(X, \mathcal{M})\bigr), \\
>   E_2^{p,q} = \mathrm{R}^p g_*\bigl(\mathcal{H}^q(\mathbf{R}f_*\mathcal{M})\bigr)
>     &\Longrightarrow \mathcal{H}^{p+q}\bigl(\mathbf{R}(g \circ f)_*\mathcal{M}\bigr).
> \end{aligned}
> $$

**证明.** 对任意内射层 $\mathcal{I} \in \mathsf{Mod}(X)$，因 $\mathcal{I}[0]$ 为 $K$-内射复形，由注 2.7 可得

$$
\mathbf{R}\Gamma(Y, f_*\mathcal{I}) \simeq \mathbf{R}\Gamma(Y, \mathbf{R}f_*\mathcal{I}) \simeq \mathbf{R}\Gamma(X, \mathcal{I}) \simeq \Gamma(X, \mathcal{I})[0],
$$

以及 $\mathbf{R}g_*(f_*\mathcal{I}) \simeq \mathbf{R}g_*(\mathbf{R}f_*\mathcal{I}) \simeq \mathbf{R}(g \circ f)_*\mathcal{I} \simeq (g \circ f)_*\mathcal{I}[0]$。因而 $f_*\mathcal{I}$ 同时为 $\Gamma(Y, -)$-非循环层与 $g_*$-非循环层。分别对 $(F, G) = (f_*, \Gamma(Y, -))$ 与 $(f_*, g_*)$ 以及复形 $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 应用定理 3.2(2) 即得两条 Leray 谱序列。 $\square$

> **推论 3.5（局部到整体 $\operatorname{Ext}$ 谱序列）.** 设 $\mathcal{M}, \mathcal{N} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$，其中 $\mathcal{M}$ 上同调上有界即对 $i \gg 0$ 有 $\mathcal{H}^i(\mathcal{M}) = 0$，且 $\mathcal{N}$ 上同调下有界即对 $j \ll 0$ 有 $\mathcal{H}^j(\mathcal{N}) = 0$。记 $\mathcal{E}\mathit{xt}^q_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N}) := \mathcal{H}^q(\mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N}))$ 与 $\operatorname{Ext}^n_X(\mathcal{M}, \mathcal{N}) := \mathrm{H}^n(\mathbf{R}\!\operatorname{Hom}_X(\mathcal{M}, \mathcal{N}))$，则存在强收敛的<em>局部到整体 $\operatorname{Ext}$ 谱序列</em>：
>
> $$
> E_2^{p,q} = \mathrm{H}^p\bigl(X,\; \mathcal{E}\mathit{xt}^q_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})\bigr)
>   \Longrightarrow \operatorname{Ext}^{p+q}_X(\mathcal{M}, \mathcal{N}).
> $$

**证明.** 设对 $i > a$ 有 $\mathcal{H}^i(\mathcal{M}) = 0$，且对 $j < b$ 有 $\mathcal{H}^j(\mathcal{N}) = 0$。取 $\mathcal{M}$ 的上典范截断 $\tau_{\le a}\mathcal{M}$，其在次数 $< a$ 处为 $\mathcal{M}^n$、次数 $a$ 处为 $\ker(d_{\mathcal{M}}^a)$、次数 $> a$ 处为 $0$，则 $\tau_{\le a}\mathcal{M} \xrightarrow{\sim} \mathcal{M}$ 为拟同构；又如定理 3.1 的证明，取 $\mathcal{N}$ 的下有界内射消解 $\mathcal{N} \xrightarrow{\sim} \mathcal{I}^\bullet$ 使对 $j < b$ 有 $\mathcal{I}^j = 0$。由引理 2.5(1)，$\mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N}) \simeq \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_X}(\tau_{\le a}\mathcal{M}, \mathcal{I}^\bullet)$，而后者在第 $n$ 次为 $\prod_{k \le a} \mathcal{H}\mathit{om}_{\mathcal{O}_X}((\tau_{\le a}\mathcal{M})^k, \mathcal{I}^{k+n})$，当 $n < b - a$ 时恒为零。因此 $\mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})$ 的上同调下有界。对其应用定理 3.1(2) 并结合引理 2.5(2) 中的拟同构 $\mathbf{R}\Gamma(X, \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, \mathcal{N})) \simeq \mathbf{R}\!\operatorname{Hom}_X(\mathcal{M}, \mathcal{N})$，即得上述谱序列。当 $\mathcal{M}$ 集中在 $0$ 次时，这亦可视作对 $F = \mathcal{H}\mathit{om}_{\mathcal{O}_X}(\mathcal{M}, -)$ 与 $G = \Gamma(X, -)$ 应用定理 3.2(2)。 $\square$

## 4. 仿射概形的上同调

本节利用上一节建立的谱序列推导仿射概形上拟凝聚层的三条基本性质：层上同调的消失定理及其导出版本、仿射情形的 dg-导出范畴等价，以及消失定理的逆定理即 Serre 仿射性判别法。

> **定理 4.1（仿射概形的 Serre 消失定理）.** 设 $X = \operatorname{Spec} R$ 为仿射概形，则对任意拟凝聚模层 $\mathcal{F} \in \mathsf{QCoh}(X)$ 及任意整数 $p > 0$，均有
>
> $$
> \mathrm{H}^p(X, \mathcal{F}) = 0.
> $$

**证明.** 取 $M \in \mathsf{Mod}(R)$ 使 $\mathcal{F} \cong \widetilde{M}$。分两步证明。

首先，设 $\mathfrak{U} = \{D(f_1), \dots, D(f_r)\}$ 为 $X$ 的任意有限主开覆盖，其中 $f_1, \dots, f_r \in R$ 生成单位理想。考察增广 Čech 复形

$$
0 \longrightarrow M \longrightarrow \check{C}^0(\mathfrak{U}, \widetilde{M}) \longrightarrow \check{C}^1(\mathfrak{U}, \widetilde{M}) \longrightarrow \cdots,
$$

其中 $\check{C}^s(\mathfrak{U}, \widetilde{M}) = \bigoplus_{(i_0, \dots, i_s)} M_{f_{i_0} \cdots f_{i_s}}$。由于 $(f_1, \dots, f_r) = R$，验证 $R$-模复形的正合性只需在每个局部化 $R_{f_j}$ 上验证。固定 $1 \le j \le r$，约定 $\check{C}^{-1}(\mathfrak{U}, \widetilde{M}) := M$，从而局部化后为 $M_{f_j}$。对增广复形局部化于 $f_j$ 后，定义映射 $h^s \colon \check{C}^s(\mathfrak{U}, \widetilde{M})_{f_j} \to \check{C}^{s-1}(\mathfrak{U}, \widetilde{M})_{f_j}$ 为 $h^{-1} := 0$ 及 $(h^s\alpha)_{i_0 \cdots i_{s-1}} := \alpha_{j, i_0, \dots, i_{s-1}}$。直接核对可知 $d h + h d = \mathrm{id}$，从而局部化后的增广复形可缩，因而原增广复形正合。由此对所有 $s > 0$ 均有 $\check{\mathrm{H}}^s(\mathfrak{U}, \widetilde{M}) = 0$。

下面对 $p \ge 1$ 作归纳，证明对任意交换环 $R$ 与任意 $M \in \mathsf{Mod}(R)$ 均有 $\mathrm{H}^p(\operatorname{Spec} R, \widetilde{M}) = 0$。固定 $p \ge 1$，假定对所有 $1 \le t < p$ 与任意交换环结论已成立。任取 $\xi \in \mathrm{H}^p(X, \widetilde{M})$，并取 $\widetilde{M}$ 的内射消解 $\widetilde{M} \xrightarrow{\sim} \mathcal{I}^\bullet$。因 $\mathcal{I}^{p-1} \to \mathcal{I}^p \to \mathcal{I}^{p+1}$ 作为层正合，代表 $\xi$ 的整体闭链在每点附近均为边缘；由主开集构成拓扑基以及 $X$ 的拟紧性，存在有限主开覆盖 $\mathfrak{U} = \{D(f_1), \dots, D(f_r)\}$ 使得对每个 $i$ 均有 $\xi|_{D(f_i)} = 0 \in \mathrm{H}^p(D(f_i), \widetilde{M})$。按推论 3.3 考虑 Čech 谱序列：

$$
E_2^{s, t} = \check{\mathrm{H}}^s\bigl(\mathfrak{U},\; \underline{\mathcal{H}}^t(\widetilde{M})\bigr)
  \Longrightarrow \mathrm{H}^{s+t}(X, \widetilde{M}).
$$

每个有限交 $D(f_{i_0} \cdots f_{i_s}) = \operatorname{Spec}(R_{f_{i_0} \cdots f_{i_s}})$ 仍为仿射概形且 $\widetilde{M}|_{D(g)} \cong \widetilde{M_g}$。按归纳假设，对所有 $1 \le t < p$ 与所有 $s \ge 0$ 均有 $E_2^{s, t} = 0$；再由第一步，对所有 $s > 0$ 有 $E_2^{s, 0} = \check{\mathrm{H}}^s(\mathfrak{U}, \widetilde{M}) = 0$。下面以 $p \ge 3$ 为例示意 $E_2$ 页，图中几何按 $p = 3$ 绘出；当 $p = 1$ 时中间行 $1 \le t < p$ 为空且 $d_{p+1} = d_2$，当 $p = 2$ 时仅有 $t = 1$ 一行。图中简记 $\underline{\mathcal{H}}^t := \underline{\mathcal{H}}^t(\widetilde{M})$，星号表示与对角线 $s + t = p$ 无关的项：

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

因此在全次数 $s + t = p$ 的对角线上仅在 $(0, p)$ 处可能非零，且出入 $(0, p)$ 的所有微分 $d_r$（$r \ge 2$）均落于零项，故边态射

$$
\mathrm{H}^p(X, \widetilde{M})
  \xrightarrow{\;\sim\;} E_\infty^{0, p}
  = E_2^{0, p}
  = \check{\mathrm{H}}^0\bigl(\mathfrak{U},\; \underline{\mathcal{H}}^p(\widetilde{M})\bigr)
  \hookrightarrow \prod_{i=1}^r \mathrm{H}^p\bigl(D(f_i), \widetilde{M}\bigr)
$$

为单射。按定理 3.1 与定理 3.2 中列滤过边态射的构造，在 $F = \iota$ 与 $G = \check{\mathrm{H}}^0(\mathfrak{U}, -)$ 下，$G$ 的零次截面与包含 $\check{\mathrm{H}}^0(\mathfrak{U}, -) \hookrightarrow \prod_i (-)(D(f_i))$ 相容，从而该复合恰为自然限制映射 $\xi \mapsto (\xi|_{D(f_i)})_{i=1}^r$。由于 $\xi|_{D(f_i)} = 0$ 对所有 $i$ 成立，立得 $\xi = 0$。 $\square$

对于任意复形 $\mathcal{M} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))$ 及其 $K$-内射替换 $\mathcal{I} := \mathcal{I}(\mathcal{M})$，记闭链层 $\mathcal{Z}^n(\mathcal{I}) := \ker(d_{\mathcal{I}}^n)$；因 $\Gamma(X, -)$ 左正合，有 $\mathrm{Z}^n(\Gamma(X, \mathcal{I})) = \Gamma(X, \mathcal{Z}^n(\mathcal{I}))$，且复合

$$
\Gamma(X, \mathcal{I}^{n-1}) \longrightarrow \Gamma\bigl(X, \mathcal{Z}^n(\mathcal{I})\bigr) \longrightarrow \Gamma\bigl(X, \mathcal{H}^n(\mathcal{I})\bigr)
$$

为零，从而诱导出典范态射

$$
\mathrm{H}^n\bigl(\mathbf{R}\Gamma(X, \mathcal{M})\bigr) \longrightarrow \Gamma\bigl(X, \mathcal{H}^n(\mathcal{M})\bigr).
$$

> **命题 4.2（消失定理的导出版本）.** 设 $X = \operatorname{Spec} R$ 为仿射概形。对任意未必有界的复形 $\mathcal{M} \in \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$ 及任意 $n \in \mathbb{Z}$，上述典范态射为同构：
>
> $$
> \mathrm{H}^n\bigl(\mathbf{R}\Gamma(X, \mathcal{M})\bigr) \xrightarrow{\;\sim\;} \Gamma\bigl(X, \mathcal{H}^n(\mathcal{M})\bigr).
> $$

**证明.** 分两步证明。

<em>第一步：$\mathcal{M}$ 上同调下有界的情形。</em> 按定理 3.1(2) 对 $\mathcal{M}$ 应用超上同调谱序列：

$$
E_2^{p, q} = \mathrm{H}^p\bigl(X,\; \mathcal{H}^q(\mathcal{M})\bigr)
  \Longrightarrow \mathrm{H}^{p+q}\bigl(\mathbf{R}\Gamma(X, \mathcal{M})\bigr).
$$

因 $\mathcal{H}^q(\mathcal{M}) \in \mathsf{QCoh}(X)$，由定理 4.1 知当 $p > 0$ 时 $E_2^{p,q} = 0$：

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

谱序列在 $E_2$ 页退化：

$$
E_\infty^{p, q} = E_2^{p, q} =
  \begin{cases}
    \Gamma\bigl(X, \mathcal{H}^q(\mathcal{M})\bigr), & p = 0, \\
    0, & p \ne 0.
  \end{cases}
$$

沿全次数对角线 $p + q = n$ 读取，仅在 $(p, q) = (0, n)$ 处可能非零，从而 $\mathrm{H}^n(\mathbf{R}\Gamma(X, \mathcal{M}))$ 上的滤过仅有唯一非平凡分次商，即得典范同构

$$
\mathrm{H}^n\bigl(\mathbf{R}\Gamma(X, \mathcal{M})\bigr) \xrightarrow{\;\sim\;} E_\infty^{0, n} = E_2^{0, n} = \Gamma\bigl(X, \mathcal{H}^n(\mathcal{M})\bigr).
$$

<em>第二步：一般无界情形。</em> 对任意 $\mathcal{M} \in \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$ 与整数 $k \ge 0$，考虑典范截断 $\tau_{\ge -k}\mathcal{M}$、典范投影 $\pi_k \colon \mathcal{M} \to \tau_{\ge -k}\mathcal{M}$ 以及过渡满态射 $q_k \colon \tau_{\ge -(k+1)}\mathcal{M} \twoheadrightarrow \tau_{\ge -k}\mathcal{M}$，它们满足 $q_k \circ \pi_{k+1} = \pi_k$。施加定理 1.8(1) 的函子性 $K$-内射替换 $\mathcal{I}$，记 $\mathcal{I}_k := \mathcal{I}(\tau_{\ge -k}\mathcal{M})$、$p_k := \mathcal{I}(q_k) \colon \mathcal{I}_{k+1} \to \mathcal{I}_k$ 与 $f_k := \eta_{\tau_{\ge -k}\mathcal{M}} \circ \pi_k \colon \mathcal{M} \to \mathcal{I}_k$，则严格有 $p_k \circ f_{k+1} = f_k$。记 $\mathcal{P} := \prod_{k \ge 0} \mathcal{I}_k$，由 $p((s_k)_{k \ge 0}) = (p_k(s_{k+1}))_{k \ge 0}$ 定义 $\phi := \mathrm{id}_{\mathcal{P}} - p \colon \mathcal{P} \to \mathcal{P}$，并构造同伦反向极限

$$
\mathcal{L} := \operatorname{Cone}\bigl(\mathcal{P} \xrightarrow{\;\phi\;} \mathcal{P}\bigr)[-1] \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X)).
$$

由引理 2.2(3)，$\mathcal{L}$ 是 $K$-内射复形。按定义 1.11，有 $\mathcal{L}^n = \mathcal{P}^{n-1} \oplus \mathcal{P}^n$ 及微分 $d_{\mathcal{L}}^n(y, x) = (-d_{\mathcal{P}}^{n-1} y - \phi^n(x),\; d_{\mathcal{P}}^n x)$；由于 $\phi \circ (f_k)_{k \ge 0} = 0$，映射 $\varphi^n(z) := (0, (f_k^n(z))_{k \ge 0})$ 给出闭 $0$ 次态射 $\varphi \colon \mathcal{M} \to \mathcal{L}$，且与投影 $\mathrm{pr}_k \circ \pi[-1] \colon \mathcal{L} \to \mathcal{P} \to \mathcal{I}_k$ 的复合恰为 $f_k$。

任取主仿射开集 $U = D(g) = \operatorname{Spec}(R_g) \subset X$。因为 $\Gamma(U, -)$ 与任意直积、平移和映射锥严格交换，由 $\mathcal{L}(U) = \operatorname{Cone}(\mathcal{P}(U) \xrightarrow{\phi} \mathcal{P}(U))[-1]$ 的上同调长正合列以及 $\mathsf{Mod}(\mathbb{Z})$ 中任意直积的正合性，对每个 $n \in \mathbb{Z}$ 有短正合列

$$
0 \longrightarrow \operatorname{coker}\bigl(\mathrm{H}^{n-1}(\phi(U))\bigr)
    \longrightarrow \mathrm{H}^n\bigl(\mathcal{L}(U)\bigr)
    \xrightarrow{\;\mathrm{H}^n(\pi[-1](U))\;} \ker\bigl(\mathrm{H}^n(\phi(U))\bigr)
    \longrightarrow 0.
$$

由引理 2.2(1)，$\mathcal{I}_k|_U$ 是 $(\tau_{\ge -k}\mathcal{M})|_U$ 在仿射概形 $U$ 上的 $K$-内射替换，故按第一步对每个 $m \in \mathbb{Z}$ 与 $k \ge 0$ 有

$$
\mathrm{H}^m\bigl(\mathcal{I}_k(U)\bigr)
  \xrightarrow{\;\sim\;} \Gamma\bigl(U,\; \mathcal{H}^m(\tau_{\ge -k}\mathcal{M})\bigr)
  = \begin{cases}
      \Gamma\bigl(U,\; \mathcal{H}^m(\mathcal{M})\bigr), & m \ge -k, \\
      0, & m < -k,
    \end{cases}
$$

且过渡映射 $p_k$ 在 $k \ge \max(0, -m)$ 时诱导恒等映射。于是对任意 $m \in \mathbb{Z}$，映射 $\mathrm{H}^m(\phi(U))$ 为满射：事实上，设 $N := \max(0, -m)$，对任意 $(b_k) \in \prod_{k \ge 0} \mathrm{H}^m(\mathcal{I}_k(U))$，令 $k \le N$ 时 $a_k = 0$，并对 $k \ge N$ 递推取 $a_{k+1} = a_k - b_k$，即解出 $a_k - p_k(a_{k+1}) = b_k$。同时，投影至任意满足 $k \ge \max(0, -n)$ 的分量给出同构 $\ker(\mathrm{H}^n(\phi(U))) \xrightarrow{\sim} \mathrm{H}^n(\mathcal{I}_k(U))$。由此对每个 $n \in \mathbb{Z}$ 与 $k \ge \max(0, -n)$ 得同构

$$
\mathrm{H}^n\bigl(\mathcal{L}(U)\bigr)
  \xrightarrow{\;\sim\;} \mathrm{H}^n\bigl(\mathcal{I}_k(U)\bigr)
  \xrightarrow{\;\sim\;} \Gamma\bigl(U,\; \mathcal{H}^n(\mathcal{M})\bigr).
$$

对上述同构在任意点 $x \in X$ 的主开邻域系 $\{D(g)\}_{x \in D(g)}$ 上取滤过余极限，并比较复合 $\mathrm{pr}_k \circ \pi[-1] \circ \varphi = f_k$；由于在 $k \ge \max(0, -n)$ 时 $\mathcal{H}^n(f_k) = \mathcal{H}^n(\eta_{\tau_{\ge -k}\mathcal{M}}) \circ \mathcal{H}^n(\pi_k)$ 为同构，立知对所有 $x \in X$ 与 $n \in \mathbb{Z}$，茎态射 $\mathcal{H}^n(\varphi)_x \colon \mathcal{H}^n(\mathcal{M})_x \to \mathcal{H}^n(\mathcal{L})_x$ 均为同构。因此 $\varphi \colon \mathcal{M} \xrightarrow{\sim} \mathcal{L}$ 为拟同构，从而 $\mathcal{L}$ 是 $\mathcal{M}$ 的 $K$-内射替换。取 $U = X$ 即得

$$
\mathrm{H}^n\bigl(\mathbf{R}\Gamma(X, \mathcal{M})\bigr)
  \cong \mathrm{H}^n\bigl(\mathcal{L}(X)\bigr)
  \xrightarrow{\;\sim\;} \Gamma\bigl(X,\; \mathcal{H}^n(\mathcal{M})\bigr).
$$

由典范态射 $\mathrm{H}^n(\mathbf{R}\Gamma(X, -)) \to \Gamma(X, \mathcal{H}^n(-))$ 沿 $\pi_k \colon \mathcal{M} \to \tau_{\ge -k}\mathcal{M}$ 的自然性，且在 $k \ge \max(0, -n)$ 时 $\mathcal{H}^n(\pi_k)$ 为同构，所得同构恰为该典范态射。 $\square$

对仿射概形 $X = \operatorname{Spec} R$，古典代数几何给出阿贝尔范畴的伴随等价

$$
\widetilde{(-)} \colon \mathsf{Mod}(R) \;\rightleftarrows\; \mathsf{QCoh}(X) \colon \Gamma(X, -).
$$

将 $\widetilde{(-)}$ 视作复合函子 $\mathsf{Mod}(R) \xrightarrow{\sim} \mathsf{QCoh}(X) \hookrightarrow \mathsf{Mod}(X)$，它是正合函子，且仍是全局截面函子 $\Gamma(X, -) \colon \mathsf{Mod}(X) \to \mathsf{Mod}(R)$ 的左伴随。

> **定理 4.3（仿射情形的 dg-导出范畴等价）.** 设 $X = \operatorname{Spec} R$ 为仿射概形，则 dg-拟函子对
>
> $$
> \widetilde{(-)} \colon \mathsf{D}_{\mathrm{dg}}(R) \;\rightleftarrows\; \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X) \colon \mathbf{R}\Gamma(X, -)
> $$
>
> 构成互为准逆的 dg-伴随拟等价，并限制为有界子范畴间的 dg-拟等价 $\mathsf{D}_{\mathrm{dg}}^b(R) \simeq \mathsf{D}_{\mathrm{dg},\mathrm{qc}}^b(X)$。

**证明.** 先确认两函子良定：对 $N \in \mathsf{D}_{\mathrm{dg}}(R)$，因 $\widetilde{(-)}$ 正合且取值于 $\mathsf{QCoh}(X)$，有 $\mathcal{H}^n(\widetilde{N}) \cong \widetilde{\mathrm{H}^n(N)} \in \mathsf{QCoh}(X)$，故经 $K$-内射替换后 $\widetilde{N}$ 落入 $\mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$；反之，按定义 1.10(2)，任意 $\mathcal{M} \in \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$ 本身已是 $K$-内射复形，故由引理 2.2(1) 直接有

$$
\mathbf{R}\Gamma(X, \mathcal{M}) \simeq \Gamma(X, \mathcal{M}) \in \mathsf{D}_{\mathrm{dg}}(R),
$$

事实上 $\Gamma(X, -) \colon \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X) \to \mathsf{D}_{\mathrm{dg}}(R)$ 是严格 dg-函子。

对任意 $N \in \mathsf{D}_{\mathrm{dg}}(R)$ 与 $\mathcal{M} \in \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$，由普通伴随 $\widetilde{(-)} \dashv \Gamma(X, -)$ 直接得态射复形的自然拟同构：

$$
\begin{aligned}
    \operatorname{Hom}^{\bullet}_{\mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)}(\widetilde{N}, \mathcal{M})
    &\simeq \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(X))}\bigl(\widetilde{N},\; \mathcal{M}\bigr) \\
    &\cong \operatorname{Hom}^{\bullet}_{\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(R))}\bigl(N,\; \Gamma(X, \mathcal{M})\bigr) \\
    &\simeq \operatorname{Hom}^{\bullet}_{\mathsf{D}_{\mathrm{dg}}(R)}\bigl(N,\; \mathbf{R}\Gamma(X, \mathcal{M})\bigr).
  \end{aligned}
$$

为证明该 dg-伴随是拟等价，只需验证单位 $\eta_N \colon N \to \mathbf{R}\Gamma(X, \widetilde{N})$ 与余单位 $\varepsilon_{\mathcal{M}} \colon \widetilde{\mathbf{R}\Gamma(X, \mathcal{M})} \to \mathcal{M}$ 均为拟同构：

- 对任意 $N \in \mathsf{D}_{\mathrm{dg}}(R)$ 与 $n \in \mathbb{Z}$，因 $\widetilde{N} \in \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$，$\mathrm{H}^n(\eta_N) \colon \mathrm{H}^n(N) \to \mathrm{H}^n(\mathbf{R}\Gamma(X, \widetilde{N}))$ 与命题 4.2 给出的典范同构 $\mathrm{H}^n(\mathbf{R}\Gamma(X, \widetilde{N})) \xrightarrow{\sim} \Gamma(X, \mathcal{H}^n(\widetilde{N}))$ 之复合，恰为由阿贝尔范畴等价 $\mathsf{Mod}(R) \simeq \mathsf{QCoh}(X)$ 与 $\widetilde{(-)}$ 的正合性给出的典范同构

   $$
   \mathrm{H}^n(N)
       \xrightarrow{\;\sim\;} \Gamma\bigl(X, \widetilde{\mathrm{H}^n(N)}\bigr)
       \xrightarrow{\;\sim\;} \Gamma\bigl(X, \mathcal{H}^n(\widetilde{N})\bigr),
   $$

   故 $\mathrm{H}^n(\eta_N)$ 对所有 $n \in \mathbb{Z}$ 为同构，即 $\eta_N$ 为拟同构。

- 对任意 $\mathcal{M} \in \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$ 与 $n \in \mathbb{Z}$，因 $\widetilde{(-)}$ 正合且 $\mathcal{H}^n(\mathcal{M}) \in \mathsf{QCoh}(X)$，再次应用命题 4.2 与 $\mathsf{Mod}(R) \simeq \mathsf{QCoh}(X)$，余单位在上同调层上诱导复合

   $$
   \mathcal{H}^n\bigl(\widetilde{\mathbf{R}\Gamma(X, \mathcal{M})}\bigr)
       \cong \widetilde{\mathrm{H}^n\bigl(\mathbf{R}\Gamma(X, \mathcal{M})\bigr)}
       \xrightarrow{\;\sim\;} \widetilde{\Gamma\bigl(X, \mathcal{H}^n(\mathcal{M})\bigr)}
       \xrightarrow{\;\sim\;} \mathcal{H}^n(\mathcal{M}),
   $$

   故 $\mathcal{H}^n(\varepsilon_{\mathcal{M}})$ 对所有 $n \in \mathbb{Z}$ 为同构，即 $\varepsilon_{\mathcal{M}}$ 为拟同构。

因此 $\widetilde{(-)}$ 与 $\mathbf{R}\Gamma(X, -)$ 构成 dg-拟等价 $\mathsf{D}_{\mathrm{dg}}(R) \simeq \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$。再由命题 4.2，$\mathcal{M}$ 仅有有限个非零上同调层当且仅当 $\mathbf{R}\Gamma(X, \mathcal{M})$ 仅有有限个非零上同调模，故该等价自然限制为 $\mathsf{D}_{\mathrm{dg}}^b(R) \simeq \mathsf{D}_{\mathrm{dg},\mathrm{qc}}^b(X)$。 $\square$

> **注 4.4.** 上述证明完全独立于定理 1.13，直接给出了 Bökstedt–Neeman 定理在仿射基底上的完整自洽证明，即 $\mathsf{D}_{\mathrm{dg}}(R) \simeq \mathsf{D}_{\mathrm{dg}}(\mathsf{QCoh}(\operatorname{Spec} R)) \simeq \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(\operatorname{Spec} R)$。

下面将第 2 节中的各类导出函子经定理 4.3 的等价翻译为环上模复形的导出运算，并顺带推出一般仿射态射的上同调性质。下文 $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(R))$ 上的导出张量积 $-\otimes^{\mathbf{L}}_R-$ 与导出态射复形 $\mathbf{R}\!\operatorname{Hom}_R$ 同样按 $K$-平坦与 $K$-内射替换定义。

> **命题 4.5（仿射等价下导出函子的相容性）.** 设 $\varphi \colon R \to S$ 为交换环同态，诱导出仿射概形态射 $f \colon X = \operatorname{Spec} S \to Y = \operatorname{Spec} R$。
>
> 1. **导出张量积**：对任意 $M, N \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(R))$，有自然拟同构
>
>    $$
>    \widetilde{M} \otimes^{\mathbf{L}}_{\mathcal{O}_Y} \widetilde{N}
>        \simeq \widetilde{M \otimes^{\mathbf{L}}_R N}.
>    $$
>
> 2. **导出拉回与导出前推**：对任意 $M \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(R))$ 及 $N \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(S))$，记沿 $\varphi$ 限制标量所得复形为 $N_R \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(R))$，则有自然拟同构
>
>    $$
>    \mathbf{L}f^*(\widetilde{M}) \simeq \widetilde{M \otimes^{\mathbf{L}}_R S}, \qquad
>        \mathbf{R}f_*(\widetilde{N}) \simeq \widetilde{N_R}.
>    $$
>
> 3. **导出态射复形与完美复形**：对任意 $M, N \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(R))$，有自然拟同构 $\mathbf{R}\!\operatorname{Hom}_Y(\widetilde{M}, \widetilde{N}) \simeq \mathbf{R}\!\operatorname{Hom}_R(M, N)$。记 $\mathsf{Perf}(R) \subset \mathsf{D}_{\mathrm{dg}}(R)$ 为在 $\mathsf{D}_{\mathrm{dg}}(R)$ 中等价于有限生成投射 $R$-模的有界复形构成的满 dg-子范畴，则 $\widetilde{(-)}$ 限制为 dg-拟等价 $\mathsf{Perf}(R) \xrightarrow{\sim} \mathsf{Perf}(Y)$；且当 $M \in \mathsf{Perf}(R)$ 时，还有层版本自然拟同构 $\mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_Y}(\widetilde{M}, \widetilde{N}) \simeq \widetilde{\mathbf{R}\!\operatorname{Hom}_R(M, N)}$。

**证明.** 首先观察：若 $P \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(R))$ 为 $K$-平坦复形，则 $\widetilde{P} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$ 亦为 $K$-平坦复形。事实上，对任意零调复形 $\mathcal{A} \in \mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(Y))$ 与任意点 $\mathfrak{p} \in \operatorname{Spec} R$，在 $\mathfrak{p}$ 处取茎得

$$
\bigl(\widetilde{P} \otimes_{\mathcal{O}_Y} \mathcal{A}\bigr)_{\mathfrak{p}}
  \cong (P \otimes_R R_{\mathfrak{p}}) \otimes_{R_{\mathfrak{p}}} \mathcal{A}_{\mathfrak{p}}
  \cong P \otimes_R \mathcal{A}_{\mathfrak{p}};
$$

因 $\mathcal{A}_{\mathfrak{p}}$ 零调而 $P$ 为 $K$-平坦，故右端零调，从而 $\widetilde{P} \otimes_{\mathcal{O}_Y} \mathcal{A}$ 零调。

1. 取 $M$ 在 $\mathsf{Ch}_{\mathrm{dg}}(\mathsf{Mod}(R))$ 中的 $K$-平坦替换 $P \xrightarrow{\sim} M$。因 $\widetilde{(-)}$ 正合且保持 $K$-平坦性，$\widetilde{P} \xrightarrow{\sim} \widetilde{M}$ 是 $\widetilde{M}$ 的 $K$-平坦替换，于是 $\widetilde{M} \otimes^{\mathbf{L}}_{\mathcal{O}_Y} \widetilde{N} \simeq \widetilde{P} \otimes_{\mathcal{O}_Y} \widetilde{N} \cong \widetilde{P \otimes_R N} \simeq \widetilde{M \otimes^{\mathbf{L}}_R N}$。

2. 沿用上述 $K$-平坦替换 $P \xrightarrow{\sim} M$，立得 $\mathbf{L}f^*(\widetilde{M}) \simeq f^*(\widetilde{P}) \cong \widetilde{P \otimes_R S} \simeq \widetilde{M \otimes^{\mathbf{L}}_R S}$。对于导出前推，考察自然闭 $0$ 次态射

   $$
   \widetilde{N_R} \xrightarrow{\;\cong\;} f_*(\widetilde{N})
       \xrightarrow{\;f_*(\eta_{\widetilde{N}})\;} f_*\bigl(\mathcal{I}(\widetilde{N})\bigr)
       = \mathbf{R}f_*(\widetilde{N}).
   $$

   对任意主开集 $D(g) \subset Y$，其原像 $f^{-1}(D(g)) = D(\varphi(g)) = \operatorname{Spec}(S_{\varphi(g)})$ 为仿射开集；在该开集上取截面，上述态射化为

   $$
   (N_R)_g \cong \Gamma\bigl(D(\varphi(g)), \widetilde{N}\bigr)
       \longrightarrow \Gamma\bigl(D(\varphi(g)), \mathcal{I}(\widetilde{N})\bigr)
       \simeq \mathbf{R}\Gamma\bigl(D(\varphi(g)), \widetilde{N}|_{D(\varphi(g))}\bigr).
   $$

   将命题 4.2 应用于 $D(\varphi(g))$，可知它在所有上同调次数上诱导同构，故在每个茎处均为拟同构，即 $\widetilde{N_R} \xrightarrow{\sim} \mathbf{R}f_*(\widetilde{N})$。

3. $\mathbf{R}\!\operatorname{Hom}_Y(\widetilde{M}, \widetilde{N}) \simeq \mathbf{R}\!\operatorname{Hom}_R(M, N)$ 直接由定理 4.3 的 dg-拟等价给出。若 $P \in \mathsf{Perf}(R)$ 为有限生成投射 $R$-模的有界复形，因有限生成投射模在 $\operatorname{Spec} R$ 上局部有限自由，故 $\widetilde{P} \in \mathsf{Perf}(Y)$；反之，若 $\widetilde{M} \in \mathsf{Perf}(Y)$，则由 Stacks Project 的 [`Tag 08EB`](https://stacks.math.columbia.edu/tag/08EB) 知 $M \in \mathsf{Perf}(R)$，从而 $\widetilde{(-)}$ 限制为 dg-拟等价 $\mathsf{Perf}(R) \xrightarrow{\sim} \mathsf{Perf}(Y)$。

   最后设 $M \in \mathsf{Perf}(R)$，不妨用有限生成投射 $R$-模的有界复形 $P \simeq M$ 替换 $M$。因 $P$ 有界且逐项投射，对任意 $R$-模或 $R_g$-模复形，$\operatorname{Hom}^{\bullet}_R(P, -)$ 与 $\operatorname{Hom}^{\bullet}_{R_g}(P_g, -)$ 均保持拟同构，从而 $\mathbf{R}\!\operatorname{Hom}_R(M, N) \simeq \operatorname{Hom}^{\bullet}_R(P, N)$。又因 $P$ 有界且逐项有限生成投射，对每个主开集 $D(g) = \operatorname{Spec}(R_g)$ 存在典范同构 $\operatorname{Hom}^{\bullet}_R(P, N)_g \xrightarrow{\cong} \operatorname{Hom}^{\bullet}_{R_g}(P_g, N_g)$，故有严格同构

   $$
   \widetilde{\operatorname{Hom}^{\bullet}_R(P, N)} \cong \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_Y}(\widetilde{P}, \widetilde{N}).
   $$

   于是自然态射

   $$
   \begin{aligned}
         \widetilde{\mathbf{R}\!\operatorname{Hom}_R(M, N)}
         &\simeq \widetilde{\operatorname{Hom}^{\bullet}_R(P, N)}
         \cong \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_Y}(\widetilde{P}, \widetilde{N}) \\
         &\longrightarrow \mathcal{H}\mathit{om}^{\bullet}_{\mathcal{O}_Y}\bigl(\widetilde{P}, \mathcal{I}(\widetilde{N})\bigr)
         = \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_Y}(\widetilde{P}, \widetilde{N})
       \end{aligned}
   $$

   在每个主开集 $D(g)$ 上诱导出复合

   $$
   \operatorname{Hom}^{\bullet}_{R_g}(P_g, N_g)
       \xrightarrow{\;\sim\;} \mathbf{R}\!\operatorname{Hom}_{R_g}(P_g, N_g)
       \simeq \mathbf{R}\!\operatorname{Hom}_{D(g)}(\widetilde{P_g}, \widetilde{N_g})
       \simeq \mathbf{R}\!\mathcal{H}\mathit{om}_{\mathcal{O}_Y}(\widetilde{P}, \widetilde{N})(D(g)),
   $$

   其中最后两步分别用到定理 4.3 与引理 2.2(1)，因而是拟同构。

$\square$

> **推论 4.6（仿射态射的上同调）.** 设 $f \colon X \to Y$ 为仿射态射，即对任意仿射开集 $V \subset Y$，原像 $f^{-1}(V) \subset X$ 均为仿射开集。则：
>
> 1. 对任意 $\mathcal{M} \in \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(X)$，有 $\mathbf{R}f_*\mathcal{M} \in \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(Y)$，且典范态射 $\mathcal{H}^n(\mathbf{R}f_*\mathcal{M}) \xrightarrow{\sim} f_*(\mathcal{H}^n(\mathcal{M}))$ 对所有 $n \in \mathbb{Z}$ 为同构；
>
> 2. 对任意拟凝聚模层 $\mathcal{F} \in \mathsf{QCoh}(X)$，有 $f_*\mathcal{F} \in \mathsf{QCoh}(Y)$、对所有 $p > 0$ 有 $\mathrm{R}^p f_*\mathcal{F} = 0$，且对所有 $p \ge 0$ 有典范同构 $\mathrm{H}^p(Y, f_*\mathcal{F}) \xrightarrow{\sim} \mathrm{H}^p(X, \mathcal{F})$。

**证明.** 对 (1)，记 $\mathcal{I} := \mathcal{I}(\mathcal{M})$。由于 $f_*$ 左正合，有 $\mathcal{Z}^n(f_*\mathcal{I}) = f_*(\mathcal{Z}^n(\mathcal{I}))$，且复合 $f_*(\mathcal{I}^{n-1}) \to f_*(\mathcal{Z}^n(\mathcal{I})) \to f_*(\mathcal{H}^n(\mathcal{I}))$ 为零，从而诱导出全局典范层态射

$$
\mathcal{H}^n(\mathbf{R}f_*\mathcal{M}) = \mathcal{H}^n(f_*\mathcal{I})
  \longrightarrow f_*\bigl(\mathcal{H}^n(\mathcal{I})\bigr)
  \cong f_*\bigl(\mathcal{H}^n(\mathcal{M})\bigr).
$$

验证它为同构且目标拟凝聚均是 $Y$ 上的局部性质。任取仿射开集 $V = \operatorname{Spec} R \subset Y$，记 $U := f^{-1}(V) = \operatorname{Spec} S$ 与 $f_V \colon U \to V$。由引理 2.5(4) 有 $(\mathbf{R}f_*\mathcal{M})|_V \simeq \mathbf{R}f_{V,*}(\mathcal{M}|_U)$；由定理 4.3，取 $N := \mathbf{R}\Gamma(U, \mathcal{M}|_U) \in \mathsf{D}_{\mathrm{dg}}(S)$ 使得 $\mathcal{M}|_U \simeq \widetilde{N}$。于是按命题 4.5(2)，在 $V$ 上有 $\mathbf{R}f_{V,*}(\mathcal{M}|_U) \simeq \widetilde{N_R} \in \mathsf{D}_{\mathrm{dg},\mathrm{qc}}(V)$，且上述典范态射限制到 $V$ 上化为同构 $\mathcal{H}^n(\widetilde{N_R}) \cong \widetilde{\mathrm{H}^n(N)_R} \cong f_{V,*}(\widetilde{\mathrm{H}^n(N)}) \cong f_*(\mathcal{H}^n(\mathcal{M}))|_V$。由此得 (1)。

对 (2)，取 $\mathcal{M} = \mathcal{F}[0]$ 代入 (1) 立得 $f_*\mathcal{F} \in \mathsf{QCoh}(Y)$ 及对 $p > 0$ 有 $\mathrm{R}^p f_*\mathcal{F} = \mathcal{H}^p(\mathbf{R}f_*\mathcal{F}) = 0$，从而 $\mathbf{R}f_*\mathcal{F} \simeq f_*\mathcal{F}[0]$；结合注 2.7 的 $\mathbf{R}\Gamma(X, \mathcal{F}) \simeq \mathbf{R}\Gamma(Y, \mathbf{R}f_*\mathcal{F}) \simeq \mathbf{R}\Gamma(Y, f_*\mathcal{F})$ 取上同调即得 $\mathrm{H}^p(Y, f_*\mathcal{F}) \xrightarrow{\sim} \mathrm{H}^p(X, \mathcal{F})$。等价地，推论 3.4 中的 Leray 谱序列在 $E_2$ 页退化至 $q = 0$ 单行。 $\square$

> **定理 4.7（Serre 仿射性判别法）.** 设 $X$ 为拟紧半分离概形，则以下条件等价：
>
> 1. $X$ 是仿射概形；
>
> 2. 对任意 $\mathcal{F} \in \mathsf{QCoh}(X)$ 及任意 $p > 0$，均有 $\mathrm{H}^p(X, \mathcal{F}) = 0$；
>
> 3. 对任意拟凝聚理想层 $\mathcal{I} \subset \mathcal{O}_X$，均有 $\mathrm{H}^1(X, \mathcal{I}) = 0$。

**证明.** $(1) \Rightarrow (2)$ 即定理 4.1，$(2) \Rightarrow (3)$ 平凡。下面证明 $(3) \Rightarrow (1)$。记 $A := \Gamma(X, \mathcal{O}_X)$；对任意全局截面 $f \in A$，记其非零点集即主开集为

$$
X_f := \bigl\{\, y \in X \;\big|\; f_y \notin \mathfrak{m}_y \,\bigr\}
       = \bigl\{\, y \in X \;\big|\; f(y) \neq 0 \in \kappa(y) \,\bigr\},
$$

它在任意仿射开集 $U \subset X$ 上的交 $X_f \cap U = U_{f|_U}$ 是基本仿射开集，且是典范态射 $\varphi \colon X \to \operatorname{Spec} A$ 下 $D(f)$ 的原像。以下分四步证明 $\varphi \colon X \to \operatorname{Spec} A$ 为同构。

<em>第一步：用主开集 $X_f$ 在闭点处逼近仿射邻域。</em> 任取闭点 $x \in X$ 以及 $x$ 的仿射开邻域 $U_x \subset X$。记闭集 $Z := X \setminus U_x$，分别赋予 $Z$ 与 $Z \cup \{x\}$ 约化诱导闭子概形结构，其对应的拟凝聚理想层记作 $\mathcal{I}_Z, \mathcal{I}_{Z \cup \{x\}} \subset \mathcal{O}_X$。由于 $x$ 为闭点，$X \setminus \{x\}$ 上 $Z \cup \{x\}$ 与 $Z$ 重合，而 $U_x$ 上有 $\mathcal{I}_Z|_{U_x} = \mathcal{O}_{U_x}$，逐茎验证立得 $\mathsf{Mod}(X)$ 中的短正合列

$$
0 \longrightarrow \mathcal{I}_{Z \cup \{x\}} \longrightarrow \mathcal{I}_Z \longrightarrow i_{x,*} \kappa(x) \longrightarrow 0,
$$

其中 $i_{x,*} \kappa(x)$ 为支撑在闭点 $x$ 处、取值为剩余域 $\kappa(x)$ 的摩天层。取层上同调长正合列，由条件 (3) 知 $\mathrm{H}^1(X, \mathcal{I}_{Z \cup \{x\}}) = 0$，故映射 $\Gamma(X, \mathcal{I}_Z) \to \kappa(x)$ 为满射。取 $f_x \in \Gamma(X, \mathcal{I}_Z) \subset A$ 映至 $1 \in \kappa(x)$，则 $f_x$ 在 $Z$ 上恒为零且在 $x$ 处非零，从而 $x \in X_{f_x} \subset U_x$。又因 $U_x$ 仿射，故 $X_{f_x} = (U_x)_{f_x|_{U_x}}$ 亦为仿射开集。

<em>第二步：由拟紧性取有限仿射覆盖。</em> 令 $W_0 := \bigcup_{x \text{ 为闭点}} X_{f_x} \subset X$。其补集 $T := X \setminus W_0$ 是不含闭点的闭集；而在任意拟紧概形中，由 Zorn 引理可知每个非空闭集必含闭点，故 $T = \emptyset$，即 $\{X_{f_x}\}$ 覆盖 $X$。再由 $X$ 的拟紧性，存在有限个元素 $f_1, \dots, f_n \in A$ 使得 $X = \bigcup_{i=1}^n X_{f_i}$，且每个 $X_{f_i}$ 均为仿射开集。

<em>第三步：证明 $f_1, \dots, f_n$ 生成单位理想 $A$。</em> 约定 $\mathcal{J}_0 = 0$，并对每个 $1 \le k \le n$ 记 $\mathcal{J}_k := (f_1, \dots, f_k)\mathcal{O}_X \subset \mathcal{O}_X$ 为 $f_1, \dots, f_k$ 生成的拟凝聚理想层。对 $k$ 归纳证明映射

$$
A^{\oplus k} \longrightarrow \Gamma(X, \mathcal{J}_k), \qquad
  (a_1, \dots, a_k) \longmapsto \sum_{i=1}^k a_i f_i
$$

为满射。对任意 $1 \le k \le n$，满态射 $\mathcal{O}_X \xrightarrow{\cdot f_k} \mathcal{J}_k / \mathcal{J}_{k-1}$ 的核 $\mathcal{I}_k = \ker(\mathcal{O}_X \xrightarrow{\cdot f_k} \mathcal{O}_X / \mathcal{J}_{k-1}) \subset \mathcal{O}_X$ 为拟凝聚理想层，从而由短正合列

$$
0 \longrightarrow \mathcal{I}_k \longrightarrow \mathcal{O}_X \xrightarrow{\;\cdot f_k\;} \mathcal{J}_k / \mathcal{J}_{k-1} \longrightarrow 0
$$

及 $\mathrm{H}^1(X, \mathcal{I}_k) = 0$ 可知 $A = \Gamma(X, \mathcal{O}_X) \xrightarrow{\cdot f_k} \Gamma(X, \mathcal{J}_k / \mathcal{J}_{k-1})$ 为满射。任取 $s \in \Gamma(X, \mathcal{J}_k)$，存在 $a_k \in A$ 使 $s - a_k f_k$ 在 $\Gamma(X, \mathcal{J}_k / \mathcal{J}_{k-1})$ 中为零，由 $\Gamma(X, -)$ 的左正合性得 $s - a_k f_k \in \Gamma(X, \mathcal{J}_{k-1})$；按归纳假设即得 $s = \sum_{i=1}^k a_i f_i$，其中 $a_i \in A$。因 $X = \bigcup_{i=1}^n X_{f_i}$，在每点茎处至少有一个 $f_i$ 可逆，故 $\mathcal{J}_n = \mathcal{O}_X$；对 $1 \in \Gamma(X, \mathcal{O}_X) = \Gamma(X, \mathcal{J}_n)$ 应用上述结论即得 $(f_1, \dots, f_n) = A$。

<em>第四步：验证 $\varphi \colon X \to \operatorname{Spec} A$ 为同构。</em> 由 $(f_1, \dots, f_n) = A$ 可知 $\{D(f_i)\}_{i=1}^n$ 覆盖 $\operatorname{Spec} A$ 且 $\varphi^{-1}(D(f_i)) = X_{f_i}$。由于 $X_{f_i}$ 与 $D(f_i) = \operatorname{Spec}(A_{f_i})$ 均为仿射概形，只需说明对任意 $f \in A$，典范环同态 $A_f = \Gamma(X, \mathcal{O}_X)_f \to \Gamma(X_f, \mathcal{O}_X)$ 为同构。因 $X$ 拟紧半分离，取有限仿射开覆盖 $X = \bigcup_\alpha U_\alpha$，则每对交 $U_\alpha \cap U_\beta$ 亦为仿射开集，由层公理得正合列

$$
0 \longrightarrow \Gamma(X, \mathcal{O}_X)
    \longrightarrow \prod_\alpha \Gamma(U_\alpha, \mathcal{O}_X)
    \longrightarrow \prod_{\alpha,\beta} \Gamma(U_\alpha \cap U_\beta, \mathcal{O}_X).
$$

上述乘积均为有限积，而局部化 $(-)_f$ 保持正合性与有限积，且对任意仿射开集 $U$ 均有 $\Gamma(U, \mathcal{O}_X)_f \xrightarrow{\sim} \Gamma(U_f, \mathcal{O}_X)$；比较覆盖 $\{U_{\alpha, f}\}$ 上的层公理正合列立得 $A_f \xrightarrow{\sim} \Gamma(X_f, \mathcal{O}_X)$。因此每个限制 $\varphi|_{X_{f_i}} \colon X_{f_i} \to D(f_i)$ 均为同构，从而 $\varphi \colon X \to \operatorname{Spec} A$ 为同构。 $\square$

> **注 4.8.** 定理 4.7 对一般的拟紧拟分离概形同样成立：第四步证明 $A_f \xrightarrow{\sim} \Gamma(X_f, \mathcal{O}_X)$ 时，只需对每个拟紧的交 $U_\alpha \cap U_\beta$ 再取有限仿射开覆盖即可。
