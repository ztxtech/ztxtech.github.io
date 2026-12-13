<h2 id="open-sources-project">Projects</h2>

My projects and other open-source tools, ordered by GitHub stars.

<ol class="opensource-timeline">
{% assign projects = site.data.open_source_projects | sort: "star_sort" | reverse %}
{% for project in projects %}
  {% assign star_badge = "https://img.shields.io/github/stars/" | append: project.repository | append: "?style=social&amp;label=Stars" %}
  <li class="opensource-project">
    <time class="opensource-project__period" datetime="{{ project.date_iso }}">{{ project.date }}</time>
    <article class="opensource-project__content">
      <header class="opensource-project__header">
        <div class="opensource-project__identity">
          <h3><a href="{{ project.url }}">{{ project.name }}</a></h3>
          <div class="opensource-project__meta">
            <span class="opensource-project__relationship opensource-project__relationship--{{ project.relationship_tone }}">{{ project.relationship }}</span>
            <span class="opensource-project__kind">{{ project.kind }}</span>
          </div>
        </div>
        <a
          class="opensource-project__stars"
          href="https://github.com/{{ project.repository }}/stargazers"
          aria-label="{{ project.name }} stars on GitHub"
        >
          <img src="{{ star_badge }}" alt="{{ project.name }} stars on GitHub" width="88" height="20" loading="lazy">
        </a>
      </header>
      <p class="opensource-project__summary">{{ project.summary }}</p>
      <details>
        <summary>Project details</summary>
        <p>{{ project.labels | join: " · " }}</p>
        <p><strong>Data</strong> &nbsp; {{ project.dataset_scope }}</p>
        <ul>
          {% for feature in project.features %}
          <li>{{ feature }}</li>
          {% endfor %}
        </ul>
      </details>
      <footer class="resources">
        <a href="{{ project.url }}">{{ project.repository }}</a>
        {% if project.website_url %}
        <a href="{{ project.website_url }}">
          {{ project.website_label }}
        </a>
        {% endif %}
      </footer>
    </article>
  </li>
{% endfor %}
</ol>
