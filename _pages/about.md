---
permalink: /
hide_title: true
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

{% include base_path %}

<div class="academic-home">
  <section id="about" class="home-intro" aria-labelledby="about-heading">
    <h1 id="about-heading">About Me</h1>
    <p>{{ site.data.home.intro }}</p>
  </section>

  <section id="research" class="home-section" aria-labelledby="publications-heading">
    <div class="section-heading">
      <h2 id="publications-heading">Research</h2>
      <span class="research-contribution-note">
        <span>(* Equal contribution;</span>
        <span>† Project lead;</span>
        <span>‡ Corresponding author)</span>
      </span>
    </div>

    {% assign selected_publications = site.publications | where: "selected", true | sort: "date" | reverse %}
    {% if selected_publications.size > 0 %}
      {% for post in selected_publications %}
        {% include publication-row.html post=post %}
      {% endfor %}
    {% else %}
      <article class="publication-row publication-row--empty">
        <div class="publication-media publication-media--placeholder">
          <i class="fa-solid fa-file-video" aria-hidden="true"></i>
        </div>
        <div class="publication-content">
          <h3>Publications are being prepared.</h3>
          <p class="publication-summary">
            Each paper can include a video or image preview, title, authors,
            venue, project links, and a concise summary.
          </p>
        </div>
      </article>
    {% endif %}
  </section>

  <section id="education" class="home-section info-section" aria-labelledby="education-heading">
    <h2 id="education-heading">
      <span class="section-emoji" aria-hidden="true">🎓</span>
      Education
    </h2>
    <div class="info-list">
      {% for item in site.data.home.education %}
      <div class="info-entry">
        <time>{{ item.period }}</time>
        <div class="info-content">
          {% if item.logo %}
            <img class="info-logo" src="{{ item.logo | relative_url }}" width="44" height="44" alt="" aria-hidden="true">
          {% endif %}
          <div class="info-title">
            <strong>{{ item.institution }}</strong>
            <span>{{ item.degree }}</span>
            {% if item.gpa %}<small>{{ item.gpa }}</small>{% endif %}
          </div>
          <div class="info-detail">{{ item.program }}</div>
          {% if item.keywords %}
          <div class="education-keywords">
            {% for keyword in item.keywords %}
              <span>{{ keyword }}</span>
            {% endfor %}
          </div>
          {% endif %}
        </div>
      </div>
      {% endfor %}
    </div>
  </section>

  {% if site.data.home.internships.size > 0 %}
  <section id="internships" class="home-section info-section" aria-labelledby="internships-heading">
    <h2 id="internships-heading">
      <span class="section-emoji" aria-hidden="true">💼</span>
      Internships
    </h2>
    <div class="info-list">
      {% for item in site.data.home.internships %}
      <div class="info-entry">
        <time>{{ item.period }}</time>
        <div class="info-content info-content--company">
          <img class="info-logo info-logo--company" src="{{ item.logo | relative_url }}" width="108" height="27" alt="">
          <div class="info-title">
            <strong><a href="{{ item.url }}">{{ item.company }}</a></strong>
            <span>{{ item.role }}</span>
            <small><i class="fa-solid fa-location-dot" aria-hidden="true"></i> {{ item.location }}</small>
          </div>
          <div class="info-detail internship-detail">
            {% if item.focus %}<span>{{ item.focus }}</span>{% endif %}
            <span class="advisor-note">(Advised by <a href="{{ item.mentor_url }}" target="_blank" rel="noopener noreferrer">{{ item.mentor }}</a>)</span>
          </div>
        </div>
      </div>
      {% endfor %}
    </div>
  </section>
  {% endif %}

  <section id="honors" class="home-section info-section" aria-labelledby="honors-heading">
    <h2 id="honors-heading">
      <span class="section-emoji" aria-hidden="true">🏆</span>
      Honors &amp; Awards
    </h2>
    <div class="honor-list">
      {% for item in site.data.home.honors %}
      <div class="honor-entry">
        <time>{{ item.period }}</time>
        <strong>
          {% if item.url %}
            <a href="{{ item.url }}" target="_blank" rel="noopener noreferrer">{{ item.title }}</a>
          {% else %}
            {{ item.title }}
          {% endif %}
        </strong>
        {% if item.advisor %}
          <span class="advisor-note">
            (Advised by
            {% if item.advisor_url %}
              <a href="{{ item.advisor_url }}" target="_blank" rel="noopener noreferrer">{{ item.advisor }}</a>
            {% else %}
              {{ item.advisor }}
            {% endif %})
          </span>
        {% endif %}
        {% if item.detail %}<span>({{ item.detail }})</span>{% endif %}
      </div>
      {% endfor %}
    </div>
  </section>
</div>
