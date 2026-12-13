<div class="section-heading">
  <h2 id="-publications">Publications</h2>
  <a href="{{ site.author.googlescholar }}">{% include social-icon.html name="googlescholar" %} Google Scholar ↗</a>
</div>

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<div class="paper-tools">
  <div class="glass switcher" role="group" aria-label="Filter publications" id="paper-filter" hidden>
    <span class="switcher__lens" aria-hidden="true"></span>
    <button type="button" aria-controls="-selected-publications" aria-pressed="true">Selected</button>
    <button type="button" aria-controls="-other-publications" aria-pressed="false">Other papers</button>
    <button type="button" aria-controls="-preprints" aria-pressed="false">Preprints</button>
  </div>
  <a class="citations" href="{{ site.author.googlescholar }}"><img alt="Total citations" src="https://img.shields.io/endpoint?url={{ url | url_encode }}&logo=Google%20Scholar&labelColor=f6f6f6&color=9cf&style=flat&label=citations"></a>
</div>

<section class="papers" id="-selected-publications" aria-label="Selected publications" markdown="1">

### Selected publications

<div class='paper-box'><div class="badge">arXiv 2026</div><div class='paper-box-image'><div><img src='images/covers/2026-fracast.png' alt="Fracast-0" loading="lazy" decoding="async"></div></div>
<div class='paper-box-text' markdown="1">

[Fracast-0: Fractal Weight Sharing for a Time Series Foundation Model with Only 85K Parameters](https://ztxtech.github.io/fracast-0/)

**Tianxiang Zhan**, Huanyao Zhang, and Yuanpeng He.

arXiv preprint arXiv:2609.32209 (2026).

<p class="resources"><a href="https://arxiv.org/abs/2609.32209">arXiv</a><a href="https://github.com/ztxtech/fracast-0">GitHub</a><a href="https://huggingface.co/ztxtech/fracast-0">Hugging Face</a><a href="https://huggingface.co/spaces/ztxtech/fracast-0-demo">Demo</a></p>

</div>
</div>

---

<div class='paper-box'><div class="badge">arXiv 2026</div><div class='paper-box-image'><div><img src='images/covers/2026-aion.png' alt="AION" loading="lazy" decoding="async"></div></div>
<div class='paper-box-text' markdown="1">

[AION: Next-Generation Tasks and Practical Harness for Time Series](https://arxiv.org/abs/2605.25045)

**Tianxiang Zhan**, Xiaobao Song, Tong Guan, Shirui Pan, and Ming Jin.

arXiv preprint arXiv:2605.25045 (2026).

<p class="resources"><a href="https://arxiv.org/abs/2605.25045">arXiv</a><a href="https://github.com/ztxtech/aion">Code</a></p>

</div>
</div>

---

<div class='paper-box'><div class="badge">Fuzzy Sets and Systems 2026</div><div class='paper-box-image'><div><img src='images/covers/2026-fss.png' alt="" loading="lazy" decoding="async"></div></div>
<div class='paper-box-text' markdown="1">

[Ternary coding of maximum Deng entropy](https://doi.org/10.1016/j.fss.2026.109913)

**Tianxiang Zhan**, Yuanpeng He, and Yong Deng.

Fuzzy Sets and Systems (2026): 109913.

</div>
</div>

---

<div class='paper-box'><div class="badge">IEEE TPAMI 2025</div><div class='paper-box-image'><div><img src='images/covers/2025-pami.png' alt="Time evidence fusion network" loading="lazy" decoding="async"></div></div>
<div class='paper-box-text' markdown="1">

[Time evidence fusion network: Multi-source view in long-term time series forecasting](https://ieeexplore.ieee.org/abstract/document/11120455/)

**Tianxiang Zhan**, Yuanpeng He, Yong Deng, Zhen Li, Wenjie Du, and Qingsong Wen.

IEEE Transactions on Pattern Analysis and Machine Intelligence (2025).

<p class="resources"><a href="https://github.com/ztxtech/Time-Evidence-Fusion-Network">Code</a></p>

</div>
</div>

---

<div class='paper-box'><div class="badge">arXiv 2025</div><div class='paper-box-image'><div><img src='images/covers/2025-cep.png' alt="Continuous Evolution Pool" loading="lazy" decoding="async"></div></div>
<div class='paper-box-text' markdown="1">

[Continuous Evolution Pool: Taming Recurring Concept Drift in Online Time Series Forecasting](https://arxiv.org/abs/2506.14790)

**Tianxiang Zhan**, Ming Jin, Yuanpeng He, Yuxuan Liang, Yong Deng, and Shirui Pan.

arXiv preprint arXiv:2506.14790 (2025).

<p class="resources"><a href="https://arxiv.org/abs/2506.14790">arXiv</a><a href="https://github.com/ztxtech/cep_ts">Code</a></p>

</div>
</div>

</section>

<section class="papers" id="-other-publications" aria-label="Other publications" markdown="1">

### Other publications

- <span class="venue">Chinese Journal of Aeronautics 2026</span> [Adjacency matrix encoding for random permutation set](https://doi.org/10.1016/j.cja.2026.104569), Ruolan Cheng, **Tianxiang Zhan**, Yong Deng, and Ignacio Javier Pérez.
- <span class="venue">KDD 2026</span> [End-to-End Learning for Partially-Observed Time Series with PyPOTS](https://dl.acm.org/doi/10.1145/3770855.3816470), Wenjie Du, Yiyuan Yang, **Tianxiang Zhan**, and Qingsong Wen.
- <span class="venue">IEEE TFS 2026</span> [Epistemic Uncertainty-Oriented Data Augmentation via Evidential Granulation](https://ieeexplore.ieee.org/document/11641031), Binkai Liu, Qianli Zhou, **Tianxiang Zhan**, Neal N. Xiong, and Yong Deng.
- <span class="venue">Physica A 2026</span> [Temperature-controlled power normalization of belief function](https://doi.org/10.1016/j.physa.2026.131662), Xingyuan Chen, **Tianxiang Zhan**, and Yong Deng.
- <span class="venue">KDD 2025</span> [Evidential Prototype Learning for Semi-supervised Medical Image Segmentation](https://dl.acm.org/doi/abs/10.1145/3711896.3736944), Yuanpeng He, Lijian Li, **Tianxiang Zhan**, Chi-Man Pun, Wenpin Jiao, and Zhi Jin.
- <span class="venue">Information Sciences 2025</span> [Central moments of belief information](https://doi.org/10.1016/j.ins.2025.122951), Xingyuan Chen, Duozi Lin, **Tianxiang Zhan**, Yong Deng. [Code](https://github.com/ztxtech/mass_cf)
- <span class="venue">International Journal of Fuzzy Systems 2025</span> [Evaluating Evidential Reliability in Pattern Recognition Based on Intuitionistic Fuzzy Sets](https://link.springer.com/article/10.1007/s40815-025-02117-7/), Juntao Xu, **Tianxiang Zhan**, and Yong Deng.
- <span class="venue">Computational and Applied Mathematics 2025</span> [Transfer Graph in the Context of Evidence Theory](https://link.springer.com/article/10.1007/s40314-025-03293-w/), **Tianxiang Zhan**, Qianli Zhou, Yuanpeng He, and Yong Deng. [Code](https://github.com/ztxtech/tgoet)
- <span class="venue">Applied Mathematical Modelling 2025</span> [Variance of belief information](https://www.sciencedirect.com/science/article/pii/S0307904X25002239/), Xingyuan Chen, **Tianxiang Zhan**, Guohui Zhou, and Yong Deng.
- <span class="venue">IEEE Sensors Journal 2025</span> [Learnable wsn deployment of evidential collaborative sensing model](https://ieeexplore.ieee.org/abstract/document/10981520/), Ruijie Liu, **Tianxiang Zhan**, Zhen Li, and Yong Deng.
- <span class="venue">Pattern Recognition 2025</span> [Co-evidential fusion with information volume for semi-supervised medical image segmentation](https://www.sciencedirect.com/science/article/pii/S0031320325002997), Yuanpeng He, Lijian Li, **Tianxiang Zhan**, Chi-Man Pun, Wenpin Jiao, and Zhi Jin.
- <span class="venue">Pattern Recognition 2024</span> [Residual feature-reutilization inception network](https://www.sciencedirect.com/science/article/pii/S0031320324001900/), Yuanpeng He, Wenjie Song, Lijian Li, **Tianxiang Zhan**, and Wenpin Jiao.
- <span class="venue">Pattern Recognition 2024</span> [A novel weighted approach for time series forecasting based on visibility graph](https://www.sciencedirect.com/science/article/pii/S0031320324004710/), **Tianxiang Zhan**, and Fuyuan Xiao.
- <span class="venue">Chaos Solitons and Fractals 2024</span> [Generalized information entropy and generalized information dimension](https://www.sciencedirect.com/science/article/pii/S0960077924005289), **Tianxiang Zhan**, Jiefeng Zhou, Zhen Li, and Yong Deng.
- <span class="venue">ICASSP 2024</span> [Generalized uncertainty-based evidential fusion with hybrid multi-head attention for weak-supervised temporal action localization](https://ieeexplore.ieee.org/abstract/document/10446799/), Yuanpeng He, Lijian Li, **Tianxiang Zhan**, Wenpin Jiao, and Chi-Man Pun.
- <span class="venue">IEEE TFS 2023</span> [Differential convolutional fuzzy time series forecasting](https://ieeexplore.ieee.org/abstract/document/10234022/), **Tianxiang Zhan**, Yuanpeng He, Yong Deng, and Zhen Li.
- <span class="venue">International Journal of Intelligent Systems 2021</span> [A fast evidential approach for stock forecasting](https://onlinelibrary.wiley.com/doi/abs/10.1002/int.22598/), **Tianxiang Zhan**, and Fuyuan Xiao.

</section>

<section class="papers" id="-preprints" aria-label="Preprints" markdown="1">

### Preprints

- <span class="venue">arXiv 2610.29504</span> [Rethinking Agentic Model Orchestration for Time Series Forecasting](https://arxiv.org/abs/2610.29504), Tong Guan, **Tianxiang Zhan**, Shirui Pan, and Ming Jin. Accepted by the NeurIPS 2026 Workshop on Foundation Models for Temporal Systems (FMTS).
- <span class="venue">arXiv 2610.04445</span> [World Requirement Model: Learning Requirement-Change Consequences from Typed Artifact Graphs](https://arxiv.org/abs/2610.04445), Yuanpeng He, Lijian Li, Dongming Jin, Huanyao Zhang, Fangjing Li, Linyu Li, Chung-ju Huang, **Tianxiang Zhan**, Qingsong Wen, and Wenpin Jiao.
- <span class="venue">arXiv 2604.24041</span> [End-to-End Learning for Partially-Observed Time Series with PyPOTS](https://arxiv.org/abs/2604.24041), Wenjie Du, Yiyuan Yang, **Tianxiang Zhan**, and Qingsong Wen.
- <span class="venue">arXiv 2506.02492</span> [Co-Evidential Fusion with Information Volume for Medical Image Segmentation](https://arxiv.org/abs/2506.02492), Yuanpeng He, Lijian Li, **Tianxiang Zhan**, Chi-Man Pun, Wenpin Jiao, and Zhi Jin.
- <span class="venue">arXiv 2412.19433</span> [Residual Feature-Reutilization Inception Network for Image Classification](https://arxiv.org/abs/2412.19433), Yuanpeng He, Wenjie Song, Lijian Li, **Tianxiang Zhan**, and Wenpin Jiao.
- <span class="venue">arXiv 2410.22772</span> [Reliability Assessment of Information Sources Based on Random Permutation Set](https://arxiv.org/abs/2410.22772), Juntao Xu, **Tianxiang Zhan**, and Yong Deng.
- <span class="venue">arXiv 2411.00848</span> [Evaluating Evidential Reliability in Pattern Recognition Based on Intuitionistic Fuzzy Sets](https://arxiv.org/abs/2411.00848), Juntao Xu, **Tianxiang Zhan**, and Yong Deng.
- <span class="venue">arXiv 2405.02653</span> [Isopignistic Canonical Decomposition via Belief Evolution Network](https://arxiv.org/abs/2405.02653), Qianli Zhou, **Tianxiang Zhan**, and Yong Deng.
- <span class="venue">arXiv 2402.13058</span> [Random Graph Set and Evidence Pattern Reasoning Model](https://arxiv.org/abs/2402.13058), **Tianxiang Zhan**, Zhen Li, and Yong Deng.
- <span class="venue">arXiv 2105.07382</span> [Uncertainty Measurement of Basic Probability Assignment Integrity Based on Approximate Entropy in Evidence Theory](https://arxiv.org/abs/2105.07382), **Tianxiang Zhan**, Yuanpeng He, Hanwen Li, and Fuyuan Xiao.
- <span class="venue">arXiv 2105.00818</span> [Quantum Soft Likelihood Function Based on Ordered Weighted Average Operator](https://arxiv.org/abs/2105.00818), **Tianxiang Zhan**, Yuanpeng He, and Fuyuan Xiao.
- <span class="venue">arXiv 2102.01538</span> [A Matrix-Based Distance of Pythagorean Fuzzy Set and Its Application in Medical Diagnosis](https://arxiv.org/abs/2102.01538), Yuanpeng He, Lijian Li, and **Tianxiang Zhan**.
- <span class="venue">arXiv 2108.10155</span> [Construction Cost Index Forecasting: A Multi-Feature Fusion Approach](https://arxiv.org/abs/2108.10155), **Tianxiang Zhan**, Yuanpeng He, and Fuyuan Xiao.
- <span class="venue">arXiv 2111.04071</span> [DVS: Deep Visibility Series and Its Application in Construction Cost Index Forecasting](https://arxiv.org/abs/2111.04071), **Tianxiang Zhan**, Yuanpeng He, Hanwen Li, and Fuyuan Xiao.

</section>
