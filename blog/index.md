---
layout: page
title: "Educational Blog"
subtitle: "Learn about service animals and their important role"
---

Welcome to our educational blog where we share important facts and information about service animals. Our goal is to educate the public about the vital role service animals play in improving the lives of individuals with disabilities.

<div class="posts-list" role="main">
  {% for post in site.posts %}
  <article class="post-preview" role="article">
    <a href="{{ post.url | relative_url }}" aria-label="Read full article: {{ post.title }}">
      <h2 class="post-title">{{ post.title }}</h2>
      {% if post.subtitle %}
      <h3 class="post-subtitle">{{ post.subtitle }}</h3>
      {% endif %}
    </a>

    <p class="post-meta">
      Posted on {{ post.date | date: '%B %d, %Y' }}
      {% if post.author %}
      by {{ post.author }}
      {% endif %}
    </p>

    <div class="post-entry-container">
      {% if post.excerpt %}
      <div class="post-entry">
        {{ post.excerpt | strip_html | xml_escape | truncatewords: 50 }}
        {% assign excerpt_word_count = post.excerpt | number_of_words %}
        {% if post.content != post.excerpt or excerpt_word_count > 50 %}
          <a href="{{ post.url | relative_url }}" class="post-read-more">[Read&nbsp;More]</a>
        {% endif %}
      </div>
      {% endif %}
    </div>

    {% if post.tags.size > 0 %}
    <div class="blog-tags" role="list" aria-label="Article tags">
      <span>Tags:</span>
      {% for tag in post.tags %}
      <a href="{{ '/tags' | relative_url }}#{{- tag -}}" role="listitem" aria-label="View posts tagged with {{ tag }}">{{- tag -}}</a>
      {% endfor %}
    </div>
    {% endif %}

   </article>
  {% endfor %}
</div>

{% if site.posts.size == 0 %}
<div class="text-center">
  <p>No blog posts yet. Check back soon for educational content about service animals!</p>
</div>
{% endif %}