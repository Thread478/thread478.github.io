---
title: "曲线上的Weil猜想"
date: 2026-06-01
pdf: "/notes/weil-conjectures-curves-zh.pdf"
draft: false
---

这是我的本科毕业论文，我保留了绝大多数内容，包括很多格式八股，直接挂在这里，内容大概就是复述了Weil在1940年的思路。

---

> **摘要.** André Weil 于 1949 年发表在 *Bull. Amer. Math. Soc.* 上的论文 *Numbers of solutions of equations in finite fields* 中，首次正式提出了著名的 Weil 猜想，成为二十世纪推动数论与代数几何发展的重要动力。本文整理了 Weil 在 1940 年至 1941 年间对代数曲线上 Weil 猜想的证明，使用现代代数几何的概形与层上同调语言予以重写，并推广至非几何不可约曲线的情形。
>
> 正文首先介绍现代代数几何中的有理点、除子与可逆层理论，将有限域上曲线的点计数问题转化为对除子类群的研究，证明曲线上的 Riemann–Roch 定理并由此导出局部 $\zeta$-函数的有理性与函数方程；随后建立光滑射影曲面上的相交理论与 Hodge 指标定理，计算乘积曲面 $C \times C$ 上对角线除子与 Frobenius 图除子的相交数，导出 Castelnuovo–Severi 不等式，从而完成曲线上 Weil 猜想的 Riemann 假设（Hasse–Weil 界）证明。最后通过考察全局截面域将结论推广至一般不可约光滑射影曲线，并对射影直线、椭圆曲线、三次 Fermat 曲线、非几何不可约曲线及带结点奇异曲线计算了具体的 $\zeta$-函数与有理点数。
>
> **关键词：** Weil 猜想；代数曲线；有限域；局部 $\zeta$-函数；相交理论

## 主要符号对照表

| 符号 | 说明 |
| :--- | :--- |
| $\mathbb{F}_q$ / $\mathbb{F}_{q^m}$ | 包含 $q$ 个元素的有限域及其 $m$ 次扩张域 |
| $\overline{\mathbb{F}}_q$ | $\mathbb{F}_q$ 的代数闭包 |
| $X$ | $\mathbb{F}_q$ 上的光滑射影几何不可约代数曲线 |
| $g$ / $K(X)$ | 曲线 $X$ 的亏格 / 曲线 $X$ 的函数域 |
| $N_m$ | 曲线 $X$ 在 $\mathbb{F}_{q^m}$ 上的有理点个数 $\#X(\mathbb{F}_{q^m})$ |
| $\operatorname{Div}(X)$ | 曲线 $X$ 上的除子群 |
| $\deg(D)$ | 除子 $D$ 的度数 |
| $D_1 \sim D_2$ | 除子 $D_1$ 与 $D_2$ 线性等价 |
| $K_X$（或 $K$） | 曲线 $X$ 上的典范除子 |
| $\mathscr{L}(D)$ | 除子 $D$ 对应的可逆层 $\mathcal{O}_X(D)$ |
| $\ell(D)$ | 全局截面空间维数 $\dim_k \mathrm{H}^0(X, \mathcal{O}_X(D))$ |
| $Z(X, t)$ | 曲线 $X$ 的局部 $\zeta$-函数 |
| $X \times X$ | 曲线 $X$ 与自身的纤维积构成的乘积曲面 |
| $(D_1 \cdot D_2)$ / $D^2$ | 曲面上除子 $D_1$ 与 $D_2$ 的相交数 / 除子 $D$ 的自交数 |
| $\Delta$ / $\Gamma_{F^s}$ | 乘积曲面上的对角线除子 / $s$ 次 Frobenius 图除子 |

---

## 1. 绪论

### 1.1 课题背景和意义

数论中的一个经典课题是，当给出一组多项式方程组：

$$
\begin{cases}
f_1(x_1, x_2, \dots, x_n) = 0 \\
f_2(x_1, x_2, \dots, x_n) = 0 \\
\vdots \\
f_m(x_1, x_2, \dots, x_n) = 0
\end{cases}
$$

我们如何刻画其位于某些域（如有理数域 $\mathbb{Q}$、复数域 $\mathbb{C}$，以及本文重点考察的有限域 $\mathbb{F}_q$）上的所有解？进一步地，当对基域进行有限次扩张 $\mathbb{F}_{q^m}/\mathbb{F}_q$ 时，解数的增长规律如何精确描述？

在代数几何中，这样的方程组定义了仿射空间 $\mathbb{A}_k^n$ 中的仿射簇

$$
V(I) = \{ a \in \bar{k}^n \mid f(a) = 0,\ \forall f \in I \},
$$

若将无穷远点一并纳入，则对应于射影空间 $\mathbb{P}_k^n$ 中的射影簇，方程组在域扩张上的解对应于簇上的有理点。

1940 年至 1941 年间，法国数学家 André Weil 在鲁昂狱中考察了最基本的情形——定义在有限域上的光滑、完备（射影）、几何不可约代数曲线，得到了有理点的精确渐近规律，其初步结果 *Sur les fonctions zêta des variétés algébriques* 发表于 *C. R. Acad. Sci. Paris*。1949 年，Weil 通过对 Gauss 和、Jacobi 和以及对角超曲面的深入计算意识到，曲线上有理点的分布规律并非孤立现象，而是高维代数簇普遍具有的深刻拓扑—算术对应，著名的 **Weil 猜想**由此诞生。

#### Weil 猜想的提出过程

早在 1924 年，E. Artin 在 *Math. Z.* 发表论文 *Quadratische Körper im Gebiete der höheren Kongruenzen I, II*，首次引入了有限域上函数域的 $\zeta$-函数。他观察到二次代数数域 $\mathbb{Q}(\sqrt{-D})$ 与有限域上的二次函数域 $\mathbb{F}_p(x, \sqrt{f(x)})$ 之间有深刻的类比：经典 Riemann $\zeta$-函数遍历整数环 $\mathbb{Z}$ 的理想求和，而将求和替换为多项式环 $\mathbb{F}_q[x]$ 的首一多项式（非零理想），即得：

$$
L(s) = \sum_{A} \frac{1}{|A|^s} = \prod_{P} \left( 1 - \frac{1}{|P|^s} \right)^{-1},
$$

其中 $A$ 跑过所有首一多项式，$P$ 跑过所有首一不可约多项式，$|A| = \#(\mathbb{F}_q[x]/(A))$。

随后 H. Hasse 在 1933 年至 1936 年间利用椭圆曲线自同态环与复乘理论，证明了亏格 $g=1$ 的椭圆曲线 $\zeta$-函数零点的模长断言，给出了著名的 Hasse 界：

$$
|N_1 - (q + 1)| \leq 2\sqrt{q}.
$$

为将 Hasse 的结果推广至任意亏格 $g$ 的代数曲线，Weil 建立了独立于古典意大利学派的抽象代数几何基础，先后出版 *Foundations of Algebraic Geometry* 与 *Sur les courbes algébriques et les variétés qui s'en déduisent*，利用乘积曲面上的相交理论完整证明了代数曲线上的 Weil 猜想；并于 1949 年在 *Numbers of solutions of equations in finite fields* 中正式提出面向任意维光滑射影簇的完整猜想。

#### 猜想的核心内容

设 $X$ 为有限域 $\mathbb{F}_q$ 上的 $n$ 维光滑射影代数簇，定义其局部 $\zeta$-函数为形式幂级数：

$$
Z(X, t) = \exp \left( \sum_{m=1}^{\infty} \frac{N_m}{m} t^m \right),
$$

其中 $N_m = \#X(\mathbb{F}_{q^m})$ 为 $X$ 在扩张域 $\mathbb{F}_{q^m}$ 上的有理点个数。Weil 猜想包含以下四个断言：

1. **有理性**：$Z(X, t)$ 是关于 $t$ 的有理函数，即 $Z(X, t) \in \mathbb{Q}(t)$。
2. **函数方程**：$Z(X, t)$ 满足对偶对称关系
   $$
   Z(X, t) = \pm q^{\frac{n\chi}{2}} t^\chi Z\left(X, \frac{1}{q^n t}\right),
   $$
   其中 $\chi$ 是 $X$ 的拓扑 Euler 示性数。
3. **Riemann 假设**：有理函数 $Z(X, t)$ 可分解为交错乘积
   $$
   Z(X, t) = \frac{P_1(t) P_3(t) \cdots P_{2n-1}(t)}{P_0(t) P_2(t) \cdots P_{2n}(t)},
   $$
   其中每个 $P_i(t) \in \mathbb{Z}[t]$，满足 $P_0(t) = 1 - t$，$P_{2n}(t) = 1 - q^n t$；且对每个 $1 \le i \le 2n-1$，$P_i(t) = \prod_j (1 - \alpha_{ij} t)$ 的所有根 $\alpha$ 在复平面上的模长均为 $|\alpha| = q^{-i/2}$（即特征值 $|\alpha_{ij}| = q^{i/2}$）。若令 $t = q^{-s}$，则零点均落在临界直线 $\operatorname{Re}(s) = i/2$ 上。
4. **Betti 数对应**：若 $X$ 由定义在代数数域 $K \subset \mathbb{C}$ 上的光滑射影簇 $\mathcal{X}$ 经素理想 $\mathfrak{p}$ 良好约化所得，则 $\deg P_i(t) = \beta_i(\mathcal{X}(\mathbb{C}))$，即复流形 $\mathcal{X}(\mathbb{C})$ 的第 $i$ 个奇异上同调 Betti 数。

对于一维代数曲线（$n = 1$），上述分解仅含 $P_0(t) = 1-t$、$P_2(t) = 1-qt$ 以及次数为 $2g$ 的分子多项式 $P_1(t)$，这正是本文探讨的核心对象。

#### 解决历程

1960 年，B. Dwork 利用 $p$-进分析率先证明了一般代数簇上 $\zeta$-函数的有理性。与此同时，A. Grothendieck 及其学派创立了概形理论，并与 M. Artin 等人发展了 étale 上同调理论（$\ell$-进上同调），通过建立 Grothendieck–Lefschetz 迹公式与 Poincaré 对偶性，成功证明了高维簇的有理性、函数方程及 Betti 数比较定理。

最困难的 Riemann 假设部分最终由 Grothendieck 的学生 P. Deligne 于 1974 年在 *Publ. Math. IHÉS* 发表的论文 *La conjecture de Weil : I* 中攻克。Deligne 创造性地将 Lefschetz 铅笔（Lefschetz pencils）、单值化群表示与 Rankin 模形式方法相结合，完成了完整 Weil 猜想的证明，并由此荣获 1978 年 Fields 奖。

### 1.2 研究现状

围绕 Weil 猜想发展出的算术几何工具在过去半个多世纪主要沿着以下脉络持续深化：

- **étale 上同调理论**：Grothendieck 将传统拓扑中的开子集 $U \hookrightarrow X$ 推广为局部性质良好的 étale 态射 $f: Y \to X$，取异于特征 $p$ 的素数 $\ell$ 并通过逆极限构造 $\ell$-进上同调：
  $$
  \mathrm{H}^i(X_{\text{ét}}, \mathbb{Z}_\ell) := \varprojlim_n \mathrm{H}^i(X_{\text{ét}}, \mathbb{Z}/\ell^n\mathbb{Z}), \qquad \mathrm{H}^i(X_{\text{ét}}, \mathbb{Q}_\ell) := \mathrm{H}^i(X_{\text{ét}}, \mathbb{Z}_\ell) \otimes_{\mathbb{Z}_\ell} \mathbb{Q}_\ell.
  $$
  绝对 Galois 群自然作用其上，Frobenius 成为上同调空间上的线性算子，点数由迹公式转化为算子迹。这一框架成为后续 $L$-函数、指数和估计以及 Wiles 证明 Fermat 大定理的基石。
- **$p$-进分析与 $p$-进上同调**：沿着 Dwork 开启的方向，Monsky–Washnitzer 上同调、晶体上同调（crystalline cohomology）以及 Berthelot 的刚性上同调（rigid cohomology）逐步构建起特征 $p$ 上的 $p$-进 Weil 上同调体系。
- **Grothendieck 标准猜想**：Grothendieck 曾提出关于代数循环（algebraic cycles）的强 Lefschetz 逆算子代数性、Künneth 投影算子代数性以及同调等价与数值等价一致性的标准猜想；Deligne 绕开了标准猜想完成了 Weil 猜想的证明，而高维簇上的标准猜想至今仍是代数几何的核心公开问题（曲线、曲面与部分阿贝尔簇情形已知成立）。
- **$p$-进 Hodge 理论与 Motivic 理论**：围绕复几何经典 Hodge 分解 $\mathrm{H}^n(X(\mathbb{C}), \mathbb{C}) \cong \bigoplus_{p+q=n} \mathrm{H}^q(X, \Omega^p)$ 的 $p$-进类比，Fontaine、Faltings、Scholze 等发展了比较 $\mathrm{H}^n_{\text{dR}}(X/\mathbb{Q}_p)$ 与 $\mathrm{H}^n_{\text{ét}}(X_{\bar{\mathbb{Q}}_p}, \mathbb{Q}_p)$ 的晶体与棱柱上同调（prismatic cohomology）以及状似空间（perfectoid spaces）；而旨在统一各类 Weil 上同调的 Motive 理论与 Voevodsky 的 Motivic 上同调亦已成为现代算术几何的支柱。

### 1.3 本文研究内容

本文聚焦于有限域上的光滑完备代数曲线，用现代概形论与凝聚层上同调语言完整重构 Weil 的证明并加以推广：

1. **第 2.1–2.4 节**建立概形论预备知识（几何整性、$K$-有理点与 Galois 轨道、Weil/Cartier 除子与可逆层、Euler 示性数与 Serre 对偶），并给出任意基域上光滑射影几何不可约曲线的 Riemann–Roch 定理完整归纳证明。
2. **第 2.5 节**建立光滑射影曲面上的除子相交理论，从 Euler 示性数出发定义可逆层相交配对，证明曲面上 Riemann–Roch 定理、伴随公式、丰沛除子严格正相交性以及 **Hodge 指标定理**。
3. **第 2.6–2.7 节**完整证明几何不可约曲线上的 Weil 猜想：利用 Riemann–Roch 定理与类数有限性证明 $\zeta$-函数的有理性与函数方程；再转入乘积曲面 $S = \bar{X} \times_{\bar{k}} \bar{X}$，证明 Frobenius 图 $\Gamma_{F^s}$ 与对角线 $\Delta$ 的横截相交性，算出各纤维与图除子的相交数，导出 **Castelnuovo–Severi 不等式**，进而证得曲线上的 Riemann 假设（Hasse–Weil 界）。
4. **第 2.8–2.9 节**通过全局截面域 $k' = \Gamma(X, \mathcal{O}_X)$ 将 Weil 猜想推广至非几何不可约光滑射影曲线，并对 $\mathbb{P}^1$、椭圆曲线、三次 Fermat 曲线、$\mathbb{P}^1_{\mathbb{F}_{q^2}}/\mathbb{F}_q$ 及带结点奇异三次曲线逐一计算验证。

---

## 2. 曲线上 Weil 猜想的证明

在本文中，固定 $k$ 为任意域，重点关注有限域 $k = \mathbb{F}_q$ 的情形（不假定 $k$ 代数闭）。一个 **$k$-代数簇**定义为 $k$ 上分离、有限型的整概形。

### 2.1 基本概念

#### 2.1.1 几何不可约与几何整

> **定义 2.1.1（几何既约性）.** 若 $k$-概形 $X$ 满足命题 2.1.2 中互相等价的任一条件，则称 $X$ 是**几何既约的**（geometrically reduced）。

> **命题 2.1.2.** 设 $X$ 是一个 $k$-概形，则以下断言等价：
> 1. $X$ 是几何既约的；
> 2. 对每一个既约 $k$-概形 $Y$，纤维积 $X \times_k Y$ 也是既约的；
> 3. $X$ 是既约的，且对 $X$ 的每一个极大点 $\eta$，剩余域 $\kappa(\eta)$ 都是 $k$ 的可分扩张；
> 4. 存在 $k$ 的一个完美扩张 $\Omega$，使得 $X_\Omega$ 是既约的；
> 5. 对 $k$ 的每一个有限纯不可分扩张 $K$，$X_K$ 都是既约的。

**证明.** 参见 Görtz & Wedhorn, *Algebraic Geometry I*, Proposition 5.49。 $\square$

> **定义 2.1.3（几何不可约性）.** 若 $k$-概形 $X$ 满足命题 2.1.4 中互相等价的任一条件，则称 $X$ 是**几何不可约的**（geometrically irreducible）。

> **命题 2.1.4.** 设 $X$ 是一个 $k$-概形，则以下断言等价：
> 1. $X$ 是几何不可约的；
> 2. 对每一个不可约 $k$-概形 $Y$，乘积 $X \times_k Y$ 也是不可约的；
> 3. $X$ 是不可约的，且若 $\eta$ 是 $X$ 的泛点，则 $k$ 在 $\kappa(\eta)$ 中可分代数闭；
> 4. 存在 $k$ 的一个可分闭扩张 $\Omega$，使得 $X_\Omega$ 是不可约的；
> 5. 对 $k$ 的每一个有限可分扩张 $K$，$X_K$ 都是不可约的。

**证明.** 参见 Görtz & Wedhorn, *Algebraic Geometry I*, Proposition 5.50。 $\square$

> **定义 2.1.5（几何整性）.** 称 $k$-概形 $X$ 是**几何整的**（geometrically integral），若基变换 $X \times_k \bar{k}$ 是整概形。

> **引理 2.1.6（几何正则的刻画）.** 设 $X$ 是域 $k$ 上的局部 Noether 概形，则以下各项等价：
> 1. $X$ 是几何正则的；
> 2. 对每一个有限生成域扩张 $k'/k$，$X_{k'}$ 都是正则概形；
> 3. 对每一个有限纯不可分域扩张 $k'/k$，$X_{k'}$ 都是正则概形；
> 4. 对每一个仿射开集 $U \subset X$，环 $\mathcal{O}_X(U)$ 是几何正则的；
> 5. 存在仿射开覆盖 $X = \bigcup U_i$，使得每个 $\mathcal{O}_X(U_i)$ 在 $k$ 上都是几何正则的。

**证明.** 参见 *Stacks Project*, Tag 038V, Lemma 33.12.3。 $\square$

> **引理 2.1.7（固有几何正则概形的几何不可约判别）.** 设 $X$ 是域 $k$ 上的非空固有几何正则概形，则以下各项等价：
> 1. $\mathrm{H}^0(X, \mathcal{O}_X) = k$；
> 2. $X$ 是几何连通的；
> 3. $X$ 是几何不可约的；
> 4. $X$ 是几何整的。

**证明.** 参见 *Stacks Project*, Tag 0FD3, Lemma 33.10.7。 $\square$

#### 2.1.2 有理点与 Galois 轨道

> **定义 2.1.8（$K$-有理点与 Galois 作用）.** 设 $X$ 为域 $k$ 上的概形，$K/k$ 为域扩张。称态射集合
> $$
> X(K) = \operatorname{Hom}_{k}(\operatorname{Spec} K, X)
> $$
> 为 $X$ 的 **$K$-有理点集**，其中每个态射 $P: \operatorname{Spec} K \to X$ 称为一个 **$K$-点**。若 $K/k$ 为 Galois 扩张，Galois 群 $G = \operatorname{Gal}(K/k)$ 中元素 $\sigma \in G$ 对 $P \in X(K)$ 的作用定义为
> $$
> \sigma \cdot P := P \circ \operatorname{Spec}(\sigma^{-1}),
> $$
> 其中 $\operatorname{Spec}(\sigma^{-1}): \operatorname{Spec} K \to \operatorname{Spec} K$ 由域自同构 $\sigma^{-1}$ 诱导。

> **命题 2.1.9（$k'$-有理点的拓扑—代数刻画）.** 设 $X$ 是一 $k$-概形，$k'$ 是 $k$ 的扩张域。则 $X(k') = \operatorname{Hom}_k(\operatorname{Spec} k', X)$ 中的元素 $f$ 一一对应于二元组 $(x, \iota)$，其中 $x \in X$ 为拓扑点，$\iota: k(x) \hookrightarrow k'$ 为剩余域 $k(x)$ 到 $k'$ 的 $k$-嵌入。特别地，当 $k' = k$ 时，$X(k)$ 一一对应于满足剩余域 $k(x) = k$ 的闭点。

**证明.** 给定态射 $f \in \operatorname{Hom}_k(\operatorname{Spec} k', X)$，其底层拓扑映射将单点映为某点 $f(*) = x \in X$，并在茎上诱导局部环同态 $f^\sharp_x: \mathcal{O}_{X,x} \to k'$。由于局部同态将极大理想 $\mathfrak{m}_x$ 映入 $k'$ 的零理想 $(0)$，该同态唯一分解为剩余域的 $k$-嵌入：

$$
\mathcal{O}_{X,x} \twoheadrightarrow \mathcal{O}_{X,x}/\mathfrak{m}_x = k(x) \hookrightarrow k'.
$$

反之，给定点 $x \in X$ 及嵌入 $k(x) \hookrightarrow k'$，对任意含 $x$ 的仿射开集 $U$，复合映射 $\mathcal{O}_X(U) \to \mathcal{O}_{X,x} \twoheadrightarrow k(x) \hookrightarrow k'$ 唯一确定了 $k$-态射 $f: \operatorname{Spec} k' \to U \hookrightarrow X$。 $\square$

> **命题 2.1.10（纤维与 Galois 轨道的刻画）.** 设 $\bar{k}$ 为完美域 $k$ 的代数闭包，$\pi: \bar{X} = X \times_k \bar{k} \to X$ 为自然投影。对 $X$ 的任意闭点 $x \in X$，纤维 $\bar{X}_x = \pi^{-1}(x)$ 满足
> $$
> \# \bar{X}_x = [k(x) : k],
> $$
> 且绝对 Galois 群 $G = \operatorname{Gal}(\bar{k}/k)$ 在 $\bar{X}_x$ 上可递作用，即 $\bar{X}_x$ 构成 $G$ 的单一轨道。

**证明.** 由纤维积定义，$\bar{X}_x \simeq \operatorname{Spec}(k(x) \otimes_k \bar{k})$。因 $k$ 完美，有限扩张 $k(x)/k$ 可分，由本原元定理取不可约多项式 $f(z) \in k[z]$ 使 $k(x) \simeq k[z]/(f(z))$。于是

$$
k(x) \otimes_k \bar{k} \simeq \bar{k}[z]/(f(z)).
$$

因 $f$ 可分且 $\bar{k}$ 代数闭，$f(z)$ 在 $\bar{k}$ 中分裂为 $n = \deg f = [k(x):k]$ 个互异单根 $\alpha_1, \dots, \alpha_n$。由中国剩余定理：

$$
\bar{k}[z]/(f(z)) \simeq \prod_{i=1}^n \bar{k}[z]/(z-\alpha_i) \implies \bar{X}_x \simeq \coprod_{i=1}^n \operatorname{Spec} \bar{k},
$$

故点数恰为 $[k(x):k]$。又因 $f$ 在 $k[z]$ 中不可约，$G = \operatorname{Gal}(\bar{k}/k)$ 在根集 $\{\alpha_1, \dots, \alpha_n\}$ 上可递作用，从而在 $\bar{X}_x$ 上可递作用。 $\square$

---

### 2.2 除子与可逆层

本节假设 $X$ 为域 $k$ 上的正则整概形，$\mathcal{K}_X$ 为 $X$ 上的有理函数常数层 $K(X)$。

> **定义 2.2.1（局部自由层与 Picard 群）.** 设 $\mathcal{F}$ 为概形 $X$ 上的 $\mathcal{O}_X$-模层。若对任意 $x \in X$ 存在仿射开邻域 $U$ 使得 $\mathcal{F}|_U \cong \mathcal{O}_U^{\oplus r}$，则称 $\mathcal{F}$ 为秩 $r$ 的局部自由层。秩为 $1$ 的局部自由层称为**可逆层**（invertible sheaf）；$X$ 上全体可逆层的同构类在张量积 $\otimes_{\mathcal{O}_X}$ 下构成阿贝尔群，称为 **Picard 群** $\operatorname{Pic}(X)$。

> **定义 2.2.2（Weil 除子与 Cartier 除子）.**
> 1. 设 $X$ 是余维数 $1$ 处正规的分离 Noether 整概形。由全体余维数 $1$ 的不可约闭子概形（素除子）生成的自由阿贝尔群 $\operatorname{Div}(X)$ 的元素称为 **Weil 除子**，形如有限和 $D = \sum_{\operatorname{codim} Y = 1} n_Y Y\ (n_Y \in \mathbb{Z})$。在光滑射影曲线上，素除子即为闭点 $P \in X$。
> 2. 整概形 $X$ 上的 **Cartier 除子**定义为全局截面群 $\Gamma(X, \mathcal{K}_X^\times / \mathcal{O}_X^\times)$ 的元素，等价地由局部开覆盖数据 $\{(U_i, f_i)\}$ 给出，其中 $f_i \in \mathcal{K}_X^\times(U_i)$ 且在交集上满足 $f_i/f_j \in \mathcal{O}_X^\times(U_i \cap U_j)$。

> **命题 2.2.3（除子类群与 Picard 群的同构）.**
> 1. 设 $X$ 是整概形，则 Cartier 除子类群与 Picard 群存在典范同构 $\operatorname{CaCl}(X) \cong \operatorname{Pic}(X)$。
> 2. 若 $X$ 是整的局部唯一分解 Noether 概形（特别地，正则整概形），则存在自然同构 $\Gamma(X, \mathcal{K}_X^\times/\mathcal{O}_X^\times) \xrightarrow{\sim} \operatorname{Div}(X)$，并诱导同构 $\operatorname{CaCl}(X) \xrightarrow{\sim} \operatorname{Cl}(X)$。
> 3. 光滑射影曲线 $X$ 上任意主除子的度数为 $0$，从而度数映射诱导良定义群同态 $\deg: \operatorname{Cl}(X) \to \mathbb{Z}$。

**证明.** (1)、(2) 参见 Lei Fu, *Etale Cohomology Theory*, Propositions 7.1.5 & 7.1.3；(3) 参见 Hartshorne, *Algebraic Geometry*, Theorem II.6.10。 $\square$

设 $\mathscr{L}$ 为整概形 $X$ 上的可逆层。给定非零全局截面 $s \in \Gamma(X, \mathscr{L})$，在局部平凡化 $\varphi_U: \mathscr{L}|_U \xrightarrow{\sim} \mathcal{O}_U$ 下，局部正则函数族 $\{(U, \varphi_U(s))\}$ 在相差 $\Gamma(U, \mathcal{O}_X^\times)$ 单位倍数的意义下唯一确定了一个有效 Cartier 除子 $(s)_0$，称为 $s$ 的**零点除子**。

> **命题 2.2.4（全局截面与线性等价）.** 设 $X$ 为整概形，$D_0$ 为 $X$ 上的 Cartier 除子，$\mathscr{L} \cong \mathcal{O}_X(D_0)$ 为对应可逆层。则：
> 1. 对任意非零截面 $s \in \Gamma(X, \mathscr{L})$，零点除子 $(s)_0$ 是有效除子且线性等价于 $D_0$；
> 2. 每个线性等价于 $D_0$ 的有效除子 $D$ 均形如 $D = (s)_0$，其中 $s \in \Gamma(X, \mathscr{L}) \setminus \{0\}$；
> 3. 两个非零截面 $s, s' \in \Gamma(X, \mathscr{L})$ 具有相同零点除子，当且仅当存在全局可逆元 $u \in \Gamma(X, \mathcal{O}_X^\times)$ 使得 $s' = u s$。

**证明.** (1) 将 $\mathscr{L}$ 等同于 $\mathcal{K}_X$ 的子层 $\mathcal{O}_X(D_0)$，则全局截面 $s$ 对应于非零有理函数 $f \in K(X)^\times$。设 $D_0$ 局部由 $\{(U_i, f_i)\}$ 定义，则 $\mathcal{O}_X(D_0)|_{U_i}$ 由 $f_i^{-1}$ 生成，乘以 $f_i$ 给出局部平凡化 $\varphi_i: \mathcal{O}_X(D_0)|_{U_i} \xrightarrow{\sim} \mathcal{O}_{U_i}$。在此同构下，$s$ 映为 $f_i f \in \Gamma(U_i, \mathcal{O}_X)$，故 $(s)_0$ 局部由 $f_i f$ 定义，即

$$
(s)_0 = D_0 + \operatorname{div}(f) \sim D_0,
$$

且因 $f_i f$ 处处正则，$(s)_0 \ge 0$。

(2) 若 $D \ge 0$ 且 $D = D_0 + \operatorname{div}(f)$，则对每个 $U_i$ 有 $f_i f \in \Gamma(U_i, \mathcal{O}_X)$，故 $f \in \Gamma(X, \mathcal{O}_X(D_0))$ 给出全局截面 $s$ 且 $D = (s)_0$。

(3) 若 $(s)_0 = (s')_0$，对应有理函数 $f, f'$ 满足 $D_0 + \operatorname{div}(f) = D_0 + \operatorname{div}(f')$，即 $\operatorname{div}(f/f') = 0$。于是 $u = f/f'$ 在所有余维数 $1$ 素点处赋值为 $0$，在正规整概形上必为处处正则可逆的全局单位 $u \in \Gamma(X, \mathcal{O}_X^\times)$，即 $s = u s'$。 $\square$

> **定义 2.2.5（完备线性系）.** 整概形 $X$ 上全体与 $D_0$ 线性等价的有效除子集合称为由 $D_0$ 决定的**完备线性系**，记作 $|D_0|$。由命题 2.2.4，存在自然双射：
> $$
> |D_0| \longleftrightarrow \bigl(\Gamma(X, \mathcal{O}_X(D_0)) \setminus \{0\}\bigr) \big/ \Gamma(X, \mathcal{O}_X^\times).
> $$
> 特别地，当 $X$ 是域 $k$ 上几何不可约射影概形时，$\Gamma(X, \mathcal{O}_X) = k$，$\Gamma(X, \mathcal{O}_X^\times) = k^\times$，故 $|D_0|$ 自然具有维数为 $\dim_k \Gamma(X, \mathcal{O}_X(D_0)) - 1$ 的 $k$-射影空间有理点结构。

---

### 2.3 代数几何基本引理

> **定义 2.3.1（Euler 示性数与算术亏格）.** 设 $X$ 为域 $k$ 上维数为 $r$ 的射影概形，$\mathcal{F}$ 为 $X$ 上的凝聚层。定义 $\mathcal{F}$ 的 **Euler 示性数**与 $X$ 的**算术亏格**分别为：
> $$
> \chi(\mathcal{F}) = \sum_{i \ge 0} (-1)^i \dim_k \mathrm{H}^i(X, \mathcal{F}), \qquad p_a(X) = (-1)^r \bigl(\chi(\mathcal{O}_X) - 1\bigr).
> $$

> **命题 2.3.2（Euler 示性数的可加性）.** 对射影概形 $X$ 上凝聚层的任意短正合列 $0 \to \mathcal{F}' \to \mathcal{F} \to \mathcal{F}'' \to 0$，恒有 $\chi(\mathcal{F}) = \chi(\mathcal{F}') + \chi(\mathcal{F}'')$。

**证明.** 短正合列诱导有限维 $k$-向量空间的有界上同调长正合列：

$$
0 \to \mathrm{H}^0(X, \mathcal{F}') \to \mathrm{H}^0(X, \mathcal{F}) \to \mathrm{H}^0(X, \mathcal{F}'') \xrightarrow{\delta} \mathrm{H}^1(X, \mathcal{F}') \to \cdots
$$

对有界正合列取维数交错和为零，按 $\mathcal{F}', \mathcal{F}, \mathcal{F}''$ 合并同类项即得 $\chi(\mathcal{F}) = \chi(\mathcal{F}') + \chi(\mathcal{F}'')$。 $\square$

> **命题 2.3.3（全局正则函数仅为常数）.** 设 $X$ 是代数闭域 $k$ 上的整射影概形，则 $\Gamma(X, \mathcal{O}_X) \cong k$。特别地，当 $X$ 为一维曲线时，$p_a(X) = \dim_k \mathrm{H}^1(X, \mathcal{O}_X)$。

**证明.** 任取全局正则函数 $f \in \Gamma(X, \mathcal{O}_X)$，它等价于给出 $k$-态射 $\tilde{f}: X \to \mathbb{A}^1_k$。因 $X$ 在 $k$ 上射影从而固有，$\tilde{f}(X)$ 是 $\mathbb{A}^1_k$ 中的不可约固有闭子集。但仿射直线 $\mathbb{A}^1_k$ 中仅有的不可约固有闭子集是单个闭点，故 $\tilde{f}(X)$ 退化为单点；因 $k$ 代数闭，该常数值落在 $k$ 中，故 $\Gamma(X, \mathcal{O}_X) = k$。 $\square$

> **定义 2.3.4（典范层与几何亏格）.** 设 $X$ 为 $k$ 上维数为 $n$ 的光滑簇，$\Omega_{X/k}$ 为相对 Kähler 微分层（秩为 $n$ 的局部自由层，参见 Hartshorne, Theorem II.8.15）。定义**典范层**为最高阶外积 $\omega_X = \bigwedge^n \Omega_{X/k}$，并定义**几何亏格**为 $p_g(X) = \dim_k \mathrm{H}^0(X, \omega_X)$。

> **定理 2.3.5（Serre 对偶定理）.** 设 $X$ 为域 $k$ 上维数为 $n$ 的等维 Cohen–Macaulay 射影概形，$\omega_X^\circ$ 为其对偶化层（光滑情形下即典范层 $\omega_X$）。则对任意 $i \ge 0$ 与凝聚层 $\mathcal{F}$，存在自然同构：
> $$
> \operatorname{Ext}^i_{\mathcal{O}_X}(\mathcal{F}, \omega_X^\circ) \xrightarrow{\sim} \mathrm{H}^{n-i}(X, \mathcal{F})^\vee.
> $$

**证明.** 参见 Hartshorne, *Algebraic Geometry*, Theorem III.7.6。 $\square$

> **引理 2.3.6（有限态射下的拉回度数公式）.** 设 $f: X \to Y$ 为光滑射影曲线之间的有限满射，度数为 $\deg(f) := [K(X):K(Y)]$。则对 $Y$ 上任意除子 $D$，拉回除子 $f^*D$ 满足：
> $$
> \deg_X(f^*D) = \deg(f) \cdot \deg_Y(D).
> $$

**证明.** 参见 Hartshorne, *Algebraic Geometry*, Proposition II.6.9。 $\square$

---

### 2.4 曲线上的 Riemann–Roch 定理

设 $X$ 是定义在任意域 $k$ 上的光滑射影几何不可约曲线。对除子 $D \in \operatorname{Div}(X)$，记 $\mathscr{L}(D) = \mathcal{O}_X(D)$，$\ell(D) := \dim_k \mathrm{H}^0(X, \mathscr{L}(D))$。曲线 $X$ 的算术亏格与几何亏格相等，统称为**亏格** $g := \dim_k \mathrm{H}^1(X, \mathcal{O}_X)$；因 $X$ 几何不可约，由引理 2.1.7 知 $\dim_k \mathrm{H}^0(X, \mathcal{O}_X) = 1$。

> **引理 2.4.1（有效除子与度数）.** 设 $D$ 为曲线 $X$ 上的除子。若 $\ell(D) \neq 0$，则 $\deg D \ge 0$；若进一步有 $\ell(D) \neq 0$ 且 $\deg D = 0$，则 $D \sim 0$（即 $\mathscr{L}(D) \cong \mathcal{O}_X$）。

**证明.** 若 $\ell(D) \neq 0$，则 $|D|$ 非空，存在有效除子 $E \ge 0$ 使 $D \sim E$，故 $\deg D = \deg E \ge 0$。若此外 $\deg D = 0$，则 $\deg E = 0$；而曲线上度数为 $0$ 的有效除子仅有零除子 $E = 0$，故 $D \sim 0$。 $\square$

> **定理 2.4.2（曲线上的 Riemann–Roch 定理）.** 设 $X$ 为任意域 $k$ 上亏格为 $g$ 的光滑射影几何不可约曲线，$K$ 为其典范除子（$\mathcal{O}_X(K) \cong \omega_X$）。则对 $X$ 上的任意除子 $D$，有：
> $$
> \ell(D) - \ell(K - D) = \deg D + 1 - g.
> $$

**证明.** 由一维光滑射影曲线上的 Serre 对偶定理（定理 2.3.5），有

$$
\mathrm{H}^1(X, \mathscr{L}(D))^\vee \cong \operatorname{Hom}_{\mathcal{O}_X}(\mathscr{L}(D), \omega_X) \cong \mathrm{H}^0\bigl(X, \omega_X \otimes \mathscr{L}(D)^\vee\bigr) = \mathrm{H}^0(X, \mathscr{L}(K - D)),
$$

故 $\dim_k \mathrm{H}^1(X, \mathscr{L}(D)) = \ell(K - D)$。待证公式等价于 Euler 示性数恒等式：

$$
\chi(\mathscr{L}(D)) = \deg D + 1 - g.
$$

我们对除子包含的素除子（闭点）个数施归纳。当 $D = 0$ 时，$\chi(\mathcal{O}_X) = \dim_k \mathrm{H}^0(X, \mathcal{O}_X) - \dim_k \mathrm{H}^1(X, \mathcal{O}_X) = 1 - g = \deg(0) + 1 - g$，基础情形显然成立。

现设 $P \in X$ 为任意闭点，只需证公式对 $D$ 成立当且仅当对 $D + P$ 成立。将闭点 $P$ 视为闭子概形，其结构层为支撑在 $P$ 处的摩天楼层 $k(P)$，理想层为 $\mathscr{L}(-P)$，故有短正合列：

$$
0 \longrightarrow \mathscr{L}(-P) \longrightarrow \mathcal{O}_X \longrightarrow k(P) \longrightarrow 0.
$$

用局部自由层 $\mathscr{L}(D + P)$ 张量该正合列，保持正合性得：

$$
0 \longrightarrow \mathscr{L}(D) \longrightarrow \mathscr{L}(D + P) \longrightarrow k(P) \otimes_{\mathcal{O}_X} \mathscr{L}(D + P) \longrightarrow 0.
$$

因 $\mathscr{L}(D + P)$ 在单点 $P$ 邻域内同构于 $\mathcal{O}_X$，最右项作为摩天楼层仍同构于 $k(P)$。由 Euler 示性数的可加性（命题 2.3.2）以及零维层高阶上同调消没：

$$
\chi(\mathscr{L}(D + P)) - \chi(\mathscr{L}(D)) = \chi(k(P)) = \dim_k \Gamma(X, k(P)) = [k(P) : k] = \deg P.
$$

另一方面，等式右侧满足 $(\deg(D + P) + 1 - g) - (\deg D + 1 - g) = \deg P$。两侧增量完全一致，故归纳成立，定理得证。 $\square$

---

### 2.5 代数曲面上的相交理论

#### 2.5.1 相交数的基本定义与曲面 Riemann–Roch

> **引理 2.5.1（投影公式与闭浸入上同调不变性）.**
> 1. 设 $f: X \to Y$ 为概形态射，$\mathcal{F}$ 为 $\mathcal{O}_X$-模，$\mathcal{E}$ 为 $Y$ 上局部自由有限秩 $\mathcal{O}_Y$-模，则有自然同构 $f_*(\mathcal{F} \otimes_{\mathcal{O}_X} f^*\mathcal{E}) \simeq f_*\mathcal{F} \otimes_{\mathcal{O}_Y} \mathcal{E}$。
> 2. 设 $i: C \hookrightarrow X$ 为闭浸入，$\mathcal{F}$ 为 $C$ 上凝聚层，则对所有 $p \ge 0$ 有 $\mathrm{H}^p(C, \mathcal{F}) \simeq \mathrm{H}^p(X, i_*\mathcal{F})$，从而 $\chi(C, \mathcal{F}) = \chi(X, i_*\mathcal{F})$。

**证明.** (1) 在任意点 $y \in Y$ 的茎上，$\mathcal{E}_y \simeq \mathcal{O}_{Y,y}^{\oplus n}$，两侧在茎上均自然化为 $(f_*\mathcal{F})_y^{\oplus n}$，故全局同构成立。(2) 闭浸入 $i$ 是仿射态射，取 $X$ 的仿射开覆盖 $\mathfrak{U} = \{U_\alpha\}$，则 $\{i^{-1}(U_\alpha)\}$ 构成 $C$ 的仿射开覆盖，计算 $i_*\mathcal{F}$ 与 $\mathcal{F}$ 的 Čech 复形逐项等同，故上同调同构。 $\square$

> **定义 2.5.2（曲面上可逆层与除子的相交数）.** 设 $X$ 为光滑射影曲面，$\mathcal{L}, \mathcal{M} \in \operatorname{Pic}(X)$。定义它们的**相交数**为：
> $$
> (\mathcal{L} \cdot \mathcal{M}) := \chi(X, \mathcal{L}^\vee \otimes \mathcal{M}^\vee) + \chi(X, \mathcal{O}_X) - \chi(X, \mathcal{L}^\vee) - \chi(X, \mathcal{M}^\vee).
> $$
> 对除子 $D_1, D_2 \in \operatorname{Div}(X)$，定义 $(D_1 \cdot D_2) := (\mathcal{O}_X(D_1) \cdot \mathcal{O}_X(D_2))$，并记自交数 $D^2 := (D \cdot D)$。

> **引理 2.5.3（曲线与可逆层的相交度数公式）.** 设 $X$ 为光滑射影曲面，$i: C \hookrightarrow X$ 为其上一条非奇异不可约曲线。则对任意可逆层 $\mathscr{L} \in \operatorname{Pic}(X)$，有：
> $$
> (\mathcal{O}_X(C) \cdot \mathscr{L}) = \deg_C(\mathscr{L}|_C).
> $$

**证明.** 考虑闭子概形 $C$ 的结构层短正合列 $0 \to \mathcal{O}_X(-C) \to \mathcal{O}_X \to i_*\mathcal{O}_C \to 0$，以及张量 $\mathscr{L}^\vee$ 所得短正合列（结合引理 2.5.1）：

$$
0 \longrightarrow \mathcal{O}_X(-C) \otimes \mathscr{L}^\vee \longrightarrow \mathscr{L}^\vee \longrightarrow i_*(\mathscr{L}^\vee|_C) \longrightarrow 0.
$$

取 Euler 示性数得到 $\chi(X, \mathcal{O}_X) - \chi(X, \mathcal{O}_X(-C)) = \chi(C, \mathcal{O}_C)$ 与 $\chi(X, \mathscr{L}^\vee) - \chi(X, \mathcal{O}_X(-C) \otimes \mathscr{L}^\vee) = \chi(C, \mathscr{L}^\vee|_C)$。代入定义 2.5.2 相消得：

$$
(\mathcal{O}_X(C) \cdot \mathscr{L}) = \chi(C, \mathcal{O}_C) - \chi(C, \mathscr{L}^\vee|_C).
$$

在光滑曲线 $C$ 上对 $\mathscr{L}^\vee|_C$ 应用一维 Riemann–Roch 定理 $\chi(C, \mathscr{L}^\vee|_C) = \deg_C(\mathscr{L}^\vee|_C) + \chi(C, \mathcal{O}_C)$，立即得到 $(\mathcal{O}_X(C) \cdot \mathscr{L}) = -\deg_C(\mathscr{L}^\vee|_C) = \deg_C(\mathscr{L}|_C)$。 $\square$

> **命题 2.5.4（对称双线性与局部交重数表达）.**
> 1. 相交配对 $\operatorname{Pic}(X) \times \operatorname{Pic}(X) \to \mathbb{Z}$ 是对称双线性形式。
> 2. 若两个有效除子 $C, C'$ 无公共不可约分支，在 $x \in C \cap C'$ 处的局部方程分别为 $f, g \in \mathcal{O}_{X,x}$，记局部相交重数 $m_x(C \cap C') = \operatorname{length}_{\mathcal{O}_{X,x}}(\mathcal{O}_{X,x}/(f,g))$，则：
>    $$
>    (C \cdot C') = \sum_{x \in C \cap C'} m_x(C \cap C')[k(x):k] = \dim_k \mathrm{H}^0(X, \mathcal{O}_{C \cap C'}).
>    $$

**证明.** (1) 对称性由定义式显然；双线性性由引理 2.5.3 及曲线上度数对张量积的可加性 $\deg_C((\mathcal{L}_1 \otimes \mathcal{L}_2)|_C) = \deg_C(\mathcal{L}_1|_C) + \deg_C(\mathcal{L}_2|_C)$ 即得。

(2) 因 $C, C'$ 无公共分支且 $\mathcal{O}_{X,x}$ 为唯一分解整环，$f, g$ 互素从而构成正则序列，给出 Koszul 正合列：

$$
0 \longrightarrow \mathcal{O}_X(-C-C') \xrightarrow{\binom{g}{-f}} \mathcal{O}_X(-C) \oplus \mathcal{O}_X(-C') \xrightarrow{(f,\,g)} \mathcal{O}_X \longrightarrow \mathcal{O}_{C \cap C'} \longrightarrow 0.
$$

取 Euler 示性数交错和并重排即得 $\chi(X, \mathcal{O}_{C \cap C'}) = (C \cdot C')$。又 $C \cap C'$ 支撑集为零维有限点集，高阶上同调消没，故 $\chi(X, \mathcal{O}_{C \cap C'}) = \dim_k \mathrm{H}^0(X, \mathcal{O}_{C \cap C'}) = \sum_{x \in C \cap C'} m_x(C \cap C')[k(x):k]$。 $\square$

> **定理 2.5.5（曲面上的 Riemann–Roch 定理与伴随公式）.** 设 $X$ 为光滑射影曲面，$\omega_X = \mathcal{O}_X(K_X)$ 为典范层。
> 1. 对任意可逆层 $\mathcal{L} \in \operatorname{Pic}(X)$，有
>    $$
>    \chi(X, \mathcal{L}) = \chi(X, \mathcal{O}_X) + \frac{1}{2}\bigl(\mathcal{L}^2 - (\mathcal{L} \cdot \omega_X)\bigr).
>    $$
> 2. **伴随公式（Adjunction Formula）**：若 $C \subset X$ 为非奇异不可约曲线，亏格为 $g(C)$，则
>    $$
>    2g(C) - 2 = C^2 + (C \cdot K_X).
>    $$

**证明.** (1) 计算 $(\mathcal{L}^\vee \cdot (\mathcal{L} \otimes \omega_X^\vee))$：一方面由定义 2.5.2 及二维 Serre 对偶 $\chi(\mathcal{F}) = \chi(\mathcal{F}^\vee \otimes \omega_X)$，有 $\chi(\omega_X) = \chi(\mathcal{O}_X)$ 且 $\chi(\mathcal{L}^\vee \otimes \omega_X) = \chi(\mathcal{L})$，从而

$$
(\mathcal{L}^\vee \cdot (\mathcal{L} \otimes \omega_X^\vee)) = \chi(\omega_X) + \chi(\mathcal{O}_X) - \chi(\mathcal{L}) - \chi(\mathcal{L}^\vee \otimes \omega_X) = 2\chi(\mathcal{O}_X) - 2\chi(\mathcal{L}).
$$

另一方面由双线性性展开得 $(\mathcal{L}^\vee \cdot (\mathcal{L} \otimes \omega_X^\vee)) = -\mathcal{L}^2 + (\mathcal{L} \cdot \omega_X)$。联立两式除以 $2$ 即得曲面 Riemann–Roch 公式。

(2) 对短正合列 $0 \to \mathcal{O}_X(-C) \to \mathcal{O}_X \to \mathcal{O}_C \to 0$ 取 $\chi$ 并代入 $\mathcal{L} = \mathcal{O}_X(-C)$ 的曲面 Riemann–Roch 公式，得 $1 - g(C) = \chi(\mathcal{O}_C) = -\frac{1}{2}(C^2 + C \cdot K_X)$，移项即得 $2g(C) - 2 = C^2 + (C \cdot K_X)$。 $\square$

#### 2.5.2 丰沛除子与 Hodge 指标定理

> **定理 2.5.6（丰沛除子的严格正相交性）.** 设 $X$ 是代数闭域 $k$ 上的光滑射影曲面，$H$ 是 $X$ 上的丰沛除子，$C > 0$ 是非零有效除子，则 $(H \cdot C) > 0$。

**证明.** 分解 $C = \sum_{i=1}^r n_i C_i\ (n_i > 0)$ 为不可约整曲线的正线性组合，由双线性性不妨设 $C$ 本身是不可约射影整曲线。取充分大的 $n > 0$ 使 $nH$ 极丰沛，记 $\mathcal{L} = \mathcal{O}_X(nH)$，则 $n(H \cdot C) = \deg_C(\mathcal{L}|_C)$。

因极丰沛层限制在闭子概形 $C$ 上仍极丰沛，$\mathcal{L}_C := \mathcal{L}|_C$ 的全局截面诱导闭浸入 $i: C \hookrightarrow \mathbb{P}^m_k\ (m \ge 1)$，故 $\dim_k \mathrm{H}^0(C, \mathcal{L}_C) \ge 2$。任取非零截面 $s \in \mathrm{H}^0(C, \mathcal{L}_C)$，它在整曲线 $C$ 上定出有效 Cartier 除子 $D = (s)_0 \ge 0$ 使 $\mathcal{L}_C \cong \mathcal{O}_C(D)$，从而 $\deg_C(\mathcal{L}_C) = \deg D \ge 0$。若 $\deg D = 0$，则 $D = 0$，导致 $\mathcal{L}_C \cong \mathcal{O}_C$，进而 $\dim_k \mathrm{H}^0(C, \mathcal{L}_C) = \dim_k \mathrm{H}^0(C, \mathcal{O}_C) = 1$，与 $\dim_k \mathrm{H}^0(C, \mathcal{L}_C) \ge 2$ 矛盾！故 $\deg_C(\mathcal{L}_C) > 0$，即 $(H \cdot C) > 0$。 $\square$

> **引理 2.5.7（$\mathrm{H}^2$ 消没界与大倍数除子的渐近有效性）.** 设 $H$ 为光滑射影曲面 $X$ 上的丰沛除子。
> 1. 令 $n_0 = (K_X \cdot H)$，则对任意满足 $(D \cdot H) > n_0$ 的除子 $D$，必有 $\dim_k \mathrm{H}^2(X, \mathcal{O}_X(D)) = 0$。
> 2. 若除子 $D$ 满足 $(D \cdot H) > 0$ 且 $D^2 > 0$，则当正整数 $n \gg 0$ 时必有 $\ell(nD) > 0$（即 $nD$ 线性等价于有效除子）。

**证明.** (1) 由 Serre 对偶，$\dim_k \mathrm{H}^2(X, \mathcal{O}_X(D)) = \ell(K_X - D)$。若 $\ell(K_X - D) > 0$，则 $K_X - D$ 等价于有效除子，若非零则由定理 2.5.6 知 $((K_X - D) \cdot H) > 0$，若为零则 $((K_X - D) \cdot H) = 0$；无论如何均有 $(D \cdot H) \le (K_X \cdot H) = n_0$。取逆否命题即知当 $(D \cdot H) > n_0$ 时 $\ell(K_X - D) = 0$。

(2) 对 $nD$ 应用曲面 Riemann–Roch 定理：

$$
\ell(nD) - \dim_k \mathrm{H}^1(X, \mathcal{O}_X(nD)) + \ell(K_X - nD) = \frac{1}{2}n^2 D^2 - \frac{1}{2}n(D \cdot K_X) + \chi(\mathcal{O}_X).
$$

因 $(D \cdot H) > 0$，当 $n \gg 0$ 时 $(nD \cdot H) > n_0$，故 $\ell(K_X - nD) = 0$；结合 $\dim_k \mathrm{H}^1 \ge 0$ 得下界 $\ell(nD) \ge \frac{1}{2}D^2 n^2 - \frac{1}{2}(D \cdot K_X)n + \chi(\mathcal{O}_X)$。因首项系数 $\frac{1}{2}D^2 > 0$，当 $n \to \infty$ 时右侧趋于 $+\infty$，故对 $n \gg 0$ 有 $\ell(nD) > 0$。 $\square$

> **定义 2.5.8（数值等价与 Néron–Severi 群）.** 若除子 $D$ 对曲面上一切除子 $E$ 均满足 $(D \cdot E) = 0$，则称 $D$ **数值等价于零**，记作 $D \equiv 0$。商群 $\operatorname{Num}(X) = \operatorname{Pic}(X)/\!\equiv$ 是有限生成自由阿贝尔群。

> **定理 2.5.9（Hodge 指标定理）.** 设 $H$ 是光滑射影曲面 $X$ 上的丰沛除子。若除子 $D$ 满足正交条件 $(D \cdot H) = 0$，则：
> 1. $D^2 \le 0$；
> 2. 若进一步 $D \not\equiv 0$，则严格有 $D^2 < 0$。

**证明.** **第一步（证 $D^2 \le 0$）**：反证，假设 $D^2 > 0$。取充分大的 $n \gg 0$ 使 $H' = D + nH$ 仍为丰沛除子，则 $(D \cdot H') = D^2 + n(D \cdot H) = D^2 > 0$。对丰沛除子 $H'$ 与 $D$ 应用引理 2.5.7(2)，存在 $m \gg 0$ 使 $mD$ 线性等价于非零有效除子 $E > 0$。再由定理 2.5.6 得 $m(D \cdot H) = (E \cdot H) > 0$，与 $(D \cdot H) = 0$ 矛盾！故 $D^2 \le 0$。

**第二步（证 $D \not\equiv 0 \implies D^2 < 0$）**：反证，设 $D^2 = 0$ 而 $D \not\equiv 0$，则存在除子 $E$ 使 $(D \cdot E) \neq 0$。构造正交化除子

$$
E' = (H^2)E - (E \cdot H)H,
$$

易见 $(E' \cdot H) = 0$，且因 $H$ 丰沛有 $H^2 > 0$，故 $(D \cdot E') = (H^2)(D \cdot E) \neq 0$。现对整数 $n$ 考虑 $D_n = nD + E'$：它满足 $(D_n \cdot H) = 0$，而自交数为

$$
D_n^2 = n^2 D^2 + 2n(D \cdot E') + (E')^2 = 2n(D \cdot E') + (E')^2.
$$

因一次项系数 $2(D \cdot E') \neq 0$，取符号适当且 $|n|$ 充分大的整数 $n$ 即可使 $D_n^2 > 0$，与第一步结论矛盾！故必有 $D^2 < 0$。 $\square$

> **定理 2.5.10（Nakai–Moishezon 判别法）.** 光滑射影曲面 $X$ 上的除子 $D$ 是丰沛的，当且仅当 $D^2 > 0$ 且对 $X$ 上一切不可约曲线 $C$ 均有 $(D \cdot C) > 0$。（参见 Hartshorne, *Algebraic Geometry*, Theorem V.1.10。）

---

### 2.6 Weil 猜想的第一部分：有理性与函数方程

设 $k = \mathbb{F}_q$ 为含 $q$ 个元素的有限域，$X$ 为 $k$ 上亏格为 $g$ 的光滑射影几何不可约曲线。约定：

1. 闭点 $x \in |X|$ 的度数为 $\deg(x) = [\kappa(x) : k]$；
2. 有效 Weil 除子 $D = \sum_{x \in |X|} n_x x\ (n_x \ge 0)$ 的度数为 $\deg(D) = \sum n_x \deg(x)$；
3. 记 $k_s = \mathbb{F}_{q^s}$，并定义三个非负整数计数序列：
   $$
   \begin{aligned}
   A_s &= \#\{ D \in \operatorname{Div}^+(X) \mid \deg(D) = s \} &&(\text{度数为 } s \text{ 的有效除子数}), \\
   M_s &= \#\{ x \in |X| \mid \deg(x) = s \} &&(\text{度数为 } s \text{ 的闭点数}), \\
   N_s &= \#X(k_s) &&(k_s\text{-有理点个数}).
   \end{aligned}
   $$

> **定理 2.6.1（局部 Zeta 函数的三种等价表达式）.** 对于有限域 $k$ 上的曲线 $X$，以下三个形式幂级数在 $\mathbb{Q}[[t]]$ 中恒等，统称为 $X$ 的**局部 Zeta 函数** $Z(X, t)$：
> $$
> \sum_{s=0}^\infty A_s t^s = \prod_{s=1}^\infty (1 - t^s)^{-M_s} = \exp \left( \sum_{s=1}^\infty \frac{N_s}{s} t^s \right).
> $$

**证明.** **第一个等号**：有效除子幺半群 $\operatorname{Div}^+(X)$ 以闭点集 $|X|$ 为自由生成元，利用唯一分解将求和化为遍历闭点的 Euler 乘积：

$$
\sum_{s=0}^\infty A_s t^s = \sum_{D \in \operatorname{Div}^+(X)} t^{\deg(D)} = \prod_{x \in |X|} \left( \sum_{n=0}^\infty t^{n\deg(x)} \right) = \prod_{x \in |X|} (1 - t^{\deg(x)})^{-1} = \prod_{s=1}^\infty (1 - t^s)^{-M_s}.
$$

**第二个等号**：由命题 2.1.9，给出一个 $k_s$-有理点等价于给出闭点 $x \in |X|$ 及 $k$-嵌入 $\kappa(x) \hookrightarrow k_s$。该嵌入存在当且仅当 $d = \deg(x) \mid s$，且存在时由有限域 Galois 理论恰有 $d = \#\operatorname{Gal}(\kappa(x)/k)$ 个共轭嵌入，故有闭点分解公式：

$$
N_s = \sum_{d \mid s} d M_d.
$$

对中间的无穷乘积取形式对数并令 $s = dk$ 重排求和：

$$
\log \left( \prod_{d=1}^\infty (1 - t^d)^{-M_d} \right) = -\sum_{d=1}^\infty M_d \log(1 - t^d) = \sum_{d=1}^\infty \sum_{k=1}^\infty M_d \frac{t^{dk}}{k} = \sum_{s=1}^\infty \frac{1}{s} \left( \sum_{d \mid s} d M_d \right) t^s = \sum_{s=1}^\infty \frac{N_s}{s} t^s.
$$

两边取形式指数 $\exp$ 即证。 $\square$

> **定理 2.6.2（有限域上完备线性系的大小与类数有限性）.**
> 1. 设 $D \in \operatorname{Div}(X)$ 满足 $\ell(D) > 0$，则完备线性系 $|D|$ 的元素个数为
>    $$
>    \#|D| = \frac{q^{\ell(D)} - 1}{q - 1}.
>    $$
> 2. 对任意整数 $d$，度数为 $d$ 的除子类集 $\operatorname{Pic}^d(X)$ 为有限集；特别地，$\operatorname{Pic}^0(X)$ 是有限阿贝尔群，其阶数 $h := \#\operatorname{Pic}^0(X)$ 称为曲线 $X$ 的**类数**。

**证明.** (1) 因 $X$ 几何不可约，$\Gamma(X, \mathcal{O}_X^\times) = k^\times$（阶为 $q-1$），且自由作用在 $\ell(D)$ 维 $\mathbb{F}_q$-向量空间 $\Gamma(X, \mathcal{O}_X(D))$ 的 $q^{\ell(D)} - 1$ 个非零截面上。由定义 2.2.5 知 $\#\!|D| = (q^{\ell(D)} - 1)/(q - 1)$。

(2) 先证对任意 $d \ge 0$，度数为 $d$ 的有效除子集 $\operatorname{Div}^d_+(X)$ 有限：因 $X \hookrightarrow \mathbb{P}^n_k$ 闭浸入，任何满足 $\deg(x) = r \le d$ 的闭点均对应有限集 $\mathbb{P}^n(\mathbb{F}_{q^r})$ 中的点，故度数 $\le d$ 的闭点仅有有限个，其度数为 $d$ 的非负整系数线性组合亦仅有有限个。

当 $d \ge 2g$ 时，对任意 $[D] \in \operatorname{Pic}^d(X)$ 有 $\deg(K - D) = 2g - 2 - d < 0$，由引理 2.4.1 知 $\ell(K - D) = 0$，再由 Riemann–Roch 定理得 $\ell(D) = d + 1 - g \ge g + 1 \ge 1$，即 $|D| \neq \emptyset$。因此自然映射 $\operatorname{Div}^d_+(X) \twoheadrightarrow \operatorname{Pic}^d(X)$ 是满射，故 $\operatorname{Pic}^d(X)$ 有限。对一般整数 $r$，固定一个正度数除子平移同构 $\operatorname{Pic}^r(X) \xrightarrow{\sim} \operatorname{Pic}^{d}(X)$（或注意到任意非空 $\operatorname{Pic}^r(X)$ 均为 $\operatorname{Pic}^0(X)$ 的陪集），即知每个 $\operatorname{Pic}^r(X)$ 均有限，特别地 $h = \#\operatorname{Pic}^0(X) < \infty$。 $\square$

> **引理 2.6.3（度数为 $1$ 的除子的存在性）.** 设 $m$ 为 $X$ 上所有闭点度数的最大公约数（即除子度数群 $\deg(\operatorname{Div}(X)) = m\mathbb{Z}$ 的正生成元），则 $m = 1$。

**证明.** 注意当 $m \nmid s$ 时 $A_s = 0$；当 $m \mid s$ 且 $s > 2g - 2$ 时，$\operatorname{Pic}^s(X)$ 非空从而恰有 $h$ 个除子类，每类满足 $\ell(D) = s - g + 1$，故

$$
A_s = h \frac{q^{s-g+1} - 1}{q - 1}.
$$

将 $Z(X, t) = \sum_{r=0}^\infty A_{rm} t^{rm}$ 拆为 $rm \le 2g-2$ 的有限多项式与 $rm > 2g-2$ 的两个等比级数之差：

$$
Z(X, t) = \sum_{rm \le 2g-2} A_{rm} t^{rm} + \frac{h}{q-1}\left( \frac{q^{r_0 m - g + 1} t^{r_0 m}}{1 - q^m t^m} - \frac{t^{r_0 m}}{1 - t^m} \right),
$$

其中 $r_0$ 为使 $r_0 m > 2g-2$ 的最小非负整数。可见作为复亚纯函数，$Z(X, t)$ 在 $t = 1$ 处恰有**一阶极点**。令 $f(u) = \prod_{s=1}^\infty (1 - u^s)^{-M_{ms}}$，则 $Z(X, t) = f(t^m)$，故 $f(u)$ 在 $u = 1$ 处亦有一阶极点。

现作基域扩张 $k_m = \mathbb{F}_{q^m}$，考虑几何不可约曲线 $X_{k_m} = X \times_k k_m$。因 $X$ 的每个闭点 $x$ 的度数均为 $m$ 的倍数，有限域 $\kappa(x)$ 必包含子域 $k_m$，故 $x$ 在 $X_{k_m}$ 上分裂为 $m$ 个关于 $k_m$ 度数为 $[\kappa(x):k]/m$ 的闭点，即 $X_{k_m}$ 上度数为 $s$ 的闭点数满足 $M_s^* = m M_{ms}$。代入 Euler 乘积得：

$$
Z(X_{k_m}, u) = \prod_{s=1}^\infty (1 - u^s)^{-m M_{ms}} = f(u)^m.
$$

对 $k_m$ 上的光滑射影几何不可约曲线 $X_{k_m}$ 应用前述同一级数计算，知 $Z(X_{k_m}, u)$ 在 $u = 1$ 处亦必为**一阶极点**；但 $f(u)^m$ 在 $u = 1$ 处具有 **$m$ 阶极点**。比较极点阶数即得 $m = 1$。 $\square$

> **定理 2.6.4（Zeta 函数的有理性）.** 有限域 $\mathbb{F}_q$ 上亏格为 $g$ 的光滑射影几何不可约曲线 $X$ 的局部 Zeta 函数可表示为：
> $$
> Z(X, t) = \frac{P(t)}{(1 - t)(1 - qt)},
> $$
> 其中 $P(t) \in \mathbb{Z}[t]$ 满足 $P(0) = 1$，$\deg P(t) = 2g$，且最高次项为 $q^g t^{2g}$。因此 $P(t) = \prod_{i=1}^{2g}(1 - \alpha_i t)$，其中所有 $\alpha_i$ 均为代数整数。

**证明.** 当 $g = 0$ 时，因 $m = 1$，对所有 $s \ge 0$ 均有 $\ell(D) = s + 1$，$A_s = h\frac{q^{s+1}-1}{q-1}$。取 $s = 0$ 知 $h = A_0 = 1$，求和即得 $Z(X, t) = \frac{1}{(1-t)(1-qt)}$，$P(t) = 1$ 满足全部断言。

当 $g \ge 1$ 时，由 $m = 1$ 知对一切 $s \in \mathbb{Z}$ 均有 $\#\operatorname{Pic}^s(X) = h$。定义渐近主项 $A_s^* = \frac{h}{q-1}(q^{s-g+1} - 1)$，当 $s > 2g-2$ 时恒有 $A_s = A_s^*$。于是

$$
Z(X, t) = \sum_{s=0}^{2g-2} (A_s - A_s^*) t^s + \sum_{s=0}^\infty A_s^* t^s = Q(t) + \frac{h}{q-1}\left( \frac{q^{1-g}}{1 - qt} - \frac{1}{1 - t} \right),
$$

其中 $Q(t) = \sum_{s=0}^{2g-2}(A_s - A_s^*)t^s$ 为次数 $\le 2g-2$ 的多项式。通分后知 $Z(X, t) = \frac{P(t)}{(1-t)(1-qt)}$；又因幂级数 $\sum_{s \ge 0} A_s t^s \in \mathbb{Z}[[t]]$ 且 $A_0 = 1$，故 $P(t) = (1-t)(1-qt)Z(X,t) \in \mathbb{Z}[t]$ 且 $P(0) = 1$。

为确定最高次项，考察 $s = 2g-2$：在 $\operatorname{Pic}^{2g-2}(X)$ 的 $h$ 个除子类中，典范类 $[K]$ 满足 $\ell(K) = g$；其余 $h - 1$ 个类 $[D] \neq [K]$ 满足 $\deg(K - D) = 0$ 且 $K - D \nsim 0$，由引理 2.4.1 知 $\ell(K - D) = 0$，从而 $\ell(D) = g - 1$。相加得：

$$
A_{2g-2} = \frac{q^g - 1}{q - 1} + (h - 1)\frac{q^{g-1} - 1}{q - 1} = A_{2g-2}^* + q^{g-1},
$$

故 $Q(t)$ 的最高次项恰为 $q^{g-1} t^{2g-2}$。代回 $P(t) = Q(t)(1-t)(1-qt) + \text{低次项}$，其最高次项为 $q^{g-1} t^{2g-2} \cdot (-t)(-qt) = q^g t^{2g}$，即 $\deg P = 2g$。因首一多项式 $t^{2g} P(1/t) = \prod_{i=1}^{2g}(t - \alpha_i) \in \mathbb{Z}[t]$，所有 $\alpha_i$ 均为代数整数。 $\square$

> **命题 2.6.5（Zeta 函数的函数方程）.** 设 $X$ 是 $\mathbb{F}_q$ 上亏格为 $g$ 的光滑射影几何不可约曲线，则：
> $$
> Z\left(X, \frac{1}{qt}\right) = q^{1-g} t^{2-2g} Z(X, t).
> $$

**证明.** 对每个整数 $d$，记 $L_d = \sum_{[C] \in \operatorname{Pic}^d(X)} q^{\ell(C)}$。对任意 $0 \le d \le 2g-2$，$A_d = \frac{1}{q-1}(L_d - h)$，由此可将 $Z(X, t)$ 整理为：

$$
Z(X, t) = \frac{1}{q - 1}\left( \sum_{d=0}^{2g-2} L_d t^d + \frac{h q^g t^{2g-1}}{1 - qt} - \frac{h}{1 - t} \right).
$$

在 $\operatorname{Pic}(X)$ 中，对偶映射 $[C] \mapsto [K - C]$ 给出 $\operatorname{Pic}^d(X) \leftrightarrow \operatorname{Pic}^{2g-2-d}(X)$ 的双射；由 Riemann–Roch 公式 $\ell(K - C) = \ell(C) - d - 1 + g$ 得对称恒等式：

$$
L_{2g-2-d} = \sum_{[C] \in \operatorname{Pic}^d(X)} q^{\ell(K-C)} = q^{g-1-d} L_d.
$$

将 $t$ 换为 $\frac{1}{qt}$，通过指标代换 $k = 2g - 2 - d$ 处理有限和：

$$
\sum_{d=0}^{2g-2} L_d (qt)^{-d} = \sum_{k=0}^{2g-2} L_{2g-2-k} (qt)^{k+2-2g} = \sum_{k=0}^{2g-2} q^{g-1-k} L_k q^{k+2-2g} t^{2-2g+k} = q^{1-g} t^{2-2g} \sum_{k=0}^{2g-2} L_k t^k.
$$

同时尾部的两个分式项在 $t \mapsto (qt)^{-1}$ 下恰好互换并提出同一因子：

$$
\frac{h q^g (qt)^{1-2g}}{1 - t^{-1}} = -q^{1-g} t^{2-2g} \frac{h}{1 - t}, \qquad -\frac{h}{1 - (qt)^{-1}} = q^{1-g} t^{2-2g} \frac{h q^g t^{2g-1}}{1 - qt}.
$$

三项相加即得 $Z(X, \frac{1}{qt}) = q^{1-g} t^{2-2g} Z(X, t)$。 $\square$

---

### 2.7 Weil 猜想的第二部分：相交数与 Riemann 假设

#### 2.7.1 关于根的分布的解析引理

> **引理 2.7.1（Dirichlet 相位逼近与复数幂和下界）.**
> 1. 设 $\lambda_1, \dots, \lambda_r \in \mathbb{C}$ 满足 $|\lambda_j| = 1$。则对任意 $\epsilon > 0$，存在无穷多个正整数 $m$ 使得对所有 $1 \le j \le r$ 均有 $\operatorname{Re}(\lambda_j^m) > 1 - \epsilon$。
> 2. 设 $\alpha_1, \dots, \alpha_t$ 为非零复数，则存在无穷多个正整数 $m$ 使得
>    $$
>    \left| \sum_{j=1}^t \alpha_j^m \right| \ge \max_{1 \le j \le t} |\alpha_j|^m.
>    $$

**证明.** (1) 写 $\lambda_j = e^{2\pi i \theta_j}\ (\theta_j \in \mathbb{R})$。由 Dirichlet 同时逼近定理，环面 $(\mathbb{R}/\mathbb{Z})^r$ 上的轨道 $(\{m\theta_1\}, \dots, \{m\theta_r\})_{m \ge 1}$ 以原点 $(0, \dots, 0)$ 为聚点，故对充分小的 $\delta > 0$（使 $\cos(2\pi\delta) > 1 - \epsilon$），有无穷多个正整数 $m$ 满足 $\operatorname{Re}(\lambda_j^m) = \cos(2\pi m\theta_j) > 1 - \epsilon$。

(2) 不妨按模长降序排列 $|\alpha_1| = \cdots = |\alpha_r| > |\alpha_{r+1}| \ge \cdots \ge |\alpha_t|$，记 $A = |\alpha_1|$，$\lambda_j = \alpha_j/A$。对 $1 \le j \le r$ 有 $|\lambda_j| = 1$，对 $j > r$ 有 $|\lambda_j| < 1$。取 $0 < \epsilon < \frac{1}{2r}$，由 (1) 存在无穷多个 $m$ 使 $\sum_{j=1}^r \operatorname{Re}(\lambda_j^m) > r(1 - \epsilon)$；而当 $m \to \infty$ 时 $\sum_{j=r+1}^t \operatorname{Re}(\lambda_j^m) \to 0$。故对其中充分大的无穷多个 $m$，有

$$
\frac{1}{A^m}\left|\sum_{j=1}^t \alpha_j^m\right| \ge \operatorname{Re}\left(\frac{1}{A^m}\sum_{j=1}^t \alpha_j^m\right) \ge r(1 - \epsilon) - o(1) \ge 1,
$$

两边同乘 $A^m$ 即得结论。 $\square$

> **命题 2.7.2（Riemann 假设与有理点渐近界的等价性）.** 设 $Z(X, t) = \frac{\prod_{i=1}^{2g}(1 - \alpha_i t)}{(1-t)(1-qt)}$，则以下两条等价：
> 1. 对所有 $i = 1, \dots, 2g$，均有 $|\alpha_i| = \sqrt{q}$；
> 2. 存在常数 $c > 0$，使得对一切整数 $s \ge 1$ 均有 $|N_s - q^s - 1| \le c \cdot q^{s/2}$。

**证明.** 对 $Z(X, t) = \exp\bigl(\sum_{s=1}^\infty \frac{N_s}{s}t^s\bigr)$ 两边取形式对数并比较 $t^s$ 的系数，立得 Weil 点数迹公式：

$$
N_s = q^s + 1 - \sum_{i=1}^{2g} \alpha_i^s.
$$

若 (1) 成立，由三角不等式得 $|N_s - q^s - 1| \le \sum_{i=1}^{2g} |\alpha_i|^s = 2g \cdot q^{s/2}$，取 $c = 2g$ 即得 (2)。

反之若 (2) 成立，设 $A = \max_i |\alpha_i|$。由引理 2.7.1(2)，存在无穷多个正整数 $s$ 使得 $A^s \le \bigl|\sum_{i=1}^{2g} \alpha_i^s\bigr| \le c \cdot q^{s/2}$，即 $A \le c^{1/s} q^{1/2}$；令 $s \to \infty$ 得 $\max_i |\alpha_i| \le \sqrt{q}$。另一方面，由定理 2.6.4 知 $P(t)$ 最高次项系数为 $q^g$，故 $\prod_{i=1}^{2g} |\alpha_i| = q^g = (\sqrt{q})^{2g}$。因每个因子均 $\le \sqrt{q}$，若有任何一个严格小于 $\sqrt{q}$ 则乘积严格小于 $q^g$，矛盾！故对所有 $i$ 必有 $|\alpha_i| = \sqrt{q}$。 $\square$

#### 2.7.2 Frobenius 图与对角线的横截相交

设 $k = \mathbb{F}_q$，$\bar{k} = \overline{\mathbb{F}}_q$，记基变换曲线 $\bar{X} = X \times_k \bar{k}$ 及乘积曲面 $S = \bar{X} \times_{\bar{k}} \bar{X}$。设 $F_X: X \to X$ 为绝对 Frobenius 态射（环层上 $a \mapsto a^q$），其 $s$ 次迭代在 $\bar{k}$ 上的基变换记为相对 Frobenius 态射 $F^s = F_X^s \times_k \operatorname{id}_{\bar{k}}: \bar{X} \to \bar{X}$。记对角线闭子概形为 $\Delta \subset S$，Frobenius 图闭子概形为 $\Gamma_{F^s} \subset S$，其概形论交集为纤维积 $Z = \Gamma_{F^s} \times_S \Delta$。

> **引理 2.7.3（$k_s$-有理点与交点概形闭点的双射）.** 有理点集 $X(k_s) = \operatorname{Hom}_k(\operatorname{Spec} k_s, X)$ 与相交概形的几何点集 $Z(\bar{k}) = \operatorname{Hom}_{\bar{k}}(\operatorname{Spec} \bar{k}, Z)$ 之间存在典范双射。

**证明.** 给定 $z \in \operatorname{Hom}_{\bar{k}}(\operatorname{Spec} \bar{k}, Z)$，由纤维积泛性质，$z$ 唯一等价于给出态射对 $u: \operatorname{Spec}\bar{k} \to \Gamma_{F^s}$ 与 $v: \operatorname{Spec}\bar{k} \to \Delta$ 使得下列交换图成立：

<div class="comm-diagram"><svg viewBox="0 0 540 245" width="520" height="236" xmlns="http://www.w3.org/2000/svg"><defs><marker id="arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="currentColor"/></marker></defs><g font-family="'Crimson Pro', 'Times New Roman', serif" font-size="15.5" fill="currentColor"><text x="20" y="34">Spec <tspan font-style="italic">k&#772;</tspan></text><text x="155" y="102"><tspan font-style="italic">Z</tspan> = &#915;<tspan font-size="11" baseline-shift="sub" font-style="italic">F<tspan font-size="9" baseline-shift="super">s</tspan></tspan> &#215;<tspan font-size="11" baseline-shift="sub" font-style="italic">S</tspan> &#916;</text><text x="342" y="102" font-style="italic">&#916;</text><text x="182" y="172">&#915;<tspan font-size="11" baseline-shift="sub" font-style="italic">F<tspan font-size="9" baseline-shift="super">s</tspan></tspan></text><text x="315" y="172"><tspan font-style="italic">S</tspan> = <tspan font-style="italic">X&#772;</tspan> &#215;<tspan font-size="11" baseline-shift="sub" font-style="italic">k&#772;</tspan> <tspan font-style="italic">X&#772;</tspan></text><text x="468" y="172" font-style="italic">X&#772;</text><text x="342" y="232" font-style="italic">X&#772;</text><text x="454" y="232">Spec <tspan font-style="italic">k&#772;</tspan></text><g stroke="currentColor" stroke-width="1.15" fill="none"><line x1="74" y1="38" x2="152" y2="86" marker-end="url(#arr1)"/><path d="M 52 44 Q 95 135 174 164" marker-end="url(#arr1)"/><path d="M 80 28 Q 225 32 334 88" marker-end="url(#arr1)"/><line x1="258" y1="97" x2="332" y2="97" marker-end="url(#arr1)"/><line x1="196" y1="112" x2="196" y2="152" marker-end="url(#arr1)"/><line x1="350" y1="110" x2="350" y2="152" marker-end="url(#arr1)"/><line x1="216" y1="167" x2="306" y2="167" marker-end="url(#arr1)"/><line x1="406" y1="167" x2="458" y2="167" marker-end="url(#arr1)"/><line x1="350" y1="182" x2="350" y2="214" marker-end="url(#arr1)"/><line x1="475" y1="182" x2="475" y2="214" marker-end="url(#arr1)"/><line x1="364" y1="227" x2="446" y2="227" marker-end="url(#arr1)"/></g><g font-size="13.5" font-style="italic"><text x="116" y="58">z</text><text x="98" y="132">u</text><text x="225" y="48">v</text><text x="357" y="136">&#948;</text><text x="256" y="161">&#947;</text><text x="428" y="160">p<tspan font-size="10" baseline-shift="sub" font-style="normal">2</tspan></text><text x="331" y="202">p<tspan font-size="10" baseline-shift="sub" font-style="normal">1</tspan></text></g></g></svg></div>

由两个投影 $p_1, p_2$ 检测 $\gamma \circ u = \delta \circ v$，因 $\gamma = (\operatorname{id}_{\bar{X}}, F^s)$ 且 $\delta = (\operatorname{id}_{\bar{X}}, \operatorname{id}_{\bar{X}})$，该条件等价于 $u = v$ 且 $F^s \circ u = v$，即给出一点 $x \in \operatorname{Hom}_{\bar{k}}(\operatorname{Spec}\bar{k}, \bar{X})$ 满足 $x = F^s \circ x$。

再由基变换 $\bar{X} = X \times_k \bar{k}$ 的伴随双射 $\operatorname{Hom}_{\bar{k}}(\operatorname{Spec}\bar{k}, \bar{X}) \simeq \operatorname{Hom}_k(\operatorname{Spec}\bar{k}, X)$（对应于下图）：

<div class="comm-diagram"><svg viewBox="0 0 420 185" width="400" height="176" xmlns="http://www.w3.org/2000/svg"><defs><marker id="arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="currentColor"/></marker></defs><g font-family="'Crimson Pro', 'Times New Roman', serif" font-size="15.5" fill="currentColor"><text x="24" y="34">Spec <tspan font-style="italic">k&#772;</tspan></text><text x="315" y="34">Spec <tspan font-style="italic">k&#772;</tspan></text><text x="178" y="96" font-style="italic">X&#772;</text><text x="178" y="160" font-style="italic">X</text><text x="315" y="160">Spec <tspan font-style="italic">k</tspan></text><g stroke="currentColor" stroke-width="1.15" fill="none"><line x1="82" y1="29" x2="306" y2="29" marker-end="url(#arr2)"/><line x1="76" y1="40" x2="168" y2="86" marker-end="url(#arr2)"/><path d="M 52 44 Q 95 128 168 154" stroke-dasharray="4 3" marker-end="url(#arr2)"/><line x1="196" y1="86" x2="306" y2="38" marker-end="url(#arr2)"/><line x1="184" y1="106" x2="184" y2="142" marker-end="url(#arr2)"/><line x1="336" y1="44" x2="336" y2="142" marker-end="url(#arr2)"/><line x1="198" y1="155" x2="306" y2="155" marker-end="url(#arr2)"/></g><g font-size="13.5" font-style="italic"><text x="190" y="22" font-style="normal">id</text><text x="126" y="58">x</text><text x="92" y="128">x<tspan font-size="10" baseline-shift="sub">X</tspan></text></g></g></svg></div>

将 $x = x_X \times_k \operatorname{id}_{\bar{k}}$ 与 $F^s = F_X^s \times_k \operatorname{id}_{\bar{k}}$ 代入 $x = F^s \circ x$，唯一性迫使 $k$-态射层面满足 $x_X = F_X^s \circ x_X$。取 $x_X$ 像点所在的仿射开邻域 $U = \operatorname{Spec} A$，对应的 $k$-代数同态 $\phi: A \to \bar{k}$ 对任意 $a \in A$ 满足 $\phi(a)^{q^s} = \phi(a)$。因 $\bar{k}$ 中满足 $z^{q^s} = z$ 的元素恰构成子域 $k_s = \mathbb{F}_{q^s}$，故 $\operatorname{Im}(\phi) \subseteq k_s$，$\phi$ 唯一分解为 $A \xrightarrow{\psi} k_s \hookrightarrow \bar{k}$，即给出唯一有理点 $P \in X(k_s)$。上述每一步均自然可逆，故双射成立。 $\square$

> **定理 2.7.4（横截相交定理）.** 在光滑乘积曲面 $S = \bar{X} \times_{\bar{k}} \bar{X}$ 上，$\Gamma_{F^s}$ 与 $\Delta$ 在每个交点 $P \in \Gamma_{F^s} \cap \Delta$ 处均严格横截相交，即局部相交重数为：
> $$
> i(P; \Gamma_{F^s}, \Delta) = \operatorname{length}_{\mathcal{O}_{S, P}} \left( \frac{\mathcal{O}_{S, P}}{\mathcal{I}_\Delta + \mathcal{I}_{\Gamma_{F^s}}} \right) = 1.
> $$
> 结合命题 2.5.4 与引理 2.7.3，立即得到 $(\Gamma_{F^s} \cdot \Delta) = \#Z(\bar{k}) = \#X(k_s) = N_s$。

**证明.** 设交点 $P = (x, x)$，记光滑曲线 $\bar{X}$ 在 $x$ 处的离散赋值局部环为 $A = \mathcal{O}_{\bar{X}, x}$，取其极大理想 $\mathfrak{m}_x$ 的局部一致化参数 $t \in A$（即 $\mathfrak{m}_x = (t)$）。在曲面局部环 $\mathcal{O}_{S, P}$（$A \otimes_{\bar{k}} A$ 的局部化）中，令 $u = t \otimes 1$，$v = 1 \otimes t$，由下文引理 2.7.6 知 $\mathfrak{m}_P = (u, v)$。

对角浸入诱导局部满同态 $\delta^\sharp: \mathcal{O}_{S, P} \to A,\ a \otimes b \mapsto ab$，因 $\delta^\sharp(u - v) = t - t = 0$，得局部定义理想 $\mathcal{I}_\Delta = (u - v)$。同理，图浸入 $\gamma = (\operatorname{id}_{\bar{X}}, F^s)$ 诱导满同态 $\gamma^\sharp: \mathcal{O}_{S, P} \to A$，满足 $\gamma^\sharp(u) = t$ 且 $\gamma^\sharp(v) = t^{q^s}$，故 $\gamma^\sharp(u^{q^s} - v) = 0$，局部定义理想为 $\mathcal{I}_{\Gamma_{F^s}} = (u^{q^s} - v)$。

考察 $f = u^{q^s} - v$ 与 $g = u - v$ 在点 $P$（$u = v = 0$，且特征 $p \mid q^s$）处的 Jacobi 矩阵：

$$
J(P) = \left.\begin{pmatrix} \dfrac{\partial f}{\partial u} & \dfrac{\partial f}{\partial v} \\[6pt] \dfrac{\partial g}{\partial u} & \dfrac{\partial g}{\partial v} \end{pmatrix}\right|_{P} = \left.\begin{pmatrix} q^s u^{q^s - 1} & -1 \\ 1 & -1 \end{pmatrix}\right|_{P} = \begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix},
$$

其行列式为 $1 \neq 0$，故 $f, g$ 生成整个极大理想 $\mathfrak{m}_P = (u, v)$，商环 $\mathcal{O}_{S,P}/(\mathcal{I}_{\Gamma_{F^s}} + \mathcal{I}_\Delta) = \mathcal{O}_{S,P}/\mathfrak{m}_P \cong \bar{k}$ 的长度为 $1$。 $\square$

#### 2.7.3 乘积曲面上的相交数计算

以下固定代数闭域 $k = \overline{\mathbb{F}}_q$，记光滑射影曲线为 $C$（亏格为 $g$），乘积曲面为 $S = C \times_k C$，两个投影为 $p_1, p_2: S \to C$。取闭点 $x, y \in C(k)$，记水平纤维 $l = C \times_k \{y\} = p_2^{-1}(y)$，垂直纤维 $m = \{x\} \times_k C = p_1^{-1}(x)$。

> **引理 2.7.5（法向层、可逆层拉回与常数态射性质）.**
> 1. 设 $D \subset X$ 为有效 Cartier 除子，则法向层满足 $\mathcal{N}_{D/X} \cong \mathcal{O}_X(D)|_D$；当 $X$ 为光滑曲面、$D$ 为非奇异曲线时，$D^2 = \deg_D(\mathcal{N}_{D/X})$。
> 2. 设 $f: X \to Y$ 的像不落在 Cartier 除子 $D$ 的支撑集中，则 $f^*(\mathcal{O}_Y(D)) \cong \mathcal{O}_X(f^*D)$。
> 3. 设 $g: L \to C$ 为映至闭点 $y \in C$ 的常数态射，则对 $C$ 上任意可逆层 $\mathscr{L}$ 均有 $g^*\mathscr{L} \cong \mathcal{O}_L$。

**证明.** (1) 余法层 $\mathcal{I}_D/\mathcal{I}_D^2 \cong \mathcal{I}_D \otimes_{\mathcal{O}_X} \mathcal{O}_D = \mathcal{O}_X(-D)|_D$，在 $\mathcal{O}_D$-模范畴取对偶即得 $\mathcal{N}_{D/X} := \mathcal{H}\!om_{\mathcal{O}_D}(\mathcal{I}_D/\mathcal{I}_D^2, \mathcal{O}_D) \cong \mathcal{O}_X(D)|_D$，结合引理 2.5.3 得 $D^2 = \deg_D(\mathcal{N}_{D/X})$。(2) 比较局部生成元 $g_i^{-1} \otimes 1$ 与 $f^\sharp(g_i)^{-1}$ 即得。(3) 将 $g$ 分解为 $L \xrightarrow{\pi} \operatorname{Spec}\kappa(y) \xrightarrow{i_y} C$，因域 $\kappa(y)$ 上一维向量空间 $i_y^*\mathscr{L} \cong \mathcal{O}_{\operatorname{Spec}\kappa(y)}$ 平凡，再经 $\pi^*$ 拉回即为 $\mathcal{O}_L$。 $\square$

> **引理 2.7.6（纤维交点与张量积局部参数）.**
> 1. 概形论交集 $l \cap m = l \times_S m \cong \operatorname{Spec} k$，仅含唯一既约闭点 $p = (x, y)$。
> 2. 若 $t_x \in \mathfrak{m}_x,\ t_y \in \mathfrak{m}_y$ 分别为曲线 $C$ 在 $x, y$ 处的局部参数，则曲面局部环 $\mathcal{O}_{S, p}$ 的极大理想恰由 $(t_x \otimes 1,\, 1 \otimes t_y)$ 生成。

**证明.** (1) 由纤维积结合律，$(C \times_k \{y\}) \times_{C \times_k C} (\{x\} \times_k C) \cong \{x\} \times_k \{y\} \cong \operatorname{Spec}(k \otimes_k k) \cong \operatorname{Spec} k$。

(2) 取仿射开邻域 $U = \operatorname{Spec} A \ni x$ 与 $V = \operatorname{Spec} B \ni y$，对应极大理想 $\mathfrak{m}_A, \mathfrak{m}_B$。在 $A \otimes_k B$ 中，点 $p = (x, y)$ 的投影条件 $p_1(p) = x,\ p_2(p) = y$ 迫使理想 $I = \mathfrak{m}_A \otimes_k B + A \otimes_k \mathfrak{m}_B \subseteq \mathfrak{m}_p$。而商环满足

$$
\frac{A \otimes_k B}{I} \cong \left(\frac{A}{\mathfrak{m}_A}\right) \otimes_k \left(\frac{B}{\mathfrak{m}_B}\right) \cong k \otimes_k k \cong k,
$$

故 $I$ 已是极大理想，必有 $\mathfrak{m}_p = I$。局部化到 $\mathcal{O}_{S,p}$ 后，由 $\mathfrak{m}_x = (t_x),\ \mathfrak{m}_y = (t_y)$ 知 $\mathfrak{m}_p = (t_x \otimes 1,\, 1 \otimes t_y)$。 $\square$

> **命题 2.7.7（乘积曲面上的基本相交数表）.** 在光滑乘积曲面 $S = C \times_k C$ 上，设 $\varphi: C \to C$ 为度数为 $d$ 的有限满射，$\Gamma_\varphi \subset S$ 为其图除子，$\Delta \subset S$ 为对角线除子。则有：
> 1. $l^2 = 0,\quad m^2 = 0,\quad (l \cdot m) = 1$；
> 2. $(l \cdot \Delta) = 1,\quad (m \cdot \Delta) = 1,\quad \Delta^2 = 2 - 2g$；
> 3. $(l \cdot \Gamma_\varphi) = d,\quad (m \cdot \Gamma_\varphi) = 1,\quad \Gamma_\varphi^2 = d(2 - 2g)$。

**证明.** **关于 (1)**：因 $\mathcal{O}_S(l) \cong p_2^*\mathcal{O}_C(y)$ 且复合 $p_2 \circ i_y: l \hookrightarrow S \to C$ 是映至 $y$ 的常数态射，由引理 2.7.5(3) 知 $\mathcal{O}_S(l)|_l \cong \mathcal{O}_l$，故 $l^2 = \deg_l(\mathcal{O}_l) = 0$；同理 $m^2 = 0$。又由引理 2.7.6，$l$ 与 $m$ 仅在 $p = (x, y)$ 交于一点且局部定义理想之和恰为 $\mathfrak{m}_p$，故 $(l \cdot m) = \operatorname{length}(\mathcal{O}_{S,p}/\mathfrak{m}_p) = 1$。

**关于 (2)**：对角闭浸入 $\delta: C \hookrightarrow S$ 满足 $p_2 \circ \delta = \operatorname{id}_C$，故 $(l \cdot \Delta) = \deg_C(\delta^* p_2^* \mathcal{O}_C(y)) = \deg_C(\mathcal{O}_C(y)) = 1$；同理 $(m \cdot \Delta) = 1$。对于对角线自交数，对角浸入的余法层典范同构于相对微分层 $\mathcal{I}_\Delta/\mathcal{I}_\Delta^2 \cong \Omega_{C/k} = \omega_C$（度数为 $2g - 2$），取对偶得法向层度数为 $\Delta^2 = \deg_C(\omega_C^\vee) = 2 - 2g$。

**关于 (3)**：图闭浸入 $\gamma = (\operatorname{id}_C, \varphi): C \hookrightarrow S$ 满足 $p_2 \circ \gamma = \varphi$ 与 $p_1 \circ \gamma = \operatorname{id}_C$。结合拉回度数公式（引理 2.3.6）得：

$$
(l \cdot \Gamma_\varphi) = \deg_C(\varphi^*\mathcal{O}_C(y)) = \deg(\varphi) \cdot 1 = d, \qquad (m \cdot \Gamma_\varphi) = \deg_C(\operatorname{id}_C^*\mathcal{O}_C(x)) = 1.
$$

最后计算 $\Gamma_\varphi^2$：乘积曲面典范层为 $\omega_S \cong p_1^*\omega_C \otimes p_2^*\omega_C$，因 $\deg_C(\omega_C) = 2g - 2$，在数值等价意义下有 $K_S \equiv (2g - 2)m + (2g - 2)l$。于是

$$
(\Gamma_\varphi \cdot K_S) = (2g - 2)\bigl((\Gamma_\varphi \cdot m) + (\Gamma_\varphi \cdot l)\bigr) = (2g - 2)(1 + d).
$$

因 $\Gamma_\varphi \cong C$ 亏格为 $g$，代入伴随公式 $2g - 2 = \Gamma_\varphi^2 + (\Gamma_\varphi \cdot K_S)$（定理 2.5.5(2)），立得 $\Gamma_\varphi^2 = (2g - 2) - (2g - 2)(1 + d) = d(2 - 2g)$。 $\square$

#### 2.7.4 Castelnuovo–Severi 不等式与 Riemann 假设

> **引理 2.7.8（Castelnuovo 不等式）.** 设 $D$ 是乘积曲面 $S = C \times_k C$ 上的任意除子，记 $d_1(D) = (D \cdot l)$，$d_2(D) = (D \cdot m)$。则：
> $$
> D^2 \le 2 d_1(D) d_2(D).
> $$

**证明.** 在 $\operatorname{Num}(S) \otimes \mathbb{Q}$ 中考虑由 $l, m, D$ 张成的子空间 $V$。在生成元 $\{l, m, D\}$ 下，相交矩阵为

$$
M = \begin{pmatrix} 0 & 1 & d_1(D) \\ 1 & 0 & d_2(D) \\ d_1(D) & d_2(D) & D^2 \end{pmatrix}, \qquad \det M = 2 d_1(D) d_2(D) - D^2.
$$

反证，假设 $\det M < 0$，则 $l, m, D$ 在 $\operatorname{Num}(S) \otimes \mathbb{Q}$ 中线性无关（$\dim V = 3$），且左上 $2 \times 2$ 子块 $\binom{0\ 1}{1\ 0}$ 的特征值为 $+1, -1$。若取 $V$ 的正交基 $\{E_1, E_2, E_3\}$，对角元乘积与 $\det M$ 同号从而严格为负，又因二次型不定（不全为负），故符号差必为 $(+, +, -)$，即 $V$ 中存在二维严格正定子空间 $W$。

另一方面，令 $H = l + m$。因 $H^2 = 2 > 0$ 且对任何不可约曲线均有正交数（由水平/垂直投影非同时退化，结合定理 2.5.10 Nakai–Moishezon 判别法），$H$ 是 $S$ 上的丰沛除子。线性泛函 $W \to \mathbb{Q},\ E \mapsto (E \cdot H)$ 从二维空间映入一维空间，核维数至少为 $1$；取核中非零有理向量通分清分母，即得非数值平凡整除子 $E \not\equiv 0$ 满足 $(E \cdot H) = 0$。但 $E \in W \setminus \{0\}$ 给出 $E^2 > 0$，而 Hodge 指标定理（定理 2.5.9）要求 $E^2 < 0$，矛盾！故 $\det M \ge 0$，即 $D^2 \le 2 d_1(D) d_2(D)$。 $\square$

> **定理 2.7.9（态射图的相交不等式与曲线上的 Riemann 假设）.**
> 1. 设 $\varphi: C \to C$ 为度数为 $d$ 的有限态射，则 $|(\Gamma_\varphi \cdot \Delta) - 1 - d| \le 2g\sqrt{d}$。
> 2. **曲线上的 Riemann 假设（Hasse–Weil 界）**：对定义在 $\mathbb{F}_q$ 上亏格为 $g$ 的光滑射影几何不可约曲线 $X$，其 $\mathbb{F}_{q^s}$-有理点个数 $N_s$ 满足
>    $$
>    |N_s - q^s - 1| \le 2g\, q^{s/2},
>    $$
>    等价地，$Z(X, t)$ 分子多项式 $\prod_{i=1}^{2g}(1 - \alpha_i t)$ 的所有倒数根均满足 $|\alpha_i| = \sqrt{q}$。

**证明.** (1) 在 $\operatorname{Num}(S) \otimes \mathbb{Q}$ 上定义对称双线性形式：

$$
[D, E] := d_1(D)d_2(E) + d_1(E)d_2(D) - (D \cdot E).
$$

由引理 2.7.8 知 $[D, D] = 2d_1(D)d_2(D) - D^2 \ge 0$，故 $[\,\cdot\,,\,\cdot\,]$ 半正定，满足 Cauchy–Schwarz 不等式 $|[D, E]| \le \sqrt{[D, D] \cdot [E, E]}$。取 $D = \Gamma_\varphi,\ E = \Delta$，代入命题 2.7.7 的全部相交数：

$$
\begin{aligned}
[\Delta, \Delta] &= 2(1)(1) - (2 - 2g) = 2g, \\
[\Gamma_\varphi, \Gamma_\varphi] &= 2(d)(1) - d(2 - 2g) = 2dg, \\
[\Gamma_\varphi, \Delta] &= d(1) + 1(1) - (\Gamma_\varphi \cdot \Delta) = d + 1 - (\Gamma_\varphi \cdot \Delta).
\end{aligned}
$$

代入 Cauchy–Schwarz 不等式即得 $|(\Gamma_\varphi \cdot \Delta) - 1 - d| \le \sqrt{2dg \cdot 2g} = 2g\sqrt{d}$。

(2) 对 $C = \bar{X}$ 取 $\varphi = F^s: \bar{X} \to \bar{X}$。因一维曲线上 $s$ 次 Frobenius 的函数域扩张次数为 $d = \deg(F^s) = q^s$，且由定理 2.7.4 知 $(\Gamma_{F^s} \cdot \Delta) = N_s$，代入 (1) 立即得到

$$
|N_s - q^s - 1| \le 2g\, q^{s/2}.
$$

再由命题 2.7.2，此不等式对一切 $s \ge 1$ 成立等价于 $|\alpha_i| = \sqrt{q}\ (\forall\, 1 \le i \le 2g)$。几何不可约曲线上的 Weil 猜想至此完全得证。 $\square$

---

### 2.8 非几何不可约曲线的推广

现在放宽“几何不可约”假设，仅设 $X$ 是有限域 $k = \mathbb{F}_q$ 上任意**不可约**的光滑射影一维概形。

> **命题 2.8.1（全局截面域与底域提升）.** 设 $X$ 为 $k = \mathbb{F}_q$ 上不可约光滑射影曲线，令 $k' = \Gamma(X, \mathcal{O}_X)$。则：
> 1. $k'$ 是 $k$ 的某个有限次域扩张 $k' \cong \mathbb{F}_{q^d}$（$d = [k':k]$），称为 $X$ 的**全局截面域**；结构态射自然分解为 $X \to \operatorname{Spec} k' \to \operatorname{Spec} k$，且 $X$ 作为 $k'$-曲线是**几何不可约**的。
> 2. 局部 Zeta 函数满足底域提升恒等式：
>    $$
>    Z(X/k, t) = Z(X/k', t^d).
>    $$

**证明.** (1) 因 $X$ 在 $k$ 上固有且为整概形，$k' = \Gamma(X, \mathcal{O}_X)$ 是有限维无零因子 $k$-代数，从而必为有限域 $k' \cong \mathbb{F}_{q^d}$。全局环同态 $k' \to \Gamma(X, \mathcal{O}_X)$ 给出结构分解 $X \to \operatorname{Spec} k' \to \operatorname{Spec} k$；将 $X$ 视为固有几何正则 $k'$-概形，此时 $\mathrm{H}^0(X, \mathcal{O}_X) = k'$，由引理 2.1.7 知 $X$ 在 $k'$ 上几何不可约。

(2) 对任意闭点 $x \in |X|$，剩余域包含关系 $k \subset k' \subset \kappa(x)$ 给出度数乘法公式 $\deg_k(x) = [\kappa(x):k'] \cdot [k':k] = d \cdot \deg_{k'}(x)$。代入 Euler 乘积：

$$
Z(X/k, t) = \prod_{x \in |X|} \bigl(1 - t^{d \cdot \deg_{k'}(x)}\bigr)^{-1} = \prod_{x \in |X|} \bigl(1 - (t^d)^{\deg_{k'}(x)}\bigr)^{-1} = Z(X/k', t^d). \qquad \square
$$

> **定理 2.8.2（任意不可约光滑射影曲线的 Weil 猜想）.** 设 $X$ 是 $k = \mathbb{F}_q$ 上不可约光滑射影曲线，全局截面域为 $k' = \mathbb{F}_{q^d}$，作为 $k'$-曲线的亏格为 $g$。则：
> 1. **有理性**：$Z(X/k, t) = \dfrac{P(t^d)}{(1 - t^d)(1 - (qt)^d)}$，其中 $P(u) \in \mathbb{Z}[u]$ 且 $\deg_u P = 2g$；
> 2. **函数方程**：$Z\left(X/k, \dfrac{1}{qt}\right) = q^{d(1-g)} t^{2d(1-g)} Z(X/k, t)$；
> 3. **Riemann 假设**：将分子 $P(t^d)$ 在 $\mathbb{C}[t]$ 中分解为 $\prod_{k=1}^{2dg}(1 - \alpha_k t)$，则所有特征值均满足 $|\alpha_k| = \sqrt{q}$。

**证明.** 令 $u = t^d,\ q' = q^d$，对几何不可约 $k'$-曲线 $X/k'$ 应用定理 2.6.4、命题 2.6.5 与定理 2.7.9：

(1) 由 $Z(X/k', u) = \frac{P(u)}{(1-u)(1-q'u)}$ 代入 $u = t^d, q' = q^d$ 即得有理表达式。

(2) $Z\bigl(X/k, \frac{1}{qt}\bigr) = Z\bigl(X/k', \frac{1}{q'u}\bigr) = (q')^{1-g} u^{2-2g} Z(X/k', u) = q^{d(1-g)} t^{2d(1-g)} Z(X/k, t)$。

(3) $P(u) = \prod_{i=1}^{2g}(1 - \gamma_i u)$ 的倒数根满足 $|\gamma_i| = \sqrt{q'} = q^{d/2}$。每个因子 $1 - \gamma_i t^d = \prod_{j=1}^d (1 - \alpha_{ij} t)$ 的根满足 $\alpha_{ij}^d = \gamma_i$，两边取模开 $d$ 次方即得 $|\alpha_{ij}| = (q^{d/2})^{1/d} = \sqrt{q}$。 $\square$

---

### 2.9 典型代数曲线算例

#### 2.9.1 射影直线 $X = \mathbb{P}^1_{\mathbb{F}_q}$

射影直线可分解为 $\mathbb{P}^1(\mathbb{F}_{q^n}) = \mathbb{A}^1(\mathbb{F}_{q^n}) \sqcup \{\infty\}$，故有理点数为 $N_n = q^n + 1$。代入指数定义：

$$
Z(\mathbb{P}^1, t) = \exp\left(\sum_{n=1}^\infty \frac{q^n + 1}{n} t^n\right) = \exp\bigl(-\ln(1 - qt) - \ln(1 - t)\bigr) = \frac{1}{(1 - t)(1 - qt)}.
$$

此处亏格 $g = 0$，Euler 示性数 $E = 2 - 2g = 2$，容易直接核验函数方程 $Z(\mathbb{P}^1, \frac{1}{qt}) = q t^2 Z(\mathbb{P}^1, t)$；分子 $P_1(t) = 1$（次数为 $0$），且 $P_0(t) = 1-t,\ P_1(t) = 1,\ P_2(t) = 1-qt$ 的次数 $(\beta_0, \beta_1, \beta_2) = (1, 0, 1)$ 恰与复射影直线 $\mathbb{CP}^1 \approx S^2$ 的 Betti 数一致。（又代数闭域上任何 $g=0$ 光滑射影曲线均同构于 $\mathbb{P}^1$，参见 Hartshorne, Example IV.3.3.1。）

#### 2.9.2 超奇异椭圆曲线 $E: y^2 = x^3 + x\ (q \equiv 3 \bmod 4)$

设有限域满足 $q \equiv 3 \pmod 4$，此时 $-1$ 是 $\mathbb{F}_q^\times$ 中的非平方剩余。对 $f(x) = x^3 + x$ 及任意 $x \in \mathbb{F}_q^\times$，因 $f(-x) = -f(x)$：若 $f(x) = 0$，则 $x^2 + 1 = 0$ 在 $q \equiv 3 \pmod 4$ 时无解，故对所有 $x \in \mathbb{F}_q^\times$ 均有 $f(x) \neq 0$，从而 $\{f(x), f(-x)\}$ 中恰有一个平方剩余、一个非平方剩余，每对 $\{x, -x\}$ 恰贡献 $2$ 个仿射有理点。总计 $\frac{q-1}{2}$ 对非零元素贡献 $q - 1$ 个点，加上原点 $(0, 0)$ 与无穷远点 $\mathcal{O}$，得：

$$
N_1 = (q - 1) + 1 + 1 = q + 1.
$$

因椭圆曲线亏格 $g = 1$，标准形 $Z(E/\mathbb{F}_q, t) = \frac{1 - at + qt^2}{(1-t)(1-qt)}$ 中 $a = q + 1 - N_1 = 0$，故

$$
Z(E/\mathbb{F}_q, t) = \frac{1 + qt^2}{(1 - t)(1 - qt)} = \frac{(1 - i\sqrt{q}\,t)(1 + i\sqrt{q}\,t)}{(1 - t)(1 - qt)}.
$$

Frobenius 特征值为 $\pm i\sqrt{q}$，模长 $|\pm i\sqrt{q}| = \sqrt{q}$ 严格满足 Riemann 假设；展开对数级数即得任意扩张域上的点数通项：

$$
N_s = q^s + 1 - \bigl((i\sqrt{q})^s + (-i\sqrt{q})^s\bigr) = \begin{cases} q^s + 1, & s \text{ 为奇数}, \\ q^{2k} + 1 - 2(-1)^k q^k, & s = 2k \text{ 为偶数}. \end{cases}
$$

#### 2.9.3 三次 Fermat 曲线 $x^3 + y^3 + z^3 = 0\ (q \equiv 1 \bmod 3)$

设 $q \equiv 1 \pmod 3$，取 $\mathbb{F}_q^\times$ 上阶为 $3$ 的乘法特征 $\chi$。利用三次幂解数特征和公式 $\#\{u \in \mathbb{F}_q \mid u^3 = a\} = \sum_{k=0}^2 \chi^k(a)$（参见 Ireland & Rosen, *A Classical Introduction to Modern Number Theory*），射影三次曲线 $X: x^3 + y^3 + z^3 = 0$ 在 $\mathbb{F}_q$ 上的有理点数由 Jacobi 和 $J(\chi^i, \chi^j) = \sum_{u \in \mathbb{F}_q} \chi^i(u)\chi^j(1-u)$ 给出：

$$
N_1 = q + 1 + J(\chi, \chi) + J(\chi^2, \chi^2) = q + 1 + \pi + \overline{\pi},
$$

其中 $\pi = J(\chi, \chi)$，$\overline{\pi} = J(\overline{\chi}, \overline{\chi})$，且经典 Gauss–Jacobi 和性质给出 $|\pi|^2 = \pi\overline{\pi} = q$。平面光滑三次曲线亏格为 $g = \frac{(3-1)(3-2)}{2} = 1$，故 $a = -(\pi + \overline{\pi})$，从而

$$
Z(X/\mathbb{F}_q, t) = \frac{1 + (\pi + \overline{\pi})t + qt^2}{(1 - t)(1 - qt)} = \frac{(1 + \pi t)(1 + \overline{\pi}t)}{(1 - t)(1 - qt)},
$$

特征值 $-\pi, -\overline{\pi}$ 满足 $|-\pi| = |-\overline{\pi}| = \sqrt{q}$，扩张域点数通项为 $N_s = q^s + 1 - \bigl((-\pi)^s + (-\overline{\pi})^s\bigr)$。

#### 2.9.4 非几何不可约曲线 $X = \mathbb{P}^1_{\mathbb{F}_{q^2}}$（视为 $\mathbb{F}_q$-概形）

将 $\mathbb{P}^1_{\mathbb{F}_{q^2}}$ 通过复合结构态射 $\mathbb{P}^1_{\mathbb{F}_{q^2}} \to \operatorname{Spec}\mathbb{F}_{q^2} \to \operatorname{Spec}\mathbb{F}_q$ 视为 $\mathbb{F}_q$-概形 $X$，则全局截面域为 $k' = \mathbb{F}_{q^2}$（$d = 2,\ g = 0$）。由纤维积泛性质：

$$
X(\mathbb{F}_{q^s}) = \mathbb{P}^1(\mathbb{F}_{q^s}) \times \operatorname{Hom}_{\mathbb{F}_q}(\mathbb{F}_{q^2}, \mathbb{F}_{q^s}),
$$

故当 $s$ 为奇数时 $\operatorname{Hom}_{\mathbb{F}_q}(\mathbb{F}_{q^2}, \mathbb{F}_{q^s}) = \emptyset \implies N_s = 0$；当 $s = 2m$ 为偶数时恰有 $2$ 个 $\mathbb{F}_q$-嵌入，故 $N_{2m} = 2(q^{2m} + 1)$。直接求和：

$$
\log Z(X/\mathbb{F}_q, t) = \sum_{m=1}^\infty \frac{2(q^{2m} + 1)}{2m} t^{2m} = -\ln(1 - q^2 t^2) - \ln(1 - t^2) \implies Z(X/\mathbb{F}_q, t) = \frac{1}{(1 - t^2)(1 - q^2 t^2)},
$$

与定理 2.8.2 中 $d = 2,\ g = 0$ 给出的有理形式及函数方程 $Z(X/\mathbb{F}_q, \frac{1}{qt}) = q^2 t^4 Z(X/\mathbb{F}_q, t)$ 完全吻合。

#### 2.9.5 带结点奇点的曲线 $Y^2 Z = X^2(X + 2Z)\ (\operatorname{char}\mathbb{F}_q \neq 2)$

考察仿射部分 $C: y^2 = x^2(x + 2)$，偏导数在原点 $(0, 0)$ 处同时为零，原点是唯一结点奇点，正规化为 $\mathbb{P}^1$（几何亏格为 $0$）。作有理参数化 $t = y/x \mapsto (x, y) = (t^2 - 2,\, t(t^2 - 2))$，它在 $\mathbb{A}^1 \setminus \{t^2 = 2\}$ 与 $C \setminus \{(0, 0)\}$ 之间建立双射。记 Legendre 符号 $\epsilon = \left(\frac{2}{q}\right) \in \{\pm 1\}$：

- 若 $\epsilon = +1$（$2$ 为平方剩余），$t = \pm\sqrt{2}$ 两个参数映至同一结点 $(0, 0)$，仿射点数为 $q - 2 + 1 = q - 1 = q - \epsilon$；
- 若 $\epsilon = -1$（$2$ 为非平方剩余），$t \in \mathbb{F}_q$ 给出 $q$ 个光滑点，外加孤立有理结点 $(0, 0)$，仿射点数为 $q + 1 = q - \epsilon$。

计入无穷远唯一光滑点 $[0:1:0]$，在 $\mathbb{F}_{q^s}$ 上有 $N_s = q^s + 1 - \epsilon^s$，从而局部 Zeta 函数为：

$$
Z(X, t) = \exp\left(\sum_{s=1}^\infty \frac{q^s + 1 - \epsilon^s}{s} t^s\right) = \frac{1 - \epsilon t}{(1 - t)(1 - qt)}.
$$

对比光滑情形可见：**有理性**依然保持（Dwork 定理对任意代数簇成立）；但因奇点存在，分子出现了额外一次因子 $1 - \epsilon t$，其倒数根 $|\epsilon| = 1 = q^0 \neq \sqrt{q}$，说明光滑性假设对经典纯权重 Riemann 假设不可或缺（在 Deligne 的 *Weil II* 框架中，这对应于混合上同调权重的退化）。

---

## 3. 工作展望

以本文建立的代数曲线框架为起点，后续可沿以下四个方向进一步延伸：

- **带奇点的完备曲线**：利用正规化态射 $\pi: \tilde{X} \to X$ 比较光滑正规化曲线 $\tilde{X}$ 与奇异曲线 $X$ 在有限个奇点纤维上的闭点分裂行为，可给出任意奇异完备曲线局部 $\zeta$-函数的精确修正因子。
- **非完备开曲线**：剔除有限个闭点后的仿射曲线丧失了通常形式的 Serre 对偶定理，其点数与紧支集 étale 上同调 $\mathrm{H}^i_c(U_{\bar{k}}, \mathbb{Q}_\ell)$ 相联系。
- **高维射影代数簇**：高维簇不再能仅靠除子与乘积曲面相交数处理，需转向 Grothendieck 的 étale 上同调、Lefschetz 迹公式与 Deligne 的混合权理论。
- **高余维相交理论**：从曲面上的余维 $1$ 除子相交推广至一般光滑簇上任意余维代数循环的 Chow 环 $A^*(X)$ 与相交配对（Fulton 相交理论）。

## 主要参考文献

1. A. Weil, *Numbers of solutions of equations in finite fields*, Bull. Amer. Math. Soc. **55** (1949), 497–508.
2. A. Weil, *Sur les courbes algébriques et les variétés qui s'en déduisent*, Hermann, Paris, 1948.
3. R. Hartshorne, *Algebraic Geometry*, Graduate Texts in Mathematics **52**, Springer, 1977.
4. U. Görtz, T. Wedhorn, *Algebraic Geometry I: Schemes*, Vieweg+Teubner / Springer, 2010.
5. L. Fu, *Etale Cohomology Theory*, Nankai Tracts in Mathematics **13**, World Scientific, 2011.
6. K. Ireland, M. Rosen, *A Classical Introduction to Modern Number Theory*, 2nd ed., Springer, 1990.
7. P. Deligne, *La conjecture de Weil : I*, Publ. Math. IHÉS **43** (1974), 273–307.
8. The Stacks Project Authors, *Stacks Project*, `https://stacks.math.columbia.edu`.
